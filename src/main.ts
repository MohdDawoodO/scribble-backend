import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bodyParser: false, // Required for Better Auth
  });
  app.enableCsrfProtection({
    trustedOrigins: [
      process.env.FRONTEND_DEVELOPMENT_URL!,
      'https://scribblenotes.vercel.app',
    ],
  });
  app.enableCors({
    origin: [
      process.env.FRONTEND_DEVELOPMENT_URL,
      'https://scribblenotes.vercel.app',
    ],
    credentials: true,
  });
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
