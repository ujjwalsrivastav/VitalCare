import { NextRequest, NextResponse } from 'next/server';
import { UrbanAirService } from '@/lib/services/air.service';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const roomType = searchParams.get('roomType') || undefined;
    const hacks = await UrbanAirService.getIndoorAirHacks(roomType);
    return NextResponse.json({ hacks });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve indoor air hacks' }, { status: 500 });
  }
}
