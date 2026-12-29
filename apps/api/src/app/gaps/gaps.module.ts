import { Module } from '@nestjs/common';
import { GapsController } from './gaps.controller';

// mestjs: flaws that established Node.js scanners find and keur did not. See
// gaps.controller.ts and docs/gaps.md. Intentionally insecure — training.
@Module({
  controllers: [GapsController],
})
export class GapsModule {}
