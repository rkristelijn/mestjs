// catalogue D10-064, bad form. INTENTIONAL (CWE-209): filter copies exception.message to the response.
import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';

@Catch()
export class AllFilter implements ExceptionFilter {
  catch(exception: Error, host: ArgumentsHost) {
    host.switchToHttp().getResponse().status(500).json({ message: exception.message });
  }
}
