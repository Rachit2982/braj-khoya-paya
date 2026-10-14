import React, { useState } from 'react';
import {
  Sparkles,
  X,
  Play,
  CheckCircle2,
  RotateCcw,
  Info,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';

interface DemoScenariosModalProps {
  currentLang: Language;
  onClose: () => void;
  onRunScenario: (scenarioId: number) => { title: string; outcome: string; details: string[] };
  onResetSeed: () => void;
  onNavigateToTab: (tab: 'home' | 'missing' | 'sightings' | 'items' | 'matches' | 'admin') => void;
  onSelectIncident: (id: string) => void;
}

const SCENARIO_DEFINITIONS = [
  {
    id: 1,
    title: '1. Family creates missing-child report',
    description: 'Submits report for 5-year-old Kavya Singh at Banke Bihari with image hashing, demographic details, and confidential phone protection.',
    targetTab: 'home',
  },
  {
    id: 2,
    title: '2. Citizen submits found-person sighting',
    description: 'Citizen spots child in pink dress at Radha Raman Temple (900m away). Observation time stored separately from submission time.',
    targetTab: 'sightings',
  },
  {
    id: 3,
    title: '3. Matching system identifies possible match',
    description: 'Multi-signal engine calculates visual dHash similarity, attire overlap, and transit proximity. Displays candidate with uncertainty disclaimer.',
    targetTab: 'matches',
  },
  {
    id: 4,
    title: '4. Two sightings linked to one incident',
    description: 'Links both ISKCON sighting and Chhatikara Mor police booth sighting to Case #BKP-MP-101 into unified chronology.',
    targetTab: 'home',
    incidentId: 'BKP-MP-101',
  },
  {
    id: 5,
    title: '5. Reporter marks person as having left location',
    description: 'Volunteer updates ISKCON sighting presence to NO (left toward Raman Reti road at 11:55 AM).',
    targetTab: 'home',
    incidentId: 'BKP-MP-101',
  },
  {
    id: 6,
    title: '6. Preserves last sighting without claiming live location',
    description: 'System locks last confirmed observation checkpoint with exact timestamp without fabricating false continuous GPS tracking.',
    targetTab: 'home',
    incidentId: 'BKP-MP-101',
  },
  {
    id: 7,
    title: '7. Identical image detected as duplicate',
    description: 'Uploads identical photo hash; dHash Hamming distance <= 2 detects duplicate image upload and protects against report spam.',
    targetTab: 'admin',
  },
  {
    id: 8,
    title: '8. Similar-looking people kept separate pending review',
    description: 'Two children with facial resemblance but conflicting clothing (Yellow Kurta vs Orange T-shirt) are kept as distinct candidates.',
    targetTab: 'matches',
  },
  {
    id: 9,
    title: '9. Lost wallet matched with found-item report',
    description: 'Brown WildHorn leather wallet lost at Vishram Ghat matches found wallet report with 85% confidence score.',
    targetTab: 'items',
  },
  {
    id: 10,
    title: '10. Two claimants on same item -> verification pending',
    description: 'Rakesh Agarwal and Deepak Joshi both claim WildHorn wallet. Handover blocked; pending chowki verification.',
    targetTab: 'items',
  },
  {
    id: 11,
    title: '11. Fake or abusive report flagged for review',
    description: 'Citizen flags misleading report; system immediately suppresses item from public feed and routes to Admin Abuse queue.',
    targetTab: 'admin',
  },
  {
    id: 12,
    title: '12. Notification failed -> shows delivery failure & retry',
    description: 'Simulates SMS delivery timeout; system shows delivery badge FAILED with 1-click fallback re-dispatch.',
    targetTab: 'home',
  },
  {
    id: 13,
    title: '13. Administrator reviews case & records resolution',
    description: 'Vrindavan Chowki incharge verifies child Aarav Sharma with father; status updated to REUNITED with mandatory closure audit log.',
    targetTab: 'admin',
  },
  {
    id: 14,
    title: '14. Unresolved case remains searchable for future sightings',
    description: 'Case #BKP-MP-103 (Gopal Krishan) marked UNRESOLVED remains fully active in the search index for future Braj sightings.',
    targetTab: 'home',
    incidentId: 'BKP-MP-103',
  },
];

export const DemoScenariosModal: React.FC<DemoScenariosModalProps> = ({
  currentLang,
  onClose,
  onRunScenario,
  onResetSeed,
  onNavigateToTab,
  onSelectIncident,
}) => {
  const [activeLog, setActiveLog] = useState<{
    id: number;
    title: string;
    outcome: string;
    details: string[];
    targetTab?: any;
    incidentId?: string;
  } | null>(null);

  const handleRun = (item: (typeof SCENARIO_DEFINITIONS)[0]) => {
    const res = onRunScenario(item.id);
    setActiveLog({
      id: item.id,
      title: res.title,
      outcome: res.outcome,
      details: res.details,
      targetTab: item.targetTab,
      incidentId: item.incidentId,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-3xl w-full my-auto overflow-hidden animate-fade-in text-xs flex flex-col max-h-[88vh]">
        {/* Header */}
        <div className="bg-[#1e1b4b] text-white p-4 sm:p-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="font-bold font-serif text-base text-white">
                14 Master Demo Scenarios Automated Runner
              </h2>
              <p className="text-[11px] text-indigo-200">
                Execute and verify every required project scenario in 1 click
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onResetSeed}
              className="px-2.5 py-1 rounded bg-indigo-900 hover:bg-indigo-800 text-amber-300 font-semibold text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Seed Data</span>
            </button>
            <button onClick={onClose} className="text-slate-300 hover:text-white cursor-pointer p-1">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Live Execution Output Banner if a scenario was triggered */}
        {activeLog && (
          <div className="bg-amber-50 border-b-2 border-amber-300 p-4 shrink-0 space-y-2">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-bold text-slate-900 text-xs">{activeLog.title}</span>
              </div>
              {activeLog.targetTab && (
                <button
                  onClick={() => {
                    if (activeLog.incidentId) {
                      onSelectIncident(activeLog.incidentId);
                    }
                    onNavigateToTab(activeLog.targetTab);
                    onClose();
                  }}
                  className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded font-semibold text-[11px] flex items-center gap-1 cursor-pointer"
                >
                  <span>Go to Affected Screen</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              )}
            </div>

            <p className="font-medium text-slate-800 text-xs bg-white/80 p-2.5 rounded border border-amber-200">
              {activeLog.outcome}
            </p>

            <ul className="text-[11px] text-slate-600 space-y-0.5 list-disc list-inside">
              {activeLog.details.map((d, idx) => (
                <li key={idx}>{d}</li>
              ))}
            </ul>
          </div>
        )}

        {/* 14 Scenarios List */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-2.5 flex-1">
          {SCENARIO_DEFINITIONS.map((sc) => {
            const isRan = activeLog?.id === sc.id;
            return (
              <div
                key={sc.id}
                className={`p-3 rounded-lg border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isRan
                    ? 'bg-amber-50/60 border-amber-400 ring-1 ring-amber-400'
                    : 'bg-[#faf8f5] hover:bg-[#f6f2ea] border-[#e8dfcf]'
                }`}
              >
                <div className="space-y-0.5">
                  <h3 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                    {sc.title}
                    {isRan && (
                      <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-100 px-1.5 py-0.2 rounded">
                        Executed
                      </span>
                    )}
                  </h3>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {sc.description}
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <button
                    onClick={() => handleRun(sc)}
                    className="px-3.5 py-1.5 rounded-md bg-orange-600 hover:bg-orange-700 text-white font-semibold text-xs shadow-2xs flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Run Scenario</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
