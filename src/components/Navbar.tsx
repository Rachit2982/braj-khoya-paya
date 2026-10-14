import React from 'react';
import { UserRole, Language } from '../types';
import {
  Bell,
  Search,
  Languages,
  ShieldCheck,
  User,
  PhoneCall,
  Sparkles,
  Layers,
  HeartHandshake,
  Compass,
  Package,
} from 'lucide-react';
import { getTranslation } from '../i18n/translations';

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  unreadNotificationsCount: number;
  onOpenNotifications: () => void;
  onOpenDemos: () => void;
  activeTab: 'home' | 'missing' | 'sightings' | 'items' | 'matches' | 'admin';
  onTabChange: (tab: 'home' | 'missing' | 'sightings' | 'items' | 'matches' | 'admin') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  currentLang,
  onLangChange,
  unreadNotificationsCount,
  onOpenNotifications,
  onOpenDemos,
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(currentLang, key);

  return (
    <header className="sticky top-0 z-40 bg-[#fdfbf7] border-b border-[#e9dfce] shadow-xs">
      {/* Top Pilgrim Safety & Emergency Helpline Strip */}
      <div className="bg-[#1e1b4b] text-[#f8fafc] px-3 py-1 text-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 overflow-x-auto text-[11px] font-medium tracking-tight">
            <span className="text-amber-300 flex items-center gap-1 font-semibold">
              <PhoneCall className="w-3 h-3 text-amber-300" />
              {t('emergencyHelpline')}:
            </span>
            <span className="text-slate-200">UP Police 112</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-200">Childline 1098</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-200">Vrindavan Pilgrim Chowki: 0565-2442240</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-200">Govardhan Control: 0565-2815100</span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            {/* 14 Demo Scenarios Quick Trigger */}
            <button
              onClick={onOpenDemos}
              className="flex items-center gap-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-2 py-0.5 rounded transition-colors text-[11px] cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>{t('navDemos')}</span>
            </button>

            {/* Language Switcher */}
            <div className="flex items-center gap-1 bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">
              <Languages className="w-3 h-3 text-slate-300" />
              <button
                onClick={() => onLangChange('en')}
                className={`px-1 text-[11px] cursor-pointer ${
                  currentLang === 'en' ? 'text-amber-300 font-bold' : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <span className="text-slate-500">|</span>
              <button
                onClick={() => onLangChange('hi')}
                className={`px-1 text-[11px] cursor-pointer ${
                  currentLang === 'hi' ? 'text-amber-300 font-bold' : 'text-slate-300 hover:text-white'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5">
        <div className="flex items-center justify-between gap-4">
          {/* Logo & Region Identity */}
          <div
            className="flex items-center gap-2.5 cursor-pointer select-none"
            onClick={() => onTabChange('home')}
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-600 to-orange-700 flex items-center justify-center text-white font-bold text-lg shadow-sm border border-orange-500/30">
              ब्र
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold tracking-tight text-slate-900 font-serif">
                  {currentLang === 'hi' ? 'ब्रज खोया-पाया' : 'Braj Khoya-Paya'}
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-orange-700 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-200/50 hidden sm:inline-block">
                  Vrindavan · Mathura
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate max-w-[200px] sm:max-w-xs">
                {t('appSubtitle')}
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xs md:max-w-md hidden sm:block">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by ID, name, clothing, landmark (e.g., Banke Bihari, Aarav)..."
                className="w-full bg-[#f4eee2] hover:bg-[#efe7d8] focus:bg-white border border-[#dfd6c4] focus:border-orange-500 focus:outline-hidden rounded-md pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 transition-colors"
              />
            </div>
          </div>

          {/* Right Action Island: Role, Notifications, Navigation */}
          <div className="flex items-center gap-2.5">
            {/* Role Selector */}
            <div className="flex items-center gap-1.5 bg-[#f4eee2] border border-[#dfd6c4] rounded-md px-2 py-1 text-xs">
              <User className="w-3.5 h-3.5 text-slate-600" />
              <select
                value={currentRole}
                onChange={(e) => onRoleChange(e.target.value as UserRole)}
                className="bg-transparent border-none text-slate-800 text-xs font-medium focus:outline-hidden cursor-pointer"
                aria-label="User Role"
              >
                <option value="public">{t('rolePublic')}</option>
                <option value="family">{t('roleFamily')}</option>
                <option value="reporter">{t('roleVolunteer')}</option>
                <option value="admin">{t('roleAdmin')}</option>
              </select>
            </div>

            {/* Notification Bell */}
            <button
              onClick={onOpenNotifications}
              className="relative p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-[#efe7d8] transition-colors cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-orange-600 ring-2 ring-white"></span>
              )}
            </button>
          </div>
        </div>

        {/* Primary Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 mt-2 pt-2 border-t border-[#f0e7d7] text-xs font-medium text-slate-600">
          <button
            onClick={() => onTabChange('home')}
            className={`pb-1 transition-colors cursor-pointer ${
              activeTab === 'home'
                ? 'text-orange-700 font-semibold border-b-2 border-orange-600'
                : 'hover:text-slate-900'
            }`}
          >
            {t('navHome')}
          </button>
          <button
            onClick={() => onTabChange('missing')}
            className={`pb-1 transition-colors cursor-pointer ${
              activeTab === 'missing'
                ? 'text-orange-700 font-semibold border-b-2 border-orange-600'
                : 'hover:text-slate-900'
            }`}
          >
            {t('navMissing')}
          </button>
          <button
            onClick={() => onTabChange('sightings')}
            className={`pb-1 transition-colors cursor-pointer ${
              activeTab === 'sightings'
                ? 'text-orange-700 font-semibold border-b-2 border-orange-600'
                : 'hover:text-slate-900'
            }`}
          >
            {t('navSightings')}
          </button>
          <button
            onClick={() => onTabChange('matches')}
            className={`pb-1 transition-colors cursor-pointer ${
              activeTab === 'matches'
                ? 'text-orange-700 font-semibold border-b-2 border-orange-600'
                : 'hover:text-slate-900'
            }`}
          >
            {currentLang === 'hi' ? 'संभावित मिलान (Candidate Matches)' : 'Possible Matches'}
          </button>
          <button
            onClick={() => onTabChange('items')}
            className={`pb-1 transition-colors cursor-pointer ${
              activeTab === 'items'
                ? 'text-orange-700 font-semibold border-b-2 border-orange-600'
                : 'hover:text-slate-900'
            }`}
          >
            {t('navItems')}
          </button>
          <button
            onClick={() => onTabChange('admin')}
            className={`pb-1 transition-colors cursor-pointer flex items-center gap-1 ${
              activeTab === 'admin'
                ? 'text-orange-700 font-semibold border-b-2 border-orange-600'
                : 'hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            {t('navAdmin')}
          </button>
        </nav>
      </div>

      {/* Mobile App-like Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-lg px-2 py-1.5 flex items-center justify-around text-[10px] text-slate-600">
        <button
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded cursor-pointer ${
            activeTab === 'home' ? 'text-orange-700 font-bold' : 'text-slate-500'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Home</span>
        </button>
        <button
          onClick={() => onTabChange('missing')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded cursor-pointer ${
            activeTab === 'missing' ? 'text-orange-700 font-bold' : 'text-slate-500'
          }`}
        >
          <HeartHandshake className="w-4 h-4" />
          <span>Missing</span>
        </button>
        <button
          onClick={() => onTabChange('sightings')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded cursor-pointer ${
            activeTab === 'sightings' ? 'text-orange-700 font-bold' : 'text-slate-500'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Sightings</span>
        </button>
        <button
          onClick={() => onTabChange('matches')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded cursor-pointer ${
            activeTab === 'matches' ? 'text-orange-700 font-bold' : 'text-slate-500'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Matches</span>
        </button>
        <button
          onClick={() => onTabChange('items')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded cursor-pointer ${
            activeTab === 'items' ? 'text-orange-700 font-bold' : 'text-slate-500'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Items</span>
        </button>
        <button
          onClick={() => onTabChange('admin')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded cursor-pointer ${
            activeTab === 'admin' ? 'text-orange-700 font-bold' : 'text-slate-500'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Admin</span>
        </button>
      </div>
    </header>
  );
};
