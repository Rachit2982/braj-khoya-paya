import {
  Incident,
  Sighting,
  ItemReport,
  MatchCandidate,
  MatchScoreBreakdown,
} from '../types';
import {
  computeHammingDistance,
  hammingDistanceToSimilarityPercent,
} from './imageHash';
import { calculateHaversineDistanceKm } from '../data/brajLocations';

/**
 * Tokenize descriptive text into normalized keywords for attribute comparison
 */
function extractKeywords(text: string): Set<string> {
  if (!text) return new Set();
  const normalized = text
    .toLowerCase()
    .replace(/[^\w\s\u0900-\u097F]/g, ' ') // keep latin & devanagari characters
    .split(/\s+/)
    .filter((w) => w.length > 2);
  return new Set(normalized);
}

/**
 * Calculates Jaccard similarity coefficient between two text fields
 */
function calculateTextOverlap(text1: string, text2: string): number {
  const set1 = extractKeywords(text1);
  const set2 = extractKeywords(text2);
  if (set1.size === 0 || set2.size === 0) return 30; // neutral fallback if sparse

  let intersection = 0;
  for (const word of set1) {
    if (set2.has(word)) intersection++;
  }

  const union = new Set([...set1, ...set2]).size;
  return union === 0 ? 0 : Math.round((intersection / union) * 100);
}

/**
 * Calculates Age compatibility score based on category and age difference
 */
function calculateAgeScore(incident: Incident, sighting: Sighting): { score: number; reason?: string } {
  const ageDiff = Math.abs(incident.approxAge - sighting.approxAge);

  if (incident.category === 'child') {
    // Child age estimation is narrower: +/- 2 years is very likely, >4 years is unlikely
    if (ageDiff <= 1) return { score: 95, reason: 'Age closely matches child bracket' };
    if (ageDiff <= 3) return { score: 75, reason: 'Age within child margin of error' };
    if (ageDiff <= 5) return { score: 45, reason: 'Age divergence in child category' };
    return { score: 10, reason: 'Significant age divergence for child' };
  }

  if (incident.category === 'elderly') {
    // Elderly age estimation has wider variance: +/- 5-8 years
    if (ageDiff <= 5) return { score: 90, reason: 'Age aligns with senior citizen profile' };
    if (ageDiff <= 10) return { score: 70, reason: 'Acceptable senior age estimate range' };
    return { score: 35, reason: 'Age difference exceeds typical senior variance' };
  }

  // Adult / General
  if (ageDiff <= 4) return { score: 90, reason: 'Age closely aligned' };
  if (ageDiff <= 10) return { score: 70, reason: 'Age within acceptable adult range' };
  return { score: 40, reason: 'Moderate age difference' };
}

/**
 * Calculates Geolocation proximity score between two Braj landmarks
 */
function calculateLocationScore(
  incident: Incident,
  sighting: Sighting
): { score: number; distanceKm: number; reason: string } {
  const distKm = calculateHaversineDistanceKm(
    incident.lastSeenLocation.lat,
    incident.lastSeenLocation.lng,
    sighting.observationLocation.lat,
    sighting.observationLocation.lng
  );

  // Same town / nearby shrine in Braj
  if (distKm <= 1.5) {
    return { score: 95, distanceKm: distKm, reason: `Very close proximity (${distKm} km within ${sighting.observationLocation.town})` };
  }
  if (distKm <= 5.0) {
    return { score: 80, distanceKm: distKm, reason: `Nearby transit zone (${distKm} km)` };
  }
  if (distKm <= 15.0) {
    return { score: 60, distanceKm: distKm, reason: `Accessible within Braj pilgrim corridor (${distKm} km)` };
  }
  return { score: 35, distanceKm: distKm, reason: `Distant Braj sector (${distKm} km)` };
}

/**
 * Calculates Time window score
 */
function calculateTimeScore(
  incident: Incident,
  sighting: Sighting
): { score: number; reason: string } {
  const lastSeenMs = new Date(incident.lastSeenDateTime).getTime();
  const observedMs = new Date(sighting.observationDateTime).getTime();

  // If sighting occurred significantly BEFORE the person went missing, unlikely
  const diffHours = (observedMs - lastSeenMs) / (1000 * 60 * 60);

  if (diffHours < -3) {
    return { score: 15, reason: 'Sighting recorded before reported disappearance' };
  }
  if (diffHours >= -3 && diffHours <= 0) {
    return { score: 70, reason: 'Sighting roughly concurrent with last seen window' };
  }
  if (diffHours > 0 && diffHours <= 12) {
    return { score: 95, reason: 'Sighting within critical first 12-hour window' };
  }
  if (diffHours <= 48) {
    return { score: 85, reason: 'Sighting within 48 hours of disappearance' };
  }
  if (diffHours <= 168) {
    return { score: 70, reason: 'Sighting within 7-day pilgrim window' };
  }
  return { score: 50, reason: 'Sighting after extended period' };
}

/**
 * Full Multi-Signal Person Matching Pipeline
 * Combines Visual + Age + Clothing + Location + Time into transparent candidate ranking
 */
export function evaluatePersonMatch(
  incident: Incident,
  sighting: Sighting
): MatchScoreBreakdown {
  const reasons: string[] = [];

  // 1. Visual Similarity (dHash Hamming distance)
  const hamming = computeHammingDistance(incident.photoHash, sighting.photoHash);
  const visualScore = hammingDistanceToSimilarityPercent(hamming);
  if (hamming <= 4) {
    reasons.push('Identical or near-identical image detected (dHash distance: ' + hamming + ')');
  } else if (visualScore >= 70) {
    reasons.push('High facial/visual feature resemblance (' + visualScore + '%)');
  } else {
    reasons.push('Moderate visual similarity (' + visualScore + '%)');
  }

  // 2. Gender check (hard filter penalty if contradictory)
  let genderPenalty = 1;
  if (
    incident.gender !== 'unknown' &&
    sighting.gender !== 'unknown' &&
    incident.gender !== sighting.gender
  ) {
    genderPenalty = 0.3;
    reasons.push('Reported gender differs (' + incident.gender + ' vs ' + sighting.gender + ')');
  }

  // 3. Age Compatibility
  const ageResult = calculateAgeScore(incident, sighting);
  if (ageResult.reason) reasons.push(ageResult.reason);

  // 4. Clothing & Distinctive Attributes
  const clothingOverlap = calculateTextOverlap(
    incident.clothing + ' ' + incident.distinguishingFeatures,
    sighting.visibleClothing + ' ' + sighting.notes
  );
  if (clothingOverlap > 40) {
    reasons.push('Consistent clothing/attribute description (' + clothingOverlap + '% match)');
  }

  // 5. Location Proximity
  const locResult = calculateLocationScore(incident, sighting);
  reasons.push(locResult.reason);

  // 6. Time Sequence
  const timeResult = calculateTimeScore(incident, sighting);
  reasons.push(timeResult.reason);

  // Weighted Total Score:
  // Visual: 35%, Age: 20%, Clothing: 15%, Location: 18%, Time: 12%
  const rawTotal =
    (visualScore * 0.35 +
      ageResult.score * 0.20 +
      clothingOverlap * 0.15 +
      locResult.score * 0.18 +
      timeResult.score * 0.12) *
    genderPenalty;

  const totalScore = Math.min(99, Math.max(12, Math.round(rawTotal)));

  let confidenceTier: 'high' | 'moderate' | 'low' = 'low';
  if (totalScore >= 72) confidenceTier = 'high';
  else if (totalScore >= 50) confidenceTier = 'moderate';

  return {
    visualSimilarityScore: visualScore,
    ageCompatibilityScore: ageResult.score,
    clothingScore: clothingOverlap,
    locationScore: locResult.score,
    timeScore: timeResult.score,
    totalScore,
    confidenceTier,
    reasons,
  };
}

/**
 * Duplicate Image vs Candidate Sighting Checker
 */
export function checkDuplicateSubmission(
  photoHash: string,
  existingIncidents: Incident[],
  existingSightings: Sighting[]
): {
  isDuplicateImage: boolean;
  duplicateType: 'identical_image' | 'existing_sighting' | 'none';
  matchedEntityId?: string;
  matchedEntityTitle?: string;
} {
  // Check against incidents
  for (const inc of existingIncidents) {
    const dist = computeHammingDistance(photoHash, inc.photoHash);
    if (dist <= 3) {
      return {
        isDuplicateImage: true,
        duplicateType: 'identical_image',
        matchedEntityId: inc.id,
        matchedEntityTitle: `Incident #${inc.id} (${inc.name})`,
      };
    }
  }

  // Check against sightings
  for (const st of existingSightings) {
    const dist = computeHammingDistance(photoHash, st.photoHash);
    if (dist <= 3) {
      return {
        isDuplicateImage: true,
        duplicateType: 'existing_sighting',
        matchedEntityId: st.id,
        matchedEntityTitle: `Sighting #${st.id} at ${st.observationLocation.landmarkName}`,
      };
    }
  }

  return {
    isDuplicateImage: false,
    duplicateType: 'none',
  };
}

/**
 * Item Matching Logic
 */
export function evaluateItemMatch(
  lostItem: ItemReport,
  foundItem: ItemReport
): { score: number; matchReasons: string[]; confidenceTier: 'high' | 'moderate' | 'low' } {
  // Hard category requirement
  if (lostItem.category !== foundItem.category) {
    return { score: 0, matchReasons: ['Categories do not match'], confidenceTier: 'low' };
  }

  const reasons: string[] = [`Matching category: ${lostItem.category.toUpperCase()}`];
  let score = 40; // Base match for same category

  // Color match
  const color1 = lostItem.color.toLowerCase();
  const color2 = foundItem.color.toLowerCase();
  if (color1.includes(color2) || color2.includes(color1)) {
    score += 25;
    reasons.push(`Matching color: ${lostItem.color}`);
  }

  // Brand match
  if (lostItem.brand && foundItem.brand) {
    if (lostItem.brand.toLowerCase() === foundItem.brand.toLowerCase()) {
      score += 20;
      reasons.push(`Matching brand: ${lostItem.brand}`);
    }
  }

  // Location proximity
  const distKm = calculateHaversineDistanceKm(
    lostItem.location.lat,
    lostItem.location.lng,
    foundItem.location.lat,
    foundItem.location.lng
  );
  if (distKm <= 3.0) {
    score += 15;
    reasons.push(`Reported in same Braj sector (${distKm} km)`);
  }

  const finalScore = Math.min(95, score);
  let confidenceTier: 'high' | 'moderate' | 'low' = 'low';
  if (finalScore >= 75) confidenceTier = 'high';
  else if (finalScore >= 50) confidenceTier = 'moderate';

  return { score: finalScore, matchReasons: reasons, confidenceTier };
}
