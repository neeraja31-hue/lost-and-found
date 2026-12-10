// FINDLY AI Engine: Transparent rule-based Demo AI + optional external Vision/Backend config detection

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'of', 'in', 'on', 'at', 'to', 'for', 'with', 'near',
  'by', 'is', 'was', 'my', 'i', 'it', 'this', 'that', 'inside', 'from', 'left', 'found', 'lost',
  'has', 'have', 'been', 'into', 'very', 'some', 'small', 'large', 'item',
]);

const SYNONYMS = {
  macbook: 'laptop',
  notebook: 'laptop',
  computer: 'laptop',
  apple: 'apple',
  flask: 'bottle',
  hydro: 'bottle',
  hydroflask: 'bottle',
  thermos: 'bottle',
  caramel: 'brown',
  tan: 'brown',
  cognac: 'brown',
  charcoal: 'dark',
  space: 'dark',
  matte: 'dark',
  navy: 'blue',
  earphones: 'headphones',
  earbuds: 'headphones',
  headset: 'headphones',
  xm5: 'headphones',
  sony: 'sony',
  pouch: 'sleeve',
  cover: 'case',
  ring: 'keychain',
  keys: 'key',
  transit: 'metro',
  pass: 'card',
  id: 'card',
  usb: 'usbc',
  'usb-c': 'usbc',
  dongle: 'adapter',
  microfiber: 'cloth',
  cleaning: 'cloth',
  decal: 'sticker',
  stickers: 'sticker',
  scuff: 'scratch',
  ding: 'dent',
  rubber: 'silicone',
  booth: 'table',
  cafeteria: 'cafe',
  espresso: 'coffee',
};

export function getAIConfigStatus() {
  const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};
  const hasVisionApi = Boolean(env.VITE_VISION_API_KEY);
  const hasSupabase = Boolean(env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY);
  const hasFirebase = Boolean(env.VITE_FIREBASE_API_KEY);

  return {
    hasVisionApi,
    visionLabel: hasVisionApi
      ? 'External Vision API Connected'
      : 'Demo AI Mode (Local Color & Metadata Heuristic — No Vision API Key)',
    backendLabel: hasSupabase
      ? 'Supabase Configured'
      : hasFirebase
      ? 'Firebase Configured'
      : 'localStorage Persistence (Zero-Config Demo Backend)',
    isDemoAI: !hasVisionApi,
  };
}

export function tokenize(text = '') {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .map((w) => w.replace(/^-+|-+$/g, ''))
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w))
    .map((w) => SYNONYMS[w] || w);
}

export function extractColorTagsFromText(text = '') {
  const palette = ['black', 'dark', 'grey', 'gray', 'silver', 'white', 'blue', 'navy', 'brown', 'tan', 'caramel', 'red', 'green', 'gold', 'pink', 'purple', 'violet', 'yellow'];
  const lower = text.toLowerCase();
  const found = palette.filter((c) => lower.includes(c));
  return [...new Set(found.map((c) => SYNONYMS[c] || c))];
}

// Local browser canvas image helper: resizes large photos for localStorage + extracts dominant color cues
export async function processUploadedImageLocally(dataUrl) {
  if (!dataUrl || typeof document === 'undefined' || dataUrl.startsWith('data:image/svg+xml')) {
    return { optimizedUrl: dataUrl, colors: [] };
  }
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const maxDim = 720;
        const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round((img.width || 240) * scale));
        const h = Math.max(1, Math.round((img.height || 240) * scale));
        const outCanvas = document.createElement('canvas');
        outCanvas.width = w;
        outCanvas.height = h;
        const outCtx = outCanvas.getContext('2d');
        outCtx.drawImage(img, 0, 0, w, h);
        const optimizedUrl = outCanvas.toDataURL('image/jpeg', 0.82);

        const canvas = document.createElement('canvas');
        canvas.width = 24;
        canvas.height = 24;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, 24, 24);
        const { data } = ctx.getImageData(0, 0, 24, 24);
        let r = 0, g = 0, b = 0, count = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 128) continue;
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
          count++;
        }
        if (!count) return resolve({ optimizedUrl, colors: [] });
        r /= count; g /= count; b /= count;
        const tags = [];
        const brightness = (r + g + b) / 3;
        if (brightness < 75) tags.push('dark', 'black');
        else if (brightness > 200) tags.push('white', 'silver');
        if (b > r + 25 && b > g + 10) tags.push('blue');
        if (r > g + 25 && r > b + 25) tags.push(brightness < 140 ? 'brown' : 'red');
        if (g > r + 20 && g > b + 20) tags.push('green');
        if (Math.abs(r - g) < 18 && Math.abs(g - b) < 18 && brightness >= 75 && brightness <= 200) {
          tags.push('grey');
        }
        resolve({ optimizedUrl, colors: [...new Set(tags)] });
      } catch {
        resolve({ optimizedUrl: dataUrl, colors: [] });
      }
    };
    img.onerror = () => resolve({ optimizedUrl: dataUrl, colors: [] });
    img.src = dataUrl;
  });
}

export async function analyzeImageColorsLocally(dataUrl) {
  const { colors } = await processUploadedImageLocally(dataUrl);
  return colors;
}

function jaccardSimilarity(tokensA, tokensB) {
  const setA = new Set(tokensA);
  const setB = new Set(tokensB);
  if (!setA.size || !setB.size) return { score: 0, shared: [] };
  const shared = [...setA].filter((t) => setB.has(t));
  const union = new Set([...setA, ...setB]);
  return {
    score: shared.length / union.size,
    shared,
  };
}

function computeLocationScore(locA = '', locB = '') {
  const normA = locA.toLowerCase().trim();
  const normB = locB.toLowerCase().trim();
  if (!normA || !normB) return { score: 0.25, reason: 'Location metadata incomplete' };
  if (normA === normB) return { score: 1, reason: `Exact location match (${locA})` };

  const zoneA = normA.split('—')[0].trim();
  const zoneB = normB.split('—')[0].trim();
  if (zoneA && zoneB && zoneA === zoneB) {
    return { score: 0.85, reason: `Same building/zone (${zoneA})` };
  }

  const tokensA = tokenize(normA);
  const tokensB = tokenize(normB);
  const { score, shared } = jaccardSimilarity(tokensA, tokensB);
  if (shared.length > 0) {
    return { score: Math.min(0.8, 0.4 + score * 0.6), reason: `Nearby area overlap (${shared.join(', ')})` };
  }
  return { score: 0.1, reason: 'Different campus/city zones' };
}

function computeTimeScore(lostReport, foundReport) {
  const lostDt = new Date(`${lostReport.date}T${lostReport.time || '12:00'}`);
  const foundDt = new Date(`${foundReport.date}T${foundReport.time || '12:00'}`);
  if (Number.isNaN(lostDt.getTime()) || Number.isNaN(foundDt.getTime())) {
    return { score: 0.4, reason: 'Timestamp metadata partial' };
  }
  const diffHours = (foundDt.getTime() - lostDt.getTime()) / (1000 * 60 * 60);
  if (diffHours >= -2 && diffHours <= 6) {
    return { score: 1, reason: `Found within ${Math.max(0, Math.round(diffHours * 10) / 10)}h of loss` };
  }
  if (diffHours > 6 && diffHours <= 48) {
    return { score: 0.8, reason: `Found within ${Math.round(diffHours)}h after loss` };
  }
  if (diffHours > 48 && diffHours <= 168) {
    return { score: 0.55, reason: `Found within ${Math.round(diffHours / 24)} days of loss` };
  }
  if (diffHours < -24) {
    return { score: 0.1, reason: 'Found timestamp precedes reported loss by >24h' };
  }
  return { score: 0.35, reason: 'Extended time gap between reports' };
}

function computeImageHeuristicScore(lostReport, foundReport) {
  const hasBothImages = Boolean(lostReport.imageUrl && foundReport.imageUrl);
  const colorsA = new Set([
    ...(lostReport.colorTags || []),
    ...extractColorTagsFromText(`${lostReport.title} ${lostReport.description} ${lostReport.distinguishingFeatures}`),
  ]);
  const colorsB = new Set([
    ...(foundReport.colorTags || []),
    ...extractColorTagsFromText(`${foundReport.title} ${foundReport.description} ${foundReport.distinguishingFeatures}`),
  ]);

  const sharedColors = [...colorsA].filter((c) => colorsB.has(c));
  if (sharedColors.length > 0) {
    const ratio = Math.min(1, 0.55 + sharedColors.length * 0.2);
    return {
      score: ratio,
      isDemoHeuristic: true,
      reason: `Demo visual color/tone alignment (${sharedColors.join(', ')})`,
    };
  }
  if (hasBothImages) {
    return {
      score: 0.45,
      isDemoHeuristic: true,
      reason: 'Both reports include photos (Demo AI compares color/metadata tags; connect Vision API for pixel matching)',
    };
  }
  return {
    score: 0.3,
    isDemoHeuristic: true,
    reason: 'Limited visual metadata available',
  };
}

export function compareReports(lostReport, foundReport) {
  const categoryScore = lostReport.category === foundReport.category ? 1 : 0.15;

  const textA = tokenize(`${lostReport.title} ${lostReport.description} ${lostReport.distinguishingFeatures}`);
  const textB = tokenize(`${foundReport.title} ${foundReport.description} ${foundReport.distinguishingFeatures}`);
  const textSim = jaccardSimilarity(textA, textB);

  const featA = tokenize(lostReport.distinguishingFeatures || '');
  const featB = tokenize(foundReport.distinguishingFeatures || '');
  const featSim = jaccardSimilarity(featA, featB);

  // Boost text score when meaningful shared tokens exist (since descriptions vary in length)
  const effectiveTextScore = Math.min(
    1,
    textSim.shared.length * 0.14 + textSim.score * 0.5 + featSim.shared.length * 0.16
  );

  const locationSim = computeLocationScore(lostReport.location, foundReport.location);
  const timeSim = computeTimeScore(lostReport, foundReport);
  const imageSim = computeImageHeuristicScore(lostReport, foundReport);

  // Weighted sum -> 0 to 100
  const weighted =
    effectiveTextScore * 0.38 +
    categoryScore * 0.18 +
    locationSim.score * 0.22 +
    timeSim.score * 0.12 +
    imageSim.score * 0.10;

  const totalScore = Math.max(0, Math.min(100, Math.round(weighted * 100)));

  const reasons = [];
  if (categoryScore === 1) {
    reasons.push(`Identical category (${lostReport.category})`);
  }
  if (textSim.shared.length > 0) {
    reasons.push(`Matched ${textSim.shared.length} descriptive keywords: ${textSim.shared.slice(0, 6).join(', ')}`);
  }
  if (featSim.shared.length > 0) {
    reasons.push(`Shared distinguishing traits: ${featSim.shared.slice(0, 4).join(', ')}`);
  }
  reasons.push(locationSim.reason);
  reasons.push(timeSim.reason);
  reasons.push(imageSim.reason);

  return {
    id: `${lostReport.id}__${foundReport.id}`,
    lostReportId: lostReport.id,
    foundReportId: foundReport.id,
    score: totalScore,
    breakdown: {
      text: Math.round(effectiveTextScore * 100),
      category: Math.round(categoryScore * 100),
      location: Math.round(locationSim.score * 100),
      time: Math.round(timeSim.score * 100),
      image: Math.round(imageSim.score * 100),
    },
    sharedKeywords: textSim.shared,
    reasons,
    isDemoAI: !(typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_VISION_API_KEY),
  };
}

export function generateAllMatches(reports, minScore = 38) {
  const lostItems = reports.filter((r) => r.type === 'lost');
  const foundItems = reports.filter((r) => r.type === 'found');
  const matches = [];

  for (const lost of lostItems) {
    for (const found of foundItems) {
      const comparison = compareReports(lost, found);
      if (comparison.score >= minScore) {
        matches.push({
          ...comparison,
          lostReport: lost,
          foundReport: found,
        });
      }
    }
  }

  return matches.sort((a, b) => b.score - a.score);
}

// Evaluates claimant's private verification answers WITHOUT ever exposing the expected private answer
export function evaluateVerificationAnswers(claimantAnswerText, lostReport, foundReport) {
  const referenceText = `${foundReport?.privateAnswer || ''} ${lostReport?.privateAnswer || ''}`.trim();
  if (!referenceText) {
    return {
      aiConfidence: 55,
      recommendedStatus: 'pending_review',
      summary: 'No automated private key recorded; routed to human/finder review.',
    };
  }

  const refTokens = tokenize(referenceText);
  const ansTokens = tokenize(claimantAnswerText || '');
  const { shared } = jaccardSimilarity(refTokens, ansTokens);
  const coverage = refTokens.length ? shared.length / Math.min(refTokens.length, 5) : 0;
  const confidence = Math.max(12, Math.min(98, Math.round(coverage * 100)));

  if (confidence >= 65) {
    return {
      aiConfidence: confidence,
      recommendedStatus: 'ai_pre_verified',
      summary: `Demo Verification Agent detected strong overlap on ${shared.length} private attributes. Recommended for approval.`,
    };
  }
  if (confidence >= 35) {
    return {
      aiConfidence: confidence,
      recommendedStatus: 'pending_review',
      summary: `Partial private attribute alignment (${confidence}%). Needs manual confirmation by finder/admin.`,
    };
  }
  return {
    aiConfidence: confidence,
    recommendedStatus: 'needs_more_detail',
    summary: `Low overlap with undisclosed item details (${confidence}%). Request additional proof from claimant.`,
  };
}
