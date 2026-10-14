import React, { useState } from 'react';
import {
  ItemReport,
  ItemCategory,
  ItemReportType,
  Language,
  LocationPoint,
} from '../types';
import { BRAJ_LANDMARKS } from '../data/brajLocations';
import { evaluateItemMatch } from '../services/matchingEngine';
import {
  Plus,
  Search,
  Shield,
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  MapPin,
  Clock,
  Briefcase,
  Smartphone,
  Key,
  FileText,
  Gem,
  Package,
  Layers,
  Sparkles,
  X,
  Upload,
} from 'lucide-react';
import { getTranslation } from '../i18n/translations';

interface LostFoundItemsViewProps {
  items: ItemReport[];
  currentLang: Language;
  onOpenReportLost: () => void;
  onOpenReportFound: () => void;
  onClaimItem: (itemId: string, claimantName: string, proofAnswer: string) => void;
  onVerifyAndReturnItem: (itemId: string, note: string) => void;
  isAdmin: boolean;
}

export const LostFoundItemsView: React.FC<LostFoundItemsViewProps> = ({
  items,
  currentLang,
  onOpenReportLost,
  onOpenReportFound,
  onClaimItem,
  onVerifyAndReturnItem,
  isAdmin,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(currentLang, key);

  const [activeTab, setActiveTab] = useState<'all' | 'lost' | 'found'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [claimModalItemId, setClaimModalItemId] = useState<string | null>(null);
  const [claimantName, setClaimantName] = useState('');
  const [proofAnswer, setProofAnswer] = useState('');

  const filteredItems = items.filter((it) => {
    if (activeTab !== 'all' && it.type !== activeTab) return false;
    if (selectedCategory !== 'all' && it.category !== selectedCategory) return false;
    return true;
  });

  const getCategoryIcon = (cat: ItemCategory) => {
    switch (cat) {
      case 'wallet':
        return <Briefcase className="w-4 h-4 text-amber-700" />;
      case 'phone':
        return <Smartphone className="w-4 h-4 text-blue-700" />;
      case 'bag':
        return <Package className="w-4 h-4 text-slate-700" />;
      case 'keys':
        return <Key className="w-4 h-4 text-emerald-700" />;
      case 'document':
        return <FileText className="w-4 h-4 text-red-700" />;
      case 'jewellery':
        return <Gem className="w-4 h-4 text-yellow-600" />;
      default:
        return <Package className="w-4 h-4 text-slate-600" />;
    }
  };

  const handleClaimSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!claimModalItemId || !claimantName.trim() || !proofAnswer.trim()) return;

    onClaimItem(claimModalItemId, claimantName.trim(), proofAnswer.trim());
    setClaimModalItemId(null);
    setClaimantName('');
    setProofAnswer('');
  };

  const activeClaimItem = items.find((i) => i.id === claimModalItemId);

  return (
    <div className="space-y-6 pb-12">
      {/* Header & Safeguard Strip */}
      <div className="bg-[#fffdfa] border border-[#e8dfcf] rounded-xl p-5 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-700">
              <span>Screen 6 · Pilgrim Property Desk</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-serif text-slate-900 mt-0.5">
              {currentLang === 'hi' ? 'खोया-पाया सामान पंजी (Lost & Found Belongings)' : 'Lost & Found Belongings Registry'}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenReportLost}
              className="px-3.5 py-2 text-xs font-semibold rounded-md bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 shadow-2xs cursor-pointer"
            >
              + Report Lost Item
            </button>
            <button
              onClick={onOpenReportFound}
              className="px-3.5 py-2 text-xs font-semibold rounded-md bg-orange-600 hover:bg-orange-700 text-white shadow-2xs cursor-pointer"
            >
              + Report Found Item
            </button>
          </div>
        </div>

        {/* Security & Privacy Notice */}
        <div className="p-3 bg-amber-50 border border-amber-200/80 rounded-lg text-xs text-amber-900 flex items-start gap-2.5">
          <Shield className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">Privacy & Fraud Protection: </span>
            Passcodes, complete Aadhaar/PAN digits, cash totals, and serial keys are concealed. Ownership must be verified independently at the respective Pilgrim Chowki with photo ID.
          </div>
        </div>
      </div>

      {/* Filter Tabs & Categories */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 rounded-lg border border-slate-200">
        {/* Type Segmented Buttons */}
        <div className="flex items-center gap-1 p-1 bg-[#f4eee2] rounded-md border border-[#e2d8c3] text-xs">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1 rounded font-medium cursor-pointer ${
              activeTab === 'all' ? 'bg-white text-orange-800 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Items ({items.length})
          </button>
          <button
            onClick={() => setActiveTab('lost')}
            className={`px-3 py-1 rounded font-medium cursor-pointer ${
              activeTab === 'lost' ? 'bg-white text-orange-800 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Lost Reports
          </button>
          <button
            onClick={() => setActiveTab('found')}
            className={`px-3 py-1 rounded font-medium cursor-pointer ${
              activeTab === 'found' ? 'bg-white text-orange-800 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Found Surrendered
          </button>
        </div>

        {/* Category Pills / Filter */}
        <div className="flex items-center gap-1 overflow-x-auto text-xs text-slate-600">
          {[
            { id: 'all', label: 'All Categories' },
            { id: 'wallet', label: 'Wallets' },
            { id: 'phone', label: 'Phones' },
            { id: 'bag', label: 'Bags' },
            { id: 'document', label: 'Documents/IDs' },
            { id: 'jewellery', label: 'Jewellery' },
          ].map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === c.id
                  ? 'bg-slate-800 text-white font-semibold'
                  : 'hover:bg-slate-100 text-slate-600'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => {
          const isLost = item.type === 'lost';
          return (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-all"
            >
              <div className="p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <img
                    src={item.photoUrl}
                    alt={item.title}
                    className="w-16 h-16 rounded-md object-cover border border-slate-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    {/* Clean unboxed metadata */}
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                      <span className="font-mono text-slate-700">{item.id}</span>
                      <span aria-hidden="true">·</span>
                      <span className={`font-semibold uppercase ${isLost ? 'text-red-700' : 'text-emerald-700'}`}>
                        {item.type}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="capitalize">{item.category}</span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 truncate mt-0.5">
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-1 text-xs text-slate-600 mt-1">
                      <MapPin className="w-3 h-3 text-orange-600 shrink-0" />
                      <span className="truncate">{item.location.landmarkName}</span>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-600 space-y-1 bg-[#fdfbf7] p-2.5 rounded border border-[#f0e7d7]">
                  {item.brand && (
                    <p>
                      <span className="font-semibold text-slate-700">Brand:</span> {item.brand}
                    </p>
                  )}
                  <p>
                    <span className="font-semibold text-slate-700">Color:</span> {item.color}
                  </p>
                  <p className="line-clamp-2">
                    <span className="font-semibold text-slate-700">Features:</span> {item.distinctiveFeatures}
                  </p>
                </div>

                {/* Multiple Claimants / Matching alert */}
                {item.claimsCount > 1 && (
                  <div className="p-2 bg-amber-50 border border-amber-200 rounded text-[11px] text-amber-800 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>
                      {item.claimsCount} competing claims recorded! Dual verification required.
                    </span>
                  </div>
                )}

                {item.matchedItemId && (
                  <div className="p-2 bg-emerald-50 border border-emerald-200 rounded text-[11px] text-emerald-800 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Potential counterpart match found with Item #{item.matchedItemId}!</span>
                  </div>
                )}
              </div>

              {/* Action Footer */}
              <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500 font-medium capitalize">
                  {item.status.replace('_', ' ')}
                </span>

                <div className="flex items-center gap-2">
                  {!isLost && item.status !== 'verified_returned' && (
                    <button
                      onClick={() => setClaimModalItemId(item.id)}
                      className="px-3 py-1.5 text-xs font-semibold rounded-md bg-amber-600 hover:bg-amber-700 text-white shadow-2xs transition-colors cursor-pointer"
                    >
                      Claim Ownership
                    </button>
                  )}

                  {isAdmin && item.status === 'claimed_pending' && (
                    <button
                      onClick={() => onVerifyAndReturnItem(item.id, 'Chowki incharge verified photo ID & return receipt')}
                      className="px-2.5 py-1.5 text-xs font-semibold rounded-md bg-emerald-700 hover:bg-emerald-800 text-white shadow-2xs cursor-pointer"
                    >
                      Authorize Return
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ownership Verification Claim Modal */}
      {activeClaimItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-200 max-w-md w-full overflow-hidden">
            <div className="bg-[#1e1b4b] text-white p-4 flex items-center justify-between">
              <h3 className="text-sm font-bold font-serif">
                Submit Ownership Proof for Item #{activeClaimItem.id}
              </h3>
              <button
                onClick={() => setClaimModalItemId(null)}
                className="text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleClaimSubmit} className="p-5 space-y-4 text-xs">
              <div className="p-3 bg-amber-50 border border-amber-200 rounded text-amber-900">
                <p className="font-semibold">{activeClaimItem.title}</p>
                <p className="text-[11px] mt-0.5">Found at: {activeClaimItem.location.landmarkName}</p>
              </div>

              <div>
                <label className="font-semibold text-slate-800 block mb-1">
                  Your Full Name & Phone Number *
                </label>
                <input
                  type="text"
                  value={claimantName}
                  onChange={(e) => setClaimantName(e.target.value)}
                  placeholder="e.g. Deepak Joshi (+91 98222 33445)"
                  className="w-full px-3 py-2 border border-slate-200 rounded-md"
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-slate-800 block mb-1">
                  Secret Verification Question:
                </label>
                <p className="text-slate-700 italic bg-slate-50 p-2 rounded border border-slate-200 mb-2">
                  "{activeClaimItem.secretVerificationQuestion || 'Describe exact secret mark, contents, or inner markings'}"
                </p>
                <textarea
                  rows={2}
                  value={proofAnswer}
                  onChange={(e) => setProofAnswer(e.target.value)}
                  placeholder="Provide precise details known only to the true owner..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-md resize-none"
                  required
                />
              </div>

              <p className="text-[11px] text-slate-500">
                Notice: Physical surrender of the item requires presentation of government photo ID at the Pilgrim Chowki.
              </p>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setClaimModalItemId(null)}
                  className="px-3 py-1.5 font-semibold text-slate-600 hover:text-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 font-semibold bg-amber-600 hover:bg-amber-700 text-white rounded-md cursor-pointer"
                >
                  Submit Proof
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
