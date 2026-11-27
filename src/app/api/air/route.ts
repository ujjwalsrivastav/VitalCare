import { NextRequest, NextResponse } from 'next/server';
import { UrbanAirService, DEFAULT_CITY_AIR_READINGS } from '@/lib/services/air.service';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const city = searchParams.get('city') || 'delhi-ncr';
    const reading = UrbanAirService.getAirQuality(city);
    return NextResponse.json({
      reading,
      availableCities: Object.keys(DEFAULT_CITY_AIR_READINGS).map(key => ({
        key,
        city: DEFAULT_CITY_AIR_READINGS[key].city,
        aqi: DEFAULT_CITY_AIR_READINGS[key].aqi,
        severity: DEFAULT_CITY_AIR_READINGS[key].severity
      }))
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve air quality data' }, { status: 500 });
  }
}
