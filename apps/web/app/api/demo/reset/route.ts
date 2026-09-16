import { NextResponse } from 'next/server';

/** Demo-only stub — resets the simulator (no-op in serverless mode) */
export async function POST() {
  return NextResponse.json({ ok: true, message: 'Demo reset acknowledged' });
}
