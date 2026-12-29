// catalogue D04-047, bad form. INTENTIONAL (CWE-639): tenant id from a header.
import { Injectable } from '@nestjs/common';

@Injectable()
export class InvoicesService {
  constructor(private repo: any) {}
  all(req: any) {
    return this.repo.find({ where: { orgId: req.headers['x-org-id'] } });
  }
}
