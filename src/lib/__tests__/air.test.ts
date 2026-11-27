import { describe, it, expect } from 'vitest';
import { UrbanAirService, DEFAULT_CITY_AIR_READINGS } from '../services/air.service';

describe('UrbanAirService', () => {
  it('retrieves default air quality readings for urban centers', () => {
    const reading = UrbanAirService.getAirQuality('delhi-ncr');
    expect(reading.city).toBe('Delhi-NCR');
    expect(reading.aqi).toBeGreaterThan(300);
    expect(reading.severity).toBe('SEVERE_WINTER_SMOG');
    expect(reading.inversionRisk).toBe(true);
    expect(reading.pollutants.pm25).toBeGreaterThan(0);
  });

  it('generates a structured low-emission daily routine with quantifiable emission savings', async () => {
    const routine = await UrbanAirService.generateDailyRoutine('delhi-ncr', 'FAMILY_WITH_CHILDREN');
    expect(routine).toBeDefined();
    expect(routine.city).toBe('Delhi-NCR');
    expect(routine.blocks.length).toBeGreaterThanOrEqual(4);
    expect(routine.totalCO2SavedKg).toBeGreaterThan(0);
    expect(routine.totalPM25AvoidedGrams).toBeGreaterThan(0);
    expect(routine.blocks[0]).toHaveProperty('travelModeRecommendation');
    expect(routine.blocks[0]).toHaveProperty('emissionsAvoidedGramsCO2');
  });

  it('provides practical indoor air quality hacks for winter smog', async () => {
    const hacks = await UrbanAirService.getIndoorAirHacks();
    expect(hacks.length).toBeGreaterThanOrEqual(3);
    const corsi = hacks.find(h => h.id.includes('corsi') || h.title.includes('Box'));
    expect(corsi).toBeDefined();
    expect(corsi?.expectedPMDropPct).toBeGreaterThan(50);
  });

  it('calculates sustainable lifestyle alternatives with carbon and particulate metrics', async () => {
    const alternatives = await UrbanAirService.getSustainableAlternatives();
    expect(alternatives.length).toBeGreaterThanOrEqual(4);
    alternatives.forEach(alt => {
      expect(alt.immediateCO2ReductionKg).toBeGreaterThan(0);
      expect(alt.immediatePMReductionGrams).toBeGreaterThan(0);
      expect(alt.geminiExplanation).toBeTruthy();
    });
  });

  it('provides authoritative copilot advisory with immediate action checklists', async () => {
    const advisory = await UrbanAirService.copilotAdvisory('Should my children exercise outdoors in morning smog?', 'delhi-ncr');
    expect(advisory.replyText).toBeTruthy();
    expect(advisory.immediateActions.length).toBeGreaterThan(0);
    expect(['LOW', 'MEDIUM', 'HIGH', 'EMERGENCY']).toContain(advisory.riskLevel);
  });
});
