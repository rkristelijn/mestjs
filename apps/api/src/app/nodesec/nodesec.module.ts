import { Module } from '@nestjs/common';
import { NodesecController } from './nodesec.controller';

// mestjs: registers the "nodesec" cluster, the Node.js specific vulnerability
// classes taken from the OWASP Node.js Security Cheat Sheet that the other
// modules do not cover. See nodesec.controller.ts and docs/nodesec.md.
// Intentionally insecure — training.
@Module({
  controllers: [NodesecController],
})
export class NodesecModule {}
