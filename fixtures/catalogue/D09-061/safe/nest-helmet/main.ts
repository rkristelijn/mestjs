// catalogue D09-061, safe form: helmet on the Nest app removes X-Powered-By and sets the other headers.
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { AppModule } from './app.module';
export async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(helmet());
  await app.listen(3000);
}
