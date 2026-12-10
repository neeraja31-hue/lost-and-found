import React, { useState, useMemo } from 'react';
import { Search, MapPin, Calendar, Tag, X, GitCompareArrows, PackageOpen } from 'lucide-react';
import { CATEGORIES } from '../data/sampleData';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/ui/Badge';

export default function BrowseItemsPage() {
  const { reports, matches, navigate } = useApp();
  const [tab, setTab] = useState('all'); // all | lost | found
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [inspectItem, setInspectItem] = useState(null);

  const uniqueLocations = useMemo(() => {
    const locs = [...new Set(reports.map((r) => r.location).filter(Boolean))];
    return locs.sort();
  }, [reports]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reports.filter((r) => {
      if (tab !== 'all' && r.type !== tab) return false;
      if (category !== 'all' && r.category !== category) return false;
      if (locationFilter !== 'all' && r.location !== locationFilter) return false;
      if (q) {
        const hay = `${r.title} ${r.description} ${r.distinguishingFeatures} ${r.location} ${r.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [reports, tab, category, locationFilter, query]);

  const getMatchesForReport = (reportId) =>
    matches.filter((m) => m.lostReportId === reportId || m.foundReportId === reportId);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">Browse Lost &amp; Found Registry</h1>
          <p className="text-sm text-slate-600 mt-1">
            Search across {reports.length} active and recovered reports. Private verification answers remain protected.
          </p>
        </div>

        {/* Tabs */}
        <div className="inline-flex bg-white border border-slate-200 p-1 rounded-xl shadow-sm self-start">
          {[
            { id: 'all', label: `All (${reports.length})` },
            { id: 'lost', label: `Lost (${reports.filter((r) => r.type === 'lost').length})` },
            { id: 'found', label: `Found (${reports.filter((r) => r.type === 'found').length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                tab === t.id ? 'bg-navy-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by item name, brand, sticker, description..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-4 flex gap-2">
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            <option value="all">All Locations</option>
            {uniqueLocations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          {(query || category !== 'all' || locationFilter !== 'all' || tab !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
                setLocationFilter('all');
                setTab('all');
              }}
              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 shrink-0"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
          <PackageOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-slate-900">No items match your filters</h3>
          <p className="text-xs text-slate-500 mt-1">Try broadening your search terms or clearing location filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((item) => {
            const itemMatches = getMatchesForReport(item.id);
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-violet-200 transition overflow-hidden flex flex-col"
              >
                <div className="relative h-44 bg-slate-100 overflow-hidden">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-900 to-navy-800 text-slate-400 text-xs">
                      No photo attached
                    </div>
                  )}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <StatusBadge status={item.type} />
                  </div>
                  <div className="absolute top-3 right-3">
                    <StatusBadge status={item.status} />
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-violet-600 mb-1">
                      <Tag className="w-3 h-3" />
                      {item.category}
                    </div>
                    <h3 className="font-bold text-slate-900 text-base leading-snug">{item.title}</h3>
                    <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">{item.description}</p>

                    <div className="mt-3 space-y-1 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{item.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>
                          {item.date} · {item.time}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setInspectItem(item)}
                      className="text-xs font-semibold text-slate-700 hover:text-navy-950"
                    >
                      View Details
                    </button>

                    {itemMatches.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => navigate('match-details', { matchId: itemMatches[0].id })}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-bold border border-violet-200 transition"
                      >
                        <GitCompareArrows className="w-3.5 h-3.5" />
                        {itemMatches[0].score}% AI Match
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-400">Monitoring matches</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Item Detail Modal (never reveals privateAnswer) */}
      {inspectItem && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200 animate-slide-up">
            <div className="relative h-56 bg-slate-100">
              {inspectItem.imageUrl ? (
                <img src={inspectItem.imageUrl} alt={inspectItem.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-900 to-navy-800 text-slate-300 text-xs font-semibold">
                  No photo attached to this report
                </div>
              )}
              <button
                type="button"
                onClick={() => setInspectItem(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-navy-950/80 text-white hover:bg-navy-950"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={inspectItem.type} />
                <StatusBadge status={inspectItem.status} />
                <span className="text-xs font-semibold text-violet-600">{inspectItem.category}</span>
              </div>
              <h2 className="text-xl font-extrabold text-navy-950">{inspectItem.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{inspectItem.description}</p>

              {inspectItem.distinguishingFeatures && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                  <strong className="block text-slate-900 mb-0.5">Public Distinguishing Features</strong>
                  {inspectItem.distinguishingFeatures}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 text-xs text-slate-600">
                <div>
                  <span className="text-slate-400 block">Location</span>
                  <strong className="text-slate-900">{inspectItem.location}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Date &amp; Time</span>
                  <strong className="text-slate-900">
                    {inspectItem.date} at {inspectItem.time}
                  </strong>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Reported by <strong>{inspectItem.contactName || 'FINDLY Member'}</strong>
                </span>
                {getMatchesForReport(inspectItem.id).length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const top = getMatchesForReport(inspectItem.id)[0];
                      setInspectItem(null);
                      navigate('match-details', { matchId: top.id });
                    }}
                    className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold"
                  >
                    Open AI Match Details
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
