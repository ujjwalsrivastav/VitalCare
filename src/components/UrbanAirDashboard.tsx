'use client';

import React, { useState, useEffect } from 'react';
import {
  Wind,
  ShieldAlert,
  Home,
  Sparkles,
  Leaf,
  Users,
  Compass,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Sun,
  Flame,
  ArrowRight,
  Send,
  Droplets,
  Calendar,
  Layers,
  Info
} from 'lucide-react';
import {
  AirQualityReading,
  DailyRoutinePlan,
  IndoorAirHack,
  SustainableAlternative,
  CommunityAirAlert
} from '@/lib/types';

interface UrbanAirDashboardProps {
  selectedCity?: string;
  onCityChange?: (cityKey: string) => void;
}

export const UrbanAirDashboard: React.FC<UrbanAirDashboardProps> = ({
  selectedCity: parentSelectedCity,
  onCityChange
}) => {
  const [internalCity, setInternalCity] = useState('delhi-ncr');
  const selectedCity = parentSelectedCity || internalCity;
  const setSelectedCity = onCityChange || setInternalCity;

  const [airData, setAirData] = useState<AirQualityReading | null>(null);
  const [availableCities, setAvailableCities] = useState<{ key: string; city: string; aqi: number; severity: string }[]>([]);
  const [lifestyle, setLifestyle] = useState<DailyRoutinePlan['lifestyleProfile']>('FAMILY_WITH_CHILDREN');
  const [activeTab, setActiveTab] = useState<'routine' | 'hacks' | 'alternatives' | 'community' | 'copilot'>('routine');

  // Routine state
  const [routine, setRoutine] = useState<DailyRoutinePlan | null>(null);
  const [routineLoading, setRoutineLoading] = useState(false);

  // Hacks state
  const [hacks, setHacks] = useState<IndoorAirHack[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<string>('ALL');

  // Alternatives state
  const [alternatives, setAlternatives] = useState<SustainableAlternative[]>([]);
  const [adoptedAlternatives, setAdoptedAlternatives] = useState<Record<string, boolean>>({
    'alt-commute': true,
    'alt-cooking': true
  });

  // Copilot state
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'aura'; text: string; actions?: string[]; riskLevel?: string }[]>([
    {
      sender: 'aura',
      text: 'Hello! I am Aura, your Urban Air Quality & Winter Smog Copilot. How can I help protect your family or cut your household emissions today?'
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [copilotLoading, setCopilotLoading] = useState(false);

  // Community alerts state
  const [communityAlerts, setCommunityAlerts] = useState<CommunityAirAlert[]>([
    {
      id: 'alert-1',
      neighborhood: 'North City Sector 4',
      city: 'Delhi-NCR',
      alertType: 'INVERSION_WARNING',
      severity: 'EMERGENCY',
      message: 'Severe thermal inversion trapped cold soot at street level. Primary school outdoor recesses suspended.',
      timestamp: '25m ago',
      author: 'Neighborhood Smog Watch',
      upvotes: 38
    },
    {
      id: 'alert-2',
      neighborhood: 'Downtown Metro Corridor',
      city: 'Delhi-NCR',
      alertType: 'SAFE_WINDOW',
      severity: 'INFO',
      message: 'Solar mixing has peaked; brief 15-minute window for indoor ventilation purges now until 15:30.',
      timestamp: '1h ago',
      author: 'EcoCommute Council',
      upvotes: 64
    },
    {
      id: 'alert-3',
      neighborhood: 'Central Park West',
      city: 'Delhi-NCR',
      alertType: 'CLEAN_TRANSIT_RALLY',
      severity: 'INFO',
      message: '142 local families pledged zero solo car trips today! Estimated 620 kg CO2 avoided so far.',
      timestamp: '3h ago',
      author: 'CleanAir Circle',
      upvotes: 89
    }
  ]);

  // Fetch AQI Data
  useEffect(() => {
    async function fetchAir() {
      try {
        const res = await fetch(`/api/air?city=${selectedCity}`);
        if (res.ok) {
          const data = await res.json();
          setAirData(data.reading);
          setAvailableCities(data.availableCities || []);
        }
      } catch (e) {
        console.error(e);
      }
    }
    fetchAir();
  }, [selectedCity]);

  // Fetch or regenerate routine when city or lifestyle changes
  useEffect(() => {
    async function loadRoutine() {
      setRoutineLoading(true);
      try {
        const res = await fetch('/api/air/routine', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ city: selectedCity, profile: lifestyle })
        });
        if (res.ok) {
          const data = await res.json();
          setRoutine(data.routine);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setRoutineLoading(false);
      }
    }
    loadRoutine();
  }, [selectedCity, lifestyle]);

  // Fetch hacks & alternatives
  useEffect(() => {
    async function loadExtras() {
      try {
        const [hRes, aRes] = await Promise.all([
          fetch('/api/air/iaq-hacks'),
          fetch('/api/air/alternatives')
        ]);
        if (hRes.ok) {
          const hd = await hRes.json();
          setHacks(hd.hacks || []);
        }
        if (aRes.ok) {
          const ad = await aRes.json();
          setAlternatives(ad.alternatives || []);
        }
      } catch (e) {
        console.error(e);
      }
    }
    loadExtras();
  }, []);

  const handleSendCopilot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim() || copilotLoading) return;
    const query = inputQuery.trim();
    setInputQuery('');
    setChatMessages(prev => [...prev, { sender: 'user', text: query }]);
    setCopilotLoading(true);

    try {
      const res = await fetch('/api/air/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query, city: selectedCity })
      });
      if (res.ok) {
        const data = await res.json();
        setChatMessages(prev => [
          ...prev,
          {
            sender: 'aura',
            text: data.replyText,
            actions: data.immediateActions,
            riskLevel: data.riskLevel
          }
        ]);
      }
    } catch (err) {
      setChatMessages(prev => [
        ...prev,
        {
          sender: 'aura',
          text: 'Severe winter smog requires utmost caution. Please seal drafty windows and keep family members indoors during inversion peaks.'
        }
      ]);
    } finally {
      setCopilotLoading(false);
    }
  };

  const toggleAdopt = (id: string) => {
    setAdoptedAlternatives(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Calculate cumulative adopted savings
  const adoptedList = alternatives.filter(a => adoptedAlternatives[a.id]);
  const totalCO2Saved = adoptedList.reduce((acc, curr) => acc + curr.immediateCO2ReductionKg, 0);
  const totalPMSaved = adoptedList.reduce((acc, curr) => acc + curr.immediatePMReductionGrams, 0);
  const totalMoneySaved = adoptedList.reduce((acc, curr) => acc + (curr.financialSavingsUsd || 0), 0);

  const getAqiColor = (aqi: number) => {
    if (aqi > 300) return 'from-purple-900 to-rose-950 border-rose-500 text-rose-200';
    if (aqi > 200) return 'from-rose-900 to-amber-950 border-rose-500 text-rose-100';
    if (aqi > 150) return 'from-amber-900 to-red-950 border-amber-500 text-amber-100';
    if (aqi > 100) return 'from-yellow-900 to-amber-950 border-yellow-500 text-yellow-100';
    return 'from-emerald-950 to-teal-900 border-teal-500 text-teal-100';
  };

  return (
    <div className="space-y-8 pb-16">
      {/* City & Live AQI Banner */}
      {airData && (
        <div className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-br ${getAqiColor(airData.aqi)} border shadow-xl backdrop-blur-md`}>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/20 uppercase tracking-widest text-white border border-white/20">
                  Live Winter Smog Radar
                </span>
                {airData.inversionRisk && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-600/60 text-white flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> Thermal Inversion Active
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {airData.city} Air Quality Index
              </h1>
              <p className="text-sm sm:text-base text-slate-200 max-w-2xl font-medium">
                {airData.smogAdvisory}
              </p>
            </div>

            {/* AQI Score & Pollutant Matrix */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 bg-black/30 p-5 rounded-2xl border border-white/10">
              <div className="text-center pr-4 border-r border-white/10">
                <span className="text-xs uppercase font-bold text-slate-300 block">Current AQI</span>
                <span className="text-5xl font-black text-white tracking-tight">{airData.aqi}</span>
                <span className="text-xs block font-bold mt-1 text-rose-300">
                  {airData.severity.replace(/_/g, ' ')}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="bg-white/10 p-2 rounded-lg text-center">
                  <span className="text-slate-300 block">PM2.5</span>
                  <span className="font-extrabold text-white text-sm">{airData.pollutants.pm25}</span>
                  <span className="text-[10px] text-slate-400 block">µg/m³</span>
                </div>
                <div className="bg-white/10 p-2 rounded-lg text-center">
                  <span className="text-slate-300 block">PM10</span>
                  <span className="font-extrabold text-white text-sm">{airData.pollutants.pm10}</span>
                  <span className="text-[10px] text-slate-400 block">µg/m³</span>
                </div>
                <div className="bg-white/10 p-2 rounded-lg text-center">
                  <span className="text-slate-300 block">NO2</span>
                  <span className="font-extrabold text-white text-sm">{airData.pollutants.no2}</span>
                  <span className="text-[10px] text-slate-400 block">ppb</span>
                </div>
              </div>
            </div>
          </div>

          {/* Environmental Conditions Sub-bar */}
          <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Monitored Ground Station Active: <strong className="text-white">{airData.city}</strong></span>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-300">
              <span className="flex items-center gap-1.5"><Droplets className="w-3.5 h-3.5 text-sky-400" /> Humidity: {airData.humidityPct}%</span>
              <span>•</span>
              <span className="flex items-center gap-1.5"><Sun className="w-3.5 h-3.5 text-amber-400" /> Surface Temp: {airData.temperatureC}°C</span>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-x-auto">
        <button
          onClick={() => setActiveTab('routine')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
            activeTab === 'routine'
              ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Calendar className="w-4 h-4" /> Low-Emission Routine
        </button>
        <button
          onClick={() => setActiveTab('hacks')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
            activeTab === 'hacks'
              ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Home className="w-4 h-4" /> Indoor Air Hacks
        </button>
        <button
          onClick={() => setActiveTab('alternatives')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
            activeTab === 'alternatives'
              ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Leaf className="w-4 h-4" /> Sustainable Impact Engine
        </button>
        <button
          onClick={() => setActiveTab('community')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
            activeTab === 'community'
              ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Users className="w-4 h-4" /> Community & Family Watch
        </button>
        <button
          onClick={() => setActiveTab('copilot')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
            activeTab === 'copilot'
              ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Sparkles className="w-4 h-4" /> Aura Smog Copilot
        </button>
      </div>

      {/* TAB 1: LOW EMISSION ROUTINE */}
      {activeTab === 'routine' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-teal-500" /> Personalized Daily Smog Routine
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Optimized by Gemini AI to minimize respiratory exposure and reduce individual carbon and particulate contributions.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Lifestyle Profile:</span>
              <select
                value={lifestyle}
                onChange={(e) => setLifestyle(e.target.value as DailyRoutinePlan['lifestyleProfile'])}
                className="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="FAMILY_WITH_CHILDREN">Family with Children</option>
                <option value="COMMUTER">Daily Office Commuter</option>
                <option value="WORK_FROM_HOME">Work from Home</option>
                <option value="SENIOR_HOUSEHOLD">Senior Household</option>
              </select>
            </div>
          </div>

          {routineLoading ? (
            <div className="flex items-center justify-center p-16 text-slate-500">
              <RefreshCw className="w-6 h-6 animate-spin mr-2 text-teal-500" />
              Synthesizing optimized low-emission routine...
            </div>
          ) : routine ? (
            <div className="space-y-6">
              {/* Routine Highlights Banner */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800">
                  <span className="text-xs font-bold text-teal-700 dark:text-teal-300 uppercase block">Daily CO2 Avoidance</span>
                  <span className="text-3xl font-black text-teal-900 dark:text-teal-100">{routine.totalCO2SavedKg} kg</span>
                  <p className="text-xs text-teal-700 dark:text-teal-400 mt-1">Achieved via clean transit & off-peak power mode</p>
                </div>
                <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
                  <span className="text-xs font-bold text-amber-700 dark:text-amber-300 uppercase block">Direct PM2.5 Prevented</span>
                  <span className="text-3xl font-black text-amber-900 dark:text-amber-100">{routine.totalPM25AvoidedGrams} g</span>
                  <p className="text-xs text-amber-700 dark:text-amber-400 mt-1">Prevented from urban road canopy and lung deposition</p>
                </div>
                <div className="p-5 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800">
                  <span className="text-xs font-bold text-sky-700 dark:text-sky-300 uppercase block">Safe Ventilation Window</span>
                  <span className="text-lg font-bold text-sky-900 dark:text-sky-100 block mt-1">
                    {routine.safeOutdoorWindows.join(', ')}
                  </span>
                  <p className="text-xs text-sky-700 dark:text-sky-400 mt-1">When atmospheric solar lifting disperses ground smog</p>
                </div>
              </div>

              {/* Time Blocks */}
              <div className="space-y-4">
                {routine.blocks.map((block, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 max-w-xl">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {block.timeRange}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          block.smogRiskLevel === 'EXTREME'
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            : block.smogRiskLevel === 'HIGH'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}>
                          Risk: {block.smogRiskLevel}
                        </span>
                        {block.outdoorMaskRequired && (
                          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                            N95 Mask Needed
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {block.activity}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {block.explanation}
                      </p>
                      <div className="text-xs text-teal-600 dark:text-teal-400 font-semibold pt-1">
                        Recommended: {block.travelModeRecommendation}
                      </div>
                    </div>

                    <div className="flex items-center md:flex-col justify-between md:items-end gap-2 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100 dark:border-slate-800">
                      <div className="text-right">
                        <span className="text-xs text-slate-400 block">Carbon Saved</span>
                        <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                          -{block.emissionsAvoidedGramsCO2}g CO2
                        </span>
                      </div>
                      <span className="px-3 py-1 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {block.ventilationStatus.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Key Insights Box */}
              <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3">
                <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Info className="w-4 h-4 text-teal-500" /> Scientific Winter Smog Directives
                </h4>
                <ul className="space-y-2">
                  {routine.keyInsights.map((insight, i) => (
                    <li key={i} className="text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* TAB 2: INDOOR AIR HACKS */}
      {activeTab === 'hacks' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Home className="w-5 h-5 text-teal-500" /> Winter Indoor Air Quality (IAQ) Hacks
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Practical, budget-conscious household modifications to block outdoor smog infiltration and reduce indoor particle concentration.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Filter Room:</span>
              <select
                value={selectedRoom}
                onChange={(e) => setSelectedRoom(e.target.value)}
                className="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="ALL">All Rooms</option>
                <option value="LIVING_ROOM">Living Room</option>
                <option value="BEDROOM">Bedroom</option>
                <option value="KITCHEN">Kitchen</option>
                <option value="WHOLE_HOME">Whole Home</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hacks
              .filter(h => selectedRoom === 'ALL' || h.roomType === selectedRoom)
              .map(hack => (
                <div
                  key={hack.id}
                  className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4 hover:border-teal-500/50 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-50 text-teal-800 dark:bg-teal-950 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                        {hack.roomType.replace(/_/g, ' ')}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        -{hack.expectedPMDropPct}% Indoor PM2.5
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {hack.title}
                    </h3>
                    <p className="text-xs text-rose-500 dark:text-rose-400 font-semibold">
                      Challenge: {hack.issueAddressed}
                    </p>
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300">
                      <strong>How to do it:</strong> {hack.actionHack}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <strong>Health Benefit:</strong> {hack.healthBenefit}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                    <span>Budget: <strong className="text-slate-800 dark:text-slate-200">{hack.budgetTier}</strong></span>
                    <span>Setup: <strong className="text-slate-800 dark:text-slate-200">{hack.estimatedEffortMins} mins</strong></span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* TAB 3: SUSTAINABLE ALTERNATIVES & IMPACT ENGINE */}
      {activeTab === 'alternatives' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-r from-teal-900 via-slate-900 to-emerald-950 border border-teal-500/30 text-white shadow-lg space-y-4">
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/20 uppercase tracking-widest text-teal-200 border border-white/20">
                Direct Impact Engine
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">
                Your Household Air Shed Contribution
              </h2>
              <p className="text-sm text-slate-300 max-w-2xl mt-1">
                Toggle sustainable alternatives to see immediate quantitative emissions reductions and health benefits for your neighborhood.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-white/10 p-4 rounded-2xl border border-white/10 text-center">
                <span className="text-xs font-semibold text-slate-300 block">Total CO2 Prevented</span>
                <span className="text-3xl font-black text-teal-300">{totalCO2Saved.toFixed(1)} kg/day</span>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl border border-white/10 text-center">
                <span className="text-xs font-semibold text-slate-300 block">Local PM Avoided</span>
                <span className="text-3xl font-black text-emerald-300">{totalPMSaved.toFixed(0)} grams</span>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl border border-white/10 text-center">
                <span className="text-xs font-semibold text-slate-300 block">Est. Financial Savings</span>
                <span className="text-3xl font-black text-amber-300">${totalMoneySaved.toFixed(1)}/day</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {alternatives.map(alt => {
              const isAdopted = Boolean(adoptedAlternatives[alt.id]);
              return (
                <div
                  key={alt.id}
                  className={`p-6 rounded-3xl border transition-all ${
                    isAdopted
                      ? 'bg-teal-50/50 dark:bg-teal-950/20 border-teal-500 shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {alt.category}
                        </span>
                        <span className="text-xs font-bold text-teal-600 dark:text-teal-400">
                          Health Impact Score: {alt.healthImpactScore}/100
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="line-through text-slate-400 text-sm">{alt.traditionalHabit}</span>
                        <ArrowRight className="w-4 h-4 text-teal-500 shrink-0" />
                        <span className="text-base font-bold text-slate-900 dark:text-white">
                          {alt.sustainableAlternative}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 italic">
                        {alt.geminiExplanation}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0 justify-between lg:justify-end border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100 dark:border-slate-800">
                      <div className="text-right">
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block">
                          -{alt.immediateCO2ReductionKg} kg CO2
                        </span>
                        <span className="text-xs text-slate-500 block">
                          -{alt.immediatePMReductionGrams}g PM
                        </span>
                      </div>
                      <button
                        onClick={() => toggleAdopt(alt.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          isAdopted
                            ? 'bg-teal-600 text-white shadow'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                        }`}
                      >
                        {isAdopted ? '✓ Practicing' : '+ Commit Today'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: COMMUNITY & FAMILY WATCH */}
      {activeTab === 'community' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-teal-500" /> Family & Neighborhood Smog Watch
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Collaborative alerts and decentralized real-time mitigation updates from local community members.
              </p>
            </div>
            <button
              onClick={() => {
                const text = prompt('Enter neighborhood smog alert or update:');
                if (text) {
                  setCommunityAlerts(prev => [
                    {
                      id: `alert-${Date.now()}`,
                      neighborhood: 'Your Neighborhood',
                      city: airData?.city || 'Delhi-NCR',
                      alertType: 'SMOG_PEAK',
                      severity: 'WARNING',
                      message: text,
                      timestamp: 'Just now',
                      author: 'You (Verified Citizen)',
                      upvotes: 1
                    },
                    ...prev
                  ]);
                }
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white transition-all shadow shrink-0"
            >
              + Post Local Alert
            </button>
          </div>

          <div className="space-y-4">
            {communityAlerts.map(alert => (
              <div
                key={alert.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-teal-600 dark:text-teal-400">
                      {alert.neighborhood}
                    </span>
                    <span>•</span>
                    <span className="text-xs text-slate-400">{alert.timestamp}</span>
                    <span>•</span>
                    <span className="text-xs font-medium text-slate-500">by {alert.author}</span>
                  </div>
                  <p className="text-sm text-slate-800 dark:text-slate-200 font-medium">
                    {alert.message}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => {
                      setCommunityAlerts(prev =>
                        prev.map(a => a.id === alert.id ? { ...a, upvotes: a.upvotes + 1 } : a)
                      );
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                  >
                    ▲ Confirm / Upvote ({alert.upvotes})
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: AURA SMOG COPILOT */}
      {activeTab === 'copilot' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-teal-500" /> Aura Smog Copilot
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Ask anything about severe smog protection, vulnerable family members (kids, asthmatics, seniors), or clean heating alternatives.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-4 min-h-[400px] flex flex-col justify-between">
            <div className="space-y-4 overflow-y-auto max-h-[480px] pr-2">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-xl p-4 rounded-2xl text-sm ${
                      msg.sender === 'user'
                        ? 'bg-teal-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.actions && msg.actions.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700 space-y-1">
                        <span className="text-xs font-bold block uppercase tracking-wider text-teal-600 dark:text-teal-400">
                          Immediate Action Checklist:
                        </span>
                        {msg.actions.map((act, i) => (
                          <div key={i} className="text-xs flex items-center gap-1.5">
                            <CheckCircle className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                            <span>{act}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {copilotLoading && (
                <div className="text-xs text-slate-500 flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-teal-500" /> Aura is evaluating smog atmospheric parameters...
                </div>
              )}
            </div>

            <form onSubmit={handleSendCopilot} className="flex gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Ask Aura (e.g., 'How can I protect my 6-year-old on the way to school tomorrow?')..."
                className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <button
                type="submit"
                disabled={copilotLoading || !inputQuery.trim()}
                className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow"
              >
                <Send className="w-4 h-4" /> Send
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
