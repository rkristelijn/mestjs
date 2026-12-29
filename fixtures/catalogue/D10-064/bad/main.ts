// catalogue D10-064, bad form. INTENTIONAL (CWE-209): no global exception filter registered.
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
bootstrap();
