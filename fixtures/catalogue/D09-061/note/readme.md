Not scored. These files disable X-Powered-By (or use Fastify, which does not send it) but register
no helmet. The rules for this item are the broader helmet rules EX-SEC-010 (Express) and
KEUR-NEST-002 (NestJS main.ts), so they flag these files too. That is intended: helmet also sets
the other security headers. A rule that only checks X-Powered-By would always fire together with
those two and was dropped as a duplicate (2026-12-29).
