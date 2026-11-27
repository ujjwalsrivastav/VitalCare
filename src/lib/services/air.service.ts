import { GoogleGenerativeAI } from '@google/generative-ai';
import crypto from 'crypto';
import {
  AirQualityReading,
  DailyRoutinePlan,
  IndoorAirHack,
  SustainableAlternative,
  SmogSeverity
} from '../types';

const CACHE_MAX_ENTRIES = 100;
const airCache = new Map<string, { value: any; timestamp: number }>();

function getCacheKey(prefix: string, data: any): string {
  const hash = crypto.createHash('sha256').update(JSON.stringify(data)).digest('hex');
  return `${prefix}:${hash}`;
}

function getFromCache<T>(key: string): T | null {
  const entry = airCache.get(key);
  if (!entry) return null;
  airCache.delete(key);
  airCache.set(key, entry);
  return entry.value as T;
}

function setInCache<T>(key: string, value: T): void {
  if (airCache.size >= CACHE_MAX_ENTRIES) {
    const oldestKey = airCache.keys().next().value;
    if (oldestKey) airCache.delete(oldestKey);
  }
  airCache.set(key, { value, timestamp: Date.now() });
}

// Built-in winter urban air quality profiles for instant responsiveness
export const DEFAULT_CITY_AIR_READINGS: Record<string, AirQualityReading> = {
  'delhi-ncr': {
    location: 'Central & NCR Urban Corridor',
    city: 'Delhi-NCR',
    aqi: 385,
    severity: 'SEVERE_WINTER_SMOG',
    primaryPollutant: 'PM2.5 (Thermal Inversion & Biomass/Traffic)',
    pollutants: { pm25: 312, pm10: 440, no2: 88, co: 3.4, o3: 24, so2: 18 },
    temperatureC: 14,
    humidityPct: 82,
    inversionRisk: true,
    smogAdvisory: 'Critical winter smog inversion trap. Micro-particles remain trapped within 100m ground layer until noon. Strictly avoid outdoor aerobic workouts.',
    timestamp: new Date().toISOString()
  },
  'milan': {
    location: 'Po Valley Urban Basin',
    city: 'Milan',
    aqi: 178,
    severity: 'UNHEALTHY',
    primaryPollutant: 'PM2.5 & NO2',
    pollutants: { pm25: 84, pm10: 112, no2: 64, co: 1.8, o3: 18, so2: 7 },
    temperatureC: 6,
    humidityPct: 88,
    inversionRisk: true,
    smogAdvisory: 'Po Valley stagnant winter inversion. High automotive NO2 and domestic pellet stove accumulation. Ventilate only during mid-afternoon solar peak.',
    timestamp: new Date().toISOString()
  },
  'beijing': {
    location: 'Northern Plains Metropole',
    city: 'Beijing',
    aqi: 215,
    severity: 'VERY_UNHEALTHY',
    primaryPollutant: 'PM2.5',
    pollutants: { pm25: 142, pm10: 198, no2: 52, co: 2.1, o3: 20, so2: 14 },
    temperatureC: -2,
    humidityPct: 55,
    inversionRisk: true,
    smogAdvisory: 'Cold front calm stagnation. Domestic heating and industrial inversion. N95/FFP2 masks advised for all outdoor walking.',
    timestamp: new Date().toISOString()
  },
  'los-angeles': {
    location: 'South Coast Basin',
    city: 'Los Angeles',
    aqi: 122,
    severity: 'UNHEALTHY_SENSITIVE',
    primaryPollutant: 'Ozone & PM2.5',
    pollutants: { pm25: 41, pm10: 65, no2: 44, co: 1.2, o3: 68, so2: 3 },
    temperatureC: 18,
    humidityPct: 45,
    inversionRisk: false,
    smogAdvisory: 'Marine inversion lifting midday. Children with asthma should avoid vigorous outdoor sports between 1 PM and 5 PM.',
    timestamp: new Date().toISOString()
  },
  'london': {
    location: 'Greater London Metropolitan Area',
    city: 'London',
    aqi: 95,
    severity: 'MODERATE',
    primaryPollutant: 'NO2 (Diesel traffic emissions)',
    pollutants: { pm25: 22, pm10: 38, no2: 49, co: 0.9, o3: 26, so2: 5 },
    temperatureC: 8,
    humidityPct: 78,
    inversionRisk: false,
    smogAdvisory: 'Moderate traffic NO2 accumulation along street canyons. Avoid major arterial roads during rush hour.',
    timestamp: new Date().toISOString()
  }
};

export class UrbanAirService {
  private static readonly MODEL_NAME = (process.env.GEMINI_MODEL || 'gemini-3.5-flash').split(',')[0].trim();

  private static getApiKey(): string | null {
    return process.env.GEMINI_API_KEY || null;
  }

  public static getAirQuality(cityKey: string = 'delhi-ncr'): AirQualityReading {
    return DEFAULT_CITY_AIR_READINGS[cityKey.toLowerCase()] || DEFAULT_CITY_AIR_READINGS['delhi-ncr'];
  }

  /**
   * 1. Low-Emission Daily Routine Planner tailored by Gemini AI
   */
  public static async generateDailyRoutine(
    city: string,
    profile: DailyRoutinePlan['lifestyleProfile'],
    customNotes?: string
  ): Promise<DailyRoutinePlan> {
    const reading = this.getAirQuality(city);
    const cacheKey = getCacheKey('air_routine', { city: reading.city, aqi: reading.aqi, profile, customNotes });
    const cached = getFromCache<DailyRoutinePlan>(cacheKey);
    if (cached) return cached;

    const apiKey = this.getApiKey();
    if (apiKey) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: this.MODEL_NAME });

        const prompt = `
          You are an urban environmental health and sustainable commuting scientist.
          Create an optimized 24-hour daily routine for a "${profile}" in ${reading.city}.
          Current Winter Smog Condition: AQI ${reading.aqi} (${reading.severity}), PM2.5: ${reading.pollutants.pm25} µg/m³.
          Inversion risk: ${reading.inversionRisk ? 'YES (ground smog trap)' : 'NO'}.
          Custom Notes: ${customNotes || 'Family with school-age kids and daily office commute'}.

          Design 5 specific time blocks throughout the day:
          - Early Morning (06:00 - 08:30)
          - Morning Commute (08:30 - 10:30)
          - Mid-day Work/School (10:30 - 16:30)
          - Evening Commute & Household (16:30 - 19:30)
          - Night Rest & Air Cleanse (19:30 - 23:00)

          For each block provide:
          - activity
          - smogRiskLevel ("LOW" | "MEDIUM" | "HIGH" | "EXTREME")
          - travelModeRecommendation (e.g. electric metro/carpool instead of solo combustion driving, or indoor route)
          - ventilationStatus ("SEAL_WINDOWS" | "SHORT_PURGE" | "AIR_CLEANER_MAX" | "NORMAL")
          - outdoorMaskRequired (boolean)
          - emissionsAvoidedGramsCO2 (realistic estimated grams avoided through recommended smart action)
          - explanation (clear, educational explanation of environmental & health benefit)

          Also provide totalCO2SavedKg, totalPM25AvoidedGrams, and 3 key actionable insights.

          Return strictly JSON conforming to:
          {
            "peakSmogHours": ["07:00 - 10:00", "19:00 - 22:00"],
            "safeOutdoorWindows": ["13:00 - 15:30"],
            "blocks": [
              {
                "timeRange": "06:30 - 08:30",
                "period": "EARLY_MORNING",
                "activity": "...",
                "smogRiskLevel": "EXTREME",
                "travelModeRecommendation": "...",
                "ventilationStatus": "SEAL_WINDOWS",
                "outdoorMaskRequired": true,
                "emissionsAvoidedGramsCO2": 850,
                "explanation": "..."
              }
            ],
            "totalCO2SavedKg": 4.2,
            "totalPM25AvoidedGrams": 65,
            "keyInsights": ["Insight 1", "Insight 2", "Insight 3"]
          }
          Output ONLY JSON, no markdown fences.
        `;

        const result = await model.generateContent(prompt);
        const text = result.response.text().replace(/```json/g, '').replace(/```/g, '').trim();
        const parsed = JSON.parse(text);

        const plan: DailyRoutinePlan = {
          id: `routine-${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          city: reading.city,
          lifestyleProfile: profile,
          peakSmogHours: parsed.peakSmogHours || ['07:00 - 10:30', '18:30 - 22:00'],
          safeOutdoorWindows: parsed.safeOutdoorWindows || ['13:00 - 15:00'],
          blocks: parsed.blocks,
          totalCO2SavedKg: parsed.totalCO2SavedKg || 3.8,
          totalPM25AvoidedGrams: parsed.totalPM25AvoidedGrams || 52,
          keyInsights: parsed.keyInsights || []
        };

        setInCache(cacheKey, plan);
        return plan;
      } catch (err) {
        console.warn('Gemini daily routine generator fallback used:', err);
      }
    }

    // High quality deterministic fallback
    const fallbackPlan: DailyRoutinePlan = {
      id: `routine-fallback-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      city: reading.city,
      lifestyleProfile: profile,
      peakSmogHours: ['07:00 - 10:00', '19:00 - 22:00'],
      safeOutdoorWindows: ['13:30 - 15:30 (Solar mixing lifts inversion layer)'],
      totalCO2SavedKg: 3.9,
      totalPM25AvoidedGrams: 58,
      keyInsights: [
        'Winter nocturnal inversion traps exhaust gas within 50m of ground until midday sunlight warms the atmospheric ceiling.',
        'Swapping solo cold-engine car trips for rapid electric rail or synchronized carpools cuts local urban PM2.5 emissions by up to 78%.',
        'Run DIY or HEPA air scrubbers inside bedrooms during evening spikes to prevent nocturnal pulmonary inflammation.'
      ],
      blocks: [
        {
          timeRange: '06:30 - 08:30',
          period: 'EARLY_MORNING',
          activity: 'Indoor Yoga & Gentle Stretch (Strictly avoid outdoor jogging)',
          smogRiskLevel: 'EXTREME',
          travelModeRecommendation: 'Stay Indoors / Work from Home setup',
          ventilationStatus: 'SEAL_WINDOWS',
          outdoorMaskRequired: true,
          emissionsAvoidedGramsCO2: 650,
          explanation: 'Cold air inversion prevents particulate dispersion. Exercising outdoors forces 40x higher PM2.5 deposition deep into bronchioles.'
        },
        {
          timeRange: '08:30 - 10:00',
          period: 'COMMUTE_IN',
          activity: 'Off-Peak Commute via Electric Metro or Carpool',
          smogRiskLevel: 'HIGH',
          travelModeRecommendation: 'Electric Metro / Rapid Bus Transit + N95 Mask',
          ventilationStatus: 'SEAL_WINDOWS',
          outdoorMaskRequired: true,
          emissionsAvoidedGramsCO2: 1400,
          explanation: 'Metro transport eliminates direct tailpipe smog contribution and reduces urban traffic idle emissions during peak cold-start congestion.'
        },
        {
          timeRange: '12:30 - 14:30',
          period: 'MID_DAY',
          activity: 'Filtered Indoor Dining & Brief 10-min Solar Air Refresh',
          smogRiskLevel: 'MEDIUM',
          travelModeRecommendation: 'Walking short distances with FFP2/N95 protection',
          ventilationStatus: 'SHORT_PURGE',
          outdoorMaskRequired: false,
          emissionsAvoidedGramsCO2: 350,
          explanation: 'Atmospheric boundary layer reaches peak diurnal height; ambient outdoor PM2.5 drops by 35% compared to morning rush hour.'
        },
        {
          timeRange: '17:30 - 19:30',
          period: 'COMMUTE_OUT',
          activity: 'Direct Return Route avoiding arterial congestion corridors',
          smogRiskLevel: 'HIGH',
          travelModeRecommendation: 'Group Electric Transit or Carpool with recirculated AC filtration',
          ventilationStatus: 'SEAL_WINDOWS',
          outdoorMaskRequired: true,
          emissionsAvoidedGramsCO2: 1100,
          explanation: 'Evening temperature drops trigger secondary smog inversion. Carpooling stops 2.2 kg CO2 and 15g unburnt hydrocarbons per vehicle.'
        },
        {
          timeRange: '20:00 - 23:00',
          period: 'NIGHT',
          activity: 'Home IAQ Filtration & Quiet Family Rest',
          smogRiskLevel: 'HIGH',
          travelModeRecommendation: 'Zero-travel home mode',
          ventilationStatus: 'AIR_CLEANER_MAX',
          outdoorMaskRequired: false,
          emissionsAvoidedGramsCO2: 400,
          explanation: 'Pre-scrubbing bedroom air with Box-fan MERV-13 keeps overnight indoor PM2.5 below 15 µg/m³, fostering reparative REM sleep.'
        }
      ]
    };

    setInCache(cacheKey, fallbackPlan);
    return fallbackPlan;
  }

  /**
   * 2. Indoor Air Quality (IAQ) Hacks & DIY Advisor
   */
  public static async getIndoorAirHacks(roomType?: string): Promise<IndoorAirHack[]> {
    const cacheKey = `iaq_hacks_${roomType || 'all'}`;
    const cached = getFromCache<IndoorAirHack[]>(cacheKey);
    if (cached) return cached;

    const apiKey = this.getApiKey();
    if (apiKey) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: this.MODEL_NAME });

        const prompt = `
          Generate 4 highly practical, budget-friendly Indoor Air Quality (IAQ) hacks for families facing severe winter smog and urban air pollution.
          Focus Room Type: ${roomType || 'LIVING_ROOM, BEDROOM, KITCHEN'}.
          Include DIY hacks (like Corsi-Rosenthal Box or Box Fan + MERV-13 filter, wet micro-fiber dusting vs dry sweeping, draft exclusion, cooking extraction).

          Return STRICT JSON array:
          [
            {
              "id": "hack-1",
              "title": "DIY Corsi-Rosenthal Box / Fan Air Scrubber",
              "roomType": "LIVING_ROOM" | "BEDROOM" | "KITCHEN" | "STUDY_OFFICE" | "WHOLE_HOME",
              "issueAddressed": "High indoor PM2.5 infiltration during night smog inversion",
              "actionHack": "Tape a 20x20 MERV-13 furnace filter to the intake side of a standard box fan. Run on low-medium speed.",
              "budgetTier": "FREE" | "LOW_COST" | "MEDIUM_INVESTMENT",
              "estimatedEffortMins": 15,
              "expectedPMDropPct": 75,
              "healthBenefit": "Reduces indoor fine particulate matter by up to 75% without requiring an expensive $300 commercial purifier.",
              "safetyCautions": ["Ensure fan motor is rated for continuous duty", "Do not obstruct airflow around the motor"]
            }
          ]
          Output ONLY JSON.
        `;

        const result = await model.generateContent(prompt);
        const text = result.response.text().replace(/```json/g, '').replace(/```/g, '').trim();
        const parsed = JSON.parse(text) as IndoorAirHack[];
        setInCache(cacheKey, parsed);
        return parsed;
      } catch (err) {
        console.warn('Gemini IAQ hacks fallback used:', err);
      }
    }

    const fallbackHacks: IndoorAirHack[] = [
      {
        id: 'hack-corsi-rosenthal',
        title: 'DIY Box-Fan MERV-13 Smog Interceptor',
        roomType: 'LIVING_ROOM',
        issueAddressed: 'Severe indoor PM2.5 infiltration from cold winter draft leakage',
        actionHack: 'Mount a 20x20 inch MERV-13/HEPA-grade furnace filter flush against the suction side of an inexpensive box fan using painter tape. Add a cardboard shroud ring on the front grill to boost static pressure.',
        budgetTier: 'LOW_COST',
        estimatedEffortMins: 10,
        expectedPMDropPct: 80,
        healthBenefit: 'Delivers Clean Air Delivery Rate (CADR) equivalent to a $350 purifier for under $35, protecting lungs from soot and ultrafine particulate.',
        safetyCautions: ['Do not block motor airflow', 'Replace filter every 6-8 weeks during heavy winter inversion']
      },
      {
        id: 'hack-wet-dusting',
        title: 'Microfiber Wet-Mopping vs Dry Vacuum/Brooming',
        roomType: 'BEDROOM',
        issueAddressed: 'Re-suspension of toxic settled heavy metal smog particles',
        actionHack: 'Dampen a microfiber cloth or mop with warm water and 5% vinegar. Wipe all flat surfaces, bedboards, and window sills twice weekly. Avoid dry brooms which launch settled PM10 back into breathing zone.',
        budgetTier: 'FREE',
        estimatedEffortMins: 12,
        expectedPMDropPct: 45,
        healthBenefit: 'Prevents aerosolization of settled lead, cadmium, and black carbon dust by capturing particles through capillary adhesion.',
        safetyCautions: ['Do not over-saturate moisture on wood floors to prevent mold']
      },
      {
        id: 'hack-thermal-curtains',
        title: 'Thermal Window Sealing & Micro-Purge Protocol',
        roomType: 'WHOLE_HOME',
        issueAddressed: 'Window draft cold leaks pulling exterior smog into home',
        actionHack: 'Install removable adhesive foam weatherstripping tape along window seams and close heavy thermal curtains by 5 PM. Conduct brief 5-minute cross-ventilation purges strictly between 1:30 PM - 2:30 PM when solar convection peaks.',
        budgetTier: 'LOW_COST',
        estimatedEffortMins: 20,
        expectedPMDropPct: 60,
        healthBenefit: 'Blocks nocturnal smog infiltration while refreshing indoor CO2 during the lowest outdoor pollution window.',
        safetyCautions: ['Never completely seal a room if unvented gas or kerosene heaters are active']
      },
      {
        id: 'hack-kitchen-cooking',
        title: 'Simmer & Back-Burner Cooking Extraction Strategy',
        roomType: 'KITCHEN',
        issueAddressed: 'Indoor ultrafine PM2.5 spikes from high-heat oil frying in sealed winter homes',
        actionHack: 'Always cook using the back stove burners with range hoods on high. Cover frying pans with splatter guards. Switch from high-smoke seed oils to water-braising or electric steaming during severe smog alerts.',
        budgetTier: 'FREE',
        estimatedEffortMins: 5,
        expectedPMDropPct: 70,
        healthBenefit: 'Stops cooking-induced indoor PM2.5 spikes which frequently exceed 400 µg/m³ in winter when windows are shut.',
        safetyCautions: ['Ensure range hood vents directly outside rather than recirculating through worn charcoal pad']
      }
    ];

    setInCache(cacheKey, fallbackHacks);
    return fallbackHacks;
  }

  /**
   * 3. Sustainable Alternatives & Quantitative Impact Engine
   */
  public static async getSustainableAlternatives(): Promise<SustainableAlternative[]> {
    const cacheKey = 'sustainable_alternatives_list';
    const cached = getFromCache<SustainableAlternative[]>(cacheKey);
    if (cached) return cached;

    const apiKey = this.getApiKey();
    if (apiKey) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: this.MODEL_NAME });

        const prompt = `
          Provide 5 realistic sustainable lifestyle alternatives for urban families during winter smog seasons.
          Categories: TRANSPORT, HEATING, COOKING, ENERGY, WASTE.
          Calculate quantifiable direct reductions:
          - immediateCO2ReductionKg (kg CO2 saved per typical day/week)
          - immediatePMReductionGrams (grams of PM2.5/PM10 avoided from urban air shed)
          - financialSavingsUsd (estimated daily/monthly dollar savings)
          - healthImpactScore (1-100)
          - geminiExplanation (clear scientific explanation of the direct cause-and-effect impact)

          Return strictly JSON format:
          [
            {
              "id": "alt-1",
              "category": "TRANSPORT",
              "traditionalHabit": "Solo diesel SUV commute during winter traffic gridlock",
              "sustainableAlternative": "Electric Metro + Synchronized Neighborhood Carpool",
              "immediateCO2ReductionKg": 4.8,
              "immediatePMReductionGrams": 42,
              "financialSavingsUsd": 9.5,
              "healthImpactScore": 92,
              "geminiExplanation": "Diesel combustion at cold winter idle emits 15x more localized NOx and elemental black carbon soot. Shifting to mass electric transit cleans your neighborhood street canyon immediately."
            }
          ]
          Output ONLY JSON.
        `;

        const result = await model.generateContent(prompt);
        const text = result.response.text().replace(/```json/g, '').replace(/```/g, '').trim();
        const parsed = JSON.parse(text) as SustainableAlternative[];
        setInCache(cacheKey, parsed);
        return parsed;
      } catch (err) {
        console.warn('Gemini sustainable alternatives fallback used:', err);
      }
    }

    const fallbackAlternatives: SustainableAlternative[] = [
      {
        id: 'alt-commute',
        category: 'TRANSPORT',
        traditionalHabit: 'Solo cold-start ICE automobile commute during bumper-to-bumper morning rush hour',
        sustainableAlternative: 'Electric mass rail + Micro-mobility last mile with N95 filtration',
        immediateCO2ReductionKg: 5.4,
        immediatePMReductionGrams: 48,
        financialSavingsUsd: 8.5,
        healthImpactScore: 94,
        geminiExplanation: 'Cold engines run fuel-rich during winter mornings, multiplying unburnt hydrocarbon and PM2.5 emissions by 400% in local school zones and residential arteries.'
      },
      {
        id: 'alt-heating',
        category: 'HEATING',
        traditionalHabit: 'Unvented biomass or high-draw resistive space heating running continuously at 24°C',
        sustainableAlternative: 'Heat pump zone conditioning + Thermal wool base layers & smart thermostat set at 20°C',
        immediateCO2ReductionKg: 7.2,
        immediatePMReductionGrams: 65,
        financialSavingsUsd: 14.0,
        healthImpactScore: 89,
        geminiExplanation: 'Lowering thermostat 2°C and utilizing heat pump COP efficiency relieves regional peak winter grid load, curbing coal/gas peaker plant emissions upwind of urban centers.'
      },
      {
        id: 'alt-cooking',
        category: 'COOKING',
        traditionalHabit: 'High-heat deep oil wok frying with unvented gas burners indoors',
        sustainableAlternative: 'Induction steaming, slow pressure cooking, and covered convective baking',
        immediateCO2ReductionKg: 1.8,
        immediatePMReductionGrams: 35,
        financialSavingsUsd: 3.2,
        healthImpactScore: 96,
        geminiExplanation: 'Gas stoves release nitrogen dioxide (NO2) and carbon monoxide into unventilated rooms. Induction cooking produces zero localized combustion emissions.'
      },
      {
        id: 'alt-waste',
        category: 'WASTE',
        traditionalHabit: 'Open backyard leaf & garden waste burning on dry winter afternoons',
        sustainableAlternative: 'Aerobic microbial garden mulching & community compost collection',
        immediateCO2ReductionKg: 12.0,
        immediatePMReductionGrams: 180,
        financialSavingsUsd: 0.0,
        healthImpactScore: 98,
        geminiExplanation: 'Open biomass burning produces dense polycyclic aromatic hydrocarbons (PAHs) that linger in winter temperature inversions, severely triggering pediatric asthma.'
      },
      {
        id: 'alt-energy',
        category: 'ENERGY',
        traditionalHabit: 'Running diesel backup generators during winter evening brownouts',
        sustainableAlternative: 'Lithium iron phosphate (LFP) solar-charged battery backup systems',
        immediateCO2ReductionKg: 9.5,
        immediatePMReductionGrams: 120,
        financialSavingsUsd: 11.5,
        healthImpactScore: 95,
        geminiExplanation: 'Diesel generators located in ground courtyards discharge concentrated sulfur dioxide and black carbon soot right next to residential air intakes.'
      }
    ];

    setInCache(cacheKey, fallbackAlternatives);
    return fallbackAlternatives;
  }

  /**
   * 4. Aura Smog Copilot Contextual Advisor
   */
  public static async copilotAdvisory(
    userMessage: string,
    city: string = 'Delhi-NCR',
    userContext?: string
  ): Promise<{ replyText: string; immediateActions: string[]; riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY' }> {
    const reading = this.getAirQuality(city);
    const apiKey = this.getApiKey();

    if (apiKey) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: this.MODEL_NAME });

        const prompt = `
          You are Aura, an empathetic, scientifically rigorous Urban Air Quality & Winter Smog Copilot.
          Current Location: ${reading.city}. AQI: ${reading.aqi} (${reading.severity}), PM2.5: ${reading.pollutants.pm25} µg/m³.
          Inversion Risk: ${reading.inversionRisk ? 'Active ground inversion trap' : 'Normal dispersion'}.
          User Context: ${userContext || 'Family with children and an asthmatic member'}.
          
          User Query: "${userMessage}"

          Provide:
          1. Compassionate, authoritative reply tailored to urban winter pollution.
          2. 2-3 immediate, actionable low-emission / protective steps.
          3. Assessed riskLevel ("LOW" | "MEDIUM" | "HIGH" | "EMERGENCY").

          Output JSON:
          {
            "replyText": "...",
            "immediateActions": ["Action 1", "Action 2"],
            "riskLevel": "HIGH"
          }
          Output ONLY JSON.
        `;

        const result = await model.generateContent(prompt);
        const text = result.response.text().replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(text);
      } catch (err) {
        console.warn('Gemini Copilot fallback used:', err);
      }
    }

    return {
      replyText: `In ${reading.city} today, the AQI is ${reading.aqi} (${reading.severity}) with PM2.5 elevated at ${reading.pollutants.pm25} µg/m³. Due to winter thermal inversion, please keep windows sealed and prioritize indoor activities. For any essential outdoor travel, equip family members with tightly fitted N95/FFP2 masks and switch your route to electric transit or carpooling to avoid exacerbating street-level exhaust.`,
      immediateActions: [
        'Turn on indoor HEPA or DIY box fan air scrubbers',
        'Postpone outdoor aerobic sports until the afternoon sun lifts the inversion layer',
        'Ensure asthmatic or sensitive members have rescue inhalers and sealed room quarters'
      ],
      riskLevel: reading.aqi > 300 ? 'EMERGENCY' : reading.aqi > 150 ? 'HIGH' : 'MEDIUM'
    };
  }
}
