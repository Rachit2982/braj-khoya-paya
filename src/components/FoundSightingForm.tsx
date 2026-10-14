import React, { useState } from 'react';
import {
  LocationPoint,
  PresenceStatus,
  Language,
  Sighting,
} from '../types';
import { BRAJ_LANDMARKS } from '../data/brajLocations';
import { computeImageDHash, generateDeterministicHash } from '../services/imageHash';
import {
  Upload,
  X,
  MapPin,
  Clock,
  Compass,
  AlertCircle,
  Check,
  Image as ImageIcon,
  ShieldCheck,
} from 'lucide-react';
import { getTranslation } from '../i18n/translations';

interface FoundSightingFormProps {
  currentLang: Language;
  prefillIncidentId?: string;
  onClose: () => void;
  onSubmit: (sightingData: Omit<Sighting, 'id' | 'submissionDateTime'>) => void;
}

export const FoundSightingForm: React.FC<FoundSightingFormProps> = ({
  currentLang,
  prefillIncidentId,
  onClose,
  onSubmit,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(currentLang, key);

  const [photoUrl, setPhotoUrl] = useState<string>(
    'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&auto=format&fit=crop&q=80'
  );
  const [photoHash, setPhotoHash] = useState<string>('A1B2C3D4E5F60729');
  const [isHashing, setIsHashing] = useState(false);

  const [approxAge, setApproxAge] = useState<number>(6);
  const [gender, setGender] = useState<'male' | 'female' | 'other' | 'unknown'>('male');
  const [visibleClothing, setVisibleClothing] = useState('');

  // Location
  const [selectedLandmarkId, setSelectedLandmarkId] = useState(BRAJ_LANDMARKS[2].landmarkId); // ISKCON
  const [specificSpot, setSpecificSpot] = useState('');

  // Observation Time vs Submission Time
  const [observationDateTime, setObservationDateTime] = useState(
    new Date(Date.now() - 1200000).toISOString().slice(0, 16)
  );

  // Presence state: CRITICAL requirement
  const [currentlyPresent, setCurrentlyPresent] = useState<PresenceStatus>('yes');
  const [lastConfirmedPresentTime, setLastConfirmedPresentTime] = useState('');
  const [lastObservedDirection, setLastObservedDirection] = useState('');

  // Notes & condition
  const [notes, setNotes] = useState('');

  // Reporter
  const [reporterName, setReporterName] = useState('');
  const [reporterPhone, setReporterPhone] = useState('');

  const [errorMsg, setErrorMsg] = useState('');

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (JPEG, PNG, WebP).');
      return;
    }

    setErrorMsg('');
    setIsHashing(true);

    const reader = new FileReader();
    reader.onload = async (event) => {
      const dataUrl = event.target?.result as string;
      setPhotoUrl(dataUrl);
      const hash = await computeImageDHash(dataUrl);
      setPhotoHash(hash);
      setIsHashing(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visibleClothing.trim()) {
      setErrorMsg('Please describe what clothing the observed person was wearing.');
      return;
    }
    if (currentlyPresent !== 'yes' && !lastObservedDirection.trim()) {
      setErrorMsg('Since the person has left or presence is unknown, please provide the last observed direction of movement.');
      return;
    }

    const landmark = BRAJ_LANDMARKS.find((lm) => lm.landmarkId === selectedLandmarkId) || BRAJ_LANDMARKS[0];
    const locationPoint: LocationPoint = {
      ...landmark,
      specificSpot: specificSpot.trim() || landmark.specificSpot,
    };

    onSubmit({
      incidentId: prefillIncidentId,
      photoUrl,
      photoHash: photoHash || generateDeterministicHash(visibleClothing),
      approxAge,
      gender,
      visibleClothing: visibleClothing.trim(),
      observationLocation: locationPoint,
      observationDateTime: new Date(observationDateTime).toISOString(),
      currentlyPresent,
      lastConfirmedPresentTime:
        currentlyPresent !== 'yes'
          ? lastConfirmedPresentTime.trim() || new Date(observationDateTime).toLocaleTimeString()
          : undefined,
      lastObservedDirection: currentlyPresent !== 'yes' ? lastObservedDirection.trim() : undefined,
      notes: notes.trim(),
      reporterContact: {
        name: reporterName.trim() || 'Anonymous Pilgrim',
        phone: reporterPhone.trim() || 'Unrecorded',
      },
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-xl border border-slate-200 max-w-2xl w-full my-auto overflow-hidden animate-fade-in">
        {/* Header */}
        <div className="bg-[#1e1b4b] text-white p-4 sm:p-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wide">
              <span>{t('regionTag')}</span>
              <span aria-hidden="true">·</span>
              <span>Screen 3</span>
            </div>
            <h2 className="text-lg font-bold font-serif text-white mt-0.5">
              {t('actionReportSighting')}
            </h2>
            {prefillIncidentId && (
              <p className="text-xs text-amber-200/90 mt-0.5">
                Linking to Case #{prefillIncidentId}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Photo Upload & Preview */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-800 block">
              Photograph of Sighting (Optional but highly recommended)
            </label>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3.5 bg-[#fbf9f4] border border-[#e6decb] rounded-lg">
              <div className="relative w-20 h-20 rounded-md overflow-hidden bg-slate-100 border border-slate-300 shrink-0">
                {photoUrl ? (
                  <img src={photoUrl} alt="Sighting Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <ImageIcon className="w-6 h-6" />
                  </div>
                )}
                {isHashing && (
                  <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center text-[10px] text-white">
                    Hashing...
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-1">
                <input
                  type="file"
                  id="sighting-photo-input"
                  accept="image/*"
                  onChange={handleImageFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="sighting-photo-input"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 hover:border-slate-400 text-slate-700 text-xs font-semibold rounded-md shadow-2xs cursor-pointer transition-colors"
                >
                  <Upload className="w-3.5 h-3.5 text-slate-500" />
                  <span>Upload Sighting Photo</span>
                </label>
                <p className="text-[11px] text-slate-500">
                  Takes perceptual dHash for matching against missing reports without exposing personal face archives.
                </p>
              </div>
            </div>
          </div>

          {/* Observed Attributes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-800 block mb-1">
                {t('approxAge')}
              </label>
              <input
                type="number"
                min="0"
                max="110"
                value={approxAge}
                onChange={(e) => setApproxAge(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-amber-500"
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-800 block mb-1">
                {t('gender')}
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-amber-500 bg-white"
              >
                <option value="male">{t('male')}</option>
                <option value="female">{t('female')}</option>
                <option value="other">{t('other')}</option>
                <option value="unknown">{t('unknown')}</option>
              </select>
            </div>

            <div className="sm:col-span-1">
              <label className="text-xs font-semibold text-slate-800 block mb-1">
                Observation Time *
              </label>
              <input
                type="datetime-local"
                value={observationDateTime}
                onChange={(e) => setObservationDateTime(e.target.value)}
                className="w-full px-2 py-2 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-amber-500 bg-white"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-800 block mb-1">
              {t('clothingDesc')} *
            </label>
            <input
              type="text"
              value={visibleClothing}
              onChange={(e) => setVisibleClothing(e.target.value)}
              placeholder="e.g. Yellow kurta, dusty blue sandals, carrying red bag..."
              className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-amber-500"
              required
            />
          </div>

          {/* Sighting Location */}
          <div className="bg-[#fcfaf5] p-3.5 rounded-lg border border-[#e8dfcf] space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
              <MapPin className="w-3.5 h-3.5 text-amber-600" />
              <span>Observation Landmark in Braj</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-medium text-slate-600 block mb-1">
                  Braj Shrine / Spot
                </label>
                <select
                  value={selectedLandmarkId}
                  onChange={(e) => setSelectedLandmarkId(e.target.value)}
                  className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-amber-500 bg-white"
                >
                  {BRAJ_LANDMARKS.map((lm) => (
                    <option key={lm.landmarkId} value={lm.landmarkId}>
                      {lm.town} · {lm.landmarkName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-medium text-slate-600 block mb-1">
                  Specific Gate / Alley / Stall
                </label>
                <input
                  type="text"
                  value={specificSpot}
                  onChange={(e) => setSpecificSpot(e.target.value)}
                  placeholder="e.g. Near Parikrama exit stall"
                  className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-amber-500 bg-white"
                />
              </div>
            </div>
          </div>

          {/* CRITICAL: Presence Status (Currently Present vs Left Spot) */}
          <div className="p-4 bg-amber-50/60 border-2 border-amber-300 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-amber-950 block">
                {t('isCurrentlyPresent')} *
              </label>
              <span className="text-[10px] text-amber-800 font-semibold uppercase">Crucial Sighting Signal</span>
            </div>

            {/* Segmented Presence Selector */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setCurrentlyPresent('yes')}
                className={`py-2 px-3 text-xs font-semibold rounded-md border text-center transition-colors cursor-pointer ${
                  currentlyPresent === 'yes'
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Yes, Present Now
              </button>
              <button
                type="button"
                onClick={() => setCurrentlyPresent('no')}
                className={`py-2 px-3 text-xs font-semibold rounded-md border text-center transition-colors cursor-pointer ${
                  currentlyPresent === 'no'
                    ? 'bg-amber-600 border-amber-600 text-white shadow-xs'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                No, Person Has Left
              </button>
              <button
                type="button"
                onClick={() => setCurrentlyPresent('unknown')}
                className={`py-2 px-3 text-xs font-semibold rounded-md border text-center transition-colors cursor-pointer ${
                  currentlyPresent === 'unknown'
                    ? 'bg-slate-700 border-slate-700 text-white shadow-xs'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Unknown / Unsure
              </button>
            </div>

            {currentlyPresent !== 'yes' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-amber-200">
                <div>
                  <label className="text-[11px] font-semibold text-amber-900 block mb-1">
                    {t('lastPresentTime')}
                  </label>
                  <input
                    type="text"
                    value={lastConfirmedPresentTime}
                    onChange={(e) => setLastConfirmedPresentTime(e.target.value)}
                    placeholder="e.g. 11:55 AM, 20 mins ago"
                    className="w-full px-2.5 py-1.5 border border-amber-300 rounded-md text-xs bg-white"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-amber-900 block mb-1">
                    {t('observedDirection')} *
                  </label>
                  <input
                    type="text"
                    value={lastObservedDirection}
                    onChange={(e) => setLastObservedDirection(e.target.value)}
                    placeholder="e.g. Moving toward Chhatikara road auto stand"
                    className="w-full px-2.5 py-1.5 border border-amber-300 rounded-md text-xs bg-white"
                    required
                  />
                </div>
              </div>
            )}
          </div>

          {/* Condition & Safety Notes */}
          <div>
            <label className="text-xs font-semibold text-slate-800 block mb-1">
              {t('conditionNotes')}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t('conditionPlaceholder')}
              className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-amber-500 resize-none"
            />
          </div>

          {/* Reporter Contact (Optional / Secure) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-800">
                Reporter Contact (Kept Confidential)
              </label>
              <span className="text-[11px] text-slate-500 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>Private</span>
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                placeholder="Your Name (or Temple Volunteer)"
                className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs"
              />
              <input
                type="tel"
                value={reporterPhone}
                onChange={(e) => setReporterPhone(e.target.value)}
                placeholder="Phone Number (for verification callback)"
                className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs"
              />
            </div>
          </div>

          {/* Notice on observation vs submission timestamp */}
          <div className="p-2.5 bg-slate-50 rounded border border-slate-200 text-[11px] text-slate-500 flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>
              Submission timestamp ({new Date().toLocaleTimeString()}) will be stored distinctly from your observation time to preserve authentic case chronology.
            </span>
          </div>

          {/* Form Actions */}
          <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 transition-colors cursor-pointer"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold rounded-md bg-amber-600 hover:bg-amber-700 text-white shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Submit Sighting</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
