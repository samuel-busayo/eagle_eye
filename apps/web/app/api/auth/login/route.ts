import { NextRequest, NextResponse } from 'next/server';
import { SignJWT } from 'jose';

const DEMO_EMAIL = process.env.DEMO_EMAIL ?? 'director@demo.com';
const DEMO_PASSWORD = process.env.DEMO_PASSWORD ?? 'Eagle2027!';
const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET ?? 'eagle-eye-demo-secret-2027');

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    const normalised = (email ?? '').trim().toLowerCase();
    if (normalised !== DEMO_EMAIL.toLowerCase() || password !== DEMO_PASSWORD) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    const access_token = await new SignJWT({ sub: 'demo-director', email, role: 'director' })
      .setProtectedHeader({ alg: 'HS256' })
      .setExpirationTime('8h')
      .sign(JWT_SECRET);

    return NextResponse.json({
      access_token,
      user: {
        email: DEMO_EMAIL,
        name: 'Chiadikaobi Victor',
        role: 'director',
      },
    });
  } catch {
    return NextResponse.json({ message: 'Bad request' }, { status: 400 });
  }
}
