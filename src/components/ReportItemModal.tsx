import React, { useState } from 'react';
import {
  ItemReport,
  ItemCategory,
  ItemReportType,
  LocationPoint,
  Language,
} from '../types';
import { BRAJ_LANDMARKS } from '../data/brajLocations';
import { X, Check, Upload, ShieldCheck, AlertCircle } from 'lucide-react';
import { getTranslation } from '../i18n/translations';

interface ReportItemModalProps {
  type: ItemReportType;
  currentLang: Language;
  onClose: () => void;
  onSubmit: (data: Omit<ItemReport, 'id' | 'createdAt' | 'claimsCount'>) => void;
}

export const ReportItemModal: React.FC<ReportItemModalProps> = ({
  type,
  currentLang,
  onClose,
  onSubmit,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(currentLang, key);

  const [category, setCategory] = useState<ItemCategory>('wallet');
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState('');
  const [color, setColor] = useState('');
  const [distinctiveFeatures, setDistinctiveFeatures] = useState('');
  const [secretQuestion, setSecretQuestion] = useState('');
  const [selectedLandmarkId, setSelectedLandmarkId] = useState(BRAJ_LANDMARKS[8].landmarkId); // Vishram Ghat
  const [dateTime, setDateTime] = useState(new Date().toISOString().slice(0, 16));
  const [photoUrl, setPhotoUrl] = useState(
    'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&auto=format&fit=crop&q=80'
  );
  const [reporterName, setReporterName] = useState('');
  const [reporterPhone, setReporterPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !color.trim()) {
      setErrorMsg('Item title and color are required.');
      return;
    }
    if (!reporterName.trim() || !reporterPhone.trim()) {
      setErrorMsg('Reporter name and phone are required.');
      return;
    }

    const landmark = BRAJ_LANDMARKS.find((lm) => lm.landmarkId === selectedLandmarkId) || BRAJ_LANDMARKS[0];
    const locationPoint: LocationPoint = {
      ...landmark,
      specificSpot: landmark.specificSpot,
    };

    onSubmit({
      type,
      category,
      title: title.trim(),
      brand: brand.trim() || undefined,
      color: color.trim(),
      distinctiveFeatures: distinctiveFeatures.trim(),
      secretVerificationQuestion: secretQuestion.trim() || undefined,
      location: locationPoint,
      dateTime: new Date(dateTime).toISOString(),
      photoUrl,
      status: type === 'lost' ? 'reported_lost' : 'reported_found',
      reporterContact: {
        name: reporterName.trim(),
        phone: reporterPhone.trim(),
      },
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-xl border border-slate-200 max-w-lg w-full my-auto overflow-hidden animate-fade-in">
        <div className="bg-[#1e1b4b] text-white p-4 flex items-center justify-between">
          <h2 className="text-sm font-bold font-serif text-white">
            {type === 'lost' ? 'Report Lost Belonging' : 'Report Found Belonging'}
          </h2>
          <button onClick={onClose} className="text-slate-300 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs max-h-[80vh] overflow-y-auto">
          {errorMsg && (
            <div className="p-2.5 bg-red-50 border border-red-200 rounded text-red-700 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Category */}
          <div>
            <label className="font-semibold text-slate-800 block mb-1">Item Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ItemCategory)}
              className="w-full px-3 py-2 border border-slate-200 rounded-md bg-white"
            >
              <option value="wallet">Wallet / Purse</option>
              <option value="phone">Mobile Phone</option>
              <option value="bag">Bag / Luggage</option>
              <option value="keys">Keys / Keyring</option>
              <option value="document">Aadhaar / ID Card / Train Ticket</option>
              <option value="jewellery">Jewellery / Gold / Silver</option>
              <option value="other">Other Belongings / Puja Samagri</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-slate-800 block mb-1">Item Title / Model *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Brown Leather WildHorn Wallet"
              className="w-full px-3 py-2 border border-slate-200 rounded-md"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-800 block mb-1">Brand (if known)</label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g. Samsung, WildHorn, Fastrack"
                className="w-full px-3 py-2 border border-slate-200 rounded-md"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-800 block mb-1">Primary Color *</label>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="e.g. Dark Brown, Black, Red"
                className="w-full px-3 py-2 border border-slate-200 rounded-md"
                required
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-800 block mb-1">Distinctive Features</label>
            <textarea
              rows={2}
              value={distinctiveFeatures}
              onChange={(e) => setDistinctiveFeatures(e.target.value)}
              placeholder="e.g. Keyring with brass bell, scratches on corner, sticker..."
              className="w-full px-3 py-2 border border-slate-200 rounded-md resize-none"
            />
          </div>

          {/* Secret Verification Question */}
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-md space-y-1">
            <label className="font-semibold text-amber-950 block">
              Secret Proof Question (For Owner Verification)
            </label>
            <p className="text-[11px] text-amber-800">
              Only the legitimate owner will be able to answer this during claim verification.
            </p>
            <input
              type="text"
              value={secretQuestion}
              onChange={(e) => setSecretQuestion(e.target.value)}
              placeholder="e.g. What specific receipt/paper is folded in the inner card slot?"
              className="w-full px-2.5 py-1.5 border border-amber-300 rounded-md bg-white text-xs mt-1"
            />
          </div>

          {/* Location & Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-800 block mb-1">Braj Landmark</label>
              <select
                value={selectedLandmarkId}
                onChange={(e) => setSelectedLandmarkId(e.target.value)}
                className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md bg-white text-xs"
              >
                {BRAJ_LANDMARKS.map((lm) => (
                  <option key={lm.landmarkId} value={lm.landmarkId}>
                    {lm.town} · {lm.landmarkName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-semibold text-slate-800 block mb-1">Date & Time</label>
              <input
                type="datetime-local"
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
                className="w-full px-2.5 py-1.5 border border-slate-200 rounded-md bg-white text-xs"
              />
            </div>
          </div>

          {/* Reporter Contact */}
          <div className="space-y-1.5">
            <label className="font-semibold text-slate-800 block">Reporter Contact (Private)</label>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                placeholder="Full Name"
                className="w-full px-3 py-2 border border-slate-200 rounded-md"
                required
              />
              <input
                type="tel"
                value={reporterPhone}
                onChange={(e) => setReporterPhone(e.target.value)}
                placeholder="Phone Number"
                className="w-full px-3 py-2 border border-slate-200 rounded-md"
                required
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 font-semibold text-slate-600 hover:text-slate-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 font-semibold bg-orange-600 hover:bg-orange-700 text-white rounded-md cursor-pointer flex items-center gap-1"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Submit {type === 'lost' ? 'Lost' : 'Found'} Item</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
