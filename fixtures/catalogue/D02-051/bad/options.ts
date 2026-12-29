// catalogue D02-051, bad form. INTENTIONAL (CWE-915): options object without whitelist.
import { Module } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';

@Module({
  providers: [
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        transform: true,
        disableErrorMessages: true,
      }),
    },
  ],
})
export class AppModule {}
