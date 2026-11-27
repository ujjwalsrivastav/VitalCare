'use client';

import React from 'react';
import { Wind, Sparkles, MapPin, AlertTriangle, ShieldCheck, MessageSquare, Sun, Droplets } from 'lucide-react';
import { AirQualityReading } from '@/lib/types';

interface AuraNavbarProps {
  airData: AirQualityReading | null;
  selectedCity: string;
  onSelectCity: (cityKey: string) => void;
  availableCities: { key: string; city: string; aqi: number; severity: string }[];
  onOpenCopilot: () => void;
  user?: any;
  onOpenAuth?: () => void;
}

export const AuraNavbar: React.FC<AuraNavbarProps> = ({
  airData,
  selectedCity,
  onSelectCity,
  availableCities,
  onOpenCopilot,
  user,
  onOpenAuth
}) => {
  return (
    <header className="sticky top-0 z-50 glass-nav border-b border-slate-200/80 dark:border-slate-800/80 backdrop-blur-md bg-white/80 dark:bg-slate-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Platform Name */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-teal-500 via-emerald-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-teal-500/25">
              <Wind className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                  Aura<span className="text-teal-600 dark:text-teal-400">.Air</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-50 text-teal-800 dark:bg-teal-950 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                  <Sparkles className="w-3 h-3 text-teal-600 dark:text-teal-400" /> Gemini AI Powered
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:block">
                Urban Air Quality & Severe Winter Smog Assistant
              </p>
            </div>
          </div>

          {/* City Selector & Live Telemetry Pill */}
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-1.5 shadow-inner">
              <div className="flex items-center pl-2 pr-1 text-slate-400">
                <MapPin className="w-4 h-4 text-teal-500" />
              </div>
              <select
                value={selectedCity}
                onChange={(e) => onSelectCity(e.target.value)}
                className="bg-transparent text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 pr-2 py-1 focus:outline-none cursor-pointer"
              >
                {availableCities.map(c => (
                  <option key={c.key} value={c.key} className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">
                    {c.city} (AQI {c.aqi})
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Copilot Drawer Trigger */}
            <button
              onClick={onOpenCopilot}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-md shadow-teal-500/20 transition-all transform active:scale-95"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden md:inline">Aura Copilot</span>
            </button>

            {/* Firebase Community Account Trigger */}
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 p-2 sm:px-3.5 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all"
              title={user ? user.email : 'Sign In'}
            >
              {user?.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || 'User'} className="w-6 h-6 rounded-full" />
              ) : (
                <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs">
                  {user ? (user.displayName || user.email || 'U')[0].toUpperCase() : 'G'}
                </div>
              )}
              <span className="hidden sm:inline font-semibold">
                {user ? (user.displayName?.split(' ')[0] || 'Account') : 'Sign In'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
