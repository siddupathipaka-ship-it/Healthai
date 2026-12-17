import React, { useState } from 'react';
import { LogOut, Menu, User as UserIcon, X } from 'lucide-react';
import type { AppSection, SupportedLanguage } from '../types';
import type { HealthAiStrings } from '../data/translations';

interface HeaderProps {
  activeSection: AppSection;
  onSelectSection: (section: AppSection) => void;
  language: SupportedLanguage;
  onSelectLanguage: (lang: SupportedLanguage) => void;
  strings: HealthAiStrings;
  isAuthenticated: boolean;
  userDisplayName?: string;
  onOpenAuth: () => void;
  onLogout: () => void;
}

const PRIMARY_NAV: Array<{ id: AppSection; key: keyof HealthAiStrings['nav'] }> = [
  { id: 'dashboard', key: 'dashboard' },
  { id: 'chat', key: 'chat' },
  { id: 'symptoms', key: 'symptoms' },
  { id: 'medicines', key: 'medicines' },
  { id: 'tracker', key: 'tracker' },
];

const DRAWER_ALL_NAV: Array<{ id: AppSection; key: keyof HealthAiStrings['nav'] }> = [
  { id: 'dashboard', key: 'dashboard' },
  { id: 'chat', key: 'chat' },
  { id: 'symptoms', key: 'symptoms' },
  { id: 'medicines', key: 'medicines' },
  { id: 'tracker', key: 'tracker' },
  { id: 'records', key: 'records' },
  { id: 'diet', key: 'diet' },
  { id: 'profile', key: 'profile' },
  { id: 'privacy', key: 'privacy' },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onSelectSection,
  language,
  onSelectLanguage,
  strings,
  isAuthenticated,
  userDisplayName,
  onOpenAuth,
  onLogout,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavigate = (section: AppSection) => {
    onSelectSection(section);
    setDrawerOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavigate(isAuthenticated ? 'dashboard' : 'chat')}
          className="flex shrink-0 items-center gap-2.5 text-left whitespace-nowrap rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
            <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" aria-hidden="true">
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-slate-900">
            {strings.brandName}
          </span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-6">
          {PRIMARY_NAV.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`relative py-4 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                  isActive ? 'text-emerald-700' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {strings.nav[item.key]}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-emerald-600" />
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNavigate('records')}
            className={`relative py-4 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeSection === 'records'
                ? 'text-emerald-700'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {strings.nav.records}
            {activeSection === 'records' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-emerald-600" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('diet')}
            className={`relative py-4 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeSection === 'diet'
                ? 'text-emerald-700'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {strings.nav.diet}
            {activeSection === 'diet' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-emerald-600" />
            )}
          </button>
        </nav>

        {/* Zone 3: Language toggle + primary account trigger + responsive drawer */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Language switch"
            className="flex items-center rounded-lg border border-emerald-200 bg-emerald-50/70 p-0.5"
          >
            {(['en', 'te'] as const).map((code) => {
              const selected = language === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onSelectLanguage(code)}
                  className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    selected
                      ? 'bg-white text-emerald-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {code === 'en' ? 'English' : 'తెలుగు'}
                </button>
              );
            })}
          </div>

          {isAuthenticated ? (
            <button
              type="button"
              onClick={() => handleNavigate('profile')}
              className="hidden sm:inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 hover:bg-emerald-50/60"
            >
              <UserIcon className="h-3.5 w-3.5 text-emerald-600" />
              <span className="max-w-[110px] truncate">{userDisplayName || strings.nav.profile}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex min-h-[38px] items-center rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-emerald-700"
            >
              {strings.auth.loginTab}
            </button>
          )}

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label="Navigation menu"
            aria-expanded={drawerOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 xl:hidden"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {drawerOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-emerald-100 bg-white px-4 py-3 xl:hidden"
        >
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {DRAWER_ALL_NAV.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-800'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {strings.nav[item.key]}
                </button>
              );
            })}
          </div>
          {isAuthenticated && (
            <div className="mt-2 border-t border-slate-200 pt-2">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onLogout();
                }}
                className="flex min-h-[44px] w-full items-center gap-2 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-red-700 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4" />
                <span>{strings.auth.logoutButton}</span>
              </button>
            </div>
          )}
        </nav>
      )}
    </header>
  );
};
