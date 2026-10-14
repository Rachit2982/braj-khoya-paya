import React, { useState } from 'react';
import {
  MatchCandidate,
  Language,
} from '../types';
import {
  Sparkles,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Link,
  Shield,
  ArrowRight,
  MapPin,
  Clock,
  Layers,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { getTranslation } from '../i18n/translations';

interface PossibleMatchesViewProps {
  candidates: MatchCandidate[];
  currentLang: Language;
  onLinkSighting: (incidentId: string, sightingId: string) => void;
  onRequestVerification: (candidateId: string) => void;
  onReportIncorrectMatch: (candidateId: string) => void;
  onSelectIncident: (incidentId: string) => void;
}

export const PossibleMatchesView: React.FC<PossibleMatchesViewProps> = ({
  candidates,
  currentLang,
  onLinkSighting,
  onRequestVerification,
  onReportIncorrectMatch,
  onSelectIncident,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(currentLang, key);
  const [expandedCandidateId, setExpandedCandidateId] = useState<string | null>(
    candidates[0]?.id || null
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header & Uncertainty Disclaimer Banner */}
      <div className="bg-[#fffdfa] border border-[#e8dfcf] rounded-xl p-5 shadow-2xs space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-700">
          <Sparkles className="w-4 h-4 text-orange-600" />
          <span>Screen 4 · Candidate Matching Engine</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold font-serif text-slate-900">
          {currentLang === 'hi' ? 'संभावित मिलान एवं प्रत्याशी विश्लेषण' : 'Possible-Match Candidates & Evaluation'}
        </h1>
        <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
          {t('uncertaintyWarning')}
        </p>

        {/* Safety Disclaimer Callout */}
        <div className="p-3 bg-amber-50 border border-amber-200/80 rounded-lg flex items-start gap-2.5 text-xs text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">Standard Operating Rule: </span>
            The system ranks candidate matches using image dHash perceptual hashing, age brackets, clothing semantic overlap, and Braj transit proximity. Candidate matches are preliminary hints and never declared as confirmed identities without human verification.
          </div>
        </div>
      </div>

      {/* Candidate List */}
      {candidates.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-xl border border-slate-200">
          <p className="text-sm text-slate-500">No active candidate matches awaiting review.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {candidates.map((cand) => {
            const isExpanded = expandedCandidateId === cand.id;
            const b = cand.breakdown;
            const scoreColor =
              b.totalScore >= 80 ? 'text-emerald-700' : b.totalScore >= 60 ? 'text-amber-700' : 'text-slate-700';

            return (
              <div
                key={cand.id}
                className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden transition-all"
              >
                {/* Header Strip with Score & IDs */}
                <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 bg-[#fdfbf7]">
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col items-center justify-center bg-white border border-[#dfd6c4] px-3 py-1.5 rounded-lg shadow-2xs">
                      <span className={`text-xl font-bold font-serif ${scoreColor}`}>
                        {b.totalScore}%
                      </span>
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                        Match Score
                      </span>
                    </div>

                    <div>
                      {/* Clean Unboxed Metadata */}
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                        <span className="font-mono text-slate-800">Case #{cand.incident.id}</span>
                        <span aria-hidden="true">↔</span>
                        <span className="font-mono text-slate-800">Sighting #{cand.sighting.id}</span>
                        <span aria-hidden="true">·</span>
                        <span className="capitalize">{b.confidenceTier} Confidence Tier</span>
                      </div>
                      <h2 className="text-base font-bold text-slate-900 mt-0.5">
                        {cand.incident.name} & Sighting at {cand.sighting.observationLocation.landmarkName}
                      </h2>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setExpandedCandidateId(isExpanded ? null : cand.id)}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide Details' : 'Compare Breakdown'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Side-by-side comparison cards */}
                <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Left: Missing Person Report (Non-sensitive display) */}
                  <div className="p-4 bg-[#faf8f5] rounded-lg border border-[#e8dfcf] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-orange-900 uppercase tracking-wide">
                        Original Missing Report
                      </span>
                      <button
                        onClick={() => onSelectIncident(cand.incident.id)}
                        className="text-[11px] text-orange-700 font-semibold hover:underline cursor-pointer"
                      >
                        View Full Case →
                      </button>
                    </div>

                    <div className="flex items-start gap-3">
                      <img
                        src={cand.incident.photoUrl}
                        alt={cand.incident.name}
                        className="w-20 h-20 rounded-md object-cover border border-slate-300 shrink-0"
                      />
                      <div className="text-xs space-y-1">
                        <p className="font-bold text-slate-900 text-sm">{cand.incident.name}</p>
                        <p className="text-slate-600">
                          <span className="font-medium text-slate-700">Category:</span> {cand.incident.category} (Age ~{cand.incident.approxAge})
                        </p>
                        <p className="text-slate-600">
                          <span className="font-medium text-slate-700">Last Seen:</span> {cand.incident.lastSeenLocation.landmarkName}
                        </p>
                        <p className="text-slate-500 text-[11px]">
                          Time: {new Date(cand.incident.lastSeenDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>

                    <div className="text-xs text-slate-700 bg-white p-2.5 rounded border border-slate-200">
                      <span className="font-semibold text-slate-800">Reported Attire:</span> {cand.incident.clothing}
                    </div>

                    <div className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Shield className="w-3 h-3 text-slate-400" />
                      <span>Contact details safeguarded; authorized verification only</span>
                    </div>
                  </div>

                  {/* Right: Sighting Observation */}
                  <div className="p-4 bg-[#fbf9f4] rounded-lg border border-[#e6decb] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-900 uppercase tracking-wide">
                        Reported Sighting
                      </span>
                      <span className={`text-[11px] font-semibold ${cand.sighting.currentlyPresent === 'yes' ? 'text-emerald-700' : 'text-amber-700'}`}>
                        Presence: {cand.sighting.currentlyPresent === 'yes' ? 'Present Now' : 'Person Has Left'}
                      </span>
                    </div>

                    <div className="flex items-start gap-3">
                      <img
                        src={cand.sighting.photoUrl}
                        alt="Sighting"
                        className="w-20 h-20 rounded-md object-cover border border-slate-300 shrink-0"
                      />
                      <div className="text-xs space-y-1">
                        <p className="font-bold text-slate-900 text-sm">
                          Observed at {cand.sighting.observationLocation.landmarkName}
                        </p>
                        <p className="text-slate-600">
                          <span className="font-medium text-slate-700">Observed Age:</span> ~{cand.sighting.approxAge} ({cand.sighting.gender})
                        </p>
                        <p className="text-slate-600">
                          <span className="font-medium text-slate-700">Observation Time:</span> {new Date(cand.sighting.observationDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                        {cand.sighting.lastObservedDirection && (
                          <p className="text-amber-800 text-[11px]">
                            <span className="font-medium">Direction:</span> {cand.sighting.lastObservedDirection}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="text-xs text-slate-700 bg-white p-2.5 rounded border border-slate-200">
                      <span className="font-semibold text-slate-800">Observed Attire:</span> {cand.sighting.visibleClothing}
                    </div>

                    <div className="text-[11px] text-slate-500">
                      Reporter: {cand.sighting.reporterContact.name} (Submitted: {new Date(cand.sighting.submissionDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})
                    </div>
                  </div>
                </div>

                {/* Expanded Multi-Signal Breakdown */}
                {isExpanded && (
                  <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-slate-100 bg-[#fffdf9] space-y-4">
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                      Transparent Multi-Signal Compatibility Breakdown
                    </h3>

                    {/* Progress bars for individual signals */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <div className="text-[11px] text-slate-500">Visual Similarity</div>
                        <div className="text-base font-bold text-slate-800 font-serif">{b.visualSimilarityScore}%</div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                          <div className="bg-orange-500 h-full rounded-full" style={{ width: `${b.visualSimilarityScore}%` }} />
                        </div>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <div className="text-[11px] text-slate-500">Age Bracket</div>
                        <div className="text-base font-bold text-slate-800 font-serif">{b.ageCompatibilityScore}%</div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                          <div className="bg-amber-500 h-full rounded-full" style={{ width: `${b.ageCompatibilityScore}%` }} />
                        </div>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <div className="text-[11px] text-slate-500">Clothing / Attire</div>
                        <div className="text-base font-bold text-slate-800 font-serif">{b.clothingScore}%</div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                          <div className="bg-blue-500 h-full rounded-full" style={{ width: `${b.clothingScore}%` }} />
                        </div>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200">
                        <div className="text-[11px] text-slate-500">Location Proximity</div>
                        <div className="text-base font-bold text-slate-800 font-serif">{b.locationScore}%</div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                          <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${b.locationScore}%` }} />
                        </div>
                      </div>

                      <div className="p-2.5 bg-white rounded border border-slate-200 col-span-2 sm:col-span-1">
                        <div className="text-[11px] text-slate-500">Time Window</div>
                        <div className="text-base font-bold text-slate-800 font-serif">{b.timeScore}%</div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                          <div className="bg-purple-500 h-full rounded-full" style={{ width: `${b.timeScore}%` }} />
                        </div>
                      </div>
                    </div>

                    {/* Explanatory Reasons List */}
                    <div className="p-3 bg-white rounded border border-slate-200 space-y-1">
                      <span className="text-[11px] font-bold text-slate-700 block">Evaluated Factors:</span>
                      <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
                        {b.reasons.map((r, idx) => (
                          <li key={idx}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Candidate Action Buttons */}
                <div className="p-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] text-slate-500">
                    Candidate Status: <span className="font-semibold capitalize text-slate-700">{cand.status.replace('_', ' ')}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onReportIncorrectMatch(cand.id)}
                      className="px-3 py-1.5 text-xs font-medium text-red-700 hover:text-red-900 hover:bg-red-50 rounded-md transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>{t('reportIncorrectMatch')}</span>
                    </button>

                    <button
                      onClick={() => onRequestVerification(cand.id)}
                      className="px-3 py-1.5 text-xs font-semibold rounded-md bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 shadow-2xs transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <Shield className="w-3.5 h-3.5 text-amber-600" />
                      <span>{t('requestVerification')}</span>
                    </button>

                    <button
                      onClick={() => onLinkSighting(cand.incidentId, cand.sightingId)}
                      className="px-3.5 py-1.5 text-xs font-semibold rounded-md bg-orange-600 hover:bg-orange-700 text-white shadow-2xs transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <Link className="w-3.5 h-3.5" />
                      <span>{t('linkToIncident')}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
