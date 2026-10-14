/**
 * Braj Khoya-Paya Type Definitions
 * Domain model for missing persons, sightings, lost/found items, and matching
 */

export type UserRole = 'public' | 'family' | 'reporter' | 'admin';
export type Language = 'en' | 'hi';

export type PersonCategory = 'child' | 'elderly' | 'vulnerable' | 'general_adult';

export type CaseStatus =
  | 'submitted'
  | 'under_review'
  | 'searching'
  | 'possible_match'
  | 'verification_pending'
  | 'found'
  | 'reunited'
  | 'unresolved'
  | 'closed';

export type PresenceStatus = 'yes' | 'no' | 'unknown';

export type ItemCategory =
  | 'wallet'
  | 'phone'
  | 'bag'
  | 'keys'
  | 'document'
  | 'jewellery'
  | 'other';

export type ItemReportType = 'lost' | 'found';

export type ItemStatus =
  | 'reported_lost'
  | 'reported_found'
  | 'claimed_pending'
  | 'verified_returned'
  | 'unclaimed';

export interface LocationPoint {
  landmarkId: string;
  landmarkName: string;
  town: 'Vrindavan' | 'Mathura' | 'Govardhan' | 'Barsana' | 'Gokul' | 'Other';
  specificSpot: string;
  lat: number;
  lng: number;
}

export interface ReporterContact {
  name: string;
  phone: string;
  relationship?: string;
  email?: string;
  isRegistered?: boolean;
}

export interface Incident {
  id: string; // e.g. BKP-MP-101
  category: PersonCategory;
  name: string; // or "Unknown child" if name undisclosed
  approxAge: number;
  gender: 'male' | 'female' | 'other' | 'unknown';
  clothing: string;
  languagesSpoken?: string;
  distinguishingFeatures: string;
  lastSeenLocation: LocationPoint;
  lastSeenDateTime: string;
  photoUrl: string;
  photoHash: string; // 64-bit dHash hex string
  reporterContact: ReporterContact; // private
  status: CaseStatus;
  closureReason?: string;
  createdAt: string;
  updatedAt: string;
  linkedSightingIds: string[];
  isDuplicateOf?: string; // If flagged as duplicate incident
  isAbuseFlagged?: boolean;
}

export interface Sighting {
  id: string; // e.g. BKP-ST-201
  incidentId?: string; // if linked to an incident
  photoUrl: string;
  photoHash: string;
  approxAge: number;
  gender: 'male' | 'female' | 'other' | 'unknown';
  visibleClothing: string;
  observationLocation: LocationPoint;
  observationDateTime: string;
  submissionDateTime: string;
  currentlyPresent: PresenceStatus;
  lastConfirmedPresentTime?: string;
  lastObservedDirection?: string;
  notes: string;
  conditionDescription?: string;
  reporterContact: ReporterContact; // secure
  verifiedByAdmin?: boolean;
  isFlaggedMisleading?: boolean;
}

export interface TimelineEvent {
  id: string;
  incidentId: string;
  eventType:
    | 'report_created'
    | 'sighting_added'
    | 'presence_updated_left'
    | 'possible_match_identified'
    | 'verification_requested'
    | 'verification_confirmed'
    | 'reunion_completed'
    | 'status_changed'
    | 'case_closed';
  title: string;
  description: string;
  timestamp: string;
  source: 'family' | 'citizen' | 'volunteer' | 'reporter' | 'admin' | 'matching_system';
  location?: LocationPoint;
  sightingId?: string;
  metadata?: Record<string, unknown>;
}

export interface MatchScoreBreakdown {
  visualSimilarityScore: number; // 0 - 100
  ageCompatibilityScore: number; // 0 - 100
  clothingScore: number; // 0 - 100
  locationScore: number; // 0 - 100
  timeScore: number; // 0 - 100
  totalScore: number; // weighted 0 - 100
  confidenceTier: 'high' | 'moderate' | 'low';
  reasons: string[];
}

export interface MatchCandidate {
  id: string;
  incidentId: string;
  sightingId: string;
  incident: Incident;
  sighting: Sighting;
  breakdown: MatchScoreBreakdown;
  status: 'candidate' | 'reviewed_accepted' | 'reviewed_rejected' | 'verification_pending';
  createdAt: string;
  notes?: string;
}

export interface ItemReport {
  id: string; // e.g. BKP-IT-301
  type: ItemReportType;
  category: ItemCategory;
  title: string;
  brand?: string;
  color: string;
  distinctiveFeatures: string;
  secretVerificationQuestion?: string; // used for proving ownership
  secretVerificationAnswerHash?: string;
  location: LocationPoint;
  dateTime: string;
  photoUrl: string;
  status: ItemStatus;
  reporterContact: ReporterContact;
  claimsCount: number;
  matchedItemId?: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'possible_match' | 'new_sighting' | 'presence_update' | 'verification' | 'item_match' | 'case_update';
  incidentId?: string;
  itemId?: string;
  timestamp: string;
  read: boolean;
  deliveryStatus: 'delivered' | 'failed' | 'simulated_sms';
  targetRole: UserRole;
}

export interface AuditLog {
  id: string;
  actorRole: UserRole;
  actorName: string;
  action: string;
  targetId: string;
  details: string;
  timestamp: string;
}

export interface AbuseReport {
  id: string;
  targetType: 'incident' | 'sighting' | 'item';
  targetId: string;
  reason: string;
  details: string;
  status: 'pending' | 'resolved' | 'dismissed';
  reportedAt: string;
  reporterIpOrContact: string;
}
