// catalogue D04-047, safe form: org id from verified token, header only logged.
import { Injectable } from '@nestjs/common';

@Injectable()
export class InvoicesService {
  constructor(private repo: any) {}
  all(req: any) {
    console.log(req.headers['x-org-id']);
    return this.repo.find({ where: { orgId: req.user.orgId } });
  }
}
