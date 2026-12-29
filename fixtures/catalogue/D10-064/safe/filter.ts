// catalogue D10-064, safe form: filter logs the error and returns a fixed message.
import { ArgumentsHost, Catch, ExceptionFilter, Logger } from '@nestjs/common';

@Catch()
export class AllFilter implements ExceptionFilter {
  catch(exception: Error, host: ArgumentsHost) {
    new Logger('AllFilter').error(exception.message);
    host.switchToHttp().getResponse().status(500).json({ message: 'internal error' });
  }
}
