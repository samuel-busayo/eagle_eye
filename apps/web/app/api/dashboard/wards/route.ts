import { NextRequest, NextResponse } from 'next/server';
import { buildDemoWards } from '@/lib/demo-data';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const lgaId = searchParams.get('lga_id') ?? undefined;

  return NextResponse.json(buildDemoWards(lgaId));
}
