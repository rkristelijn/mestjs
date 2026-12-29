// catalogue D05-065, bad form. INTENTIONAL (CWE-200): Swagger UI mounted unconditionally.
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
export function docs(app) {
  const doc = SwaggerModule.createDocument(app, new DocumentBuilder().build());
  SwaggerModule.setup('api', app, doc);
}
