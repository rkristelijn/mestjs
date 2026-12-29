// catalogue D06-024, safe form: per user throttle on coupon redeem.
import { Controller, Post, Body } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
@Controller('coupons')
export class CouponController {
  @Throttle({ default: { limit: 3, ttl: 60_000 } })
  @Post('redeem')
  redeem(@Body() dto: { code: string }) { return this.svc.redeem(dto.code); }
}
