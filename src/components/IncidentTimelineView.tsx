import React from 'react';
import {
  Incident,
  Sighting,
  TimelineEvent,
  Language,
} from '../types';
import {
  Clock,
  MapPin,
  Shield,
  ArrowLeft,
  UserCheck,
  AlertCircle,
  Eye,
  CheckCircle2,
  Share2,
  Calendar,
} from 'lucide-react';
import { getTranslation } from '../i18n/translations';
import { BrajMapViewer } from './BrajMapViewer';

interface IncidentTimelineViewProps {
  incident: Incident;
  timelineEvents: TimelineEvent[];
  linkedSightings: Sighting[];
  currentLang: Language;
  onBack: () => void;
  onOpenReportSighting: (incidentId: string) => void;
  onUpdatePresence: (sightingId: string) => void;
}

export const IncidentTimelineView: React.FC<IncidentTimelineViewProps> = ({
  incident,
  timelineEvents,
  linkedSightings,
  currentLang,
  onBack,
  onOpenReportSighting,
  onUpdatePresence,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(currentLang, key);

  // Determine last confirmed observation
  const lastSighting = linkedSightings[linkedSightings.length - 1];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Bar with Back Navigation & Incident Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-2xs">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
            aria-label="Back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
              <span className="font-mono text-slate-700">Case #{incident.id}</span>
              <span aria-hidden="true">·</span>
              <span className="capitalize">{incident.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-orange-700 uppercase">
                {incident.status.replace('_', ' ')}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-serif text-slate-900 mt-0.5">
              {incident.name} — {t('chronologicalTimeline')}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onOpenReportSighting(incident.id)}
            className="px-4 py-2 text-xs font-semibold rounded-md bg-orange-600 hover:bg-orange-700 text-white shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Add Sighting to Case</span>
          </button>
        </div>
      </div>

      {/* Incident Summary Card & Status Note */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Left 2 Cols: Details & Sighting Map */}
        <div className="md:col-span-2 space-y-4">
          <div className="bg-[#fffdfa] border border-[#e8dfcf] rounded-xl p-5 shadow-2xs space-y-4">
            <div className="flex items-start gap-4">
              <img
                src={incident.photoUrl}
                alt={incident.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg object-cover border border-slate-300 shrink-0"
              />
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-slate-900">{incident.name}</h2>
                  <span className="text-xs text-slate-500 font-mono">Age: ~{incident.approxAge}</span>
                </div>

                <p className="text-xs text-slate-700">
                  <span className="font-semibold text-slate-800">Clothing:</span> {incident.clothing}
                </p>

                {incident.distinguishingFeatures && (
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-700">Features:</span> {incident.distinguishingFeatures}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-orange-600" />
                    <span>Origin: {incident.lastSeenLocation.landmarkName}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Last Seen: {new Date(incident.lastSeenDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Preserved Observation Point Warning */}
            <div className="p-3 bg-amber-50/80 border border-amber-200/80 rounded-lg text-xs text-amber-900 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold">Preserved Observation Notice: </span>
                {t('historicalSightingNote')} When a person moves or leaves a location, their last confirmed sighting spot is preserved with exact timestamps without fabricating live tracking.
              </div>
            </div>
          </div>

          {/* Sighting Map for this Incident */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide mb-3">
              Recorded Sighting Path Across Braj Shrines
            </h3>
            <BrajMapViewer
              activeLandmark={incident.lastSeenLocation}
              sightingPoints={[
                {
                  location: incident.lastSeenLocation,
                  presence: 'unknown',
                  timestamp: incident.lastSeenDateTime,
                  label: 'Last Seen Origin',
                },
                ...linkedSightings.map((st) => ({
                  location: st.observationLocation,
                  presence: st.currentlyPresent,
                  timestamp: st.observationDateTime,
                  label: st.observationLocation.landmarkName.split(' ')[0],
                })),
              ]}
            />
          </div>
        </div>

        {/* Right Col: Last Confirmed Presence Box & Linked Sightings */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
              {t('lastConfirmedPresence')}
            </h3>

            {lastSighting ? (
              <div className="space-y-2 p-3 bg-[#fdfbf7] rounded-lg border border-[#e8dfcf] text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-slate-600">Sighting #{lastSighting.id}</span>
                  <span className={`font-semibold ${lastSighting.currentlyPresent === 'yes' ? 'text-emerald-700' : 'text-amber-700'}`}>
                    {lastSighting.currentlyPresent === 'yes' ? 'Present At Location' : 'Person Left Spot'}
                  </span>
                </div>
                <p className="font-bold text-slate-900">{lastSighting.observationLocation.landmarkName}</p>
                <p className="text-slate-600 text-[11px]">{lastSighting.visibleClothing}</p>
                {lastSighting.lastObservedDirection && (
                  <p className="text-amber-900 text-[11px] bg-amber-50 p-1.5 rounded border border-amber-200">
                    <span className="font-medium">Direction:</span> {lastSighting.lastObservedDirection}
                  </p>
                )}
                <div className="pt-1 text-[11px] text-slate-400">
                  Observed: {new Date(lastSighting.observationDateTime).toLocaleTimeString()} · By {lastSighting.reporterContact.name}
                </div>

                {lastSighting.currentlyPresent === 'yes' && (
                  <button
                    onClick={() => onUpdatePresence(lastSighting.id)}
                    className="w-full mt-2 py-1.5 px-3 text-xs font-semibold rounded bg-amber-100 hover:bg-amber-200 text-amber-900 transition-colors cursor-pointer"
                  >
                    Update: Person Left Spot
                  </button>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                No subsequent sightings linked yet. Search active from original point ({incident.lastSeenLocation.landmarkName}).
              </p>
            )}
          </div>

          {/* Confidential Contact Badge (for authorized users) */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-2 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-slate-800">
              <Shield className="w-3.5 h-3.5 text-emerald-600" />
              <span>Reporter & Verification Channel</span>
            </div>
            <p className="text-slate-600">
              <span className="font-medium">Filer:</span> {incident.reporterContact.name} ({incident.reporterContact.relationship || 'Reporter'})
            </p>
            <p className="text-slate-600">
              <span className="font-medium">Contact:</span> {incident.reporterContact.phone}
            </p>
            <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-400">
              Verified by Braj Pilgrim Cell & Temple Chowki.
            </div>
          </div>
        </div>
      </div>

      {/* Chronological Event Timeline */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 font-serif">
            Case Chronology & Sighting History
          </h2>
          <span className="text-xs text-slate-500">
            {timelineEvents.length} timestamped event{timelineEvents.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="relative border-l-2 border-[#e6decb] ml-4 sm:ml-6 space-y-6">
          {timelineEvents.map((evt, index) => {
            let dotColor = 'bg-orange-500';
            if (evt.eventType === 'report_created') dotColor = 'bg-slate-700';
            if (evt.eventType === 'sighting_added') dotColor = 'bg-amber-500';
            if (evt.eventType === 'presence_updated_left') dotColor = 'bg-amber-700';
            if (evt.eventType === 'possible_match_identified') dotColor = 'bg-purple-600';
            if (evt.eventType === 'reunion_completed') dotColor = 'bg-emerald-600';

            return (
              <div key={evt.id} className="relative pl-6 sm:pl-8 group">
                {/* Timeline Dot */}
                <div
                  className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full ${dotColor} ring-4 ring-white shadow-2xs`}
                />

                <div className="bg-[#faf8f5] group-hover:bg-[#f7f3ec] p-4 rounded-lg border border-[#e8dfcf] transition-colors space-y-1.5">
                  {/* Clean unboxed event metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-500 font-medium">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{new Date(evt.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</span>
                      <span aria-hidden="true">·</span>
                      <span className="capitalize font-semibold text-slate-700">Source: {evt.source}</span>
                    </div>

                    {evt.location && (
                      <div className="flex items-center gap-1 text-orange-800">
                        <MapPin className="w-3 h-3" />
                        <span>{evt.location.landmarkName}</span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-sm font-bold text-slate-900">
                    {evt.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {evt.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
