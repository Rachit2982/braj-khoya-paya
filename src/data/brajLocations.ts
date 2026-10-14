import { LocationPoint } from '../types';

export const BRAJ_LANDMARKS: LocationPoint[] = [
  {
    landmarkId: 'bb_vrn',
    landmarkName: 'Shri Banke Bihari Temple',
    town: 'Vrindavan',
    specificSpot: 'Gate No. 2 (VIP / Parikrama Entry)',
    lat: 27.5815,
    lng: 77.7001,
  },
  {
    landmarkId: 'pm_vrn',
    landmarkName: 'Prem Mandir',
    town: 'Vrindavan',
    specificSpot: 'Main Gate & Musical Fountain Garden',
    lat: 27.5718,
    lng: 77.6743,
  },
  {
    landmarkId: 'iskcon_vrn',
    landmarkName: 'ISKCON Vrindavan (Sri Krishna Balaram Mandir)',
    town: 'Vrindavan',
    specificSpot: 'Samadhi Lawn & Gate 1',
    lat: 27.5729,
    lng: 77.6836,
  },
  {
    landmarkId: 'rr_vrn',
    landmarkName: 'Radha Raman Temple',
    town: 'Vrindavan',
    specificSpot: 'Courtyard & Narrow Alley',
    lat: 27.5847,
    lng: 77.7029,
  },
  {
    landmarkId: 'nv_vrn',
    landmarkName: 'Nidhivan Holy Grove',
    town: 'Vrindavan',
    specificSpot: 'Outer Entry Gate & Shoe Stand',
    lat: 27.5833,
    lng: 77.6989,
  },
  {
    landmarkId: 'kg_vrn',
    landmarkName: 'Keshi Ghat (Yamuna Riverbank)',
    town: 'Vrindavan',
    specificSpot: 'Aarti Steps & Boat Jetty',
    lat: 27.5862,
    lng: 77.7061,
  },
  {
    landmarkId: 'chhatikara_vrn',
    landmarkName: 'Chhatikara Mor Bus Stand',
    town: 'Vrindavan',
    specificSpot: 'National Highway Crossing & Auto Stand',
    lat: 27.5592,
    lng: 77.6481,
  },
  {
    landmarkId: 'kj_mth',
    landmarkName: 'Shri Krishna Janmabhoomi Complex',
    town: 'Mathura',
    specificSpot: 'Gate No. 1 (Security & Cloak Room)',
    lat: 27.5052,
    lng: 77.6698,
  },
  {
    landmarkId: 'vg_mth',
    landmarkName: 'Vishram Ghat (Yamuna Main Ghat)',
    town: 'Mathura',
    specificSpot: 'Yamuna Evening Aarti Platform',
    lat: 27.5011,
    lng: 77.6844,
  },
  {
    landmarkId: 'dwk_mth',
    landmarkName: 'Dwarkadhish Temple',
    town: 'Mathura',
    specificSpot: 'Temple Entrance Stairs',
    lat: 27.5005,
    lng: 77.6838,
  },
  {
    landmarkId: 'mj_mth',
    landmarkName: 'Mathura Junction Railway Station',
    town: 'Mathura',
    specificSpot: 'Platform 1 Main Exit & Pilgrim Help Chowki',
    lat: 27.4851,
    lng: 77.6734,
  },
  {
    landmarkId: 'gvd_dg',
    landmarkName: 'Daan Ghati Temple (Govardhan)',
    town: 'Govardhan',
    specificSpot: 'Parikrama Starting Point & Milk Abhishek Counter',
    lat: 27.4975,
    lng: 77.4642,
  },
  {
    landmarkId: 'rk_gvd',
    landmarkName: 'Radha Kund & Shyam Kund',
    town: 'Govardhan',
    specificSpot: 'Holy Bath Steps (Ghat)',
    lat: 27.5255,
    lng: 77.4947,
  },
  {
    landmarkId: 'bar_shriji',
    landmarkName: 'Shriji Mandir (Radha Rani Temple)',
    town: 'Barsana',
    specificSpot: 'Hill Stairs Entry & Brahmagiri Base',
    lat: 27.6492,
    lng: 77.3758,
  },
  {
    landmarkId: 'gokul_rr',
    landmarkName: 'Raman Reti Holy Sand Ashram',
    town: 'Gokul',
    specificSpot: 'Pilgrim Sand Grounds & Deer Park Gate',
    lat: 27.4372,
    lng: 77.7214,
  },
];

/**
 * Calculates Haversine distance in kilometers between two GPS points
 */
export function calculateHaversineDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}
