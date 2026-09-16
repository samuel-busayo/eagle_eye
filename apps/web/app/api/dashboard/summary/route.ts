import { NextRequest, NextResponse } from 'next/server';
import { buildDemoSummary, DEMO_DURATION_MS } from '@/lib/demo-data';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const level = (searchParams.get('level') ?? 'district') as 'district' | 'lga' | 'ward';
  const id = searchParams.get('id') ?? undefined;

  // Compute simulation progress from the reset timestamp (passed by the client)
  const startedAt = searchParams.get('startedAt');
  let progress = 1; // default: fully reported (static view)
  if (startedAt) {
    const elapsed = Date.now() - Number(startedAt);
    progress = Math.min(1, elapsed / DEMO_DURATION_MS);
  }

  return NextResponse.json(buildDemoSummary(level, id, progress));
}
