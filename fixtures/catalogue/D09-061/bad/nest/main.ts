// catalogue D09-061, bad form. INTENTIONAL (CWE-200): Nest on Express keeps X-Powered-By.
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
export const bootstrap = async () => (await NestFactory.create(AppModule)).listen(3000);
