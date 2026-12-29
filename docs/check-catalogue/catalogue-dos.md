# Check catalogue: dos

[Index](./catalogue.md). Sources: [sources.md](./sources.md).

<a id="c13"></a>
## C13 ReDoS (regular expression denial of service) (CWE-1333, OWASP A05)

- **D02-078** Regex literals and RegExp built from strings must not contain nested quantifiers or overlapping alternation that backtrack catastrophically.  
  Tech: js,ts,node,web. Method: pattern + lint. Detect: shapes (a+)+, (a\|aa)+, (.*)*, ([a-z]+)*$, (\w+\s?)*, (.*a){n}, ^(([a-z])+.)+[A-Z]([a-z])+$; star height above 1; long handwritten email, URL or phone regex; tools safe-regex, vuln-regex-detector, recheck, eslint-plugin-regexp, RE2 binding; semgrep detect-redos on new RegExp, .test, .match literals; fix {0,N} limits or validator.js  
  Existing: ESLint security/detect-unsafe-regex; semgrep unsafe regex rules; eslint-plugin-regexp; semgrep detect-redos; keur BE-SEC-034 (two shapes); regexp/no-super-linear-backtracking. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [9](./sources.md#s9) [12](./sources.md#s12) [13](./sources.md#s13) [16](./sources.md#s16) [37](./sources.md#s37) [40](./sources.md#s40) [42](./sources.md#s42) [47](./sources.md#s47)
- **D02-083** A RegExp built from a non-static or user value is escaped first, because the input can control the pattern, change the match and cause ReDoS.  
  Tech: node,js,ts,web. Method: pattern + flow + lint. Detect: new RegExp(req.query.q) or RegExp(userVar) with a function parameter, concatenation or template; STR.search(req.param), STR.match(req.param), str.match(userString); sanitizers: lodash.escapeRegExp, metachar escape; sources include environment variable and command line argument; fix: escape or use includes  
  Existing: ESLint security/detect-non-literal-regexp; semgrep detect-non-literal-regexp; njsscan regex_injection_dos; codeql js/regex-injection; keur KEUR-SAST-001, BE-SEC-034. Sources: [2](./sources.md#s2) [37](./sources.md#s37) [38](./sources.md#s38) [39](./sources.md#s39) [40](./sources.md#s40) [47](./sources.md#s47)
- **D02-079** Regular expressions with catastrophic backtracking must not be applied to request data inside handlers.  
  Tech: node,express,js,ts,web. Method: flow + pattern + dynamic + lint. Detect: REGEX.test(input) or /.../.exec(input) in a handler (req, res) where input is req, req.query or req.body.param, direct or via variable; /([0-9]+)+\#/ tested against req.body.bankRouting; long non-matching input measuring time; RE2 as replacement  
  Existing: eslint-plugin-security detect-unsafe-regex; safe-regex; ESLint security/detect-unsafe-regex; eslint-plugin-regexp; njsscan regex_dos. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [6](./sources.md#s6) [38](./sources.md#s38)
- **D02-085** Routes use simple string paths with at most one parameter per segment, and any RegExp route is reviewed.  
  Tech: express. Method: pattern. Detect: app.get(/regex/, ...) or router.use(/regex/); app.get(/^\/files\/([\w-]+\/?)+$/, h); '/:from-:to', '/:a:b' with two parameters in one segment; several wildcards or optional groups in a row  
  Existing: none. Sources: [21](./sources.md#s21) [21g](./sources.md#s21g)
- **D02-080** Request fields matched with a catastrophic-backtracking regex through @Matches cause ReDoS.  
  Tech: nest,js,ts. Method: pattern + flow. Detect: @Matches(/(a+)+/), nested quantifier regexes applied to request fields, new RegExp(userInput)  
  Existing: keur KEUR-SAST-001, BE-SEC-034. Sources: [47](./sources.md#s47)
- **D02-081** Untrusted input length is capped before regex matching, rejecting instead of sanitizing.  
  Tech: js,ts. Method: flow. Detect: request value reaching .test/.match/.exec/.replace on a non-trivial regex without a preceding length check  
  Existing: none known. Sources: [1](./sources.md#s1)
- **D02-082** Validation regexes match the entire value with anchors, are free of catastrophic backtracking, and input length is bounded before matching.  
  Tech: js,ts,node. Method: pattern + lint. Detect: regex literal without ^ and $ used in .test() for validation; nested quantifiers (a+)+ or (.*)*; new RegExp(userInput)  
  Existing: ESLint security/detect-unsafe-regex, regexp/no-super-linear-backtracking. Sources: [1](./sources.md#s1)
- **D02-084** validator.js email option allow_display_name and validator.rtrim are not used on unbounded input with a vulnerable validator version.  
  Tech: node,js,npm. Method: pattern + dependency. Detect: isEmail(x, {allow_display_name: true}) or validator.rtrim(x) on req.body fields with old validator versions; very long input length cap missing  
  Existing: none. Sources: [44](./sources.md#s44)

<a id="c43"></a>
## C43 Resource exhaustion, request limits and event loop (CWE-400, OWASP A05)

- **D10-001** Body parsers have an explicit, modest size limit globally, with larger limits only on the routes that need them, so large bodies cannot exhaust memory and 413 is handled.  
  Tech: node,express,nest. Method: pattern + config. Detect: express.json()/urlencoded()/text()/raw()/bodyParser without limit option or with a very large limit (50mb); global parser registered before a route-specific larger limit; 100kb default is fine; 413 path  
  Existing: none (mestjs BODYLIMIT is a keur false negative). Sources: [1](./sources.md#s1) [6](./sources.md#s6) [9](./sources.md#s9) [13](./sources.md#s13) [21](./sources.md#s21) [21e](./sources.md#s21e)
- **D10-015** Request handlers do not block the event loop with synchronous calls or unbounded CPU work on the request path.  
  Tech: node,express,web,ts,js. Method: pattern + lint + review. Detect: fs.*Sync (readFileSync, writeFileSync, readdirSync), crypto.pbkdf2Sync/scryptSync/randomBytes sync, bcrypt.hashSync, execSync, zlib sync (gzipSync), large JSON.parse inside route handlers; startup and CLI code excluded  
  Existing: eslint-plugin-n no-sync (partial); eslint-plugin-n no-sync; ESLint n/no-sync; n/no-sync; eslint n/no-sync; ESLint n/no-sync; keur ELP-PERF-002 (Electron only). Sources: [1](./sources.md#s1) [3](./sources.md#s3) [5](./sources.md#s5) [21b](./sources.md#s21b) [42](./sources.md#s42) [47](./sources.md#s47)
- **D10-008** Upload size, file count and field limits are set on the upload middleware and enforced server side.  
  Tech: node,ts,express,nest. Method: config + pattern + dynamic. Detect: multer({limits:{fileSize, files, fields}}) missing; multer() or multer({dest}) without limits; busboy/formidable maxFileSize, maxFiles, limits missing; client-only size or type checks  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [8](./sources.md#s8) [21h](./sources.md#s21h)
- **D10-026** The HTTP server has request, header and idle timeouts so slow clients (Slowloris) are dropped.  
  Tech: node,express,ts. Method: config + pattern. Detect: server.requestTimeout/headersTimeout/keepAliveTimeout/timeout = 0 or never set or very large; connect-timeout middleware; proxy timeouts  
  Existing: none. Sources: [1](./sources.md#s1) [5](./sources.md#s5) [10](./sources.md#s10) [21e](./sources.md#s21e)
- **D10-027** Outbound calls (HTTP, database, cache) have timeouts, so a slow dependency cannot hold requests open.  
  Tech: node,express,nest,ts,js. Method: pattern + review. Detect: fetch without AbortSignal.timeout or signal, axios/got/undici/http.request without timeout, pg statement_timeout, mongoose socketTimeoutMS, redis connectTimeout missing; retries and graceful failure  
  Existing: keur SEC-035 (Python and Java clients only, not fetch). Sources: [1](./sources.md#s1) [2](./sources.md#s2) [21e](./sources.md#s21e) [47](./sources.md#s47)
- **D10-012** Archive extraction enforces limits on total unpacked size, entry count and entry paths, and refuses symlinks (zip bomb, zip slip); uploaded content is scanned or re-encoded.  
  Tech: node,ts,js,web. Method: pattern + flow + review. Detect: adm-zip extractAllTo, unzipper, yauzl, tar.x, extract-zip, decompress on uploads without size or entry caps; entry names written without path check; symlink entries  
  Existing: semgrep zip-slip rules. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3)
- **D10-023** Request rate limiting is applied at the app or edge, for expensive and unauthenticated routes in particular, and per user for sensitive operations.  
  Tech: node,express,nest,next. Method: pattern + config. Detect: no express-rate-limit, rate-limiter-flexible, @fastify/rate-limit, @nestjs/throttler, proxy limit_req on public routes; no limiter on login  
  Existing: none. Sources: [1](./sources.md#s1) [7](./sources.md#s7) [9](./sources.md#s9)
- **D10-025** APIs combine rate limits, body and page size limits, timeouts and concurrency caps, with stricter limits on costly operations; unused upload features are disabled.  
  Tech: express,nest,fastify,next,web,node. Method: pattern + dynamic + config + review. Detect: no limiter, no body limit, no timeout in one app; multer or busboy mounted but unused; no global request size or timeout limit  
  Existing: none. Sources: [3](./sources.md#s3) [5](./sources.md#s5) [13](./sources.md#s13)
- **D10-030** A reverse proxy, load balancer, CDN or WAF sits in front of the Node app, handles malformed requests, slow connections, payload limits and rate limiting, and the origin is not reachable directly.  
  Tech: cloudflare,web,node,express,docker,next. Method: external + review + config. Detect: app published on a public port without nginx, ingress, ALB or CDN; origin accepts any IP; nginx client_max_body_size, client_body_timeout  
  Existing: none. Sources: [1](./sources.md#s1) [10](./sources.md#s10) [28](./sources.md#s28)
- **D10-016** Resource-heavy operations (CPU work, big queries, exports, image processing) run with limits or off the event loop and stop when the client disconnects.  
  Tech: node,express,ts. Method: pattern + review. Detect: sync calls and long loops in handlers; sharp, large JSON.parse, big exports; worker threads or queue missing; no abort on client disconnect  
  Existing: ESLint n/no-sync. Sources: [2](./sources.md#s2) [21b](./sources.md#s21b)
- **D10-017** A loop bounded by the length of a user-controlled object lets an attacker stall the event loop.  
  Tech: node,express,js,ts. Method: pattern + flow. Detect: for (i < req.body.length) or OBJ.length bounding a loop or lodash iteration; sources: tainted object  
  Existing: njsscan layer7_object_dos; codeql js/loop-bound-injection. Sources: [38](./sources.md#s38) [39](./sources.md#s39)
- **D10-018** A request-controlled number does not size a buffer, array, repeat call, timer or loop without an upper bound.  
  Tech: node,express,nest,js,ts. Method: flow. Detect: req.query.limit/count/size flowing to Array(n), Buffer.alloc, String.repeat, setTimeout duration, .limit()  
  Existing: codeql js/resource-exhaustion. Sources: [1](./sources.md#s1) [39](./sources.md#s39)
- **D10-019** Result sets and page sizes have a server-side maximum.  
  Tech: node,express,nest,ts. Method: pattern. Detect: limit/take/pageSize from req.query without Math.min(max) or schema max; findAll()/find({})/select * without take or limit  
  Existing: none. Sources: [4](./sources.md#s4) [5](./sources.md#s5)
- **D10-020** Ajv is not constructed with allErrors true on request data, since one crafted payload then allocates an unbounded list of errors.  
  Tech: node,ts,js,express. Method: pattern + flow. Detect: new Ajv({allErrors: true}) inline or via settings object; ajv validate on tainted object  
  Existing: semgrep ajv-allerrors-true; codeql js/resource-exhaustion-from-deep-object-traversal. Sources: [37](./sources.md#s37) [39](./sources.md#s39)
- **D10-028** Responses from third parties are bounded in size and redirects, and outbound calls fail closed.  
  Tech: node,web,ts,js. Method: pattern. Detect: axios maxContentLength, maxBodyLength, maxRedirects missing; fetch response without size cap; http:// third-party URLs; stream without cap  
  Existing: none. Sources: [3](./sources.md#s3) [5](./sources.md#s5)
- **D10-031** Compression, static file serving and TLS are done by a reverse proxy, not by the Express process, on high traffic sites.  
  Tech: node,express. Method: review. Detect: compression() middleware, express.static or in-process TLS in production without nginx or CDN in front  
  Existing: none. Sources: [9](./sources.md#s9) [21b](./sources.md#s21b)
- **D10-033** Containers have memory, CPU and pid limits and node is told the heap limit; restart limits are set.  
  Tech: docker,node. Method: config. Detect: compose mem_limit, deploy.resources.limits, pids_limit, restart: on-failure:N; k8s resources.limits.memory; docker run --memory; node --max-old-space-size  
  Existing: none. Sources: [1](./sources.md#s1) [9](./sources.md#s9)
- **D10-002** Requests with an unsupported Content-Type are rejected, because parsers skip a mismatched Content-Type silently and the handler then reads an unparsed body.  
  Tech: node,express. Method: review. Detect: handler reads req.body after a parser matching only some types, no 415 branch; proxy or ingress limit as well  
  Existing: none. Sources: [1](./sources.md#s1)
- **D10-003** Raw request streams are read with an explicit byte limit and errors drain or close the request.  
  Tech: node. Method: pattern. Detect: getRawBody(req)/raw-body without limit option; manual req.on('data') appending to a buffer without a cap  
  Existing: none. Sources: [1](./sources.md#s1)
- **D10-004** urlencoded parameterLimit and depth are not raised without need and the query parser stays simple.  
  Tech: express. Method: pattern. Detect: express.urlencoded({extended:true, parameterLimit: very large, depth}); query parser setting qs with large depth or arrayLimit  
  Existing: none. Sources: [21e](./sources.md#s21e)
- **D10-005** NestJS body parsing has an explicit body size limit.  
  Tech: nest,express. Method: pattern. Detect: NestFactory.create without bodyParser limit configuration; app.useBodyParser without limit  
  Existing: keur EX-SEC-011 (Express). Sources: [47](./sources.md#s47)
- **D10-006** Next.js Server Actions body size limit is set deliberately and not raised to a very large value.  
  Tech: next,ts. Method: config. Detect: next.config experimental.serverActions.bodySizeLimit (default 1mb) set very high  
  Existing: none. Sources: [28](./sources.md#s28)
- **D10-007** String and array fields in schemas have length and item limits and numbers have min and max.  
  Tech: node,ts. Method: pattern. Detect: z.string() without .max(), z.array() without .max(), Joi.string() without max, class-validator without MaxLength/ArrayMaxSize; numbers without min/max  
  Existing: none. Sources: [1](./sources.md#s1)
- **D10-009** Nest upload handlers have size limits and type validation and do not buffer uncapped files in memory.  
  Tech: nest. Method: pattern. Detect: @UploadedFile() without ParseFilePipe, MaxFileSizeValidator, FileTypeValidator; FileInterceptor/FilesInterceptor without limits option; multer memoryStorage without file size cap  
  Existing: none. Sources: [31](./sources.md#s31)
- **D10-010** Uploaded temporary files created by multipart middleware are cleaned up so the disk cannot fill.  
  Tech: node,express. Method: review. Detect: multer/formidable/connect-multiparty with a tmp dir and no cleanup  
  Existing: none. Sources: [6](./sources.md#s6)
- **D10-011** The legacy bundled bodyParser() writes temp files for multipart bodies and can fill the disk.  
  Tech: node,express,js,ts. Method: pattern. Detect: app.use(express.bodyParser(...)) in a file that calls express()  
  Existing: njsscan express_bodyparser. Sources: [38](./sources.md#s38)
- **D10-013** Uploaded images are rejected above a maximum pixel size.  
  Tech: node,ts. Method: pattern. Detect: sharp(input) without limitInputPixels; jimp/gm/canvas on user images without dimension check  
  Existing: none. Sources: [2](./sources.md#s2)
- **D10-014** YAML upload parsing has a size and alias expansion limit and runs with a timeout.  
  Tech: node,express,npm. Method: pattern + dependency. Detect: yaml parse of an uploaded file without alias or length limit (alias bomb); XML equivalent  
  Existing: none. Sources: [8](./sources.md#s8)
- **D10-021** require is called at the top of the file, not inside a function, because it blocks the event loop on first call.  
  Tech: node,js. Method: pattern. Detect: require(...) inside a function body  
  Existing: semgrep lazy-load-module. Sources: [37](./sources.md#s37)
- **D10-022** Asynchronous zlib calls are not started inside loops or iteration callbacks because they pile up thread pool work and memory.  
  Tech: node,js. Method: pattern. Detect: zlib.<method>() inside for, while, do, forEach, map, reduce, reduceRight  
  Existing: semgrep zlib-async-loop. Sources: [37](./sources.md#s37)
- **D10-024** Rate limit identity uses a reliable client key and covers cost-based abuse such as batching, GraphQL aliases and bulk endpoints.  
  Tech: web. Method: review + dynamic. Detect: limiter keyed on spoofable X-Forwarded-For; one request with hundreds of operations (batch, aliases)  
  Existing: none. Sources: [3](./sources.md#s3)
- **D10-029** The number of open sockets and requests per connection is limited.  
  Tech: node. Method: pattern. Detect: server.maxRequestsPerSocket, server.maxConnections, http.Agent maxSockets, maxTotalSockets not set  
  Existing: none. Sources: [10](./sources.md#s10)
- **D10-032** The server sheds load under pressure instead of queueing until it fails.  
  Tech: node. Method: config. Detect: toobusy-js, @fastify/under-pressure present and registered early; 503 response  
  Existing: none. Sources: [1](./sources.md#s1)
- **D10-034** A process manager or init system restarts the app after a crash.  
  Tech: express,node,docker. Method: config + review. Detect: missing systemd Restart=, pm2 config, Docker restart policy or k8s Deployment  
  Existing: none. Sources: [21b](./sources.md#s21b)
- **D10-035** Session data per user is small and sessions expire on idle and absolute timeouts.  
  Tech: node,express. Method: review. Detect: large objects stored in req.session; session store without ttl; unauthenticated routes creating sessions  
  Existing: none. Sources: [1](./sources.md#s1)
- **D10-036** WebSocket traffic uses wss, validates message input and limits message size and rate.  
  Tech: node,web. Method: pattern + dynamic. Detect: ws:// URLs in production code; WebSocketServer without maxPayload; message data passed unvalidated  
  Existing: none. Sources: [3](./sources.md#s3)
- **D10-037** Reservations of stock, seats or slots (carts, holds) expire and are rate limited so one actor cannot lock all inventory.  
  Tech: web. Method: review + dynamic. Detect: cart or reservation endpoints without expiry job, per-user cap or rate limit; unpaid holds  
  Existing: none. Sources: [3](./sources.md#s3)
- **D10-038** The front end and back end agree on request boundaries: no Content-Length and Transfer-Encoding conflict, and the Node server is current and strict.  
  Tech: node,web. Method: dynamic + config. Detect: CL.TE, TE.CL, TE.TE desync probes through the proxy chain; outdated Node http parser  
  Existing: none. Sources: [3](./sources.md#s3)
- **D10-039** Proxy or middleware auth checks do not call the database on every request, including prefetch, and read only the session cookie.  
  Tech: next,ts. Method: pattern. Detect: proxy.ts calling db, fetch to auth API or session store before NextResponse.next()  
  Existing: none. Sources: [28](./sources.md#s28)
- **D10-040** Event listeners and subscriptions are removed when no longer needed, otherwise listeners and memory leak.  
  Tech: js,ts,node. Method: pattern + review. Detect: addEventListener, emitter.on, .subscribe( without removeEventListener, .off(, unsubscribe or AbortController  
  Existing: keur BUILD-041 (registration only, noisy). Sources: [47](./sources.md#s47)
- **D10-041** setInterval and setTimeout handles are cleared, otherwise timers leak and keep the process alive.  
  Tech: js,ts,node. Method: pattern + review. Detect: setInterval(...) with return value not stored or never passed to clearInterval  
  Existing: keur QUAL-041. Sources: [47](./sources.md#s47)
- **D10-042** Files, database handles and sockets are closed on every path.  
  Tech: js,ts,node. Method: flow + review. Detect: open, createReadStream, createConnection, db.connect without close/end in finally or a using declaration  
  Existing: none. Sources: [47](./sources.md#s47)
- **D10-043** TanStack Query default retry on 401 and 403 hammers the auth endpoint on every unauthorized request.  
  Tech: react,js,ts. Method: pattern + review. Detect: queries to auth-guarded endpoints with retry unset and no retry function that stops on 4xx  
  Existing: none. Sources: [47](./sources.md#s47)
- **D10-044** TanStack Query retry: true retries forever and can flood a failing backend.  
  Tech: react,js,ts. Method: pattern. Detect: retry: true in useQuery or QueryClient defaultOptions  
  Existing: none. Sources: [47](./sources.md#s47)
- **D10-045** refetchIntervalInBackground on sensitive endpoints keeps polling from a backgrounded tab.  
  Tech: react,js,ts. Method: pattern. Detect: refetchIntervalInBackground: true  
  Existing: none. Sources: [47](./sources.md#s47)
- **D10-046** NestJS microservices TCP transport before 11.1 overflows the stack on many small JSON frames and bypasses maxBufferSize.  
  Tech: nest,npm. Method: dependency + config. Detect: @nestjs/microservices in lockfile below 11.1; Transport.TCP in connectMicroservice or ClientsModule  
  Existing: none. Sources: [49](./sources.md#s49)

<a id="c84"></a>
## C84 GraphQL hardening (depth, cost, introspection) (CWE-770, OWASP A05)

- **D05-089** GraphQL introspection, GraphiQL, playground and Apollo sandbox are disabled in production.  
  Tech: node,nest,ts. Method: config + pattern + dynamic. Detect: ApolloServer / GraphQLModule.forRoot introspection: true or unset with NODE_ENV production; playground: true; graphiql: true; csrfPrevention  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2)
- **D05-092** GraphQL servers limit query depth, complexity, alias and batch counts and disable introspection (combined row).  
  Tech: node,nest,ts,web. Method: config + pattern + dynamic. Detect: ApolloServer / graphql-yoga / mercurius / @nestjs/graphql without validationRules depthLimit, graphql-query-complexity, persisted queries; GraphiQL on in production  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3)
- **D05-095** Operation batching and aliases are limited, and sensitive operations (login, OTP, reset) and bulk endpoints cannot be abused through batching.  
  Tech: node,nest,ts. Method: config + pattern. Detect: ApolloServer allowBatchedHttpQueries / allowBatchedHttpRequests true with no cap; no alias limit rule; login or verifyOtp mutations in batches; array body lengths  
  Existing: none. Sources: [1](./sources.md#s1) [5](./sources.md#s5)
- **D05-090** Query depth is limited with a validation rule.  
  Tech: node,nest. Method: config + pattern. Detect: GraphQL server without validationRules containing graphql-depth-limit, @escape.tech/graphql-armor or similar  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-091** Query cost or complexity is limited.  
  Tech: node,nest. Method: config + pattern. Detect: no graphql-cost-analysis, graphql-validation-complexity, graphql-query-complexity or Nest complexity plugin  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-093** List fields have pagination with a maximum page size, and amount arguments are bounded.  
  Tech: node,nest. Method: pattern + review. Detect: schema list fields taking first, limit or take with no max; resolvers passing args.first straight to the data layer  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-094** Resolver and query execution have an application-level timeout.  
  Tech: node,nest. Method: pattern. Detect: no timeout wrapper, plugin or context deadline in the GraphQL setup; only an infrastructure timeout  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-096** GraphQL rate limits count operations and cost, not just HTTP requests.  
  Tech: node,nest. Method: review. Detect: only express-rate-limit on /graphql with a request count; no graphql-rate-limit or cost-based limiter  
  Existing: none. Sources: [1](./sources.md#s1)
