// catalogue D07-070, bad form. INTENTIONAL (CWE-798): literal cookie secret in Nest.
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cookies: { secret: 'change-me-cookie' } } as any);
  await app.listen(3000);
}
bootstrap();
