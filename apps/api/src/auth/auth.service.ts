import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

const DEMO_EMAIL = process.env.DEMO_EMAIL ?? 'director@demo.com';
const DEMO_PASSWORD = process.env.DEMO_PASSWORD ?? 'Eagle2027!';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  login(email: string, password: string) {
    if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: 'demo-director', email, role: 'director' };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        email,
        name: 'Campaign Director',
        role: 'director',
      },
    };
  }
}
