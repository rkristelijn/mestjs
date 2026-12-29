// catalogue D06-024, bad form. INTENTIONAL (CWE-799): coupon redeem without quota.
import { Controller, Post, Body } from '@nestjs/common';
@Controller('coupons')
export class CouponController {
  @Post('redeem')
  redeem(@Body() dto: { code: string }) { return this.svc.redeem(dto.code); }
}
