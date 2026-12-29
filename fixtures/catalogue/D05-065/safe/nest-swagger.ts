// catalogue D05-065, safe form: Swagger UI only outside production.
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
export function docs(app) {
  if (process.env.NODE_ENV === 'production') return;
  const doc = SwaggerModule.createDocument(app, new DocumentBuilder().build());
  SwaggerModule.setup('api', app, doc);
}
