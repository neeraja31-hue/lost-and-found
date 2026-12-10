// Helper to generate crisp inline SVG data URLs so demo item images always render cleanly offline/online
const escapeXml = (str = '') =>
  String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const svgThumb = (bg1, bg2, accent, label, glyph) => {
  const safeLabel = escapeXml(label);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="640" height="420" fill="url(#g)" rx="24"/>
    <circle cx="520" cy="90" r="110" fill="${accent}" opacity="0.16"/>
    <circle cx="110" cy="340" r="95" fill="${accent}" opacity="0.12"/>
    <g transform="translate(320,185)">
      <rect x="-78" y="-78" width="156" height="156" rx="34" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
      ${glyph}
    </g>
    <text x="320" y="330" text-anchor="middle" fill="#F8FAFC" font-family="Inter,Segoe UI,sans-serif" font-size="24" font-weight="700">${safeLabel}</text>
    <text x="320" y="362" text-anchor="middle" fill="rgba(226,232,240,0.75)" font-family="Inter,Segoe UI,sans-serif" font-size="14">FINDLY Sample Visual Record</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const CATEGORIES = [
  'Electronics',
  'Wallets & IDs',
  'Keys & Cards',
  'Bags & Luggage',
  'Accessories & Jewelry',
  'Bottles & Gear',
  'Documents',
  'Clothing',
  'Other',
];

export const LOCATIONS = [
  'Main Library — 2nd Floor',
  'Main Library — Quiet Study Wing',
  'Student Union Cafeteria',
  'Engineering Hall — Room 204',
  'North Campus Transit Hub',
  'Central Quad / Lawn',
  'Recreation Center Locker Room',
  'Science Building Atrium',
];

export const SAMPLE_USERS = [
  {
    id: 'user-alex',
    name: 'Alex Rivera',
    email: 'alex.rivera@findly.demo',
    role: 'user',
    avatarInitials: 'AR',
    status: 'active',
    joinedAt: '2026-11-12',
    reportsCount: 3,
  },
  {
    id: 'user-maya',
    name: 'Maya Chen',
    email: 'maya.chen@findly.demo',
    role: 'user',
    avatarInitials: 'MC',
    status: 'active',
    joinedAt: '2026-11-18',
    reportsCount: 2,
  },
  {
    id: 'user-jordan',
    name: 'Jordan Patel',
    email: 'jordan.patel@findly.demo',
    role: 'user',
    avatarInitials: 'JP',
    status: 'active',
    joinedAt: '2026-11-24',
    reportsCount: 2,
  },
  {
    id: 'user-admin',
    name: 'Sarah Kim (Admin)',
    email: 'admin@findly.demo',
    role: 'admin',
    avatarInitials: 'SK',
    status: 'active',
    joinedAt: '2026-10-01',
    reportsCount: 1,
  },
];

export const SAMPLE_REPORTS = [
  {
    id: 'rep-lost-101',
    type: 'lost',
    title: 'Space Black MacBook Pro 14"',
    category: 'Electronics',
    description:
      'Left my 14-inch Space Black MacBook Pro inside a charcoal padded zip sleeve on a study table near the power outlets.',
    date: '2026-12-08',
    time: '15:30',
    location: 'Main Library — 2nd Floor',
    distinguishingFeatures:
      'Small brushed-metal mountain sticker on the bottom shell, slight scuff on left USB-C port, charcoal neoprene sleeve.',
    colorTags: ['black', 'charcoal', 'dark', 'silver'],
    contactName: 'Alex Rivera',
    contactEmail: 'alex.rivera@findly.demo',
    contactPhone: '+1 (555) 234-8910',
    userId: 'user-alex',
    status: 'matched',
    imageUrl: svgThumb(
      '#0B1120',
      '#1E1B4B',
      '#8B5CF6',
      'MacBook Pro 14" (Lost)',
      '<rect x="-48" y="-32" width="96" height="60" rx="6" fill="none" stroke="#E2E8F0" stroke-width="5"/><line x1="-60" y1="36" x2="60" y2="36" stroke="#A78BFA" stroke-width="6" stroke-linecap="round"/>'
    ),
    privateQuestion: 'What sticker or wallpaper appears on the lock screen / bottom shell, and what is inside the sleeve pocket?',
    privateAnswer: 'mountain sticker on bottom, blue microfiber cloth and USB-C adapter inside pocket, aurora lockscreen',
    createdAt: '2026-12-08T16:15:00Z',
  },
  {
    id: 'rep-found-201',
    type: 'found',
    title: 'Dark Grey 14-inch Apple Laptop in Padded Sleeve',
    category: 'Electronics',
    description:
      'Found an Apple laptop inside a dark grey zippered neoprene sleeve left unattended by the window desks.',
    date: '2026-12-08',
    time: '17:10',
    location: 'Main Library — Quiet Study Wing',
    distinguishingFeatures:
      'Has a small metallic sticker underneath and minor scratch near the USB-C port. Turned into library desk / held safely.',
    colorTags: ['dark', 'grey', 'charcoal', 'black'],
    contactName: 'Maya Chen',
    contactEmail: 'maya.chen@findly.demo',
    contactPhone: '+1 (555) 901-4421',
    userId: 'user-maya',
    status: 'matched',
    imageUrl: svgThumb(
      '#111827',
      '#312E81',
      '#38BDF8',
      '14" Laptop in Sleeve (Found)',
      '<rect x="-48" y="-32" width="96" height="60" rx="6" fill="none" stroke="#F8FAFC" stroke-width="5"/><line x1="-60" y1="36" x2="60" y2="36" stroke="#38BDF8" stroke-width="6" stroke-linecap="round"/>'
    ),
    privateQuestion: 'Describe the item tucked in the front sleeve pocket and the sticker design on the underside.',
    privateAnswer: 'blue cleaning cloth and usb-c dongle in pocket, mountain sticker on underside',
    createdAt: '2026-12-08T17:30:00Z',
  },
  {
    id: 'rep-lost-102',
    type: 'lost',
    title: 'Caramel Leather Bifold Wallet',
    category: 'Wallets & IDs',
    description:
      'Dropped a slim tan/caramel leather bifold wallet after grabbing lunch near the east coffee counter.',
    date: '2026-12-09',
    time: '12:45',
    location: 'Student Union Cafeteria',
    distinguishingFeatures:
      'Embossed initials A.R. inside the fold, faint coffee ring mark on back leather, holds student ID and transit pass.',
    colorTags: ['brown', 'tan', 'caramel', 'leather'],
    contactName: 'Alex Rivera',
    contactEmail: 'alex.rivera@findly.demo',
    contactPhone: '+1 (555) 234-8910',
    userId: 'user-alex',
    status: 'matched',
    imageUrl: svgThumb(
      '#1E293B',
      '#451A03',
      '#F59E0B',
      'Caramel Leather Wallet (Lost)',
      '<rect x="-46" y="-30" width="92" height="60" rx="10" fill="none" stroke="#FDE68A" stroke-width="5"/><circle cx="22" cy="0" r="7" fill="#F59E0B"/>'
    ),
    privateQuestion: 'What initials are stamped inside and which two cards are in the top slots?',
    privateAnswer: 'A.R. embossed inside, student ID and metro transit pass',
    createdAt: '2026-12-09T13:20:00Z',
  },
  {
    id: 'rep-found-202',
    type: 'found',
    title: 'Brown Leather Bifold Wallet',
    category: 'Wallets & IDs',
    description:
      'Picked up a brown leather wallet under a booth table near the cafeteria espresso bar.',
    date: '2026-12-09',
    time: '13:15',
    location: 'Student Union Cafeteria',
    distinguishingFeatures:
      'Slightly worn corners, embossed two-letter monogram inside, contains campus ID and transit card.',
    colorTags: ['brown', 'tan', 'leather'],
    contactName: 'Jordan Patel',
    contactEmail: 'jordan.patel@findly.demo',
    contactPhone: '+1 (555) 774-1120',
    userId: 'user-jordan',
    status: 'matched',
    imageUrl: svgThumb(
      '#0F172A',
      '#78350F',
      '#FBBF24',
      'Brown Leather Wallet (Found)',
      '<rect x="-46" y="-30" width="92" height="60" rx="10" fill="none" stroke="#FEF3C7" stroke-width="5"/><circle cx="22" cy="0" r="7" fill="#FBBF24"/>'
    ),
    privateQuestion: 'What are the embossed initials inside the wallet and what cards are visible?',
    privateAnswer: 'A.R. initials, university student ID and metro transit card',
    createdAt: '2026-12-09T13:35:00Z',
  },
  {
    id: 'rep-lost-103',
    type: 'lost',
    title: 'Sony WH-1000XM5 Wireless Headphones',
    category: 'Electronics',
    description:
      'Matte black Sony over-ear noise-canceling headphones left on a bench while waiting for the campus shuttle.',
    date: '2026-12-07',
    time: '18:20',
    location: 'North Campus Transit Hub',
    distinguishingFeatures:
      'Stored in grey hard fabric carrying case with a braided USB-C cable and tiny red zip tie on the handle.',
    colorTags: ['black', 'grey', 'red'],
    contactName: 'Jordan Patel',
    contactEmail: 'jordan.patel@findly.demo',
    contactPhone: '+1 (555) 774-1120',
    userId: 'user-jordan',
    status: 'active',
    imageUrl: svgThumb(
      '#090D16',
      '#1E293B',
      '#A78BFA',
      'Sony WH-1000XM5 (Lost)',
      '<path d="M-40 12 V-6 A40 40 0 0 1 40 -6 V12" fill="none" stroke="#E2E8F0" stroke-width="6"/><rect x="-48" y="4" width="16" height="32" rx="7" fill="#8B5CF6"/><rect x="32" y="4" width="16" height="32" rx="7" fill="#8B5CF6"/>'
    ),
    privateQuestion: 'What small marker is attached to the zipper/handle of the carrying case?',
    privateAnswer: 'tiny red zip tie on the handle and braided usb-c cable inside',
    createdAt: '2026-12-07T19:00:00Z',
  },
  {
    id: 'rep-found-203',
    type: 'found',
    title: 'Black Over-Ear Headphones in Grey Hard Case',
    category: 'Electronics',
    description:
      'Found matte black Sony wireless headphones zipped inside a grey cloth case on the sheltered transit bench.',
    date: '2026-12-07',
    time: '18:50',
    location: 'North Campus Transit Hub',
    distinguishingFeatures:
      'Case has a small colored zip-tie tag on the loop and an aftermarket braided charging cord inside.',
    colorTags: ['black', 'grey', 'red'],
    contactName: 'Maya Chen',
    contactEmail: 'maya.chen@findly.demo',
    contactPhone: '+1 (555) 901-4421',
    userId: 'user-maya',
    status: 'active',
    imageUrl: svgThumb(
      '#0F172A',
      '#334155',
      '#34D399',
      'Black Over-Ear Headphones (Found)',
      '<path d="M-40 12 V-6 A40 40 0 0 1 40 -6 V12" fill="none" stroke="#F8FAFC" stroke-width="6"/><rect x="-48" y="4" width="16" height="32" rx="7" fill="#34D399"/><rect x="32" y="4" width="16" height="32" rx="7" fill="#34D399"/>'
    ),
    privateQuestion: 'What color tag is tied to the case handle and what kind of cable is inside?',
    privateAnswer: 'red zip tie and braided usb-c cable',
    createdAt: '2026-12-07T19:10:00Z',
  },
  {
    id: 'rep-lost-104',
    type: 'lost',
    title: 'Navy Hydro Flask 32oz Water Bottle',
    category: 'Bottles & Gear',
    description:
      'Forgot my dark navy insulated stainless steel water bottle after lecture in Engineering Hall.',
    date: '2026-12-06',
    time: '11:00',
    location: 'Engineering Hall — Room 204',
    distinguishingFeatures:
      'Black silicone boot at bottom, NASA & Python stickers, small dent near the rim.',
    colorTags: ['navy', 'blue', 'black'],
    contactName: 'Maya Chen',
    contactEmail: 'maya.chen@findly.demo',
    contactPhone: '+1 (555) 901-4421',
    userId: 'user-maya',
    status: 'recovered',
    imageUrl: svgThumb(
      '#0B1120',
      '#1D4ED8',
      '#60A5FA',
      'Navy Hydro Flask 32oz (Recovered)',
      '<rect x="-22" y="-36" width="44" height="82" rx="12" fill="none" stroke="#DBEAFE" stroke-width="5"/><rect x="-14" y="-52" width="28" height="16" rx="4" fill="#60A5FA"/>'
    ),
    privateQuestion: 'Name two stickers on the bottle and describe the base.',
    privateAnswer: 'NASA and Python stickers with black silicone boot',
    createdAt: '2026-12-06T12:15:00Z',
  },
  {
    id: 'rep-found-204',
    type: 'found',
    title: 'Dark Blue Insulated Bottle with Tech Stickers',
    category: 'Bottles & Gear',
    description:
      'Collected a dark blue metal bottle with black rubber bottom sleeve left on the front row desk.',
    date: '2026-12-06',
    time: '11:30',
    location: 'Engineering Hall — Room 204',
    distinguishingFeatures:
      'Space/NASA decal and coding sticker on side, minor ding near cap.',
    colorTags: ['blue', 'navy', 'black'],
    contactName: 'Sarah Kim (Admin)',
    contactEmail: 'admin@findly.demo',
    contactPhone: '+1 (555) 800-0100',
    userId: 'user-admin',
    status: 'recovered',
    imageUrl: svgThumb(
      '#0F172A',
      '#1E40AF',
      '#93C5FD',
      'Blue Insulated Bottle (Recovered)',
      '<rect x="-22" y="-36" width="44" height="82" rx="12" fill="none" stroke="#EFF6FF" stroke-width="5"/><rect x="-14" y="-52" width="28" height="16" rx="4" fill="#93C5FD"/>'
    ),
    privateQuestion: 'Which stickers are on the bottle?',
    privateAnswer: 'NASA sticker and Python sticker with black rubber boot',
    createdAt: '2026-12-06T11:45:00Z',
  },
  {
    id: 'rep-lost-105',
    type: 'lost',
    title: 'Silver Keychain with Tile Tracker & Brass Keys',
    category: 'Keys & Cards',
    description:
      'Lost a set of three keys on a matte silver carabiner near the Central Quad pathway.',
    date: '2026-12-09',
    time: '09:15',
    location: 'Central Quad / Lawn',
    distinguishingFeatures:
      'Square white Tile Mate tracker attached, one brass apartment key and two silver mailbox keys.',
    colorTags: ['silver', 'white', 'brass'],
    contactName: 'Alex Rivera',
    contactEmail: 'alex.rivera@findly.demo',
    contactPhone: '+1 (555) 234-8910',
    userId: 'user-alex',
    status: 'active',
    imageUrl: svgThumb(
      '#0B1120',
      '#334155',
      '#C084FC',
      'Keychain & Tile Tracker (Lost)',
      '<circle cx="-16" cy="-8" r="22" fill="none" stroke="#E2E8F0" stroke-width="5"/><line x1="6" y1="-8" x2="46" y2="-8" stroke="#E2E8F0" stroke-width="5" stroke-linecap="round"/><line x1="34" y1="-8" x2="34" y2="8" stroke="#E2E8F0" stroke-width="5"/>'
    ),
    privateQuestion: 'What smart tracker brand/color is attached and how many keys are on the ring?',
    privateAnswer: 'white Tile Mate tracker and 3 keys (1 brass, 2 silver)',
    createdAt: '2026-12-09T10:00:00Z',
  },
];

export const SAMPLE_VERIFICATIONS = [
  {
    id: 'ver-demo-1',
    matchId: 'rep-lost-104__rep-found-204',
    lostReportId: 'rep-lost-104',
    foundReportId: 'rep-found-204',
    claimantId: 'user-maya',
    claimantName: 'Maya Chen',
    answers: [
      {
        question: 'Which stickers are on the bottle?',
        claimantAnswer: 'It has a NASA sticker, a Python sticker, and a black silicone boot on the bottom.',
      },
    ],
    aiConfidence: 96,
    aiSummary: 'Claimant accurately identified undisclosed stickers (NASA, Python) and base accessory (black silicone boot).',
    status: 'verified',
    reviewedBy: 'Sarah Kim (Admin)',
    createdAt: '2026-12-06T13:10:00Z',
    updatedAt: '2026-12-06T14:05:00Z',
  },
];

export const SAMPLE_NOTIFICATIONS = [
  {
    id: 'notif-1',
    userId: 'user-alex',
    type: 'match',
    title: 'High-Confidence AI Match (89%)',
    message:
      'Matching Agent linked your lost "Space Black MacBook Pro 14"" with a found laptop at Main Library — Quiet Study Wing.',
    relatedMatchId: 'rep-lost-101__rep-found-201',
    read: false,
    createdAt: '2026-12-08T17:32:00Z',
  },
  {
    id: 'notif-2',
    userId: 'user-alex',
    type: 'match',
    title: 'Strong Match Found (93%)',
    message:
      'A Brown Leather Bifold Wallet found at Student Union Cafeteria closely matches your lost Caramel Leather Wallet.',
    relatedMatchId: 'rep-lost-102__rep-found-202',
    read: false,
    createdAt: '2026-12-09T13:38:00Z',
  },
  {
    id: 'notif-3',
    userId: 'user-maya',
    type: 'recovery',
    title: 'Item Recovered & Returned',
    message:
      'Ownership verified for Navy Hydro Flask 32oz Water Bottle. Status updated to Recovered.',
    relatedMatchId: 'rep-lost-104__rep-found-204',
    read: true,
    createdAt: '2026-12-06T14:06:00Z',
  },
  {
    id: 'notif-4',
    userId: 'user-jordan',
    type: 'verification',
    title: 'Verification Ready for Sony WH-1000XM5',
    message:
      'Matching Agent detected a 91% match at North Campus Transit Hub. Request ownership verification to claim.',
    relatedMatchId: 'rep-lost-103__rep-found-203',
    read: false,
    createdAt: '2026-12-07T19:12:00Z',
  },
];

export const INITIAL_AGENT_LOGS = [
  {
    id: 'log-1',
    agent: 'Report Analysis Agent',
    status: 'completed',
    message: 'Normalized metadata & extracted 14 feature tokens for "Brown Leather Bifold Wallet" (rep-found-202).',
    timestamp: '2026-12-09T13:35:05Z',
  },
  {
    id: 'log-2',
    agent: 'Matching Agent',
    status: 'completed',
    message: 'Ranked candidate match rep-lost-102 ↔ rep-found-202 at 93% (Category + Location + Feature overlap).',
    timestamp: '2026-12-09T13:36:12Z',
  },
  {
    id: 'log-3',
    agent: 'Notification Agent',
    status: 'completed',
    message: 'Dispatched high-priority match alert to Alex Rivera for Caramel Leather Bifold Wallet.',
    timestamp: '2026-12-09T13:38:00Z',
  },
  {
    id: 'log-4',
    agent: 'Ownership Verification Agent',
    status: 'completed',
    message: 'Verified Maya Chen ownership claim for Navy Hydro Flask 32oz (96% private detail match).',
    timestamp: '2026-12-06T14:05:00Z',
  },
];
