import React, { useState } from 'react';
import {
  PersonCategory,
  LocationPoint,
  Language,
  Incident,
} from '../types';
import { BRAJ_LANDMARKS } from '../data/brajLocations';
import { computeImageDHash, generateDeterministicHash } from '../services/imageHash';
import { checkDuplicateSubmission } from '../services/matchingEngine';
import {
  Upload,
  ShieldCheck,
  AlertCircle,
  X,
  MapPin,
  Check,
  Image as ImageIcon,
} from 'lucide-react';
import { getTranslation } from '../i18n/translations';

interface MissingPersonFormProps {
  currentLang: Language;
  existingIncidents: Incident[];
  onClose: () => void;
  onSubmit: (incidentData: Omit<Incident, 'id' | 'createdAt' | 'updatedAt' | 'linkedSightingIds'>) => void;
}

export const MissingPersonForm: React.FC<MissingPersonFormProps> = ({
  currentLang,
  existingIncidents,
  onClose,
  onSubmit,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(currentLang, key);

  const [category, setCategory] = useState<PersonCategory>('child');
  const [name, setName] = useState('');
  const [approxAge, setApproxAge] = useState<number>(6);
  const [gender, setGender] = useState<'male' | 'female' | 'other' | 'unknown'>('male');
  const [clothing, setClothing] = useState('');
  const [languagesSpoken, setLanguagesSpoken] = useState('Hindi');
  const [distinguishingFeatures, setDistinguishingFeatures] = useState('');

  // Location
  const [selectedLandmarkId, setSelectedLandmarkId] = useState(BRAJ_LANDMARKS[1].landmarkId); // Prem Mandir
  const [specificSpot, setSpecificSpot] = useState('');
  const [lastSeenDateTime, setLastSeenDateTime] = useState(
    new Date(Date.now() - 3600000).toISOString().slice(0, 16)
  );

  // Photo
  const [photoUrl, setPhotoUrl] = useState<string>(
    'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&auto=format&fit=crop&q=80'
  );
  const [photoHash, setPhotoHash] = useState<string>('A1B2C3D4E5F60718');
  const [isHashing, setIsHashing] = useState<boolean>(false);
  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null);

  // Contact
  const [reporterName, setReporterName] = useState('');
  const [reporterPhone, setReporterPhone] = useState('');
  const [reporterRelation, setReporterRelation] = useState('Parent');

  // Consent & Terms
  const [consentGiven, setConsentGiven] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (JPEG, PNG, WebP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Image size must be under 5MB.');
      return;
    }

    setErrorMsg('');
    setIsHashing(true);

    const reader = new FileReader();
    reader.onload = async (event) => {
      const dataUrl = event.target?.result as string;
      setPhotoUrl(dataUrl);

      // Compute perceptual hash
      const hash = await computeImageDHash(dataUrl);
      setPhotoHash(hash);
      setIsHashing(false);

      // Check duplicate
      const dup = checkDuplicateSubmission(hash, existingIncidents, []);
      if (dup.isDuplicateImage) {
        setDuplicateWarning(
          `Notice: An identical or near-identical image already exists in ${dup.matchedEntityTitle}. Your report will be cross-referenced.`
        );
      } else {
        setDuplicateWarning(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please provide the person name or identifier (e.g. "Unknown Child in yellow dress").');
      return;
    }
    if (!clothing.trim()) {
      setErrorMsg('Please describe clothing and visible attire.');
      return;
    }
    if (!reporterName.trim() || !reporterPhone.trim()) {
      setErrorMsg('Reporter contact name and phone number are required.');
      return;
    }
    if (!consentGiven) {
      setErrorMsg('Please acknowledge the privacy & verification notice.');
      return;
    }

    const landmark = BRAJ_LANDMARKS.find((lm) => lm.landmarkId === selectedLandmarkId) || BRAJ_LANDMARKS[0];
    const locationPoint: LocationPoint = {
      ...landmark,
      specificSpot: specificSpot.trim() || landmark.specificSpot,
    };

    onSubmit({
      category,
      name: name.trim(),
      approxAge,
      gender,
      clothing: clothing.trim(),
      languagesSpoken: languagesSpoken.trim(),
      distinguishingFeatures: distinguishingFeatures.trim(),
      lastSeenLocation: locationPoint,
      lastSeenDateTime: new Date(lastSeenDateTime).toISOString(),
      photoUrl,
      photoHash: photoHash || generateDeterministicHash(name),
      reporterContact: {
        name: reporterName.trim(),
        phone: reporterPhone.trim(),
        relationship: reporterRelation.trim(),
        isRegistered: true,
      },
      status: 'searching',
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
              <span>Screen 2</span>
            </div>
            <h2 className="text-lg font-bold font-serif text-white mt-0.5">
              {t('actionReportMissing')}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {duplicateWarning && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{duplicateWarning}</span>
            </div>
          )}

          {/* 1. Category Selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-800 block">
              Person Category (व्यक्ति की श्रेणी) *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'child', label: t('cat_child') },
                { id: 'elderly', label: t('cat_elderly') },
                { id: 'vulnerable', label: t('cat_vulnerable') },
                { id: 'general_adult', label: t('cat_general_adult') },
              ].map((c) => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => setCategory(c.id as PersonCategory)}
                  className={`p-2.5 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                    category === c.id
                      ? 'bg-orange-50 border-orange-500 text-orange-900 font-semibold ring-1 ring-orange-500'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Photo Upload & Hash Analysis */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-800 block">
              {t('photoUpload')} *
            </label>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3.5 bg-[#fbf9f4] border border-[#e6decb] rounded-lg">
              <div className="relative w-20 h-20 rounded-md overflow-hidden bg-slate-100 border border-slate-300 shrink-0">
                {photoUrl ? (
                  <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <ImageIcon className="w-6 h-6" />
                  </div>
                )}
                {isHashing && (
                  <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center text-[10px] text-white font-medium">
                    Hashing...
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-1.5">
                <input
                  type="file"
                  id="missing-photo-input"
                  accept="image/*"
                  onChange={handleImageFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="missing-photo-input"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 hover:border-slate-400 text-slate-700 text-xs font-semibold rounded-md shadow-2xs cursor-pointer transition-colors"
                >
                  <Upload className="w-3.5 h-3.5 text-slate-500" />
                  <span>Choose Photo (JPG / PNG)</span>
                </label>
                <p className="text-[11px] text-slate-500">
                  {t('photoUploadHint')}
                </p>
                {photoHash && (
                  <div className="text-[10px] text-slate-400 font-mono">
                    dHash Fingerprint: {photoHash}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 3. Basic Demographics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-800 block mb-1">
                Full Name / Identifier *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-orange-500"
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-800 block mb-1">
                {t('approxAge')} (Years) *
              </label>
              <input
                type="number"
                min="0"
                max="110"
                value={approxAge}
                onChange={(e) => setApproxAge(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-orange-500"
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
                className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-orange-500 bg-white"
              >
                <option value="male">{t('male')}</option>
                <option value="female">{t('female')}</option>
                <option value="other">{t('other')}</option>
                <option value="unknown">{t('unknown')}</option>
              </select>
            </div>
          </div>

          {/* 4. Clothing & Distinguishing Marks */}
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-800 block mb-1">
                {t('clothingDesc')} *
              </label>
              <textarea
                rows={2}
                value={clothing}
                onChange={(e) => setClothing(e.target.value)}
                placeholder={t('clothingPlaceholder')}
                className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-orange-500 resize-none"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-800 block mb-1">
                  {t('distinguishingMarks')}
                </label>
                <input
                  type="text"
                  value={distinguishingFeatures}
                  onChange={(e) => setDistinguishingFeatures(e.target.value)}
                  placeholder={t('distinguishingPlaceholder')}
                  className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-orange-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-800 block mb-1">
                  Languages Spoken
                </label>
                <input
                  type="text"
                  value={languagesSpoken}
                  onChange={(e) => setLanguagesSpoken(e.target.value)}
                  placeholder="e.g. Hindi, Braj Bhasha, Bengali"
                  className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-orange-500"
                />
              </div>
            </div>
          </div>

          {/* 5. Last Seen Location & Time */}
          <div className="bg-[#fcfaf5] p-3.5 rounded-lg border border-[#e8dfcf] space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
              <MapPin className="w-3.5 h-3.5 text-orange-600" />
              <span>{t('lastSeenDateTime')} & Location</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-medium text-slate-600 block mb-1">
                  {t('landmarkSelection')}
                </label>
                <select
                  value={selectedLandmarkId}
                  onChange={(e) => setSelectedLandmarkId(e.target.value)}
                  className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-orange-500 bg-white"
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
                  Specific Gate / Chowki / Area
                </label>
                <input
                  type="text"
                  value={specificSpot}
                  onChange={(e) => setSpecificSpot(e.target.value)}
                  placeholder="e.g. Near Gate 2 Parikrama line"
                  className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-orange-500 bg-white"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-medium text-slate-600 block mb-1">
                Last Seen Date & Time *
              </label>
              <input
                type="datetime-local"
                value={lastSeenDateTime}
                onChange={(e) => setLastSeenDateTime(e.target.value)}
                className="w-full sm:w-auto px-2.5 py-1.5 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-orange-500 bg-white"
                required
              />
            </div>
          </div>

          {/* 6. Secure Contact Info */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-800">
                Reporter Contact Details (Stored Privately) *
              </label>
              <span className="text-[11px] text-slate-500 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>Protected</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <input
                  type="text"
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  placeholder="Your Full Name"
                  className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-orange-500"
                  required
                />
              </div>
              <div>
                <input
                  type="tel"
                  value={reporterPhone}
                  onChange={(e) => setReporterPhone(e.target.value)}
                  placeholder="Phone Number (+91...)"
                  className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-orange-500"
                  required
                />
              </div>
              <div>
                <input
                  type="text"
                  value={reporterRelation}
                  onChange={(e) => setReporterRelation(e.target.value)}
                  placeholder="Relation (e.g. Mother/Father)"
                  className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-orange-500"
                />
              </div>
            </div>
            <p className="text-[11px] text-slate-500">
              {t('confidentialNotice')}
            </p>
          </div>

          {/* 7. Privacy & Consent Notice */}
          <div className="p-3 bg-[#f8fafc] border border-slate-200 rounded-lg text-xs space-y-2">
            <label className="flex items-start gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={consentGiven}
                onChange={(e) => setConsentGiven(e.target.checked)}
                className="mt-0.5 rounded text-orange-600 focus:ring-orange-500"
              />
              <span className="text-[11px] text-slate-600 leading-tight">
                I confirm this report is genuine. I understand that candidate matches generated by the system are preliminary aids for volunteer and temple chowki verification, and do not constitute automatic identity confirmation or guaranteed recovery.
              </span>
            </label>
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
              className="px-5 py-2 text-xs font-semibold rounded-md bg-orange-600 hover:bg-orange-700 text-white shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{t('submitReport')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
