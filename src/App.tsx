/**
 * Braj Khoya-Paya (ब्रज खोया-पाया)
 * Lost & Found and Missing Persons Sighting Platform for Vrindavan & Mathura
 */

import React, { useState, useEffect } from 'react';
import {
  Incident,
  Sighting,
  ItemReport,
  TimelineEvent,
  NotificationItem,
  AuditLog,
  AbuseReport,
  MatchCandidate,
  CaseStatus,
  UserRole,
  Language,
} from './types';
import { dataStore } from './services/dataStore';
import { Navbar } from './components/Navbar';
import { HomeDashboard } from './components/HomeDashboard';
import { MissingPersonForm } from './components/MissingPersonForm';
import { FoundSightingForm } from './components/FoundSightingForm';
import { PossibleMatchesView } from './components/PossibleMatchesView';
import { IncidentTimelineView } from './components/IncidentTimelineView';
import { LostFoundItemsView } from './components/LostFoundItemsView';
import { ReportItemModal } from './components/ReportItemModal';
import { AdminDashboard } from './components/AdminDashboard';
import { NotificationsModal } from './components/NotificationsModal';
import { DemoScenariosModal } from './components/DemoScenariosModal';
import { getTranslation } from './i18n/translations';

export default function App() {
  // Reactive Store State
  const [incidents, setIncidents] = useState<Incident[]>(dataStore.getIncidents());
  const [sightings, setSightings] = useState<Sighting[]>(dataStore.getSightings());
  const [items, setItems] = useState<ItemReport[]>(dataStore.getItems());
  const [notifications, setNotifications] = useState<NotificationItem[]>(dataStore.getNotifications());
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(dataStore.getAuditLogs());
  const [abuseReports, setAbuseReports] = useState<AbuseReport[]>(dataStore.getAbuseReports());
  const [currentRole, setCurrentRole] = useState<UserRole>(dataStore.getCurrentRole());
  const [currentLang, setCurrentLang] = useState<Language>(dataStore.getCurrentLanguage());

  // Navigation & View State
  const [activeTab, setActiveTab] = useState<'home' | 'missing' | 'sightings' | 'items' | 'matches' | 'admin'>('home');
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals State
  const [isReportMissingOpen, setIsReportMissingOpen] = useState(false);
  const [isReportSightingOpen, setIsReportSightingOpen] = useState(false);
  const [sightingPrefillIncidentId, setSightingPrefillIncidentId] = useState<string | undefined>(undefined);
  const [isReportLostItemOpen, setIsReportLostItemOpen] = useState(false);
  const [isReportFoundItemOpen, setIsReportFoundItemOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isDemosOpen, setIsDemosOpen] = useState(false);

  // Subscribe to reactive store
  useEffect(() => {
    const unsubscribe = dataStore.subscribe(() => {
      setIncidents(dataStore.getIncidents());
      setSightings(dataStore.getSightings());
      setItems(dataStore.getItems());
      setNotifications(dataStore.getNotifications());
      setAuditLogs(dataStore.getAuditLogs());
      setAbuseReports(dataStore.getAbuseReports());
      setCurrentRole(dataStore.getCurrentRole());
      setCurrentLang(dataStore.getCurrentLanguage());
    });
    return unsubscribe;
  }, []);

  const unreadNotifsCount = notifications.filter((n) => !n.read).length;
  const allCandidates: MatchCandidate[] = dataStore.getAllPossibleMatches();

  // Search filter
  const filteredIncidents = incidents.filter((inc) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      inc.name.toLowerCase().includes(q) ||
      inc.id.toLowerCase().includes(q) ||
      inc.clothing.toLowerCase().includes(q) ||
      inc.lastSeenLocation.landmarkName.toLowerCase().includes(q) ||
      inc.lastSeenLocation.town.toLowerCase().includes(q)
    );
  });

  const filteredSightings = sightings.filter((st) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      st.id.toLowerCase().includes(q) ||
      st.visibleClothing.toLowerCase().includes(q) ||
      st.observationLocation.landmarkName.toLowerCase().includes(q) ||
      st.observationLocation.town.toLowerCase().includes(q)
    );
  });

  const selectedIncident = incidents.find((i) => i.id === selectedIncidentId);
  const selectedIncidentTimeline = selectedIncidentId ? dataStore.getTimeline(selectedIncidentId) : [];
  const selectedIncidentSightings = selectedIncident
    ? sightings.filter((s) => selectedIncident.linkedSightingIds.includes(s.id))
    : [];

  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-900 flex flex-col font-sans selection:bg-orange-200">
      {/* Navigation Bar */}
      <Navbar
        currentRole={currentRole}
        onRoleChange={(role) => {
          dataStore.setRole(role);
        }}
        currentLang={currentLang}
        onLangChange={(lang) => {
          dataStore.setLanguage(lang);
        }}
        unreadNotificationsCount={unreadNotifsCount}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenDemos={() => setIsDemosOpen(true)}
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          setSelectedIncidentId(null);
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 pb-20">
        {/* If an incident timeline is active, show the Timeline View */}
        {selectedIncident ? (
          <IncidentTimelineView
            incident={selectedIncident}
            timelineEvents={selectedIncidentTimeline}
            linkedSightings={selectedIncidentSightings}
            currentLang={currentLang}
            onBack={() => setSelectedIncidentId(null)}
            onOpenReportSighting={(incId) => {
              setSightingPrefillIncidentId(incId);
              setIsReportSightingOpen(true);
            }}
            onUpdatePresence={(sightingId) => {
              dataStore.updateSightingPresence(
                sightingId,
                'no',
                'Departed toward outer Parikrama marg',
                new Date().toLocaleTimeString()
              );
            }}
          />
        ) : (
          <>
            {/* Screen 1: Home Dashboard */}
            {activeTab === 'home' && (
              <HomeDashboard
                incidents={filteredIncidents}
                sightings={filteredSightings}
                items={items}
                currentLang={currentLang}
                onOpenReportMissing={() => setIsReportMissingOpen(true)}
                onOpenReportSighting={(incId) => {
                  setSightingPrefillIncidentId(incId);
                  setIsReportSightingOpen(true);
                }}
                onOpenReportLostItem={() => setIsReportLostItemOpen(true)}
                onOpenReportFoundItem={() => setIsReportFoundItemOpen(true)}
                onSelectIncident={(id) => setSelectedIncidentId(id)}
                onSelectSighting={(stId) => {
                  const s = sightings.find((item) => item.id === stId);
                  if (s?.incidentId) setSelectedIncidentId(s.incidentId);
                }}
                onViewAllMatches={() => setActiveTab('matches')}
              />
            )}

            {/* Screen 2 Tab: Missing Reports Directory */}
            {activeTab === 'missing' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
                  <div>
                    <h1 className="text-xl font-bold font-serif text-slate-900">
                      Missing Persons Directory (लापता व्यक्ति पंजी)
                    </h1>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Verified missing cases filed by families and pilgrim welfare helpdesks
                    </p>
                  </div>
                  <button
                    onClick={() => setIsReportMissingOpen(true)}
                    className="px-4 py-2 text-xs font-semibold rounded-md bg-orange-600 hover:bg-orange-700 text-white shadow-2xs transition-colors cursor-pointer"
                  >
                    + File Missing Report
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredIncidents.map((incident) => (
                    <div
                      key={incident.id}
                      className="bg-white rounded-xl border border-slate-200 shadow-2xs p-4 flex flex-col justify-between space-y-3 hover:border-orange-300 transition-all"
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={incident.photoUrl}
                          alt={incident.name}
                          className="w-16 h-16 rounded-md object-cover border border-slate-200 shrink-0"
                        />
                        <div className="flex-1 min-w-0 text-xs">
                          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                            <span className="font-mono text-slate-700 font-bold">{incident.id}</span>
                            <span aria-hidden="true">·</span>
                            <span className="capitalize">{incident.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>Age ~{incident.approxAge}</span>
                          </div>
                          <h2 className="font-bold text-slate-900 text-sm mt-0.5 truncate">{incident.name}</h2>
                          <p className="text-slate-600 truncate">{incident.lastSeenLocation.landmarkName}</p>
                        </div>
                      </div>

                      <div className="text-xs text-slate-600 bg-[#fdfbf7] p-2.5 rounded border border-[#f0e7d7]">
                        <span className="font-semibold text-slate-700">Attire:</span> {incident.clothing}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                        <span className="font-semibold uppercase text-orange-700 text-[11px]">
                          {incident.status.replace('_', ' ')}
                        </span>
                        <button
                          onClick={() => setSelectedIncidentId(incident.id)}
                          className="px-3 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-colors cursor-pointer"
                        >
                          View Timeline →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Screen 3 Tab: Sightings Directory */}
            {activeTab === 'sightings' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
                  <div>
                    <h1 className="text-xl font-bold font-serif text-slate-900">
                      Found Sightings Registry (देखे गए व्यक्तियों का विवरण)
                    </h1>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Citizen & volunteer observations across Vrindavan, Mathura and Govardhan
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSightingPrefillIncidentId(undefined);
                      setIsReportSightingOpen(true);
                    }}
                    className="px-4 py-2 text-xs font-semibold rounded-md bg-amber-600 hover:bg-amber-700 text-white shadow-2xs transition-colors cursor-pointer"
                  >
                    + Submit New Sighting
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredSightings.map((st) => (
                    <div
                      key={st.id}
                      className="bg-white rounded-xl border border-slate-200 shadow-2xs p-4 flex flex-col justify-between space-y-3"
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={st.photoUrl}
                          alt="Sighting"
                          className="w-16 h-16 rounded-md object-cover border border-slate-200 shrink-0"
                        />
                        <div className="flex-1 min-w-0 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-slate-700 font-bold">{st.id}</span>
                            <span
                              className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                                st.currentlyPresent === 'yes'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-amber-50 text-amber-700 border border-amber-200'
                              }`}
                            >
                              {st.currentlyPresent === 'yes' ? 'Present' : 'Person Left'}
                            </span>
                          </div>
                          <h2 className="font-bold text-slate-900 text-sm mt-0.5 truncate">
                            {st.observationLocation.landmarkName}
                          </h2>
                          <p className="text-slate-500 text-[11px]">
                            Observed: {new Date(st.observationDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>

                      <div className="text-xs text-slate-600 bg-[#fdfbf7] p-2.5 rounded border border-[#f0e7d7] space-y-1">
                        <p><span className="font-semibold text-slate-700">Attire:</span> {st.visibleClothing}</p>
                        {st.lastObservedDirection && (
                          <p className="text-amber-800 text-[11px]"><span className="font-medium">Direction:</span> {st.lastObservedDirection}</p>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                        <span className="text-slate-500 text-[11px]">Reporter: {st.reporterContact.name}</span>
                        {st.incidentId && (
                          <button
                            onClick={() => setSelectedIncidentId(st.incidentId!)}
                            className="text-orange-700 font-semibold hover:underline cursor-pointer"
                          >
                            Case #{st.incidentId} →
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Screen 4 Tab: Possible-Match Results */}
            {activeTab === 'matches' && (
              <PossibleMatchesView
                candidates={allCandidates}
                currentLang={currentLang}
                onLinkSighting={(incId, stId) => {
                  dataStore.linkSightingToIncident(incId, stId);
                  setSelectedIncidentId(incId);
                }}
                onRequestVerification={(candId) => {
                  const cand = allCandidates.find((c) => c.id === candId);
                  if (cand) {
                    dataStore.updateIncidentStatus(cand.incidentId, 'verification_pending');
                    dataStore.addNotification({
                      title: `Verification Requested for Case #${cand.incidentId}`,
                      message: `Volunteer submitted verification request for ${cand.incident.name} with Sighting #${cand.sightingId}.`,
                      type: 'verification',
                      incidentId: cand.incidentId,
                      deliveryStatus: 'delivered',
                      targetRole: 'admin',
                    });
                  }
                }}
                onReportIncorrectMatch={(candId) => {
                  const cand = allCandidates.find((c) => c.id === candId);
                  if (cand) {
                    dataStore.addAuditLog(
                      currentRole,
                      'Reviewer',
                      'REJECT_MATCH',
                      candId,
                      `User reported incorrect match between Case #${cand.incidentId} and Sighting #${cand.sightingId}`
                    );
                  }
                }}
                onSelectIncident={(id) => setSelectedIncidentId(id)}
              />
            )}

            {/* Screen 6 Tab: Lost / Found Belongings */}
            {activeTab === 'items' && (
              <LostFoundItemsView
                items={items}
                currentLang={currentLang}
                onOpenReportLost={() => setIsReportLostItemOpen(true)}
                onOpenReportFound={() => setIsReportFoundItemOpen(true)}
                onClaimItem={(itemId, claimant, proof) => {
                  dataStore.claimItem(itemId, claimant, proof);
                }}
                onVerifyAndReturnItem={(itemId, note) => {
                  dataStore.verifyAndReturnItem(itemId, note);
                }}
                isAdmin={currentRole === 'admin'}
              />
            )}

            {/* Screen 8 Tab: Admin Dashboard */}
            {activeTab === 'admin' && (
              <AdminDashboard
                incidents={incidents}
                sightings={sightings}
                items={items}
                auditLogs={auditLogs}
                abuseReports={abuseReports}
                candidates={allCandidates}
                currentLang={currentLang}
                onUpdateStatus={(incId, status, reason) => {
                  dataStore.updateIncidentStatus(incId, status, reason);
                }}
                onResolveAbuse={(abuseId, res) => {
                  dataStore.resolveAbuseReport(abuseId, res);
                }}
                onSelectIncident={(id) => setSelectedIncidentId(id)}
              />
            )}
          </>
        )}
      </main>

      {/* Screen 2: Missing Person Reporting Modal */}
      {isReportMissingOpen && (
        <MissingPersonForm
          currentLang={currentLang}
          existingIncidents={incidents}
          onClose={() => setIsReportMissingOpen(false)}
          onSubmit={(data) => {
            const newInc = dataStore.createIncident(data);
            setIsReportMissingOpen(false);
            setSelectedIncidentId(newInc.id);
          }}
        />
      )}

      {/* Screen 3: Found Sighting Reporting Modal */}
      {isReportSightingOpen && (
        <FoundSightingForm
          currentLang={currentLang}
          prefillIncidentId={sightingPrefillIncidentId}
          onClose={() => {
            setIsReportSightingOpen(false);
            setSightingPrefillIncidentId(undefined);
          }}
          onSubmit={(data) => {
            const res = dataStore.createSighting(data);
            setIsReportSightingOpen(false);
            setSightingPrefillIncidentId(undefined);
            if (res.linkedIncident) {
              setSelectedIncidentId(res.linkedIncident.id);
            }
          }}
        />
      )}

      {/* Screen 6 Modal: Lost Item Form */}
      {isReportLostItemOpen && (
        <ReportItemModal
          type="lost"
          currentLang={currentLang}
          onClose={() => setIsReportLostItemOpen(false)}
          onSubmit={(data) => {
            dataStore.createItemReport(data);
            setIsReportLostItemOpen(false);
            setActiveTab('items');
          }}
        />
      )}

      {/* Screen 6 Modal: Found Item Form */}
      {isReportFoundItemOpen && (
        <ReportItemModal
          type="found"
          currentLang={currentLang}
          onClose={() => setIsReportFoundItemOpen(false)}
          onSubmit={(data) => {
            dataStore.createItemReport(data);
            setIsReportFoundItemOpen(false);
            setActiveTab('items');
          }}
        />
      )}

      {/* Screen 7: Notifications Modal */}
      {isNotificationsOpen && (
        <NotificationsModal
          notifications={notifications}
          currentLang={currentLang}
          onClose={() => setIsNotificationsOpen(false)}
          onMarkRead={(id) => dataStore.markNotificationRead(id)}
          onRetryFailed={(id) => dataStore.retryFailedNotification(id)}
          onSelectIncident={(id) => {
            setSelectedIncidentId(id);
            setIsNotificationsOpen(false);
          }}
        />
      )}

      {/* 14 Demo Scenarios Automated Runner */}
      {isDemosOpen && (
        <DemoScenariosModal
          currentLang={currentLang}
          onClose={() => setIsDemosOpen(false)}
          onRunScenario={(scenarioId) => dataStore.runDemoScenario(scenarioId)}
          onResetSeed={() => dataStore.resetToSeedData()}
          onNavigateToTab={(tab) => setActiveTab(tab)}
          onSelectIncident={(id) => setSelectedIncidentId(id)}
        />
      )}
    </div>
  );
}
