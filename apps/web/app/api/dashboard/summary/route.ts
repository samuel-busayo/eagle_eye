import { NextRequest, NextResponse } from 'next/server';
import { buildDemoSummary } from '@/lib/demo-data';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const level = (searchParams.get('level') ?? 'district') as 'district' | 'lga' | 'ward';
  const id = searchParams.get('id') ?? undefined;

  return NextResponse.json(buildDemoSummary(level, id));
}
