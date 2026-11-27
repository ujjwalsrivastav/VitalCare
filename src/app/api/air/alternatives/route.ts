import { NextResponse } from 'next/server';
import { UrbanAirService } from '@/lib/services/air.service';

export async function GET() {
  try {
    const alternatives = await UrbanAirService.getSustainableAlternatives();
    return NextResponse.json({ alternatives });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve sustainable alternatives' }, { status: 500 });
  }
}
