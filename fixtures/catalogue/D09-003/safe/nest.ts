// catalogue D09-003, safe form: helmet before listen, defaults kept.
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(helmet({ frameguard: { action: 'deny' } }));
  await app.listen(3000);
}
bootstrap();
