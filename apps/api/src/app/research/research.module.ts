import { Module } from '@nestjs/common';
import { ResearchController } from './research.controller';

// mestjs: flaws taken from the documented antipattern lists that had no fixture
// yet. See research.controller.ts and docs/research.md. Intentionally insecure.
@Module({
  controllers: [ResearchController],
})
export class ResearchModule {}
