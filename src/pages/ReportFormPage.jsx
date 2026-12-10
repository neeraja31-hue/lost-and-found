import React, { useState } from 'react';
import {
  Upload,
  X,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Lock,
  Loader2,
  ArrowRight,
  Image as ImageIcon,
} from 'lucide-react';
import { CATEGORIES, LOCATIONS } from '../data/sampleData';
import { processUploadedImageLocally } from '../services/aiEngine';
import { useApp } from '../context/AppContext';
import { ScorePill } from '../components/ui/Badge';

export default function ReportFormPage({ reportType = 'lost' }) {
  const { addReport, currentUser, navigate } = useApp();
  const isLost = reportType === 'lost';

  const [form, setForm] = useState({
    title: '',
    category: CATEGORIES[0],
    description: '',
    date: new Date().toISOString().slice(0, 10),
    time: '12:00',
    location: LOCATIONS[0],
    distinguishingFeatures: '',
    contactName: currentUser?.name || '',
    contactEmail: currentUser?.email || '',
    contactPhone: '',
    privateQuestion: '',
    privateAnswer: '',
  });

  const [imagePreview, setImagePreview] = useState('');
  const [detectedColors, setDetectedColors] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState(null);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      setError('Please upload a PNG, JPG, WebP, or GIF image.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setError('Image size must be under 4 MB for local browser storage.');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result;
      const { optimizedUrl, colors } = await processUploadedImageLocally(dataUrl);
      setImagePreview(optimizedUrl || dataUrl);
      setDetectedColors(colors);
    };
    reader.readAsDataURL(file);
  };

  const handleQuickFillDemo = () => {
    const sampleSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320"><rect width="480" height="320" fill="#0F172A" rx="20"/><circle cx="240" cy="145" r="56" fill="#7C3AED" opacity="0.25"/><rect x="190" y="95" width="100" height="100" rx="18" fill="none" stroke="#E2E8F0" stroke-width="5"/><text x="240" y="255" text-anchor="middle" fill="#F8FAFC" font-family="sans-serif" font-size="18" font-weight="700">${isLost ? 'AirPods Pro Case (Demo)' : 'Found White Earbuds (Demo)'}</text></svg>`;
    const demoImage = `data:image/svg+xml;utf8,${encodeURIComponent(sampleSvg)}`;
    setForm({
      title: isLost ? 'Apple AirPods Pro 2nd Gen in Navy Case' : 'White Wireless Earbuds in Dark Blue Silicone Case',
      category: 'Electronics',
      description: isLost
        ? 'Misplaced my AirPods Pro charging case wrapped in a dark navy matte silicone cover near the study booths.'
        : 'Found white wireless earbuds inside a dark blue silicone case beside the north study desk.',
      date: new Date().toISOString().slice(0, 10),
      time: isLost ? '14:15' : '14:40',
      location: 'Main Library — 2nd Floor',
      distinguishingFeatures: 'Tiny silver carabiner clip, faint initials M.K. scratched inside lid.',
      contactName: currentUser?.name || 'Hackathon Presenter',
      contactEmail: currentUser?.email || 'presenter@findly.demo',
      contactPhone: '+1 (555) 310-8820',
      privateQuestion: 'What two initials are engraved or scratched inside the charging lid?',
      privateAnswer: 'M.K. inside the lid with silver carabiner',
    });
    setImagePreview(demoImage);
    setDetectedColors(['navy', 'blue', 'white']);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.title.trim() || !form.description.trim() || !form.location.trim() || !form.contactEmail.trim()) {
      setError('Please fill in item name, description, location, and contact email.');
      return;
    }
    if (!emailPattern.test(form.contactEmail.trim())) {
      setError('Please enter a valid contact email address.');
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 450));
    const result = await addReport({
      type: reportType,
      ...form,
      imageUrl: imagePreview,
      detectedColors,
    });
    setSubmitting(false);
    setSubmittedResult(result);
  };

  const resetForm = () => {
    setForm({
      title: '',
      category: CATEGORIES[0],
      description: '',
      date: new Date().toISOString().slice(0, 10),
      time: '12:00',
      location: LOCATIONS[0],
      distinguishingFeatures: '',
      contactName: currentUser?.name || '',
      contactEmail: currentUser?.email || '',
      contactPhone: '',
      privateQuestion: '',
      privateAnswer: '',
    });
    setImagePreview('');
    setDetectedColors([]);
    setSubmittedResult(null);
  };

  if (submittedResult) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-sm p-8 text-center animate-fade-in">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-extrabold text-navy-950 mt-4">
          {isLost ? 'Lost Item Report Published' : 'Found Item Report Published'}
        </h2>
        <p className="text-sm text-slate-600 mt-2">
          Report Analysis Agent and Matching Agent scanned <strong>{submittedResult.report.title}</strong> against all registry entries.
        </p>

        {submittedResult.matches.length > 0 ? (
          <div className="mt-6 text-left space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-violet-600">
              Immediate AI Matches Found ({submittedResult.matches.length})
            </div>
            {submittedResult.matches.slice(0, 3).map((m) => {
              const other = isLost ? m.foundReport : m.lostReport;
              return (
                <div
                  key={m.id}
                  className="p-4 rounded-2xl bg-violet-50/70 border border-violet-200 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900 text-sm truncate">{other.title}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{other.location} · {other.date}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <ScorePill score={m.score} />
                    <button
                      type="button"
                      onClick={() => navigate('match-details', { matchId: m.id })}
                      className="px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold"
                    >
                      Inspect
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
            No immediate counterpart exceeded the 38% similarity threshold. Our Notification Agent will alert you automatically when a matching report arrives.
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('browse')}
            className="px-5 py-2.5 rounded-xl bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800 transition"
          >
            View in Browse Registry
          </button>
          <button
            type="button"
            onClick={resetForm}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition"
          >
            Submit Another Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border mb-2 ${
              isLost
                ? 'bg-rose-50 text-rose-700 border-rose-200'
                : 'bg-teal-50 text-teal-700 border-teal-200'
            }`}
          >
            {isLost ? 'Lost Item Intake' : 'Found Item Intake'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
            {isLost ? 'Report a Lost Belonging' : 'Report a Found Item'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {isLost
              ? 'Provide accurate details and a photo so AI agents can match it against found items.'
              : 'Help return an item safely. Add a private verification question to prevent false claims.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start sm:self-center">
          <button
            type="button"
            onClick={handleQuickFillDemo}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-50 hover:bg-violet-100 border border-violet-200 text-violet-700 text-xs font-semibold transition"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Quick-Fill Demo Sample
          </button>
          <button
            type="button"
            onClick={() => navigate(isLost ? 'report-found' : 'report-lost')}
            className="text-xs font-semibold text-violet-600 hover:text-violet-700"
          >
            Switch to {isLost ? 'Report Found Item' : 'Report Lost Item'} →
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 text-xs font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Item Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder={isLost ? 'e.g., Space Black MacBook Pro 14"' : 'e.g., Dark Grey Laptop in Sleeve'}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Category</label>
            <select
              value={form.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-500"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Description <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={3}
            required
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Describe color, brand, case, size, and context..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              {isLost ? 'Date Lost' : 'Date Found'}
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => handleChange('date', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Approximate Time</label>
            <input
              type="time"
              value={form.time}
              onChange={(e) => handleChange('time', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Location <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              list="findly-locations"
              required
              value={form.location}
              onChange={(e) => handleChange('location', e.target.value)}
              placeholder="Building, floor, or landmark"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            <datalist id="findly-locations">
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc} />
              ))}
            </datalist>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Distinguishing Features</label>
          <input
            type="text"
            value={form.distinguishingFeatures}
            onChange={(e) => handleChange('distinguishingFeatures', e.target.value)}
            placeholder="Scratches, engravings, case accessories, tags..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        {/* Image Upload with Preview */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Item Photo (Optional)</label>
          {!imagePreview ? (
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-violet-400 rounded-2xl p-6 cursor-pointer bg-slate-50/70 hover:bg-violet-50/30 transition">
              <Upload className="w-6 h-6 text-violet-600 mb-2" />
              <span className="text-xs font-semibold text-slate-700">Click to upload an image</span>
              <span className="text-[11px] text-slate-500 mt-0.5">PNG, JPG, WebP up to 4MB · Local color cue extraction included</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          ) : (
            <div className="flex flex-col sm:flex-row items-start gap-4 p-4 rounded-2xl border border-slate-200 bg-slate-50">
              <img
                src={imagePreview}
                alt="Uploaded item preview"
                className="w-40 h-28 object-cover rounded-xl border border-slate-200 bg-white"
              />
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                  <ImageIcon className="w-4 h-4 text-violet-600" />
                  Image Preview Ready
                </div>
                <p className="text-xs text-slate-500">
                  {detectedColors.length > 0
                    ? `Demo AI extracted local color cues: ${detectedColors.join(', ')}`
                    : 'Image stored locally for card preview and visual comparison.'}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:text-violet-800 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" /> Replace Photo
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setImagePreview('');
                      setDetectedColors([]);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700"
                  >
                    <X className="w-3.5 h-3.5" /> Remove Image
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Private Verification Guard */}
        <div className="rounded-2xl bg-violet-50/70 border border-violet-200 p-5 space-y-4">
          <div className="flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-violet-700 mt-0.5 shrink-0" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-violet-900">
                Private Ownership Verification (Never Shown Publicly)
              </h3>
              <p className="text-xs text-violet-800/80 mt-0.5">
                {isLost
                  ? 'Add a secret detail only you know (stickers, lockscreen, contents) to speed up verification.'
                  : 'Ask a private question about an undisclosed sticker, serial tail, or interior content. Claimants never see the answer.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Verification Question</label>
              <input
                type="text"
                value={form.privateQuestion}
                onChange={(e) => handleChange('privateQuestion', e.target.value)}
                placeholder="e.g., What sticker is on the underside or inside pocket?"
                className="w-full px-3.5 py-2 rounded-xl border border-violet-200 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Private Expected Answer <span className="text-violet-700">(Hidden)</span>
              </label>
              <input
                type="text"
                value={form.privateAnswer}
                onChange={(e) => handleChange('privateAnswer', e.target.value)}
                placeholder="e.g., Blue microfiber cloth + mountain decal"
                className="w-full px-3.5 py-2 rounded-xl border border-violet-200 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
          </div>
        </div>

        {/* Contact Details */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Contact Name</label>
            <input
              type="text"
              value={form.contactName}
              onChange={(e) => handleChange('contactName', e.target.value)}
              placeholder="Your name"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Contact Email <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              required
              value={form.contactEmail}
              onChange={(e) => handleChange('contactEmail', e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Phone (Optional)</label>
            <input
              type="tel"
              value={form.contactPhone}
              onChange={(e) => handleChange('contactPhone', e.target.value)}
              placeholder="+1 (555) 000-0000"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 text-white text-xs font-semibold shadow-md shadow-violet-600/25 disabled:opacity-60 transition"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing &amp; Matching...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Submit &amp; Run AI Matching
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
