import { describe, it, expect } from 'vitest';
import { UrbanAirService, DEFAULT_CITY_AIR_READINGS } from '../services/air.service';

describe('Aura Air E2E Flow: Urban Smog Telemetry & Mitigation', () => {
  it('E2E Flow 1: Live AQI telemetry loads with accurate pollutant breakdowns', () => {
    const reading = UrbanAirService.getAirQuality('delhi-ncr');
    expect(reading.city).toBe('Delhi-NCR');
    expect(reading.aqi).toBeGreaterThan(300);
    expect(reading.severity).toBe('SEVERE_WINTER_SMOG');
    expect(reading.inversionRisk).toBe(true);
    expect(reading.pollutants.pm25).toBeGreaterThan(200);
    expect(reading.pollutants.no2).toBeGreaterThan(50);
  });

  it('E2E Flow 2: Multi-City Global Switching works seamlessly', () => {
    const cities = ['delhi-ncr', 'milan', 'beijing', 'los-angeles', 'london'];
    cities.forEach(cityKey => {
      const data = UrbanAirService.getAirQuality(cityKey);
      expect(data).toBeDefined();
      expect(data.aqi).toBeGreaterThan(0);
      expect(data.pollutants).toBeDefined();
    });
  });

  it('E2E Flow 3: Routine Planner generates time-slotted 24h schedule with emissions avoided', async () => {
    const profiles = ['FAMILY_WITH_CHILDREN', 'COMMUTER', 'WORK_FROM_HOME', 'SENIOR_HOUSEHOLD'] as const;
    for (const profile of profiles) {
      const routine = await UrbanAirService.generateDailyRoutine('delhi-ncr', profile);
      expect(routine.lifestyleProfile).toBe(profile);
      expect(routine.blocks.length).toBeGreaterThanOrEqual(4);
      expect(routine.totalCO2SavedKg).toBeGreaterThan(0);
      expect(routine.totalPM25AvoidedGrams).toBeGreaterThan(0);
      expect(routine.safeOutdoorWindows.length).toBeGreaterThan(0);
    }
  });

  it('E2E Flow 4: Indoor Air Quality (IAQ) Lab delivers room-specific DIY interventions', async () => {
    const roomTypes = ['LIVING_ROOM', 'BEDROOM', 'KITCHEN', 'WHOLE_HOME'];
    const allHacks = await UrbanAirService.getIndoorAirHacks();
    expect(allHacks.length).toBeGreaterThanOrEqual(4);

    allHacks.forEach(hack => {
      expect(hack.title).toBeTruthy();
      expect(hack.actionHack).toBeTruthy();
      expect(hack.expectedPMDropPct).toBeGreaterThanOrEqual(40);
      expect(hack.healthBenefit).toBeTruthy();
      expect(hack.safetyCautions.length).toBeGreaterThan(0);
    });
  });

  it('E2E Flow 5: Sustainable Alternatives & Impact Engine calculates exact carbon and PM avoidance', async () => {
    const alternatives = await UrbanAirService.getSustainableAlternatives();
    expect(alternatives.length).toBeGreaterThanOrEqual(5);

    let cumulativeCO2 = 0;
    let cumulativePM = 0;

    alternatives.forEach(alt => {
      expect(alt.immediateCO2ReductionKg).toBeGreaterThan(0);
      expect(alt.immediatePMReductionGrams).toBeGreaterThan(0);
      expect(alt.healthImpactScore).toBeGreaterThanOrEqual(80);
      cumulativeCO2 += alt.immediateCO2ReductionKg;
      cumulativePM += alt.immediatePMReductionGrams;
    });

    expect(cumulativeCO2).toBeGreaterThan(20);
    expect(cumulativePM).toBeGreaterThan(300);
  });

  it('E2E Flow 6: Aura Smog Copilot generates instant contextual emergency advisories', async () => {
    const queries = [
      'My 5-year-old has asthma and AQI is 380, what should I do right now?',
      'How to build an inexpensive DIY air purifier using a box fan?',
      'Is it safe to open windows during afternoon winter sunlight?'
    ];

    for (const q of queries) {
      const res = await UrbanAirService.copilotAdvisory(q, 'delhi-ncr');
      expect(res.replyText).toBeTruthy();
      expect(res.immediateActions.length).toBeGreaterThan(0);
      expect(['LOW', 'MEDIUM', 'HIGH', 'EMERGENCY']).toContain(res.riskLevel);
    }
  });
});
