import { NextResponse } from 'next/server';

/** Returns a resetAt timestamp the client stores to drive time-based simulation */
export async function POST() {
  return NextResponse.json({ ok: true, resetAt: Date.now(), message: 'Demo reset — simulation starting from 0%' });
}
