# Braj Khoya-Paya (ब्रज खोया-पाया)
### Lost-and-Found & Sighting Platform for Vrindavan, Mathura, and the Braj Region

---

## 1. Executive Summary & Purpose

**Braj Khoya-Paya** is a mobile-first, responsive humanitarian platform engineered specifically for the Braj pilgrimage corridor (Vrindavan, Mathura, Govardhan, Barsana, and Gokul). During festivals (Janmashtami, Radhashtami, Holi, Guru Purnima) and daily Parikrama circuits, hundreds of thousands of pilgrims gather in crowded shrines like Banke Bihari, Prem Mandir, and Vishram Ghat.

The platform provides a decentralized, privacy-first system connecting families reporting missing persons, citizens submitting sightings, and pilgrims recovering lost belongings.

### Core Principles & Boundaries
1. **Historical Sighting Preservation, Not Live Tracking**: Sighting records represent discrete observations at specific times and places. The system strictly avoids misleading continuous GPS tracking visuals.
2. **AI Assistance as Candidate Suggestions**: Candidate matches generated via perceptual image hashing (dHash), demographic compatibility, clothing semantic overlap, and geographic proximity are **never declared as confirmed identities**. Human verification at police chowkis or temple welfare booths is mandatory.
3. **Privacy by Design**: Personal phone numbers, full residential addresses, Aadhaar numbers, and sensitive device credentials are separated from public views.

---

## 2. Technical Architecture

```
┌────────────────────────────────────────────────────────────────────────┐
│                          PRESENTATION TIER                             │
│  React 19 + TypeScript + Tailwind CSS                                  │
│  • Responsive Web & App-like Mobile Shell (Touch Targets ≥ 44px)        │
│  • Full Bilingual Localization (English & हिन्दी)                      │
│  • Zero-Pill Typography & Anti-Slop Visual Hierarchy                   │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│                         MODULAR SERVICES TIER                          │
│  • Matching Engine (evaluatePersonMatch, evaluateItemMatch)            │
│  • Image Perceptual Hashing (dHash 64-bit gradient fingerprinting)     │
│  • Geolocation & Proximity (Haversine distance for Braj shrines)       │
│  • Reactive DataStore with LocalStorage persistence & Audit Logger     │
│  • 14 Master Demo Scenarios Automated Runner Engine                    │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│                          DATA SCHEMA TIER                              │
│  • Incidents (Missing reports with dHash, category, contact tier)      │
│  • Sightings (Observations with presence: Yes / No / Unknown)          │
│  • Belongings (Lost & Found items with secret proof challenge)         │
│  • Timeline Events (Preserved observation points)                      │
│  • Audit Logs & Abuse Reports (Tamper-evident logs)                    │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Database Schema Contract

### `incidents` (Missing Persons)
| Column | Type | Constraints / Description |
|---|---|---|
| `id` | VARCHAR(32) | Primary Key (e.g. `BKP-MP-101`) |
| `category` | VARCHAR(24) | `child` \| `elderly` \| `vulnerable` \| `general_adult` |
| `name` | VARCHAR(120) | Person name or descriptive label |
| `approx_age` | INTEGER | Estimated age in years |
| `gender` | VARCHAR(16) | `male` \| `female` \| `other` \| `unknown` |
| `clothing` | TEXT | Description of clothing, scarf, footwear |
| `distinguishing_features` | TEXT | Tilak, scars, walking stick, spectacles |
| `last_seen_landmark_id` | VARCHAR(32) | Reference to Braj landmark (lat, lng, town) |
| `last_seen_datetime` | TIMESTAMPTZ | Disappearance timestamp |
| `photo_url` | TEXT | Stored image URI |
| `photo_hash` | VARCHAR(16) | 64-bit hexadecimal dHash gradient fingerprint |
| `reporter_contact` | JSONB | Encrypted contact (Name, Phone, Relation) |
| `status` | VARCHAR(32) | `submitted` \| `under_review` \| `searching` \| `possible_match` \| `verification_pending` \| `reunited` \| `unresolved` \| `closed` |
| `closure_reason` | TEXT | Mandatory reason recorded on case closure |
| `linked_sighting_ids` | TEXT[] | Array of confirmed sighting IDs |

### `sightings` (Found Person Observations)
| Column | Type | Constraints / Description |
|---|---|---|
| `id` | VARCHAR(32) | Primary Key (e.g. `BKP-ST-201`) |
| `incident_id` | VARCHAR(32) | Optional Foreign Key to `incidents.id` |
| `observation_landmark_id` | VARCHAR(32) | Braj shrine or street coordinates |
| `observation_datetime` | TIMESTAMPTZ | Actual time citizen spotted person |
| `submission_datetime` | TIMESTAMPTZ | Time report was submitted (distinct) |
| `currently_present` | VARCHAR(16) | `yes` \| `no` \| `unknown` |
| `last_confirmed_present_time` | VARCHAR(32) | When person was last seen before departing |
| `last_observed_direction` | TEXT | Direction of travel (e.g. towards Chhatikara) |
| `visible_clothing` | TEXT | Attire observed at the spot |
| `photo_hash` | VARCHAR(16) | dHash fingerprint |

### `items` (Lost & Found Belongings)
| Column | Type | Constraints / Description |
|---|---|---|
| `id` | VARCHAR(32) | Primary Key (e.g. `BKP-IT-301`) |
| `type` | VARCHAR(16) | `lost` \| `found` |
| `category` | VARCHAR(32) | `wallet` \| `phone` \| `bag` \| `keys` \| `document` \| `jewellery` \| `other` |
| `title` | VARCHAR(120) | Brand, model, color |
| `secret_verification_question` | TEXT | Secret proof question for claimant |
| `claims_count` | INTEGER | Competing claims (triggers dual-claim safeguard) |
| `status` | VARCHAR(32) | `reported_lost` \| `reported_found` \| `claimed_pending` \| `verified_returned` |

---

## 4. Master Screen Map

- **Screen 1: Home Dashboard (`HomeDashboard.tsx`)**
  - 4 Hero Actions (Report Missing Person, Report Found Person, Report Lost Item, Report Found Item)
  - Emergency Helplines Strip (UP Police 112, Childline 1098, Vrindavan Pilgrim Chowki, Govardhan Control)
  - Interactive Braj Shrines Map & Historical Sighting Trails
  - Urgent Active Cases Feed with Town Filter (Vrindavan, Mathura, Govardhan, Barsana, Gokul)
  - Bilingual Toggle (English / हिन्दी) & Role Switcher

- **Screen 2: Missing-Person Form (`MissingPersonForm.tsx`)**
  - Category selector with age bracket rules
  - Client-side perceptual dHash calculation with duplicate check
  - Braj landmark selector (15 sacred shrines) + specific gate
  - Encrypted reporter contact collection + consent disclaimer

- **Screen 3: Found-Person Sighting Form (`FoundSightingForm.tsx`)**
  - Distinct observation timestamp vs submission timestamp
  - **Presence toggle: YES / NO / UNKNOWN**
  - Last confirmed observation time & movement direction recording
  - Safety & condition notes

- **Screen 4: Possible-Match Results (`PossibleMatchesView.tsx`)**
  - Multi-signal transparent breakdown (Visual, Age, Clothing, Location, Time)
  - Safe non-sensitive descriptions (no private contact exposed)
  - "Candidate Match - Not Confirmed Identity" prominent disclaimer
  - Actions: Request Authorized Verification, Link Sighting, Report False Positive

- **Screen 5: Chronological Incident Timeline (`IncidentTimelineView.tsx`)**
  - Timestamped sequence: Report -> Sighting 1 -> Person Left Spot -> Sighting 2 at Police Chowki -> Match Evaluated -> Reunited
  - Preserved observation checkpoints without continuous GPS tracking
  - Interactive Sighting Path Viewer

- **Screen 6: Lost & Found Items Desk (`LostFoundItemsView.tsx` & `ReportItemModal.tsx`)**
  - Wallets, mobile phones, bags, keys, IDs, jewellery
  - Masked sensitive data (no passwords, full Aadhaar, cash totals)
  - Ownership challenge modal with secret proof questions
  - Multiple claimant pending review safeguard

- **Screen 7: Notifications Center (`NotificationsModal.tsx`)**
  - Match alerts, presence updates, handover status
  - **Delivery status indicator (Delivered, SMS Sent, Delivery Failed with 1-click retry)**

- **Screen 8: Administrator & Reviewer Console (`AdminDashboard.tsx`)**
  - Status transition workflow: Submitted -> Under Review -> Searching -> Verification Pending -> Reunited -> Closed
  - Mandatory closure reason note (for tamper-evident audit)
  - Duplicate incident manager & abuse report review queue
  - Chronological system audit logs table

---

## 5. All 14 Demo Scenarios Tested & Built-in

The application includes a 1-click automated scenario runner in the top navigation bar (`Demo Scenarios (14)`):
1. **Scenario 1**: Family files missing-child report for Kavya Singh at Banke Bihari with image hashing.
2. **Scenario 2**: Citizen submits found-person sighting at Radha Raman Temple (900m away).
3. **Scenario 3**: Matching system identifies possible match (94% score) with uncertainty disclaimer.
4. **Scenario 4**: Two sightings (ISKCON & Chhatikara Mor shelter) linked to Case #BKP-MP-101.
5. **Scenario 5**: Reporter updates presence: person has left ISKCON at 11:55 AM heading toward outer road.
6. **Scenario 6**: Historical sighting preserved without claiming live GPS location.
7. **Scenario 7**: Uploading an identical image triggers dHash duplicate image detection (distance <= 2).
8. **Scenario 8**: Two similar-looking children kept strictly as separate candidates pending human review.
9. **Scenario 9**: Lost WildHorn wallet matched with found wallet at Vishram Ghat Chowki.
10. **Scenario 10**: Two citizens claim the same wallet; system holds status as "Claimed - Verification Pending".
11. **Scenario 11**: Citizen flags abusive report; item is suppressed from public view and queued for admin review.
12. **Scenario 12**: Simulated SMS gateway failure displays "Delivery Failed" with 1-click retry button.
13. **Scenario 13**: Chowki officer verifies Aadhaar & logs official handover as "Reunited / Resolved".
14. **Scenario 14**: Case #BKP-MP-103 marked "Unresolved" remains fully searchable for future sightings.

---

## 6. Environment Variables (`.env.example`)

```bash
# GEMINI_API_KEY: Optional - used for visual feature extraction assistance
GEMINI_API_KEY="YOUR_API_KEY"

# APP_URL: The hosted URL of the application
APP_URL="https://your-applet-domain.run.app"
```

---

## 7. Setup & Run Instructions

```bash
# Install dependencies
npm install

# Start Vite development server on port 3000
npm run dev

# Build for production
npm run build

# Run TypeScript linter
npm run lint
```
