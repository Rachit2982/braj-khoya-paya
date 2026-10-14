import React, { useState } from 'react';
import {
  Incident,
  Sighting,
  ItemReport,
  Language,
} from '../types';
import {
  UserPlus,
  Eye,
  Briefcase,
  Gift,
  AlertTriangle,
  Clock,
  MapPin,
  ChevronRight,
  Shield,
  Search,
  ExternalLink,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { getTranslation } from '../i18n/translations';
import { BrajMapViewer } from './BrajMapViewer';

interface HomeDashboardProps {
  incidents: Incident[];
  sightings: Sighting[];
  items: ItemReport[];
  currentLang: Language;
  onOpenReportMissing: () => void;
  onOpenReportSighting: (prefillIncidentId?: string) => void;
  onOpenReportLostItem: () => void;
  onOpenReportFoundItem: () => void;
  onSelectIncident: (incidentId: string) => void;
  onSelectSighting: (sightingId: string) => void;
  onViewAllMatches: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  incidents,
  sightings,
  items,
  currentLang,
  onOpenReportMissing,
  onOpenReportSighting,
  onOpenReportLostItem,
  onOpenReportFoundItem,
  onSelectIncident,
  onSelectSighting,
  onViewAllMatches,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(currentLang, key);
  const [selectedTown, setSelectedTown] = useState<string>('all');

  // Filtered incidents by town
  const activeIncidents = incidents.filter((i) => {
    if (i.status === 'closed' || i.status === 'reunited') return false;
    if (selectedTown !== 'all' && i.lastSeenLocation.town !== selectedTown) return false;
    return true;
  });

  const recentSightings = sightings.slice(0, 4);

  // Aggregated metrics
  const totalCount = incidents.length;
  const searchingCount = incidents.filter((i) => i.status === 'searching' || i.status === 'possible_match').length;
  const reunitedCount = incidents.filter((i) => i.status === 'reunited' || i.status === 'found').length;
  const sightingsCount = sightings.length;

  return (
    <div className="space-y-8 pb-12">
      {/* Sacred Braj Welcome & Emergency Awareness Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#2c2014] via-[#3a2818] to-[#1e1b4b] text-white rounded-xl p-5 sm:p-7 shadow-sm border border-amber-900/30">
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1">
            <span>{t('regionTag')}</span>
            <span aria-hidden="true">·</span>
            <span>Vrindavan · Mathura · Govardhan · Barsana</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight text-amber-50">
            {t('appTitle')}
          </h1>
          <p className="mt-2 text-sm text-amber-100/90 leading-relaxed max-w-2xl">
            {t('tagline')}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-amber-200/80">
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>UP Police Integrated Safety Network</span>
            </div>
            <span aria-hidden="true">·</span>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Multi-Signal Verification & Privacy Safeguards</span>
            </div>
          </div>
        </div>

        {/* Subtle decorative motif */}
        <div className="absolute right-4 -bottom-6 text-9xl text-amber-500/10 font-serif select-none pointer-events-none hidden sm:block">
          राधे
        </div>
      </div>

      {/* 4 Prominent Hero Actions */}
      <section aria-label="Primary Reporting Actions">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Action 1: Report Missing Person */}
          <button
            onClick={onOpenReportMissing}
            className="flex flex-col text-left p-4 rounded-lg bg-[#fffdf9] border-2 border-orange-200 hover:border-orange-500 hover:shadow-md transition-all group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center mb-3 group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <UserPlus className="w-5 h-5" />
            </div>
            <h2 className="text-sm font-bold text-slate-900 group-hover:text-orange-700 transition-colors">
              {t('actionReportMissing')}
            </h2>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              {t('actionReportMissingSub')}
            </p>
            <span className="mt-3 text-xs font-semibold text-orange-600 flex items-center gap-1">
              Start Report <ChevronRight className="w-3 h-3" />
            </span>
          </button>

          {/* Action 2: Report Found Person / Sighting */}
          <button
            onClick={() => onOpenReportSighting()}
            className="flex flex-col text-left p-4 rounded-lg bg-[#fffdf9] border-2 border-amber-200 hover:border-amber-500 hover:shadow-md transition-all group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center mb-3 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Eye className="w-5 h-5" />
            </div>
            <h2 className="text-sm font-bold text-slate-900 group-hover:text-amber-800 transition-colors">
              {t('actionReportSighting')}
            </h2>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              {t('actionReportSightingSub')}
            </p>
            <span className="mt-3 text-xs font-semibold text-amber-700 flex items-center gap-1">
              Log Sighting <ChevronRight className="w-3 h-3" />
            </span>
          </button>

          {/* Action 3: Report Lost Item */}
          <button
            onClick={onOpenReportLostItem}
            className="flex flex-col text-left p-4 rounded-lg bg-[#fffdf9] border border-slate-200 hover:border-slate-400 hover:shadow-md transition-all group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center mb-3 group-hover:bg-slate-700 group-hover:text-white transition-colors">
              <Briefcase className="w-5 h-5" />
            </div>
            <h2 className="text-sm font-bold text-slate-900 group-hover:text-slate-800 transition-colors">
              {t('actionReportLostItem')}
            </h2>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              {t('actionReportLostItemSub')}
            </p>
            <span className="mt-3 text-xs font-semibold text-slate-700 flex items-center gap-1">
              File Lost Item <ChevronRight className="w-3 h-3" />
            </span>
          </button>

          {/* Action 4: Report Found Item */}
          <button
            onClick={onOpenReportFoundItem}
            className="flex flex-col text-left p-4 rounded-lg bg-[#fffdf9] border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Gift className="w-5 h-5" />
            </div>
            <h2 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
              {t('actionReportFoundItem')}
            </h2>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              {t('actionReportFoundItemSub')}
            </p>
            <span className="mt-3 text-xs font-semibold text-emerald-700 flex items-center gap-1">
              Record Found <ChevronRight className="w-3 h-3" />
            </span>
          </button>
        </div>
      </section>

      {/* Operational Metrics (Clean Text Metadata, Anti-Slop Zero-Pills) */}
      <section className="bg-white border border-[#e8dfcf] rounded-lg p-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 text-center">
          <div className="pt-2 sm:pt-0">
            <span className="text-2xl font-bold text-slate-900 font-serif">{totalCount}</span>
            <div className="text-xs text-slate-500 mt-0.5">{t('totalIncidents')}</div>
          </div>
          <div className="pt-2 sm:pt-0">
            <span className="text-2xl font-bold text-orange-600 font-serif">{searchingCount}</span>
            <div className="text-xs text-slate-500 mt-0.5">{t('activeSearches')}</div>
          </div>
          <div className="pt-2 sm:pt-0">
            <span className="text-2xl font-bold text-emerald-700 font-serif">{reunitedCount}</span>
            <div className="text-xs text-slate-500 mt-0.5">{t('reunitedCases')}</div>
          </div>
          <div className="pt-2 sm:pt-0">
            <span className="text-2xl font-bold text-indigo-900 font-serif">{sightingsCount}</span>
            <div className="text-xs text-slate-500 mt-0.5">{t('sightingsRecorded')}</div>
          </div>
        </div>
      </section>

      {/* Interactive Braj Holy Shrines & Sighting Map */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {currentLang === 'hi' ? 'ब्रज तीर्थ अवलोकन मानचित्र' : 'Braj Shrines & Sighting Map'}
            </h2>
            <p className="text-xs text-slate-500">
              {t('historicalSightingNote')}
            </p>
          </div>
          <button
            onClick={onViewAllMatches}
            className="text-xs font-semibold text-orange-700 hover:text-orange-900 flex items-center gap-1 cursor-pointer"
          >
            <span>Candidate Matches</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>

        <BrajMapViewer
          sightingPoints={sightings.map((s) => ({
            location: s.observationLocation,
            presence: s.currentlyPresent,
            timestamp: s.observationDateTime,
            label: s.visibleClothing.slice(0, 15),
          }))}
        />
      </section>

      {/* Urgent Active Cases & Pilgrims Feed */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {currentLang === 'hi' ? 'सक्रिय खोज एवं सूचनाएं (Active Cases)' : 'Urgent Active Missing Persons'}
            </h2>
            <p className="text-xs text-slate-500">
              Cases currently being searched in Vrindavan, Mathura and Govardhan
            </p>
          </div>

          {/* Segmented Filter Control */}
          <div className="flex items-center gap-1 p-1 bg-[#f4eee2] rounded-lg border border-[#e2d8c3] overflow-x-auto text-xs">
            {['all', 'Vrindavan', 'Mathura', 'Govardhan', 'Barsana'].map((town) => (
              <button
                key={town}
                onClick={() => setSelectedTown(town)}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedTown === town
                    ? 'bg-white text-orange-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {town === 'all' ? (currentLang === 'hi' ? 'सम्पूर्ण ब्रज' : 'All Braj') : town}
              </button>
            ))}
          </div>
        </div>

        {activeIncidents.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-lg border border-slate-200">
            <p className="text-xs text-slate-500">No active reports found for this filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeIncidents.map((incident) => {
              const linkedSightingsCount = incident.linkedSightingIds.length;
              return (
                <div
                  key={incident.id}
                  className="bg-white rounded-lg border border-slate-200/90 shadow-2xs hover:border-orange-300 transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div className="p-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <img
                        src={incident.photoUrl}
                        alt={incident.name}
                        className="w-16 h-16 rounded-md object-cover border border-slate-200 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        {/* Clean unboxed metadata with typographic separators */}
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                          <span className="font-mono text-slate-700">{incident.id}</span>
                          <span aria-hidden="true">·</span>
                          <span className="capitalize">{incident.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>Age ~{incident.approxAge}</span>
                        </div>

                        <h3 className="text-sm font-bold text-slate-900 truncate mt-0.5">
                          {incident.name}
                        </h3>

                        <div className="flex items-center gap-1 text-xs text-slate-600 mt-1">
                          <MapPin className="w-3 h-3 text-orange-600 shrink-0" />
                          <span className="truncate">{incident.lastSeenLocation.landmarkName}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-xs text-slate-600 line-clamp-2 bg-[#fdfbf7] p-2 rounded border border-[#f0e7d7]">
                      <span className="font-semibold text-slate-700">Attire:</span> {incident.clothing}
                    </div>

                    {/* Sighting Link info */}
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>Last seen: {new Date(incident.lastSeenDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </span>
                      <span>{linkedSightingsCount} linked sighting{linkedSightingsCount === 1 ? '' : 's'}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-[#faf7f0] border-t border-[#f0e7d7] flex items-center justify-between gap-2">
                    <button
                      onClick={() => onSelectIncident(incident.id)}
                      className="text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer"
                    >
                      {currentLang === 'hi' ? 'समयरेखा देखें (Timeline)' : 'View Timeline'}
                    </button>
                    <button
                      onClick={() => onOpenReportSighting(incident.id)}
                      className="px-3 py-1.5 text-xs font-medium rounded-md bg-orange-600 hover:bg-orange-700 text-white shadow-2xs transition-colors cursor-pointer"
                    >
                      {currentLang === 'hi' ? 'देखे जाने की सूचना दें' : 'Report Sighting'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Recent Sighting Observations Strip */}
      <section className="bg-[#fffdf9] border border-[#e8dfcf] rounded-lg p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">
            {currentLang === 'hi' ? 'हालिया दर्ज अवलोकन (Recent Sightings)' : 'Recent Sighting Observations'}
          </h2>
          <span className="text-[11px] text-slate-500">Chronological submissions from citizens & temple staff</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {recentSightings.map((st) => (
            <div
              key={st.id}
              onClick={() => onSelectSighting(st.id)}
              className="p-3 bg-white border border-slate-200 rounded-md hover:border-amber-400 cursor-pointer transition-all space-y-1.5 text-xs"
            >
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span className="font-mono text-slate-700">{st.id}</span>
                <span className={st.currentlyPresent === 'yes' ? 'text-emerald-700 font-semibold' : 'text-amber-700 font-semibold'}>
                  {st.currentlyPresent === 'yes' ? 'Present' : 'Left spot'}
                </span>
              </div>
              <p className="font-medium text-slate-800 line-clamp-1">{st.observationLocation.landmarkName}</p>
              <p className="text-slate-500 text-[11px] line-clamp-2">{st.visibleClothing}</p>
              <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-100 flex items-center justify-between">
                <span>Observed: {new Date(st.observationDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                <span className="text-orange-600 font-medium">Details →</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
