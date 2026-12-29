// catalogue D02-131, bad form. INTENTIONAL (CWE-20): no global ValidationPipe in main.
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
bootstrap();
