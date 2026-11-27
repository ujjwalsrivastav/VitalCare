'use client';

import React, { useState, useEffect } from 'react';
import { AuraNavbar } from '@/components/AuraNavbar';
import { UrbanAirDashboard } from '@/components/UrbanAirDashboard';
import { AuraCopilotModal } from '@/components/AuraCopilotModal';
import { FirebaseAuthModal } from '@/components/FirebaseAuthModal';
import { AirQualityReading } from '@/lib/types';
import { DEFAULT_CITY_AIR_READINGS } from '@/lib/services/air.service';
import { auth } from '@/lib/firebase/config';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';

export default function HomePage() {
  const [selectedCity, setSelectedCity] = useState('delhi-ncr');
  const [airData, setAirData] = useState<AirQualityReading | null>(null);
  const [availableCities, setAvailableCities] = useState<{ key: string; city: string; aqi: number; severity: string }[]>([]);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    async function loadAirData() {
      try {
        const res = await fetch(`/api/air?city=${selectedCity}`);
        if (res.ok) {
          const data = await res.json();
          setAirData(data.reading);
          setAvailableCities(data.availableCities || []);
        } else {
          setAirData(DEFAULT_CITY_AIR_READINGS[selectedCity] || DEFAULT_CITY_AIR_READINGS['delhi-ncr']);
        }
      } catch {
        setAirData(DEFAULT_CITY_AIR_READINGS[selectedCity] || DEFAULT_CITY_AIR_READINGS['delhi-ncr']);
      }
    }
    loadAirData();
  }, [selectedCity]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-teal-500 selection:text-white transition-colors duration-200">
      {/* Sleek Urban Air Quality Header */}
      <AuraNavbar
        airData={airData}
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        availableCities={availableCities.length > 0 ? availableCities : Object.keys(DEFAULT_CITY_AIR_READINGS).map(k => ({
          key: k,
          city: DEFAULT_CITY_AIR_READINGS[k].city,
          aqi: DEFAULT_CITY_AIR_READINGS[k].aqi,
          severity: DEFAULT_CITY_AIR_READINGS[k].severity
        }))}
        onOpenCopilot={() => setIsCopilotOpen(true)}
        user={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Main Command Center */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <UrbanAirDashboard
          selectedCity={selectedCity}
          onCityChange={setSelectedCity}
        />
      </main>

      {/* Interactive Aura Copilot Modal */}
      <AuraCopilotModal
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
        city={airData?.city || 'Delhi-NCR'}
      />

      {/* Firebase Citizen Authentication Modal */}
      <FirebaseAuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        user={currentUser}
      />

      {/* Modern Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/60 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 dark:text-slate-300">Aura Air</span>
            <span>•</span>
            <span>GenAI Urban Air Quality & Winter Smog Assistant</span>
          </div>
          <div>
            Powered by Google Gemini AI &bull; Helping families breathe safer and cut urban emissions
          </div>
        </div>
      </footer>
    </div>
  );
}
