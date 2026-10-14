import React, { useState } from 'react';
import {
  Incident,
  Sighting,
  ItemReport,
  AuditLog,
  AbuseReport,
  MatchCandidate,
  CaseStatus,
  Language,
} from '../types';
import {
  ShieldAlert,
  ShieldCheck,
  FileText,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  Filter,
  User,
  ExternalLink,
  ChevronRight,
  Archive,
  RefreshCw,
} from 'lucide-react';
import { getTranslation } from '../i18n/translations';

interface AdminDashboardProps {
  incidents: Incident[];
  sightings: Sighting[];
  items: ItemReport[];
  auditLogs: AuditLog[];
  abuseReports: AbuseReport[];
  candidates: MatchCandidate[];
  currentLang: Language;
  onUpdateStatus: (incidentId: string, status: CaseStatus, closureReason?: string) => void;
  onResolveAbuse: (abuseId: string, resolution: 'resolved' | 'dismissed') => void;
  onSelectIncident: (incidentId: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  incidents,
  sightings,
  items,
  auditLogs,
  abuseReports,
  candidates,
  currentLang,
  onUpdateStatus,
  onResolveAbuse,
  onSelectIncident,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(currentLang, key);

  const [activeTab, setActiveTab] = useState<'cases' | 'matches' | 'abuse' | 'audit'>('cases');
  const [searchTerm, setSearchTerm] = useState('');
  const [closureModalIncidentId, setClosureModalIncidentId] = useState<string | null>(null);
  const [closureReason, setClosureReason] = useState('');

  // Counts
  const openCases = incidents.filter((i) => i.status !== 'closed' && i.status !== 'reunited');
  const unresolvedCases = incidents.filter((i) => i.status === 'unresolved');
  const pendingAbuseCount = abuseReports.filter((a) => a.status === 'pending').length;
  const duplicateIncidents = incidents.filter((i) => !!i.isDuplicateOf);

  const handleCloseCaseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!closureModalIncidentId || !closureReason.trim()) return;

    onUpdateStatus(closureModalIncidentId, 'closed', closureReason.trim());
    setClosureModalIncidentId(null);
    setClosureReason('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header & Role Authorization Banner */}
      <div className="bg-[#1e1b4b] text-white p-5 sm:p-6 rounded-xl shadow-xs border border-indigo-900 space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wide">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Screen 8 · Authorized Reviewer Console</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-serif text-white mt-1">
              Braj Pilgrim Incident & Verification Command
            </h1>
            <p className="text-xs text-indigo-200 mt-1 max-w-2xl leading-relaxed">
              Role-restricted console for Mathura & Vrindavan Pilgrim Welfare cells, temple trust monitors, and police verification desk.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-indigo-950/80 px-3 py-1.5 rounded-lg border border-indigo-800 text-xs text-indigo-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Active Session: Authorized Inspector</span>
          </div>
        </div>
      </div>

      {/* Operational Analytics Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-xs text-slate-500 font-medium">Open Cases</div>
          <div className="text-2xl font-bold text-slate-900 font-serif mt-1">{openCases.length}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Active search operations</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-xs text-slate-500 font-medium">Unresolved Cases</div>
          <div className="text-2xl font-bold text-amber-700 font-serif mt-1">{unresolvedCases.length}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Remain open in registry</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-xs text-slate-500 font-medium">Duplicates Flagged</div>
          <div className="text-2xl font-bold text-purple-700 font-serif mt-1">{duplicateIncidents.length}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">dHash duplicate image uploads</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-xs text-slate-500 font-medium">Pending Abuse Flags</div>
          <div className="text-2xl font-bold text-red-700 font-serif mt-1">{pendingAbuseCount}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Awaiting content review</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1 p-1 bg-[#f4eee2] rounded-lg border border-[#e2d8c3] text-xs font-semibold overflow-x-auto">
        <button
          onClick={() => setActiveTab('cases')}
          className={`px-4 py-2 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'cases' ? 'bg-white text-orange-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Incident Lifecycle Management ({incidents.length})
        </button>
        <button
          onClick={() => setActiveTab('matches')}
          className={`px-4 py-2 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'matches' ? 'bg-white text-orange-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Possible Matches Review ({candidates.length})
        </button>
        <button
          onClick={() => setActiveTab('abuse')}
          className={`px-4 py-2 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'abuse' ? 'bg-white text-orange-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Abuse & Misinformation Queue ({abuseReports.length})
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'audit' ? 'bg-white text-orange-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Audit Logs ({auditLogs.length})
        </button>
      </div>

      {/* Tab 1: Incident Lifecycle Management */}
      {activeTab === 'cases' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              Case Verification & Status Transition Workflow
            </h2>
            <span className="text-xs text-slate-500">
              Submitted → Under Review → Searching → Verification Pending → Reunited → Closed
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {incidents.map((inc) => (
              <div key={inc.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-start gap-3">
                  <img
                    src={inc.photoUrl}
                    alt={inc.name}
                    className="w-14 h-14 rounded-md object-cover border border-slate-200 shrink-0"
                  />
                  <div className="text-xs space-y-0.5">
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <span className="font-mono text-slate-800 font-bold">{inc.id}</span>
                      <span aria-hidden="true">·</span>
                      <span className="capitalize">{inc.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Age ~{inc.approxAge}</span>
                      {inc.isDuplicateOf && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-purple-700 font-semibold">Duplicate of #{inc.isDuplicateOf}</span>
                        </>
                      )}
                    </div>

                    <h3 className="font-bold text-slate-900 text-sm">{inc.name}</h3>
                    <p className="text-slate-500 text-[11px]">{inc.lastSeenLocation.landmarkName}</p>
                    <p className="text-slate-600 line-clamp-1">{inc.clothing}</p>
                  </div>
                </div>

                {/* Status Transition Control */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="text-xs">
                    <label className="text-[10px] text-slate-500 block mb-0.5 font-medium">Status Transition:</label>
                    <select
                      value={inc.status}
                      onChange={(e) => {
                        const newStatus = e.target.value as CaseStatus;
                        if (newStatus === 'closed') {
                          setClosureModalIncidentId(inc.id);
                        } else {
                          onUpdateStatus(inc.id, newStatus);
                        }
                      }}
                      className="px-2.5 py-1.5 border border-slate-300 rounded-md text-xs bg-white font-medium text-slate-800 cursor-pointer"
                    >
                      <option value="submitted">Submitted</option>
                      <option value="under_review">Under Review</option>
                      <option value="searching">Searching</option>
                      <option value="possible_match">Possible Match Found</option>
                      <option value="verification_pending">Verification Pending</option>
                      <option value="found">Found / Located</option>
                      <option value="reunited">Reunited / Resolved</option>
                      <option value="unresolved">Unresolved (Keep Searchable)</option>
                      <option value="closed">Close Case (Reason Required)</option>
                    </select>
                  </div>

                  <button
                    onClick={() => onSelectIncident(inc.id)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer flex items-center gap-1"
                  >
                    <span>Timeline</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Possible Matches Review */}
      {activeTab === 'matches' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs divide-y divide-slate-100">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              Evaluated Candidate Matches (Ranked by Multi-Signal Score)
            </h2>
            <span className="text-xs text-slate-500">
              AI ranking assistance · Final handover requires human verification
            </span>
          </div>

          {candidates.map((cand) => (
            <div key={cand.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-orange-700 font-serif text-sm">
                    {cand.breakdown.totalScore}% Match
                  </span>
                  <span className="font-mono text-slate-700 font-semibold">
                    Case #{cand.incident.id} ({cand.incident.name})
                  </span>
                  <span>↔</span>
                  <span className="font-mono text-slate-700 font-semibold">
                    Sighting #{cand.sighting.id} at {cand.sighting.observationLocation.landmarkName}
                  </span>
                </div>
                <p className="text-slate-500 text-[11px]">
                  Visual: {cand.breakdown.visualSimilarityScore}% · Age: {cand.breakdown.ageCompatibilityScore}% · Clothing: {cand.breakdown.clothingScore}% · Proximity: {cand.breakdown.locationScore}%
                </p>
                <p className="text-slate-600">
                  Reasons: {cand.breakdown.reasons.join(' · ')}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onUpdateStatus(cand.incident.id, 'verification_pending')}
                  className="px-3 py-1.5 rounded-md bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold cursor-pointer"
                >
                  Initiate Verification
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Abuse & Misinformation Queue */}
      {activeTab === 'abuse' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs divide-y divide-slate-100">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              Abuse & False Sighting Reports Review Queue
            </h2>
            <span className="text-xs text-slate-500">Citizen reports of fake or misleading submissions</span>
          </div>

          {abuseReports.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              No abuse reports currently logged.
            </div>
          ) : (
            abuseReports.map((ab) => (
              <div key={ab.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-slate-500 font-medium">
                    <span className="font-mono text-slate-800 font-bold">{ab.id}</span>
                    <span aria-hidden="true">·</span>
                    <span className="uppercase text-red-700 font-semibold">{ab.reason}</span>
                    <span aria-hidden="true">·</span>
                    <span>Target: {ab.targetType} #{ab.targetId}</span>
                  </div>
                  <p className="text-slate-700 font-medium">{ab.details}</p>
                  <p className="text-slate-400 text-[11px]">
                    Filed by {ab.reporterIpOrContact} on {new Date(ab.reportedAt).toLocaleTimeString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onResolveAbuse(ab.id, 'dismissed')}
                    className="px-3 py-1.5 text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md font-semibold cursor-pointer"
                  >
                    Dismiss Flag
                  </button>
                  <button
                    onClick={() => onResolveAbuse(ab.id, 'resolved')}
                    className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-md font-semibold cursor-pointer"
                  >
                    Suppress Report
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 4: Audit Logs Table */}
      {activeTab === 'audit' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              Tamper-Evident System Audit Trail
            </h2>
            <span className="text-xs text-slate-500">Chronological history of sensitive system modifications</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#fcfaf5] border-b border-slate-200 text-slate-600 font-semibold">
                <tr>
                  <th className="py-2.5 px-4">Timestamp</th>
                  <th className="py-2.5 px-4">Action</th>
                  <th className="py-2.5 px-4">Actor</th>
                  <th className="py-2.5 px-4">Target Entity</th>
                  <th className="py-2.5 px-4">Audit Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-slate-800 whitespace-nowrap">
                      {log.action}
                    </td>
                    <td className="py-2.5 px-4 text-slate-600 whitespace-nowrap">
                      {log.actorName} ({log.actorRole})
                    </td>
                    <td className="py-2.5 px-4 font-mono text-slate-700 whitespace-nowrap">
                      {log.targetId}
                    </td>
                    <td className="py-2.5 px-4 text-slate-600 max-w-xs truncate">
                      {log.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Case Closure Modal with Mandatory Reason */}
      {closureModalIncidentId && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-200 max-w-md w-full overflow-hidden text-xs">
            <div className="bg-[#1e1b4b] text-white p-4 flex items-center justify-between">
              <h3 className="font-bold font-serif text-sm">
                Mandatory Case Closure Audit Note
              </h3>
            </div>

            <form onSubmit={handleCloseCaseSubmit} className="p-5 space-y-4">
              <p className="text-slate-600">
                Every case closure must record an authentic official reason for tamper-evident review by Pilgrim Welfare officers.
              </p>

              <div>
                <label className="font-semibold text-slate-800 block mb-1">
                  Reason for Closure *
                </label>
                <textarea
                  rows={3}
                  value={closureReason}
                  onChange={(e) => setClosureReason(e.target.value)}
                  placeholder="e.g. Family confirmed safe return home; handed over at Vrindavan chowki; duplicate entry merged..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-md resize-none"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setClosureModalIncidentId(null)}
                  className="px-3 py-1.5 font-semibold text-slate-600 hover:text-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 font-semibold bg-red-600 hover:bg-red-700 text-white rounded-md cursor-pointer"
                >
                  Confirm Closure
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
