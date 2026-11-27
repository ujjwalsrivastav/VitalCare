import { NextRequest, NextResponse } from 'next/server';
import { UrbanAirService } from '@/lib/services/air.service';
import { DailyRoutinePlan } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const city = body.city || 'delhi-ncr';
    const profile = (body.profile || 'FAMILY_WITH_CHILDREN') as DailyRoutinePlan['lifestyleProfile'];
    const customNotes = body.customNotes || '';

    const routine = await UrbanAirService.generateDailyRoutine(city, profile, customNotes);
    return NextResponse.json({ routine });
  } catch (error) {
    console.error('Routine API error:', error);
    return NextResponse.json({ error: 'Failed to generate low-emission routine' }, { status: 500 });
  }
}
