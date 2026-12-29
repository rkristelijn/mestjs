// catalogue D09-003, bad form. INTENTIONAL (CWE-693): helmet registered after listen.
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
  app.use(helmet({ contentSecurityPolicy: false, strictTransportSecurity: false }));
}
bootstrap();
