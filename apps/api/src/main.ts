import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { IoAdapter } from '@nestjs/platform-socket.io';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS for the web app
  app.enableCors({
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:3000',
    credentials: true,
  });

  // Socket.io adapter
  app.useWebSocketAdapter(new IoAdapter(app));

  const port = process.env.API_PORT ?? 4000;
  await app.listen(port);
  console.log(`🦅 Eagle Eye API running on http://localhost:${port}`);
}

bootstrap();
