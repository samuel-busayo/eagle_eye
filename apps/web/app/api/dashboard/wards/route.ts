import { NextRequest, NextResponse } from 'next/server';
import { buildDemoWards, DEMO_DURATION_MS } from '@/lib/demo-data';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const lgaId = searchParams.get('lga_id') ?? undefined;

  const startedAt = searchParams.get('startedAt');
  let progress = 1;
  if (startedAt) {
    const elapsed = Date.now() - Number(startedAt);
    progress = Math.min(1, elapsed / DEMO_DURATION_MS);
  }

  return NextResponse.json(buildDemoWards(lgaId, progress));
}
