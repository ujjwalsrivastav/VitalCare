import { NextRequest, NextResponse } from 'next/server';
import { UrbanAirService } from '@/lib/services/air.service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = body.message || 'What are the top safety tips for my family during today smog peak?';
    const city = body.city || 'delhi-ncr';
    const userContext = body.userContext || 'Family with school-age kids and asthmatic senior';

    const advisory = await UrbanAirService.copilotAdvisory(message, city, userContext);
    return NextResponse.json(advisory);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to get Copilot advisory' }, { status: 500 });
  }
}
