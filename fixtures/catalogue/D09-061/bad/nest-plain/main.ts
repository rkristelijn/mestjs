// catalogue D09-061, bad form. INTENTIONAL (CWE-200): Nest on Express with default headers.
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
export async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
