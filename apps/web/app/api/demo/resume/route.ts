import { NextResponse } from 'next/server';

/** Demo-only stub — resumes the simulator (no-op in serverless mode) */
export async function POST() {
  return NextResponse.json({ ok: true, message: 'Demo resumed' });
}
