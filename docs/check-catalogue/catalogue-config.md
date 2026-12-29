# Check catalogue: config

[Index](./catalogue.md). Sources: [sources.md](./sources.md).

<a id="c35"></a>
## C35 Verbose errors and information disclosure (CWE-209, OWASP A05)

- **D08-025** Error responses do not contain stack traces, exception messages, SQL text or file paths; details stay in server logs.  
  Tech: node,express,nest,next,fastify,js,ts,web. Method: pattern + flow + dynamic + config. Detect: res.send/json(err.stack \| err \| err.message); res.status(500).json({ stack: err.stack }); res.end(err.stack); error middleware echoing error objects; responses to malformed JSON, 404, 405, 413 with at ... (file:line); semgrep express-error-leak; codeql stack-trace-exposure; njsscan node_error_disclosure  
  Existing: keur MEST-NEST-004, SEC-033; semgrep express-error-leak; njsscan node_error_disclosure; codeql js/stack-trace-exposure. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [5](./sources.md#s5) [9](./sources.md#s9) [21c](./sources.md#s21c) [38](./sources.md#s38) [39](./sources.md#s39)
- **D08-028** Production runs with NODE_ENV exactly production and with debug and development tooling off.  
  Tech: node,express,nest,next,docker,web. Method: config + pattern + review. Detect: NODE_ENV unset, staging or development in Dockerfile, compose, Procfile, k8s, unit files; process.env.NODE_ENV set after express(); errorhandler() outside a NODE_ENV check; DEBUG=*; --inspect flags; GraphQL playground enabled  
  Existing: typescript-hardening NODE_ENV check; keur GQL-003 (introspection only). Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [21c](./sources.md#s21c) [45](./sources.md#s45) [47](./sources.md#s47)
- **D08-026** A four-argument error middleware is registered after all routes and routers, and async errors reach it.  
  Tech: express,node,nest. Method: pattern + config + dynamic. Detect: app.use((err, req, res, next)) missing or registered before routers; Express 4 async handlers without next(err); Nest without exception filter; default Express error page  
  Existing: none. Sources: [7](./sources.md#s7) [21](./sources.md#s21) [21c](./sources.md#s21c)
- **D08-041** Framework and version banners in X-Powered-By are removed in Express and Nest.  
  Tech: express,nest,next,node,fastify. Method: runtime header + config + pattern. Detect: app.disable('x-powered-by'); helmet.hidePoweredBy(); NestJS getHttpAdapter().getInstance().disable('x-powered-by'); X-Powered-By: Express in responses; keur EX-SEC-010  
  Existing: typescript-hardening H14 (helmet presence only); Helmet hidePoweredBy; typescript-hardening; keur EX-SEC-010-no-helmet (Express). Sources: [1](./sources.md#s1) [2](./sources.md#s2) [31](./sources.md#s31)
- **D08-029** Errors from the database or other services are logged and replaced by an own message, and SQL errors are not returned to the client.  
  Tech: node,express,nest,web. Method: flow + dynamic. Detect: catch (e) { res.json(e) } around Prisma, TypeORM, Mongoose or axios; returning e.response.data or e.meta; SQLSTATE, ER_PARSE_ERROR or syntax error near in response after a quote probe  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D08-034** A Nest catch-all exception filter returns a generic 500 and never echoes exception.stack, message or raw error.  
  Tech: nest. Method: pattern + review. Detect: @Catch() filter writing exception.stack, exception.message or the error object to the response; HttpException thrown with an Error message  
  Existing: keur SEC-033. Sources: [31](./sources.md#s31) [47](./sources.md#s47)
- **D08-047** The web tier serves only needed file types and paths, never source, config or map files.  
  Tech: node,express,next,js,ts. Method: config + dynamic + pattern. Detect: express.static over repo root (".", __dirname, node_modules, os.homedir()), dist containing .map, .env, package.json, .ts; production source maps  
  Existing: codeql js/exposure-of-private-files. Sources: [2](./sources.md#s2) [39](./sources.md#s39)
- **D08-049** The default session cookie name is changed to a generic custom name.  
  Tech: node,express. Method: pattern. Detect: express-session or cookie-session without name (default connect.sid); session({ name: 'connect.sid' }); express.session key not set  
  Existing: none. Sources: [1](./sources.md#s1) [6](./sources.md#s6)
- **D08-052** Buffer read and write methods must not pass the legacy noAssert flag.  
  Tech: node,js,ts. Method: pattern + lint. Detect: readUInt8/16/32 (LE, BE), readInt*, readFloat*, readDouble*, write* with truthy last argument; eslint security/detect-buffer-noassert; njsscan buffer_noassert  
  Existing: njsscan buffer_noassert; eslint security/detect-buffer-noassert; eslint security/detect-buffer-noassert. Sources: [38](./sources.md#s38) [40](./sources.md#s40)
- **D08-027** The error handler checks res.headersSent, validates err.status before use, and cannot throw itself.  
  Tech: express. Method: pattern. Detect: error middleware using err.status directly as HTTP status; no if (res.headersSent) return next(err); code in handler that can throw  
  Existing: none. Sources: [21c](./sources.md#s21c)
- **D08-030** Failed authorization returns a generic 401 or 403 without policy names, SQL or stack traces.  
  Tech: nest,express. Method: pattern + dynamic. Detect: ForbiddenException or res.status(403).json called with err.message, err.stack or the policy object  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-031** Missing paths, malformed JSON and oversized bodies return clean 4xx responses without framework default page or version.  
  Tech: node,express,next. Method: dynamic + runtime header. Detect: response to unknown route, body-parser SyntaxError message, oversized body; X-Powered-By: Express present  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-032** GraphQL error output hides stack traces and debug mode in production.  
  Tech: node,nest. Method: config. Detect: ApolloServer includeStacktraceInErrorResponses: true or debug: true; formatError returning error.extensions.exception; field suggestion hints  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-033** Nest ValidationPipe error detail is disabled in production so responses do not expose rules and submitted values.  
  Tech: nest. Method: config + review. Detect: ValidationPipe({ disableErrorMessages: production }); validationError: { value: true } or target: true  
  Existing: none. Sources: [31](./sources.md#s31)
- **D08-035** Next.js route handlers and error pages do not return error.message, error.stack or raw errors containing sensitive data.  
  Tech: next. Method: pattern + dynamic. Detect: route handler or error.tsx returning error.message, error.stack or raw error object; NextResponse.json({ message: err.message })  
  Existing: keur SEC-033. Sources: [47](./sources.md#s47)
- **D08-037** User input to eval-like parsers (mathjs.eval) is wrapped in try/catch and errors are not sent with internals.  
  Tech: node,express,js. Method: pattern. Detect: mathjs.eval(req.body.eqn) without try/catch; error handler sending err.stack  
  Existing: ESLint none. Sources: [45](./sources.md#s45)
- **D08-038** Errors are handled consistently without leaking internals, and deprecated interfaces are shut down.  
  Tech: node,express. Method: pattern + dynamic. Detect: error middleware sending error details; deprecated B2B v1 routes still mounted  
  Existing: none. Sources: [8](./sources.md#s8)
- **D08-039** Stack traces written with console.trace or console.error(err) in catch blocks may leak details.  
  Tech: node,js,ts. Method: pattern. Detect: console.trace(...); try { } catch(ERR) { console.error(ERR) }  
  Existing: njsscan generic_error_disclosure. Sources: [38](./sources.md#s38)
- **D08-040** Absolute server file paths are not sent to the client.  
  Tech: node,express. Method: pattern + dynamic. Detect: res.json({ path: absolutePath }); error responses containing /home or C:\ paths; __dirname in response bodies  
  Existing: none. Sources: [7](./sources.md#s7)
- **D08-042** Next.js poweredByHeader is set to false so x-powered-by: Next.js is not sent.  
  Tech: next,web. Method: config + runtime header. Detect: next.config poweredByHeader: false; live response without x-powered-by  
  Existing: none. Sources: [28](./sources.md#s28)
- **D08-043** The Server header and other banners do not disclose product or version of web server or proxy.  
  Tech: express,fastify,nest,web. Method: runtime header. Detect: Server: nginx/1.18.0, Apache/2.4.x; Via header; check also on 404 responses  
  Existing: none. Sources: [3](./sources.md#s3)
- **D08-044** Information about the server is not exposed through headers or error output.  
  Tech: node,express. Method: runtime header + review. Detect: X-Powered-By header; stack traces in responses; HTTP used instead of HTTPS  
  Existing: none. Sources: [44](./sources.md#s44)
- **D08-045** Stack-identifying paths and markers of Next.js and React are known and, where cheap, not needed.  
  Tech: next,react,web. Method: dynamic. Detect: /_next/static/, __NEXT_DATA__, data-reactroot, /_next/image, generator meta tag; informational  
  Existing: none. Sources: [3](./sources.md#s3)
- **D08-046** Metafiles and hidden paths are not discoverable via application HTML, JS or error pages.  
  Tech: web. Method: dynamic. Detect: crawl of live app for hrefs, script src and fetch URLs to /admin, /internal, /staging, /test  
  Existing: none. Sources: [3](./sources.md#s3)
- **D08-048** Only known hostnames are accepted for requests.  
  Tech: node,next,express. Method: config + dynamic. Detect: missing host allowlist middleware or hostname check; Next.js without host validation; spoofed Host header test  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-050** productionBrowserSourceMaps true ships readable source to the browser in Next.js.  
  Tech: next. Method: config. Detect: productionBrowserSourceMaps: true in next.config; .map files in production build output  
  Existing: keur WEB-SEC-021 (generic sourceMap keys, not this key). Sources: [47](./sources.md#s47)
- **D08-051** Source maps and inlined sources in a shipped TypeScript build expose original source and paths.  
  Tech: ts,node. Method: config + dynamic. Detect: compilerOptions.inlineSources true, inlineSourceMap true, sourceMap true in production build; .map files in deploy artifact  
  Existing: keur WEB-SEC-021-source-maps. Sources: [36](./sources.md#s36)
- **D08-053** new Buffer with a non-literal argument is unsafe and deprecated.  
  Tech: node,js,ts. Method: lint + pattern. Detect: NewExpression Buffer with non-Literal argument; use Buffer.from or Buffer.alloc; node/no-deprecated-api  
  Existing: eslint security/detect-new-buffer; node/no-deprecated-api; typescript-eslint no-deprecated. Sources: [40](./sources.md#s40)

<a id="c40"></a>
## C40 Missing security headers (helmet, CSP, HSTS) (CWE-693, OWASP A05)

- **D09-018** script-src and default-src must not allow unsafe-inline, wildcard or data: sources; use nonces or hashes.  
  Tech: web,react,next,express,nest. Method: runtime header + pattern + config. Detect: 'unsafe-inline', '*', data:, bare https: in script-src or default-src; helmet scriptSrc arrays with these; style-src 'unsafe-inline' tolerated as helmet default; inline script without nonce or hash; next.config headers() CSP with unsafe-inline  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [12](./sources.md#s12) [22](./sources.md#s22) [28](./sources.md#s28) [31](./sources.md#s31) [34](./sources.md#s34) [47](./sources.md#s47)
- **D09-061** The Express X-Powered-By header must be disabled so the stack is not advertised.  
  Tech: express,nest,next,web,node,js,ts. Method: runtime header + pattern. Detect: app.disable('x-powered-by'); helmet.hidePoweredBy or hidePoweredBy: false; app.enable('x-powered-by'); response header X-Powered-By: Express  
  Existing: H14; njsscan helmet_header_x_powered_by; semgrep express-x-powered-by; ESLint none; semgrep express-x-powered-by (partial). Sources: [3](./sources.md#s3) [6](./sources.md#s6) [13](./sources.md#s13) [21](./sources.md#s21) [21f](./sources.md#s21f) [22](./sources.md#s22) [38](./sources.md#s38) [45](./sources.md#s45) [47](./sources.md#s47)
- **D09-035** Strict-Transport-Security must be sent on HTTPS responses with a long max-age (at least one year), includeSubDomains, sent once.  
  Tech: express,nest,next,cloudflare,web,node,js,ts. Method: runtime header + config + pattern. Detect: Strict-Transport-Security: max-age=31536000 or 63072000; includeSubDomains; preload; helmet.hsts({maxAge, includeSubDomains}) or hsts:false; maxAge in milliseconds or 0; duplicate headers from proxy and app; header over plain HTTP; Next.js headers()  
  Existing: typescript-hardening header checks; typescript-hardening H48 (Next headers only); keur KEUR-NEXT-002 (any header present passes); typescript-hardening H48; typescript-hardening H48; njsscan helmet_header_hsts. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [13](./sources.md#s13) [22](./sources.md#s22) [34](./sources.md#s34) [38](./sources.md#s38) [47](./sources.md#s47)
- **D09-042** Referrer-Policy must be set to a restrictive value, not unsafe-url or a weak fallback.  
  Tech: express,next,cloudflare,nest,web,node,js,ts. Method: runtime header + config + pattern. Detect: Referrer-Policy: strict-origin-when-cross-origin, same-origin or no-referrer; helmet.referrerPolicy({policy}); referrerPolicy: false; unsafe-url; no-referrer-when-downgrade; next.config headers() without it  
  Existing: typescript-hardening H48; Helmet defaults; njsscan helmet_header_referrer_policy; keur KEUR-NEXT-002 (any header present passes); keur helmet rule. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [7](./sources.md#s7) [22](./sources.md#s22) [38](./sources.md#s38) [47](./sources.md#s47)
- **D09-001** A security-header middleware (helmet, @fastify/helmet, koa-helmet) is installed and registered in the app bootstrap, and framework security settings are not left at insecure defaults.  
  Tech: express,nest,node,fastify,next. Method: dependency + pattern + runtime header + config. Detect: app.use(helmet()) in Express and Nest main.ts; register(fastifyHelmet) with version matching the Fastify major; koa-helmet; helmet missing from package.json; helmet() is the only layer for security headers  
  Existing: typescript-hardening H14; hardening H14 (installed only), keur MEST-NEST-001; H14; keur helmet rule; typescript-hardening header checks. Sources: [1](./sources.md#s1) [4](./sources.md#s4) [6](./sources.md#s6) [12](./sources.md#s12) [21f](./sources.md#s21f)
- **D09-012** A Content-Security-Policy must be present on responses (header, not only meta), as a comprehensive policy for HTML-serving apps.  
  Tech: express,next,nest,node,web,js,ts. Method: runtime header + config + pattern. Detect: no Content-Security-Policy header; helmet contentSecurityPolicy not disabled; helmet.contentSecurityPolicy({directives}); next.config headers() or middleware.ts setting CSP; CSP with default-src, script-src, object-src, base-uri, frame-ancestors; pure JSON APIs optional  
  Existing: typescript-hardening H14, H48; keur helmet rules (if any); typescript-hardening none; keur helmet rule; keur KEUR-NEXT-002 (any header present passes); typescript-hardening H48; njsscan helmet_header_check_csp. Sources: [1](./sources.md#s1) [6](./sources.md#s6) [38](./sources.md#s38) [45](./sources.md#s45) [47](./sources.md#s47)
- **D09-033** Pages must not be framable by other origins: frame-ancestors or X-Frame-Options must be set.  
  Tech: js,ts,node,express,web,next,nest,react. Method: pattern + runtime header + config. Detect: CSP frame-ancestors 'self' or 'none'; X-Frame-Options DENY or SAMEORIGIN; helmet.frameguard; express app with no helmet or res.setHeader("X-Frame-Options", ...); CSP without frame-ancestors and no X-Frame-Options  
  Existing: codeql js/missing-x-frame-options; keur WEB-SEC-010, KEUR-NEXT-002 (any header present passes); keur WEB-SEC-010; typescript-hardening H48; njsscan helmet_header_frame_guard. Sources: [3](./sources.md#s3) [34](./sources.md#s34) [38](./sources.md#s38) [39](./sources.md#s39) [47](./sources.md#s47)
- **D09-039** X-Content-Type-Options: nosniff must be sent on all responses.  
  Tech: express,next,cloudflare,nest,web,node,js,ts. Method: runtime header + config + pattern. Detect: header X-Content-Type-Options: nosniff; helmet({noSniff:false}); helmet.noSniff(); xContentTypeOptions: false; next.config headers() entry  
  Existing: typescript-hardening H48; Helmet defaults; njsscan helmet_header_nosniff; keur KEUR-NEXT-002 (any header present passes); typescript-hardening H48. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [22](./sources.md#s22) [38](./sources.md#s38) [47](./sources.md#s47)
- **D09-008** Responses must carry the core security header set (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, frame protection) and API responses add Cache-Control no-store and correct Content-Type.  
  Tech: express,next,nest,web,node,fastify. Method: runtime header + config + pattern. Detect: live response lacks Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options: nosniff, Referrer-Policy, X-Frame-Options or frame-ancestors; Cache-Control no-store on sensitive API responses; helmet() absent or disabled for the API; Next.js headers() without them  
  Existing: typescript-hardening header checks; H14; Helmet defaults. Sources: [1](./sources.md#s1) [4](./sources.md#s4) [5](./sources.md#s5) [9](./sources.md#s9)
- **D09-026** A nonce must be fresh and unpredictable per response and rendered by a template engine, not static or reused.  
  Tech: node,express,next,nest,web,ts. Method: pattern + dynamic + runtime header + review. Detect: nonce as module-level constant or static 'nonce-...' string in next.config headers() or helmet scriptSrc; Math.random; crypto.randomBytes(16).toString('base64') or crypto.randomUUID per request in proxy.ts/middleware.ts; middleware that rewrites script tags  
  Existing: none. Sources: [1](./sources.md#s1) [22](./sources.md#s22) [28](./sources.md#s28) [47](./sources.md#s47)
- **D09-003** Helmet must be registered before other middleware and routes so every response gets the headers, and its options must not turn headers off.  
  Tech: nest,express. Method: pattern + review + dependency. Detect: app.use(helmet()) after app.use(routes), after another app.use( or app.useGlobal* call, or after app.listen()/app.init(); helmet({contentSecurityPolicy:false, strictTransportSecurity:false})  
  Existing: H14. Sources: [22](./sources.md#s22) [31](./sources.md#s31) [47](./sources.md#s47)
- **D09-004** Individual Helmet protections must not be disabled or weakened by option without a stated reason.  
  Tech: nest,node,express,js,ts. Method: pattern. Detect: helmet({frameguard:false}); helmet({contentSecurityPolicy:false}); helmet.contentSecurityPolicy(false); useSecurityHeaders({contentSecurityPolicy:false}); options set false: strictTransportSecurity, xContentTypeOptions, xFrameOptions, crossOriginOpenerPolicy, permittedCrossDomainPolicies, dnsPrefetchControl  
  Existing: njsscan helmet_feature_disabled; codeql js/insecure-helmet-configuration. Sources: [31](./sources.md#s31) [38](./sources.md#s38) [39](./sources.md#s39)
- **D09-019** 'unsafe-eval' must not appear in the enforced CSP (allowed only in development builds), and string compilation must stay blocked.  
  Tech: js,ts,next,web. Method: config + runtime header + pattern. Detect: 'unsafe-eval' and 'trusted-types-eval' in script-src or default-src; Content-Security-Policy-Report-Only only; CSP string not guarded by process.env.NODE_ENV === 'development'  
  Existing: hardening H48 checks presence only, not content. Sources: [1](./sources.md#s1) [28](./sources.md#s28) [47](./sources.md#s47)
- **D09-022** A baseline CSP must define default-src, frame-ancestors and form-action (Helmet default or stricter) when no strict policy is possible.  
  Tech: web,next,express. Method: runtime header + config. Detect: default-src 'self'; frame-ancestors 'self'/'none'; form-action 'self'; script-src-attr 'none'; Helmet default directives; useDefaults: false with shorter list  
  Existing: none. Sources: [1](./sources.md#s1) [22](./sources.md#s22) [28](./sources.md#s28)
- **D09-031** Trusted Types must be enforced through CSP, with a policy producing TrustedHTML for DOM sinks.  
  Tech: web,next,react. Method: runtime header + config + pattern. Detect: Content-Security-Policy with require-trusted-types-for 'script' and trusted-types <policy>; __html given a TrustedHTML value; innerHTML sinks with sanitiser policy  
  Existing: none. Sources: [1](./sources.md#s1) [24](./sources.md#s24) [34](./sources.md#s34)
- **D09-038** Plain HTTP must be redirected to HTTPS, no mixed content, TLS for all connections including login pages.  
  Tech: web,node,express,nest,docker. Method: dynamic + runtime header + config. Detect: GET http://host/ answering 200 instead of 301/308; src/href with http:// in HTML or JS; http.createServer for a public service; tls minVersion below TLSv1.2; login responses without HSTS  
  Existing: keur helmet rule. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [7](./sources.md#s7)
- **D09-046** Cross-Origin-Opener-Policy must be same-origin (or same-origin-allow-popups) on HTML pages.  
  Tech: express,next,cloudflare,nest,web. Method: runtime header + config + pattern. Detect: Cross-Origin-Opener-Policy: same-origin on text/html; helmet.crossOriginOpenerPolicy; crossOriginOpenerPolicy: false; unsafe-none  
  Existing: Helmet defaults. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [22](./sources.md#s22)
- **D09-051** X-DNS-Prefetch-Control should be off unless performance requires it.  
  Tech: express,next,web,node,js,ts. Method: runtime header + config + pattern. Detect: X-DNS-Prefetch-Control: off; helmet.dnsPrefetchControl({allow:false}); xDnsPrefetchControl {allow:true}; Next.js default is on  
  Existing: njsscan helmet_header_dns_prefetch. Sources: [1](./sources.md#s1) [22](./sources.md#s22) [38](./sources.md#s38)
- **D09-054** X-XSS-Protection must be absent or 0, never 1 or 1; mode=block, because the legacy auditor created vulnerabilities.  
  Tech: express,next,web,node,js,ts. Method: runtime header + pattern. Detect: X-XSS-Protection equal 0 or missing; res.setHeader('X-XSS-Protection','1; mode=block'); helmet.xssFilter() or xssFilter option  
  Existing: njsscan helmet_header_xss_filter. Sources: [1](./sources.md#s1) [22](./sources.md#s22) [38](./sources.md#s38)
- **D09-002** NestJS bootstrap must register helmet or the built-in security headers right after NestFactory.create.  
  Tech: nest,express,fastify. Method: pattern + runtime header. Detect: main.ts without app.use(helmet()), app.useSecurityHeaders() (NestJS 12.1 or later) or fastify helmet registration  
  Existing: keur KEUR-NEST-002-main-no-security-headers; typescript-hardening H14; keur KEUR-NEST-002, EX-SEC-010; typescript-hardening H14. Sources: [31](./sources.md#s31) [47](./sources.md#s47)
- **D09-009** Deployed responses on every route type, not only the home page, must be scanned for the recommended security headers.  
  Tech: web,node,express,next. Method: dynamic + process + runtime header. Detect: Mozilla Observatory, securityheaders.com, csp-evaluator; CI step that fetches all routes and asserts the header set (curl -I)  
  Existing: keur helmet rule. Sources: [1](./sources.md#s1) [7](./sources.md#s7)
- **D09-010** Security headers and CSP are defense in depth and must not be the only control against XSS or clickjacking; a CSP is tuned per application.  
  Tech: web,node,express. Method: review + pattern + runtime header. Detect: one shared CSP applied to every app with waivers; no output encoding in templates; app.use(helmet()) present but XSS and framing not handled in code  
  Existing: H14. Sources: [1](./sources.md#s1) [13](./sources.md#s13)
- **D09-013** The CSP header must be delivered on all HTML responses, and the proxy matcher must not exclude pages that need it.  
  Tech: node,express,next,cloudflare,ts. Method: runtime header + config + dynamic. Detect: Content-Security-Policy on every HTML route; Express helmet.contentSecurityPolicy, Next.js headers(); proxy.ts config.matcher '/((?!api\|_next/static\|_next/image\|favicon.ico).*)' excluding too much  
  Existing: keur WEB-SEC rules partial; typescript-hardening H48 (next.config headers). Sources: [1](./sources.md#s1) [28](./sources.md#s28)
- **D09-016** A CSP in report-only mode does not block, so the enforced header must exist before release and reportOnly must not stay on in production.  
  Tech: node,express,next,cloudflare,web. Method: runtime header + config + pattern. Detect: Content-Security-Policy-Report-Only without Content-Security-Policy; helmet contentSecurityPolicy: {reportOnly: true}  
  Existing: none. Sources: [1](./sources.md#s1) [22](./sources.md#s22)
- **D09-017** The CSP must name a report endpoint, and rollout starts in report-only before enforcement.  
  Tech: express,nest,next,web. Method: runtime header + config + review. Detect: CSP without report-to or report-uri; Reporting-Endpoints header absent; Content-Security-Policy-Report-Only never promoted  
  Existing: none. Sources: [2](./sources.md#s2) [34](./sources.md#s34)
- **D09-023** A CSP must set object-src 'none' and base-uri, and must not rely on removed directives.  
  Tech: web,next. Method: runtime header + config + pattern. Detect: CSP with no object-src 'none' (plugin and embed injection); CSP with no base-uri 'self' (base tag hijacking); plugin-types, prefetch-src; helmet defaults objectSrc 'none', baseUri 'self'  
  Existing: none. Sources: [1](./sources.md#s1) [47](./sources.md#s47)
- **D09-025** A CSP should carry upgrade-insecure-requests on HTTPS sites, and it may be disabled only in development.  
  Tech: next,express,web. Method: pattern + runtime header. Detect: CSP with no upgrade-insecure-requests; 'upgrade-insecure-requests': null without an isDevelopment condition  
  Existing: none. Sources: [22](./sources.md#s22) [47](./sources.md#s47)
- **D09-043** Permissions-Policy must disable browser features the site does not use.  
  Tech: express,next,cloudflare. Method: runtime header + config. Detect: Permissions-Policy: geolocation=(), camera=(), microphone=(); helmet has no permissionsPolicy so set manually; next.config headers()  
  Existing: keur KEUR-NEXT-002 (any header present passes). Sources: [1](./sources.md#s1) [47](./sources.md#s47)
- **D09-045** Nosniff, Referrer-Policy and a restrictive Permissions-Policy must be set together on responses.  
  Tech: express,nest,next,web. Method: runtime header. Detect: missing X-Content-Type-Options: nosniff, Referrer-Policy (absent, unsafe-url, no-referrer-when-downgrade), Permissions-Policy (camera=(), geolocation=())  
  Existing: typescript-hardening H48. Sources: [3](./sources.md#s3) [34](./sources.md#s34)
- **D09-047** Cross-Origin-Embedder-Policy require-corp or credentialless should be set where cross-origin isolation is needed.  
  Tech: express,next,cloudflare,web. Method: runtime header + config + pattern. Detect: Cross-Origin-Embedder-Policy: require-corp; helmet.crossOriginEmbedderPolicy (off by default); SharedArrayBuffer or high resolution timers without it  
  Existing: none. Sources: [1](./sources.md#s1) [22](./sources.md#s22)
- **D09-048** Cross-Origin-Resource-Policy must be same-origin or same-site except for resources meant to be shared.  
  Tech: express,next,cloudflare,web. Method: runtime header + config + pattern. Detect: Cross-Origin-Resource-Policy: same-site; helmet.crossOriginResourcePolicy; crossOriginResourcePolicy: false or {policy:'cross-origin'} on private data routes  
  Existing: none. Sources: [1](./sources.md#s1) [22](./sources.md#s22)
- **D09-052** X-Download-Options: noopen should remain when untrusted HTML is served for download.  
  Tech: express,web,node,js,ts. Method: pattern. Detect: helmet.ieNoOpen(); xDownloadOptions: false; apps serving user HTML downloads  
  Existing: njsscan helmet_header_ienoopen. Sources: [22](./sources.md#s22) [38](./sources.md#s38)
- **D09-053** X-Permitted-Cross-Domain-Policies should be none unless Adobe clients need access.  
  Tech: express,web,node,js,ts. Method: pattern + runtime header. Detect: helmet.permittedCrossDomainPolicies({permittedPolicies: 'none'}); permittedPolicies: 'all'; header absent  
  Existing: njsscan helmet_header_check_crossdomain. Sources: [22](./sources.md#s22) [38](./sources.md#s38)
- **D09-056** Code that sets X-XSS-Protection to 0 by hand is flagged by rules although 0 is the modern value.  
  Tech: node,express,js,ts,nest. Method: pattern. Detect: res.header / res.set / res.writeHead with x-xss-protection value 0; NestJS method decorated @Header('X-XSS-Protection','0')  
  Existing: njsscan header_xss_generic; semgrep nestjs-header-xss-disabled. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D09-064** next.config must define a headers() block returning security headers for all routes.  
  Tech: next,web. Method: config + runtime header. Detect: next.config async headers() returning source '/(.*)' with Strict-Transport-Security, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options or frame-ancestors; next.config with no headers()  
  Existing: keur KEUR-NEXT-002; typescript-hardening H48. Sources: [28](./sources.md#s28) [47](./sources.md#s47)
- **D09-005** Helmet defaults must be reviewed and tuned: custom CSP, HSTS only after HTTPS on all subdomains, X-XSS-Protection 0, and Cache-Control no-store on sensitive responses which Helmet does not set.  
  Tech: node,express. Method: config + runtime header. Detect: helmet options contentSecurityPolicy:false or hsts:false; no Cache-Control on authenticated or sensitive routes  
  Existing: none for values. Sources: [1](./sources.md#s1)
- **D09-006** Standalone Helmet-family packages must not be used instead of helmet(), so default headers are not missed.  
  Tech: express. Method: dependency + review. Detect: package.json with only helmet-csp, hsts, frameguard or similar separate packages and no helmet  
  Existing: none. Sources: [22](./sources.md#s22)
- **D09-007** Security headers and the other Helmet defaults (nosniff, referrer policy, DNS prefetch, download options) stay on together with a Content-Security-Policy.  
  Tech: node,express. Method: runtime header. Detect: no Content-Security-Policy; helmet options set to false for nosniff, referrerPolicy, dnsPrefetchControl, ieNoOpen; CSP directives with unsafe-inline  
  Existing: none. Sources: [13](./sources.md#s13)
- **D09-011** Each security header must be set in one layer only, since a proxy and the app both setting it gives duplicate or conflicting values.  
  Tech: express,next,cloudflare. Method: runtime header. Detect: response with two X-Frame-Options or two Content-Security-Policy headers; helmet plus nginx add_header for the same header  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-014** A CSP delivered only through a meta tag cannot carry frame-ancestors, sandbox or report endpoints and leaves gaps.  
  Tech: web,react,next. Method: pattern. Detect: <meta http-equiv="Content-Security-Policy" content="..."> containing frame-ancestors, sandbox, report-uri/report-to  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-015** Obsolete CSP header names X-Content-Security-Policy and X-WebKit-CSP must not be set.  
  Tech: node,express,cloudflare. Method: runtime header + pattern. Detect: header names X-Content-Security-Policy, X-WebKit-CSP in responses or setHeader/headers() calls  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-020** CSP sources must avoid wildcard hosts and known JSONP or script-gadget hosts.  
  Tech: web. Method: runtime header. Detect: script-src including *.googleapis.com, *.cloudfront.net, CDN hosts that allow user content; wildcard host sources  
  Existing: none. Sources: [3](./sources.md#s3)
- **D09-021** A strict CSP has the shape script-src with nonce or hash plus 'strict-dynamic', object-src 'none' and base-uri, with no host allowlist.  
  Tech: web,next. Method: runtime header. Detect: script-src 'nonce-{RANDOM}' 'strict-dynamic'; object-src 'none'; base-uri 'none'; sha256 hash alternative  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-024** A CSP without form-action lets forms post to an attacker origin.  
  Tech: next. Method: pattern + runtime header. Detect: CSP value with no form-action 'self' directive  
  Existing: none. Sources: [47](./sources.md#s47)
- **D09-027** Pages using a nonce CSP must be dynamically rendered, otherwise static HTML has no nonce and scripts are blocked or the policy is loosened.  
  Tech: next,web. Method: dynamic + review. Detect: static page output with script tags lacking nonce while CSP requires nonce; connection(), cookies(), headers() missing; PPR or ISR enabled  
  Existing: none. Sources: [28](./sources.md#s28)
- **D09-028** A hash-based CSP through Next.js experimental SRI is an option when static generation is needed.  
  Tech: next,web. Method: config. Detect: next.config experimental: { sri: { algorithm: 'sha256' \| 'sha384' \| 'sha512' }; script tags with integrity attributes  
  Existing: none. Sources: [28](./sources.md#s28)
- **D09-029** With script-src active, inline handlers and inline scripts break; use addEventListener, framework event props, or nonce on inline scripts.  
  Tech: react,next,js. Method: pattern. Detect: onclick="..." attributes in HTML strings or templates; <script> without src or nonce; javascript: URLs  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-030** Relaxed CSP for Swagger UI and GraphQL IDEs must apply only outside production.  
  Tech: nest. Method: pattern + review. Detect: CSP relaxation for unpkg.com or Apollo CDN in unconditional code; GraphiQL or playground enabled without environment check  
  Existing: none. Sources: [31](./sources.md#s31)
- **D09-032** Third-party scripts, styles and media on production pages must come from own domains or carry integrity and crossorigin.  
  Tech: web,react,next. Method: pattern + runtime header. Detect: <script src="https://cdn..."> and <link rel=stylesheet href="https://..."> without integrity and crossorigin  
  Existing: none. Sources: [16](./sources.md#s16)
- **D09-034** Request data must not control the X-Frame-Options response header value.  
  Tech: express,node,js. Method: pattern + flow. Detect: source: Express handler req data; sinks: res.set, res.header, res.setHeader, res.set({...}), res.writeHead  
  Existing: semgrep x-frame-options-misconfiguration. Sources: [37](./sources.md#s37)
- **D09-036** The apex domain should be on the HSTS preload list and send the preload directive.  
  Tech: web,cloudflare. Method: external + runtime header. Detect: Strict-Transport-Security includeSubDomains; preload with max-age>=31536000; domain listed on hstspreload.org  
  Existing: none. Sources: [2](./sources.md#s2)
- **D09-037** Disabling HSTS for local development must be conditional, not committed for all environments.  
  Tech: express. Method: pattern. Detect: strictTransportSecurity: false without an environment condition  
  Existing: none. Sources: [22](./sources.md#s22)
- **D09-040** Responses must use the correct Content-Type and user files must be served as attachments, so content is not rendered in the wrong context.  
  Tech: express,next,web. Method: runtime header + pattern. Detect: res.send of user content as text/html; res.sendFile of uploads without Content-Disposition: attachment; nosniff missing  
  Existing: Helmet defaults. Sources: [2](./sources.md#s2)
- **D09-041** Every response with a body must set a correct Content-Type including charset.  
  Tech: express,fastify,nest,next. Method: runtime header + pattern. Detect: res.send of JSON string without res.json; res.end with body and no setHeader Content-Type; text/html without charset  
  Existing: none. Sources: [2](./sources.md#s2)
- **D09-044** Feature-Policy is superseded by Permissions-Policy; helmet featurePolicy is only an absence finding.  
  Tech: node,express,js,ts. Method: pattern. Detect: helmet.featurePolicy(...) or helmet({featurePolicy: ...}); absence is the finding  
  Existing: njsscan helmet_header_feature_policy. Sources: [38](./sources.md#s38)
- **D09-049** COOP, CORP and COEP must be set together where the app needs isolation.  
  Tech: web,express,next. Method: runtime header. Detect: missing Cross-Origin-Opener-Policy: same-origin, Cross-Origin-Resource-Policy: same-origin or same-site, Cross-Origin-Embedder-Policy  
  Existing: none. Sources: [3](./sources.md#s3)
- **D09-050** Origin-Agent-Cluster: ?1 should stay enabled.  
  Tech: express,web. Method: pattern. Detect: originAgentCluster: false  
  Existing: none. Sources: [22](./sources.md#s22)
- **D09-055** lusca must not disable its xssProtection option.  
  Tech: node,express,js,ts. Method: pattern. Detect: lusca xssProtection(false) or lusca({xssProtection: false}); modern advice sets header to 0  
  Existing: njsscan header_xss_lusca. Sources: [38](./sources.md#s38)
- **D09-057** Deprecated headers HPKP, Expect-CT and X-XSS-Protection 1 must not be relied on.  
  Tech: node,web. Method: runtime header. Detect: Public-Key-Pins or Expect-CT sent; X-XSS-Protection set to 1  
  Existing: none. Sources: [9](./sources.md#s9)
- **D09-058** Obsolete Expect-CT header must not be set.  
  Tech: express,next. Method: runtime header + pattern. Detect: header name Expect-CT; helmet.expectCt() in old helmet versions  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-059** Helmet should configure Expect-CT, although the header is obsolete in current browsers.  
  Tech: node,express,js,ts. Method: pattern. Detect: helmet.expectCt(...) or helmet({expectCt: ...}); absence is the finding  
  Existing: njsscan helmet_header_check_expect_ct. Sources: [38](./sources.md#s38)
- **D09-060** Public-Key-Pins and Public-Key-Pins-Report-Only headers must not be set.  
  Tech: express,next. Method: runtime header + pattern. Detect: header names Public-Key-Pins, Public-Key-Pins-Report-Only; helmet.hpkp() in old helmet versions  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-062** Next.js poweredByHeader must be false to stop the X-Powered-By: Next.js fingerprint.  
  Tech: next. Method: config + runtime header. Detect: next.config without poweredByHeader: false; live response with X-Powered-By header  
  Existing: none. Sources: [47](./sources.md#s47)
- **D09-063** Response headers must not reveal OS, web server version or framework.  
  Tech: node,express. Method: runtime header. Detect: Server: with a version, X-Powered-By: Express, X-AspNet-Version  
  Existing: keur helmet rule. Sources: [7](./sources.md#s7)
- **D09-065** Next.js headers() sources match case-insensitively and later rules override earlier ones for the same key, so a security header can be overridden.  
  Tech: next,web. Method: config + dynamic. Detect: next.config headers() with several entries matching the same path and same key  
  Existing: none. Sources: [28](./sources.md#s28)
- **D09-068** JSONP must not be enabled.  
  Tech: express,node. Method: pattern. Detect: res.jsonp(); app.set('jsonp callback name'); req.query.callback echoed into response; jsonp middleware  
  Existing: none. Sources: [2](./sources.md#s2)
- **D09-069** Dynamic pages must not be cached because of a static-looking suffix in the URL.  
  Tech: web,cloudflare. Method: dynamic + runtime header. Detect: GET /account/profile/x.css or /account.js returning the account page with Cache-Control allowing shared caching  
  Existing: none. Sources: [3](./sources.md#s3)
- **D09-070** Cacheable responses must declare Vary for every request header that changes content, and personalised pages must not be cacheable.  
  Tech: express,next,web. Method: runtime header. Detect: Cache-Control: public or s-maxage on responses depending on Cookie, Authorization, Accept-Language; missing Vary  
  Existing: none. Sources: [3](./sources.md#s3)
- **D09-071** Authenticated responses must not be cacheable, and logout may send Clear-Site-Data.  
  Tech: node,express,next. Method: runtime header + pattern. Detect: authenticated API or page responses without Cache-Control: no-store; Clear-Site-Data on logout; Next.js dynamic authenticated routes  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-072** Sensitive endpoints must resist cross-site probing through timing, frame count, cache and error-event oracles.  
  Tech: web,express,next. Method: runtime header + dynamic. Detect: missing SameSite cookies, COOP same-origin, CORP, Vary, Cache-Control  
  Existing: none. Sources: [3](./sources.md#s3)

<a id="c41"></a>
## C41 CORS misconfiguration (CWE-942, OWASP A05)

- **D05-040** CORS allows only a fixed allowlist of trusted origins and never a wildcard, reflected Origin or null, especially on authenticated routes or with credentials.  
  Tech: express,nest,fastify,next,cloudflare,web. Method: pattern + config + runtime header + flow. Detect: Access-Control-Allow-Origin: https://yoursite.com; cors() with no options; cors({origin:'*'}); origin:true; origin callback returning true; reflected Origin; * with credentials: true; enableCors() without options; internal APIs open to any origin  
  Existing: keur WEB-SEC-016, API-016; semgrep express-cors. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [5](./sources.md#s5) [21](./sources.md#s21) [39](./sources.md#s39)
- **D05-043** Nest must not allow any origin through enableCors without an origin, cors: true, origin '*' or a Header decorator.  
  Tech: nest,express,fastify. Method: pattern + runtime header. Detect: app.enableCors() with no arguments; NestFactory.create(AppModule, { cors: true }); enableCors({ origin: '*' }); cors({ origin: '*' }); @Header('Access-Control-Allow-Origin', '*'); response header Access-Control-Allow-Origin: *  
  Existing: keur WEB-SEC-016-cors; keur KEUR-NEST-001, API-016, WEB-SEC-016; semgrep nestjs-header-cors-any. Sources: [31](./sources.md#s31) [37](./sources.md#s37) [47](./sources.md#s47)
- **D05-041** The request Origin is compared with a fixed allowlist of full origins and never reflected, and credentialed CORS uses a named origin with Vary: Origin.  
  Tech: express,nest,next. Method: pattern + flow + config + runtime header. Detect: res.setHeader('Access-Control-Allow-Origin', req.headers.origin) without Set.has(origin); cors({origin: true}); cors({credentials: true, origin: true}); enableCors({credentials:true, origin:true}); Allow-Origin from request or null with Allow-Credentials true; credentials limited to endpoints that need it  
  Existing: keur WEB-SEC-016; codeql js/cors-misconfiguration-for-credentials. Sources: [1](./sources.md#s1) [39](./sources.md#s39)
- **D05-042** Nest enableCors with origin true and credentials true reflects any origin and allows authenticated cross-site requests.  
  Tech: nest. Method: pattern + runtime header. Detect: enableCors({ origin: true, credentials: true }); origin: (o, cb) => cb(null, true) with credentials: true  
  Existing: keur SEC-031-cors-reflection; keur KEUR-NEST-001, SEC-031. Sources: [31](./sources.md#s31) [47](./sources.md#s47)
- **D05-045** Origin matching must not use prefix, suffix, indexOf, endsWith, includes or unanchored regex checks, and CORS regexes and JWT audience regexes are anchored.  
  Tech: express,nest,cloudflare. Method: pattern + review. Detect: origin.endsWith('example.com'); origin.startsWith('https://example.com'); origin.indexOf('example.com'); origin.includes(...); regex /example\.com/ without ^ and $; origin or audience option given a regex literal without anchors  
  Existing: none (keur research nest#8 lists it). Sources: [1](./sources.md#s1) [47](./sources.md#s47)
- **D05-051** Access-Control-Allow-Methods, Allow-Headers, Max-Age and Expose-Headers are narrow and short.  
  Tech: express,nest,next,cloudflare,web. Method: config + runtime header + pattern. Detect: cors({methods, allowedHeaders, maxAge <= 7200, exposedHeaders}); Allow-Methods listing all verbs; Allow-Headers *; Expose-Headers with auth headers  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D05-055** CORS headers set through Next headers() use a specific Access-Control-Allow-Origin and never * with credentials or on authenticated or API routes.  
  Tech: next,web. Method: config + runtime header + pattern. Detect: next.config headers() value for Access-Control-Allow-Origin '*' or reflecting Origin; NextResponse header Access-Control-Allow-Origin '*'; Allow-Credentials  
  Existing: keur WEB-SEC-016, API-016. Sources: [28](./sources.md#s28) [47](./sources.md#s47)
- **D05-044** Nest CORS methods listed explicitly since Express and Fastify defaults differ.  
  Tech: nest. Method: pattern + review. Detect: enableCors({ origin: [...] }) without methods when cross-origin PUT, PATCH or DELETE are expected  
  Existing: none. Sources: [31](./sources.md#s31)
- **D05-046** Nest CORS origin must be an explicit list with exact matching in any callback form.  
  Tech: nest. Method: pattern + review. Detect: enableCors({ origin: [...] }); unanchored regex /example\.com/; callback origin checks  
  Existing: none. Sources: [31](./sources.md#s31)
- **D05-047** A CORS origin regex must escape its dots so a similar domain cannot match.  
  Tech: ts,js,web. Method: pattern. Detect: assignment to a variable whose name contains cors with a regex literal (or array of them) that has an unescaped dot  
  Existing: semgrep cors-regex-wildcard. Sources: [37](./sources.md#s37)
- **D05-048** Only https origins are allowed in the CORS allowlist and not all subdomains; subdomain regexes are not used with credentials or custom-header CSRF defense.  
  Tech: express,nest,next,cloudflare. Method: config + pattern. Detect: allowlist entries starting http:// (except local dev); wildcard subdomain regex /\.example\.com$/; cors({origin: /\.example\.com$/, credentials: true})  
  Existing: keur WEB-SEC-016. Sources: [1](./sources.md#s1)
- **D05-049** The null origin must not be allowed.  
  Tech: express,nest,cloudflare. Method: pattern. Detect: allowlist containing 'null'; cors({origin: ['null']}); condition origin === 'null' returning allow  
  Existing: keur WEB-SEC-016. Sources: [1](./sources.md#s1)
- **D05-050** Responses whose Access-Control-Allow-Origin depends on Origin must send Vary: Origin.  
  Tech: express,nest,next,cloudflare. Method: runtime header + pattern. Detect: Vary header contains Origin whenever ACAO is not constant; Express res.append('Vary', 'Origin')  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-052** CORS headers are only added to endpoints another origin needs to read.  
  Tech: express,nest,next,cloudflare. Method: config. Detect: app.use(cors()) globally versus per-route cors; NestJS enableCors() globally; Next.js headers() source '/(.*)'  
  Existing: keur WEB-SEC-016. Sources: [1](./sources.md#s1)
- **D05-053** Internal and local development servers must not send permissive CORS headers and must require authentication.  
  Tech: node,express,next. Method: config + dynamic. Detect: localhost or internal service with Access-Control-Allow-Origin: *; vite, webpack-dev-server, next dev, json-server  
  Existing: keur BNDL-011. Sources: [1](./sources.md#s1)
- **D05-054** allowedDevOrigins lists only needed hostnames, with no broad wildcards or public tunnel domains.  
  Tech: next,ts. Method: config. Detect: next.config allowedDevOrigins entries; flag '**' and '*' prefix patterns over public domains  
  Existing: none. Sources: [28](./sources.md#s28)
- **D05-056** Request data must not control the Access-Control-Allow-Origin response header.  
  Tech: express,node,js. Method: pattern + flow. Detect: source: Express handler req data; sinks: res.set, res.header, res.setHeader, res.set({...}), res.writeHead  
  Existing: semgrep cors-misconfiguration. Sources: [37](./sources.md#s37)
- **D05-057** Access-Control-Allow-Origin must not be set to a literal star in response code.  
  Tech: node,express,js,ts. Method: pattern. Detect: res.set / res.header / res.writeHead with case-insensitive access-control-allow-origin and value '*'  
  Existing: njsscan express_cors. Sources: [38](./sources.md#s38)
- **D05-058** CORS must not be opened to every origin through a wildcard options route.  
  Tech: node,express,js,ts. Method: pattern. Detect: app.options('*', cors(...))  
  Existing: njsscan generic_cors. Sources: [38](./sources.md#s38)
- **D05-059** Authenticated data endpoints cannot be loaded cross-site as scripts (JSONP, global-variable JSON, callback parameter).  
  Tech: express,web. Method: dynamic + pattern. Detect: JSONP endpoints (callback, cb, jsonp query parameter) returning user data; res.jsonp; dynamic JavaScript files with user data  
  Existing: none. Sources: [3](./sources.md#s3)
- **D05-060** Assigning document.domain relaxes the same-origin policy and must not happen.  
  Tech: web,js,ts. Method: lint + pattern. Detect: AssignmentExpression with operator = whose left property is domain on the document object  
  Existing: eslint sdl/no-document-domain. Sources: [43](./sources.md#s43)

<a id="c44"></a>
## C44 Race conditions and file permissions (CWE-367, OWASP A01)

- **D10-048** Check-then-act sequences on shared state (balance, stock, seats, coupons, refunds, likes, one-time tokens) are atomic, so parallel requests cannot double-spend or reuse.  
  Tech: node,ts,web,express. Method: pattern + review + flow + dynamic. Detect: read-then-write on balance/stock/coupon/likedBy without SELECT FOR UPDATE, version column, unique constraint, transaction or atomic update; coupon applied by parallel requests; refund above paid  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3) [5](./sources.md#s5) [8](./sources.md#s8)
- **D10-049** A file is not checked for existence or permission and then opened by name, since it can change in between (TOCTOU).  
  Tech: node,ts,js. Method: pattern. Detect: fs.existsSync/access/stat then readFile/open/unlink on the same path; fix: open directly and handle the error  
  Existing: ESLint n/no-sync; semgrep toctou; codeql js/file-system-race. Sources: [2](./sources.md#s2) [39](./sources.md#s39)
- **D10-051** Upload directories and application files are not world-writable or executable, and the app runs as an unprivileged user.  
  Tech: node,docker. Method: pattern + config. Detect: fs.chmod/fs.mkdir/writeFile mode 0o777 or 0o666; chmod 777 in Dockerfile, scripts or CI; app dir owned by root; no USER in Dockerfile  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D10-047** Dependent operations run in one callback or awaited sequence; no code outside a callback relies on its result (race).  
  Tech: node. Method: pattern. Detect: async fs call followed in the same scope by code needing its result, unlink before read, auth in callback with sync actions  
  Existing: keur BE-SEC-032 (existsSync then write only). Sources: [1](./sources.md#s1)
- **D10-050** Temporary files are not created with predictable names in the shared temp directory.  
  Tech: js,ts,node. Method: flow. Detect: os.tmpdir() path concatenation with fixed name opened by fs.open/writeFile; fix mkdtemp  
  Existing: codeql js/insecure-temporary-file. Sources: [39](./sources.md#s39)
- **D10-052** Files created at runtime (uploads, temp, logs, sockets) get restrictive modes.  
  Tech: node. Method: pattern. Detect: fs.writeFile, mkdir, open, createWriteStream, mkdtemp with no mode or a permissive mode  
  Existing: none. Sources: [3](./sources.md#s3)
- **D10-053** The working directory and module search path are trusted and writable only by the service owner; require paths include file extensions.  
  Tech: node,docker. Method: review. Detect: require('./auth') resolving to a directory instead of auth.js; world-writable app dir  
  Existing: none. Sources: [10](./sources.md#s10)
- **D10-054** Request or user specific data is not kept in module-level variables of a Worker, because one isolate serves many requests and state is shared.  
  Tech: cloudflare,ts,js. Method: pattern + review. Detect: top-level let/var/const object or Map assigned inside the fetch handler  
  Existing: none. Sources: [30](./sources.md#s30)

<a id="c45"></a>
## C45 Unnecessary routes and attack surface (CWE-1059, OWASP A05)

- **D05-064** Management, debug, health-detail, metrics and actuator-style endpoints are not exposed to unauthenticated or public callers.  
  Tech: node,express,nest,next,docker,web,ts. Method: pattern + config + dynamic + review. Detect: /actuator, /metrics (prom-client serveMetrics), /health with detail, /debug, /status, /__debug__, /admin; heapdump or process info or command routes; @Controller('debug'\|'internal'\|'env'\|'config'\|'metrics') returning process.env or version info; missing isAdmin  
  Existing: eslint-plugin-nestjs-security no-exposed-debug-endpoints. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [8](./sources.md#s8) [9](./sources.md#s9) [47](./sources.md#s47)
- **D05-067** Directory listings are not served and not mounted on data folders.  
  Tech: node,express,fastify,ts,js. Method: pattern + config. Detect: serve-index middleware (app.use(require('serve-index')(...)); app.use('/ftp', serveIndex('ftp', { icons: true })); /encryptionkeys); fastify-static list:true; express.static pointing at the upload directory  
  Existing: semgrep express-check-directory-listing; semgrep express-serve-index. Sources: [2](./sources.md#s2) [7](./sources.md#s7) [8](./sources.md#s8) [37](./sources.md#s37)
- **D05-061** Auto-generated REST endpoints and unused routes are disabled, and generated resources do not expose every model and verb.  
  Tech: node,express,nest,sails,feathers,ts. Method: config + review + pattern. Detect: Sails blueprints (actions/rest/shortcuts); Feathers services exposing every method; finale-rest, epilogue, sequelize-auto-api finale.resource({ model, endpoints }); nestjs-crud, @nestjsx/crud exposing all methods; routes with no consumer; leftover debug or test routes  
  Existing: keur C45 rules (6). Sources: [1](./sources.md#s1) [8](./sources.md#s8) [47](./sources.md#s47)
- **D05-062** Demo, test, sample and unused routes, files and accounts are removed before deployment.  
  Tech: node,express,next,nest,docker,web. Method: pattern + config + review + dynamic. Detect: debug and test routes, sample controllers; routes or static dirs named test, example, sample, demo, playground, __tests__; seed accounts, fixtures and mock servers in the build or Docker image; extra EXPOSE ports  
  Existing: none. Sources: [3](./sources.md#s3) [4](./sources.md#s4) [7](./sources.md#s7)
- **D05-065** API documentation endpoints (Swagger UI, OpenAPI JSON, GraphQL playground, schema and version endpoints) are disabled or protected in production.  
  Tech: node,express,nest,fastify,next,web. Method: pattern + dynamic. Detect: SwaggerModule.setup('api', ...) or swagger-ui-express mounted without NODE_ENV guard or auth; /swagger, /swagger.json, /openapi.json, /api-docs, /redoc; /graphql introspection; /metrics  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3) [7](./sources.md#s7)
- **D05-066** Only needed HTTP methods are accepted; TRACE, CONNECT, WebDAV methods and unneeded PUT or DELETE are rejected with 405.  
  Tech: node,express,nest,fastify,web. Method: dynamic + pattern + config. Detect: app.all('*') or router.use() on sensitive paths; TRACE answering 200 with echoed request; OPTIONS Allow header listing TRACE, PUT, DELETE, PROPFIND; no method-not-allowed handler  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3) [7](./sources.md#s7)
- **D05-069** Web roots, images and deliverables contain no backup, dump, env, old-copy or infrastructure files.  
  Tech: node,express,docker,ts,web. Method: pattern + config + dynamic + review. Detect: *.bak, *.old, *.orig, *.sql, .env*, *.zip, *.tar.gz, *.map, *.kdbx, package.json.bak, *.tf, *.sig, copy, v1 in static or public directory or Docker image  
  Existing: none. Sources: [3](./sources.md#s3) [4](./sources.md#s4) [8](./sources.md#s8)
- **D05-072** Production builds contain no unused dependencies, dev dependencies, test code, samples or dev tooling.  
  Tech: node,npm,react,next,docker. Method: config + dependency + review. Detect: depcheck/knip findings; Dockerfile installing devDependencies in final stage (npm install without --omit=dev, npm ci --only=production); docs, tests and fixtures in image; large libraries imported for one helper  
  Existing: none. Sources: [2](./sources.md#s2) [4](./sources.md#s4) [7](./sources.md#s7)
- **D05-073** Trust of proxy headers (X-Forwarded-*, X-Real-IP) is correct: trust proxy is set to exact hops, clients cannot spoof them, and proxies in front of the app are documented.  
  Tech: node,express,next,web. Method: pattern + config + review. Detect: app.set('trust proxy', true) too broad; missing trust proxy behind a load balancer; req.ip, x-forwarded-for, x-real-ip or x-user-id read directly for auth or rate limiting  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3)
- **D05-063** Old API versions, legacy routes and undocumented endpoints are not left reachable in production.  
  Tech: node,express,nest,fastify,ts. Method: pattern + dynamic + review. Detect: /v1 routers still mounted next to /v3; routes named test, debug, beta, old, tmp; routes missing from OpenAPI; ?legacy=true branch with TODO deprecate comment  
  Existing: none. Sources: [5](./sources.md#s5) [45](./sources.md#s45)
- **D05-068** Deployed artifacts do not contain .git or .svn directories and the server cannot serve them.  
  Tech: node,express,docker,web. Method: config + dynamic + pattern. Detect: Dockerfile COPY . . without .dockerignore listing .git; express.static on project root with dotfiles:'allow'; GET /.git/config and /.git/HEAD return 200  
  Existing: none. Sources: [2](./sources.md#s2) [7](./sources.md#s7)
- **D05-071** Non-public pages are kept out of search indexes with noindex or authentication, not only robots.txt.  
  Tech: node,express,web. Method: runtime header + review + dynamic. Detect: staging or admin hosts without X-Robots-Tag: noindex or meta robots noindex; indexed config, log, backup files  
  Existing: none. Sources: [3](./sources.md#s3) [7](./sources.md#s7)
- **D05-070** robots.txt does not list paths to admin, internal or sensitive areas, since the file is public and only advisory.  
  Tech: web. Method: pattern. Detect: robots.txt or app code serving it with Disallow entries such as /admin, /backup, /internal, /api/private  
  Existing: none. Sources: [3](./sources.md#s3)
- **D05-074** Playwright and Puppeteer launch arguments must not enable the Chrome remote debugging address, port, socket or targets.  
  Tech: node,ts,js. Method: pattern. Detect: in a file requiring playwright or puppeteer: text --remote-debugging-address, --remote-debugging-port, --remote-debugging-socket, --remote-debugging-targets  
  Existing: semgrep playwright-exposed-chrome-devtools; semgrep puppeteer-exposed-chrome-devtools. Sources: [37](./sources.md#s37)
- **D05-075** MongoDB and other NoSQL services run with authentication enabled and are not bound to 0.0.0.0 or published to the host.  
  Tech: node,docker. Method: config. Detect: docker-compose mongo service with ports "27017:27017", bindIp 0.0.0.0, no MONGO_INITDB_ROOT_USERNAME, --noauth  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-076** Uploaded files are stored outside the web root and static directories, or on a separate host or object store.  
  Tech: node,express,next. Method: pattern + config. Detect: multer dest 'public/uploads' or 'uploads/' served by express.static; Next.js public/ folder as upload target; upload dirs with execute rights or chmod 777  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-077** Service worker registration uses an own-origin HTTPS script with a narrow scope.  
  Tech: next,react,cloudflare,web. Method: pattern + runtime header. Detect: navigator.serviceWorker.register(url, {scope: '/app/'}) where url is not a constant same-origin path; Service-Worker-Allowed header  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-078** gRPC services use TLS and authentication on each call, and reflection is off in production.  
  Tech: node,nest,web. Method: config + dynamic. Detect: @grpc/grpc-js server credentials createInsecure(); grpc-reflection, ServerReflection enabled  
  Existing: none. Sources: [3](./sources.md#s3)
- **D05-079** MCP servers over HTTP check Origin and Host, require authentication, bind to loopback when local, and validate tool arguments.  
  Tech: node,web. Method: config + pattern. Detect: MCP server listening on 0.0.0.0 without auth; Streamable HTTP or SSE transport without Origin validation (DNS rebinding)  
  Existing: none. Sources: [3](./sources.md#s3)
- **D05-080** DNS records, including CNAMEs, do not point to deprovisioned cloud, Pages, Workers or SaaS resources.  
  Tech: web,cloudflare. Method: external. Detect: CNAME targets (herokuapp, github.io, azurewebsites, s3 website, pages.dev, workers.dev, vercel.app) answering as unclaimed  
  Existing: none. Sources: [3](./sources.md#s3)
- **D05-081** The app is reachable only through the trusted proxy, with no direct path from the internet or around an outer hop such as a CDN.  
  Tech: express,docker. Method: external + review. Detect: service exposed with NodePort or public IP besides the ingress; security group allowing internet to app port  
  Existing: none. Sources: [21d](./sources.md#s21d)
- **D05-082** Every export of a 'use server' module becomes a public endpoint, so helpers and internal functions are not exported from such a file.  
  Tech: react,next,ts,js. Method: pattern. Detect: file whose first statement is the string 'use server' and that exports non-action helpers, constants or sync functions  
  Existing: none. Sources: [24](./sources.md#s24)
- **D05-083** The development server (next dev) is not exposed to a network or deployed to shared or production hosts.  
  Tech: next,ci. Method: config + process. Detect: Dockerfile CMD or start script running next dev; NODE_ENV not production in deployed environment  
  Existing: none. Sources: [28](./sources.md#s28)
- **D05-084** The local wrangler dev server is bound to loopback, not exposed on a network and not used with production secrets.  
  Tech: cloudflare,node. Method: config + process. Detect: wrangler dev run with --ip 0.0.0.0 or --host on a shared network; .dev.vars containing production secrets  
  Existing: none. Sources: [30](./sources.md#s30)
- **D05-085** nginx buffering for streaming is disabled with X-Accel-Buffering: no from next.config headers without breaking security headers (not a security check; weak fit).  
  Tech: next,web. Method: config. Detect: next.config headers() entry key X-Accel-Buffering value no on source '/:path*'  
  Existing: none. Sources: [28](./sources.md#s28)
- **D05-086** Security by obscurity in client code (atob or base64 route paths, hand-obfuscated matchers) is not accepted as access control.  
  Tech: angular,ts. Method: pattern. Detect: path: atob('...') in a Routes array; tokenMatcher built from String.fromCharCode helper functions  
  Existing: none. Sources: [8](./sources.md#s8)
- **D05-087** express.static for the frontend sets explicit headers and a MIME mapping, and static files are not served from the project root.  
  Tech: node,express,ts. Method: pattern. Detect: app.use(express.static(path.resolve('frontend/dist/frontend'), { setHeaders })); express.static('.') or the project root  
  Existing: none. Sources: [8](./sources.md#s8)

<a id="c46"></a>
## C46 Container and image hardening (CWE-250, OWASP A05)

- **D09-073** A Dockerfile final stage must set a non-root user and the app should listen on a non-privileged port.  
  Tech: docker,node. Method: config + review. Detect: Dockerfile without USER or USER root/0; compose user: key missing; k8s securityContext runAsNonRoot; EXPOSE below 1024; listen(80)/listen(443) in app code; process.setuid after listen; sudo start  
  Existing: none. Sources: [1](./sources.md#s1) [6](./sources.md#s6) [9](./sources.md#s9) [13](./sources.md#s13)
- **D09-075** A Node process that spawns commands must run unprivileged in a restricted container or sandbox with an isolated environment.  
  Tech: node,docker,express. Method: config + review. Detect: Dockerfile with no USER or USER root; no read-only filesystem; no seccomp/AppArmor profile in k8s; spawn/exec in a service running as root; no uid/gid drop in spawn options  
  Existing: hardening Dockerfile checks; keur docker rules. Sources: [1](./sources.md#s1) [9](./sources.md#s9) [45](./sources.md#s45)
- **D09-083** Base images and stages must be pinned by sha256 digest, from a small LTS variant, with signatures verified.  
  Tech: docker,node. Method: config + pattern. Detect: FROM node, FROM node:latest, FROM node:20 without @sha256:<64 hex>; COPY --from=image:tag; manifest list digest for multi-arch; cosign verify, notation verify, admission policy  
  Existing: none. Sources: [1](./sources.md#s1) [16](./sources.md#s16) [17](./sources.md#s17)
- **D09-079** Published ports must be bound to 127.0.0.1 or not published unless public exposure is intended; only the reverse proxy is exposed.  
  Tech: docker. Method: config. Detect: ports "8000:8000" or "0.0.0.0:8000:8000" instead of "127.0.0.1:8000:8000"; docker run -p; "27017:27017" or "3000:3000" next to nginx 80/443; expose and internal networks instead  
  Existing: none. Sources: [1](./sources.md#s1) [8](./sources.md#s8)
- **D09-085** The Dockerfile base image must be current and supported, scanned for OS and component vulnerabilities, from a vetted private registry.  
  Tech: docker. Method: config + external. Detect: Dockerfile FROM node:6-stretch (end-of-life); public unscanned image or tag latest; snyk test --docker, trivy, grype in CI  
  Existing: none. Sources: [7](./sources.md#s7) [44](./sources.md#s44)
- **D09-088** The container must start node directly (exec form) or through an init such as tini, not npm start or a shell, so signals reach the app.  
  Tech: docker,node. Method: pattern + config. Detect: CMD npm start; CMD ["npm","start"]; CMD ["yarn","start"]; shell-form CMD node server.js; CMD start.sh; fix CMD ["node","server.js"]; dumb-init, tini  
  Existing: none. Sources: [1](./sources.md#s1) [9](./sources.md#s9)
- **D09-089** Secrets and registry tokens must not be baked into the image through ENV, ARG or copied files; use BuildKit secret mounts.  
  Tech: docker,node. Method: pattern + config. Detect: ENV JWT_SECRET=, ENV DB_PASSWORD=, ARG NPM_TOKEN=, ARG *TOKEN/*SECRET, ARG API_KEY; COPY .npmrc without removal  
  Existing: none. Sources: [1](./sources.md#s1) [9](./sources.md#s9)
- **D09-096** Local development must run in a hardened dev container, VM or cloud sandbox.  
  Tech: docker. Method: config. Detect: .devcontainer/devcontainer.json with runArgs --security-opt=no-new-privileges:true, --cap-drop=ALL; Codespaces config  
  Existing: none. Sources: [14](./sources.md#s14) [15](./sources.md#s15)
- **D09-074** The final stage must use USER node and application files must be owned by node through COPY --chown.  
  Tech: docker,node. Method: config + pattern. Detect: USER node missing; COPY . . without --chown=node:node before USER node; files owned by root  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-076** The Docker socket must not be mounted into containers and the daemon must not be exposed over tcp.  
  Tech: docker. Method: config + pattern. Detect: volumes /var/run/docker.sock:/var/run/docker.sock in compose; docker run -v /var/run/docker.sock; tcp daemon exposure  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-077** Containers must drop all capabilities, add back only needed ones, and never run privileged.  
  Tech: docker. Method: config + pattern. Detect: docker run --privileged; compose privileged: true; cap_add: [ALL, SYS_ADMIN]; missing cap_drop: [ALL]; k8s capabilities  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-078** In-container privilege escalation must be blocked.  
  Tech: docker. Method: config. Detect: security_opt no-new-privileges:true in compose; --security-opt=no-new-privileges; k8s allowPrivilegeEscalation: false  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-080** Default seccomp and AppArmor or SELinux profiles must not be disabled.  
  Tech: docker. Method: config + pattern. Detect: --security-opt seccomp=unconfined, apparmor=unconfined, label=disable; compose security_opt with those values  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-081** The root filesystem must be read-only with tmpfs for scratch space, and read-only volumes mounted :ro.  
  Tech: docker. Method: config. Detect: compose read_only: true plus tmpfs: /tmp; docker run --read-only --tmpfs /tmp; volume entries ending :ro; k8s readOnlyRootFilesystem  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-082** A Dockerfile linter must run in CI and enforce USER, pinned base, pinned packages, COPY over ADD, no curl-pipe-shell.  
  Tech: docker. Method: pattern + lint. Detect: hadolint rules DL3002, DL3006, DL3007, DL3008, DL3018  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-084** docker-compose images must be pinned to a supported version, not latest or an outdated tag.  
  Tech: docker. Method: config. Detect: image: mongo:latest; old pinned tag such as mongo:6.0.18 or old nginx minor  
  Existing: none. Sources: [8](./sources.md#s8)
- **D09-086** A slim or minimal base image must be used to reduce attack surface.  
  Tech: node,docker. Method: config. Detect: FROM node:<n> (full Debian) instead of -slim, -alpine or distroless  
  Existing: none. Sources: [9](./sources.md#s9)
- **D09-087** Environments must be built from the same hardened automated configuration with different credentials per environment.  
  Tech: node,docker,ci. Method: config. Detect: Dockerfile running as root; FROM node:latest; no .dockerignore; NODE_ENV not production  
  Existing: typescript-hardening docker checks. Sources: [4](./sources.md#s4)
- **D09-090** A .dockerignore must keep .npmrc, .env, .aws, .git and similar files out of the build context.  
  Tech: node,docker. Method: config. Detect: missing .dockerignore or one not listing .env, .npmrc, .aws, .git, node_modules  
  Existing: none. Sources: [9](./sources.md#s9)
- **D09-091** COPY must be used instead of ADD, and no apt-get update or upgrade runs during the app image build.  
  Tech: node,docker. Method: pattern. Detect: ADD with remote URL or archive; RUN apt-get upgrade or update in app image  
  Existing: none. Sources: [9](./sources.md#s9)
- **D09-092** The production image must install only production dependencies.  
  Tech: node,docker,npm. Method: config. Detect: RUN npm install or npm ci without --omit=dev or --production, NODE_ENV not production  
  Existing: none. Sources: [9](./sources.md#s9)
- **D09-093** Multi-stage builds must keep build tools, build secrets and dev dependencies out of the final image.  
  Tech: node,docker. Method: config. Detect: Dockerfile with a single FROM that installs build tooling and ships it; no COPY --from=build  
  Existing: none. Sources: [9](./sources.md#s9)
- **D09-094** Containers and processes must have memory and CPU limits and the Node heap must be bounded.  
  Tech: docker,node. Method: config. Detect: compose or k8s resources.limits missing; no --max-old-space-size; no pids or ulimit settings  
  Existing: none. Sources: [5](./sources.md#s5)
- **D09-095** Application egress must be restricted to required destinations by firewall, network policy or egress proxy.  
  Tech: docker,ci. Method: config + external. Detect: Kubernetes NetworkPolicy egress rules; security group egress 0.0.0.0/0; no egress proxy for services that fetch URLs  
  Existing: none. Sources: [1](./sources.md#s1)

<a id="c47"></a>
## C47 postMessage without origin validation (CWE-346, OWASP A07)

- **D03-120** message event listeners must compare event.origin (and event.source where a partner is expected) against an explicit exact origin allowlist before using event.data.  
  Tech: react,next,js,ts,web. Method: pattern + flow + lint. Detect: addEventListener('message', fn) / window.onmessage where fn never compares event.origin === 'https://...'; React useEffect message listener; also validate message shape; sender side exact targetOrigin  
  Existing: semgrep postmessage rules; keur C47 rule; keur WEB-SEC-015; ESLint no-unsafe-postmessage plugins; semgrep insufficient-postmessage-origin-validation; codeql js/missing-origin-check. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [37](./sources.md#s37) [39](./sources.md#s39) [47](./sources.md#s47)
- **D03-122** postMessage senders must use an exact targetOrigin, never the wildcard '*', especially for sensitive data.  
  Tech: js,ts,react,web. Method: pattern + flow + lint. Detect: window.postMessage(data, '*'); iframe.contentWindow.postMessage(x, "*"); parent.postMessage(x, '*'); $OBJ.postMessage(..., '*', ...); sensitive expression flowing to a star-origin postMessage  
  Existing: semgrep; eslint-plugin-sdl no-postmessage-star-origin; keur WEB-SEC-015; semgrep wildcard-postmessage-configuration; eslint sdl/no-postmessage-star-origin; codeql js/cross-window-information-leak. Sources: [1](./sources.md#s1) [37](./sources.md#s37) [39](./sources.md#s39) [43](./sources.md#s43)
- **D03-010** Message event data must be validated against a schema and treated as data, never passed to eval, innerHTML, dangerouslySetInnerHTML or document.write.  
  Tech: react,js,ts. Method: flow. Detect: event.data reaching eval, Function, innerHTML, dangerouslySetInnerHTML, document.write, state setters without a schema parse (zod); prefer textContent  
  Existing: keur WEB-SEC-014; keur WEB-SEC-015. Sources: [1](./sources.md#s1)
- **D03-121** Origin checks on messages must not use indexOf, includes, endsWith or startsWith, and must reject the string "null".  
  Tech: js,ts. Method: pattern. Detect: event.origin.indexOf('.example.com') != -1; event.origin.endsWith(...); event.origin === 'null' accepted; regex without anchors  
  Existing: keur WEB-SEC-015. Sources: [1](./sources.md#s1)
- **D03-123** Your own API responses, SSR data and postMessage payloads should be treated as untrusted input.  
  Tech: web,js,ts. Method: pattern + flow. Detect: window.addEventListener('message', ...) without event.origin check; API data written to DOM or storage without validation  
  Existing: none. Sources: [34](./sources.md#s34)
- **D03-124** WebSocket servers use wss, check Origin during the handshake and authenticate through the HTTPS session.  
  Tech: node,express,nest,ts. Method: pattern + config. Detect: new WebSocketServer({server}) without verifyClient/origin check; Socket.IO cors origin '*'; ws:// URLs in client code  
  Existing: none. Sources: [2](./sources.md#s2)

<a id="c49"></a>
## C49 Node.js permission model and runtime least privilege (CWE-250, OWASP A05)

- **D09-097** Node must run with the permission model and narrow explicit allow lists (fs read and write, child process, worker, addons).  
  Tech: node,docker. Method: config. Detect: node start command (package.json scripts, Dockerfile CMD/ENTRYPOINT, systemd, k8s args) without --permission; --allow-fs-read=* / --allow-fs-write=*; --allow-fs-read=<path>; relative symlinks inside allowed paths; npx --node-options  
  Existing: none (matrix class C49 has no detector). Sources: [1](./sources.md#s1) [10](./sources.md#s10) [15](./sources.md#s15)
- **D09-098** The permission model must deny child process creation when a service never needs it.  
  Tech: node. Method: config. Detect: node --permission without --allow-child-process; absence of --allow-child-process in start scripts  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-099** The inspector must not be enabled in production or switchable by signal.  
  Tech: node,docker. Method: config + pattern. Detect: node --inspect, --inspect-brk, NODE_OPTIONS with --inspect in Dockerfile, start scripts, k8s manifests  
  Existing: none. Sources: [10](./sources.md#s10)
- **D09-100** Production must not share a host with untrusted workloads, and a secure heap should be configured when needed.  
  Tech: node,docker. Method: config + review. Detect: node --secure-heap=<bytes> absent where secrets live in memory on shared machines (not on Windows)  
  Existing: none. Sources: [10](./sources.md#s10)

<a id="c78"></a>
## C78 Electron and desktop shell hardening (CWE-1021, OWASP A05)

- **D12-087** Electron windows and views do not enable nodeIntegration, so XSS cannot become code execution.  
  Tech: node,js,ts. Method: lint + pattern. Detect: webPreferences.nodeIntegration: true; NewExpression BrowserWindow or BrowserView with an object argument holding it  
  Existing: njsscan electron_nodejs_integration; eslint sdl/no-electron-node-integration. Sources: [38](./sources.md#s38) [43](./sources.md#s43)
- **D12-084** Electron windows do not disable webSecurity, which removes the same-origin policy.  
  Tech: node,js. Method: pattern. Detect: new BrowserWindow({webPreferences: {webSecurity: false}}) or any object with that nested key  
  Existing: njsscan electron_disable_websecurity. Sources: [38](./sources.md#s38)
- **D12-085** Electron windows do not allow insecure HTTP content inside secure pages.  
  Tech: node,js. Method: pattern. Detect: webPreferences.allowRunningInsecureContent: true  
  Existing: njsscan electron_allow_http. Sources: [38](./sources.md#s38)
- **D12-086** Electron windows do not enable experimental Blink features.  
  Tech: node,js. Method: pattern. Detect: webPreferences.enableBlinkFeatures set to any string  
  Existing: njsscan electron_blink_integration. Sources: [38](./sources.md#s38)
- **D12-088** Electron windows keep context isolation enabled.  
  Tech: node,js. Method: pattern. Detect: webPreferences.contextIsolation: false  
  Existing: njsscan electron_context_isolation. Sources: [38](./sources.md#s38)
- **D12-089** Electron windows do not turn on experimental features.  
  Tech: node,js. Method: pattern. Detect: webPreferences.experimentalFeatures: true  
  Existing: njsscan electron_experimental_features. Sources: [38](./sources.md#s38)
- **D12-090** Electron webview tags do not turn on nodeIntegration.  
  Tech: node,js. Method: pattern. Detect: regex on HTML: <webview ... nodeIntegration> not followed by "false"  
  Existing: njsscan electronjs_node_integration. Sources: [38](./sources.md#s38)
- **D12-091** Electron webview tags do not disable web security.  
  Tech: node,js. Method: pattern. Detect: regex on HTML: <webview ... disablewebsecurity> not followed by "false"  
  Existing: njsscan electronjs_disable_websecurity. Sources: [38](./sources.md#s38)

<a id="c79"></a>
## C79 API specification security (OpenAPI) (CWE-1059, OWASP A05)

- **D05-088** An up-to-date OpenAPI specification is kept with the code, covers all hosts and versions, and matches the implemented routes with an auth requirement on every operation.  
  Tech: node,nest,ts,web. Method: config + process + review + flow. Detect: openapi.yaml/json or @nestjs/swagger setup; spec drift versus routes; routes in code absent from the OpenAPI document; OpenAPI paths with no security entry; spec security schemes  
  Existing: none. Sources: [3](./sources.md#s3) [5](./sources.md#s5)

<a id="c80"></a>
## C80 Cloud and host privilege (IAM wildcards, become) (CWE-250, OWASP A05)

- **D09-101** The application must connect to the database with a restricted account, not DBA, admin, root or superuser, with separate credentials for read-only and admin tasks.  
  Tech: node,ts,docker. Method: pattern + review + config. Detect: DATABASE_URL postgres://postgres@ or root@; env DB_USER=root/sa/admin in docker-compose, .env.example, k8s; dbOwner; mongod or DB container running as root; default admin passwords  
  Existing: none. Sources: [1](./sources.md#s1) [6](./sources.md#s6) [7](./sources.md#s7)
- **D09-106** Cloud storage buckets holding application data must be private by default, with no public list or write access.  
  Tech: cloudflare,web,ci,docker,node. Method: config + external + dynamic. Detect: S3 ACL public-read; PublicAccessBlock off; missing block_public_acls; R2 bucket public or custom domain open; GCS allUsers binding; Workers KV or secrets bindings  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [4](./sources.md#s4)
- **D09-102** Each application must use its own database user, and migrations must use a separate privileged account.  
  Tech: node,ts. Method: review + config. Detect: same DATABASE_URL shared by app runtime and migration scripts (prisma migrate, knex migrate, typeorm migration)  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-103** Backend accounts (database, cloud, queue) must have the minimum privileges the app needs.  
  Tech: node,ts,docker. Method: config + review. Detect: app connects as DB superuser or owner; IAM policy with Action '*' or Resource '*' for the app role  
  Existing: none. Sources: [2](./sources.md#s2)
- **D09-104** Infrastructure code, processes and service accounts must follow least privilege with policy as code.  
  Tech: docker,ci. Method: config. Detect: IAM Action "*" or Resource "*" in Terraform/CloudFormation; Dockerfile without USER; policy checks  
  Existing: none. Sources: [7](./sources.md#s7)
- **D09-105** Cloud instances must enforce IMDSv2 and disable IMDSv1, and metadata endpoints should be unreachable from app containers.  
  Tech: node,docker,ci. Method: config. Detect: Terraform http_tokens = "required"; CloudFormation HttpTokens: required; http_put_response_hop_limit = 1; launch templates  
  Existing: checkov CKV_AWS_79. Sources: [1](./sources.md#s1)
- **D09-107** CDK S3 buckets must not be opened to the world with grantPublicAccess.  
  Tech: ts. Method: pattern. Detect: const b = new Bucket(...); b.grantPublicAccess(...) from @aws-cdk/aws-s3  
  Existing: semgrep awscdk-bucket-grantpublicaccessmethod. Sources: [37](./sources.md#s37)
- **D09-108** A CDK CodeBuild project must not enable the badge option, which makes the project and past builds public.  
  Tech: ts,ci. Method: pattern. Detect: new Project(..., {badge: true}) from @aws-cdk/aws-codebuild  
  Existing: semgrep awscdk-codebuild-project-public. Sources: [37](./sources.md#s37)
- **D09-109** Production and development secrets must be separated, and each service gets only the secrets it needs.  
  Tech: ci,node. Method: config + review. Detect: one shared .env or vault path for all environments; CI project variables unscoped by environment and not protected  
  Existing: none. Sources: [1](./sources.md#s1)
- **D09-110** Each Worker binding (KV, R2, D1, Durable Object, service) is a capability; give a Worker only the bindings it needs, scoped or read-only.  
  Tech: cloudflare,ci. Method: config + review. Detect: wrangler.toml/jsonc bindings: unused bindings, production bindings in preview environments, API tokens  
  Existing: none. Sources: [30](./sources.md#s30)

<a id="c81"></a>
## C81 Browser link and frame hygiene (CWE-1022, OWASP A05)

- **D03-128** X-Frame-Options must be DENY or SAMEORIGIN as an HTTP header (not ALLOW-FROM, not a meta tag), alongside CSP frame-ancestors.  
  Tech: express,next,cloudflare,web. Method: runtime header + config + pattern. Detect: helmet.frameguard({action:'deny'}) or 'sameorigin'; frameguard({action:'allow-from'}) or xFrameOptions: false; Next.js headers() key X-Frame-Options value DENY; Workers headers.set('X-Frame-Options','DENY'); <meta http-equiv="X-Frame-Options">; header missing or value ALLOW-FROM <uri>  
  Existing: keur WEB-SEC-010; typescript-hardening H48. Sources: [1](./sources.md#s1) [13](./sources.md#s13) [22](./sources.md#s22)
- **D03-131** Links opened in a new tab carry rel="noopener noreferrer".  
  Tech: react,js,ts,next,web. Method: pattern + lint. Detect: JSX <a target="_blank"> without rel containing noopener/noreferrer (external or dynamic href, user links in rendered content); Next.js <Link target="_blank"> without rel; HTML templates with target=_blank; linkComponents from settings; noopener alone accepted only with allowReferrer  
  Existing: ESLint react/jsx-no-target-blank; keur WEB-SEC-011. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [26](./sources.md#s26)
- **D03-126** Pages send CSP frame-ancestors 'none' or 'self' (or a named trusted origin) with quoted keywords; framing is blocked by default.  
  Tech: express,nest,next,cloudflare,web. Method: runtime header + config. Detect: Content-Security-Policy: frame-ancestors 'none'; helmet contentSecurityPolicy frameAncestors: ["'self'"]; Next.js headers() entry; legacy X-Frame-Options only is not enough; flag unquoted keywords  
  Existing: keur WEB-SEC-010. Sources: [1](./sources.md#s1) [2](./sources.md#s2)
- **D03-125** frame-ancestors does not fall back to default-src, so it must be set explicitly as a header.  
  Tech: web. Method: runtime header. Detect: CSP header lacks frame-ancestors even though default-src is set; values 'none' \| 'self' \| https://trusted.example  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-127** The frame-ancestors directive in a meta tag is ignored, so framing protection must come from a header.  
  Tech: web. Method: pattern. Detect: <meta http-equiv="Content-Security-Policy" content="... frame-ancestors ...">  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-129** Naive frame busters such as if (top != self) top.location = self.location are bypassable and must not be the only defense.  
  Tech: js,web. Method: pattern. Detect: top.location.href = self.location.href; parent.location = self.location; if (top !== self) without a header defense; legacy antiClickjack style fix  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-130** window.confirm is only a supplementary clickjacking check, and the action must run only when it returns true.  
  Tech: js,web. Method: pattern. Detect: window.confirm() whose result is ignored; confirm used as the only clickjacking control  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-132** rel must be evaluated in all its forms (string literal, template literal, conditional on the same test as target, rel before a JSX spread).  
  Tech: react,js,ts,web. Method: lint + pattern. Detect: rel value split on space and lowercased; conditional rel branches against conditional target branches; option warnOnSpreadAttributes  
  Existing: ESLint react/jsx-no-target-blank with warnOnSpreadAttributes. Sources: [26](./sources.md#s26)
- **D03-133** A form with target _blank and an external or dynamic action should also have rel noreferrer.  
  Tech: react,js,ts,web. Method: lint + pattern. Detect: JSX form (formComponents from settings) with target '_blank' and an action literal with scheme or dynamic value; needs forms: true  
  Existing: ESLint react/jsx-no-target-blank with forms: true. Sources: [26](./sources.md#s26)
- **D03-134** The jsx-no-target-blank rule must not have enforceDynamicLinks set to never or be turned off.  
  Tech: react,js,ts,web. Method: config. Detect: eslint config object for react/jsx-no-target-blank with enforceDynamicLinks 'never' or the rule off  
  Existing: ESLint react/jsx-no-target-blank. Sources: [26](./sources.md#s26)
- **D03-135** window.open must be called with noopener,noreferrer in windowFeatures.  
  Tech: js,ts,react. Method: pattern. Detect: window.open(url, name) with fewer than 3 arguments or a features string lacking noopener; openPopup helper joining ["noopener","noreferrer", features]  
  Existing: keur WEB-SEC-011. Sources: [1](./sources.md#s1)
- **D03-136** Referrer-Policy: no-referrer on every response removes referrer data from outgoing link requests.  
  Tech: express,next,cloudflare. Method: runtime header + config. Detect: Referrer-Policy: no-referrer; helmet.referrerPolicy({policy:'no-referrer'}); Next.js headers() entry; Workers response header  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-137** Iframes holding untrusted content must set the sandbox attribute with the narrowest tokens.  
  Tech: react,next,web. Method: pattern. Detect: JSX or HTML <iframe src=...> without sandbox; sandbox with both allow-scripts and allow-same-origin on a same-origin src; react-frame-component usage  
  Existing: keur WEB-SEC-023. Sources: [1](./sources.md#s1)
- **D03-138** Vendor scripts needing isolation run in a cross-origin sandboxed iframe that talks to the page through postMessage with origin checks.  
  Tech: web,react. Method: pattern + review. Detect: <iframe src="https://static-host/analytics.html" sandbox="allow-scripts"> on a different registrable origin; the iframe message handler checks event.origin  
  Existing: keur WEB-SEC-023. Sources: [1](./sources.md#s1)
