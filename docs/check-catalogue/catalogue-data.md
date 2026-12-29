# Check catalogue: data

[Index](./catalogue.md). Sources: [sources.md](./sources.md).

<a id="c32"></a>
## C32 Sensitive data exposure (cleartext, PII, token in URL) (CWE-200, OWASP A02)

- **D08-054** Responses contain only needed fields via DTO, serializer or response schema; password hashes, tokens and PII never leave in whole-object returns.  
  Tech: node,express,nest,next,web,js,ts. Method: flow + dynamic + pattern + review. Detect: res.json(entity), res.json({ users }) from findAll without attributes, Nest controller returning repository result without DTO or ClassSerializerInterceptor; finale excludeAttributes; response schemas with z.looseObject or passthrough  
  Existing: none (mestjs OVEREXPOSE false negative); eslint-plugin-nestjs-security no-exposed-private-fields. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [8](./sources.md#s8) [31](./sources.md#s31) [45](./sources.md#s45) [47](./sources.md#s47)
- **D08-064** Auth tokens, session ids and credentials are not stored in localStorage, sessionStorage or other browser storage.  
  Tech: js,ts,react,next,vue,angular,web,cloudflare,node. Method: pattern + review + flow. Detect: localStorage.setItem('token'\|'jwt'\|'access_token'\|'refreshToken'\|'session'\|'password', ...); sessionStorage same names; localStorage.token = x; document.cookie with a secret; IndexedDB writes; redux-persist or zustand persist; codeql clear-text-storage; keur WEB-SEC-020  
  Existing: keur WEB-SEC-020; keur WEB-SEC-020-localstorage-secrets; keur WEB-SEC-020 (setItem key names only); codeql js/clear-text-storage-of-sensitive-data. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [7](./sources.md#s7) [34](./sources.md#s34) [39](./sources.md#s39)
- **D08-086** Responses with sensitive or per-user data send Cache-Control no-store and logout clears client data.  
  Tech: express,next,nest,cloudflare,web,node,react. Method: runtime header + pattern + config. Detect: Cache-Control no-store or private on authenticated HTML and JSON; Next fetch cache or revalidate on user data; Set-Cookie on public s-maxage response; Cloudflare cache rules on API; Clear-Site-Data on logout; HSTS  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [7](./sources.md#s7) [28](./sources.md#s28)
- **D08-075** Credentials, tokens and API keys are not passed in URL query strings or paths.  
  Tech: node,express,web,react,next,ts,nest,js. Method: pattern + flow + dynamic. Detect: req.query.apiKey, req.query.token, req.query.access_token, req.query.password; fetch(`...?token=${t}`); router.push with secrets; redirect Location with token; GET login; codeql sensitive-get-query  
  Existing: codeql js/sensitive-get-query. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [7](./sources.md#s7) [39](./sources.md#s39)
- **D08-082** The server is only reachable over HTTPS, directly or via a TLS terminating proxy, and HTTP is redirected or closed.  
  Tech: node,express,web,docker,cloudflare,js. Method: config + dynamic + runtime header + pattern + review. Detect: http.createServer or app.listen on public service without https.createServer({cert,key}) or TLS terminator; Cloudflare SSL mode Flexible or Off; no HSTS; mixed http upstream; known TLS termination point  
  Existing: none. Sources: [1](./sources.md#s1) [5](./sources.md#s5) [6](./sources.md#s6) [9](./sources.md#s9) [21](./sources.md#s21)
- **D08-073** Secrets and personal data are not placed in signed token or session payloads.  
  Tech: react,node,web,nest,next,ts. Method: review + pattern. Detect: jwt.sign payload with password, hash, ssn, card, email, address; client code decoding tokens for private data; object passed to encrypt/SignJWT/seal with email, phone, card  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [28](./sources.md#s28) [47](./sources.md#s47)
- **D08-095** Sensitive data is not stored in plaintext and is encrypted at rest or not stored at all.  
  Tech: node,web,ts,js. Method: review. Detect: columns smtpPassword, apiPassword, cardNumber, pan, cvv, ssn, bsn, dob stored as plain strings in Prisma, TypeORM or Mongoose models; no field-level encryption; PII rendered in plain  
  Existing: none. Sources: [1](./sources.md#s1) [4](./sources.md#s4) [6](./sources.md#s6) [9](./sources.md#s9)
- **D08-077** Traffic with sensitive data does not use plain http, ws, ftp, smtp or other unencrypted URLs.  
  Tech: node,ts,js,docker,express,web. Method: pattern + config + dynamic. Detect: http:// string literals except localhost in fetch/axios/got; ws://; ftp://; redis:// without rediss://; nodemailer secure:false; webhook URLs  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4)
- **D08-089** Sensitive form fields disable autocomplete and use proper input types.  
  Tech: react,web. Method: pattern + runtime header. Detect: autocomplete="off" spellcheck="false" on card, national id, secret fields; password input without type=password; autocomplete new-password; SSN or card as type=text  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [6](./sources.md#s6)
- **D08-094** Only the minimum personal and secret data is sent to third-party APIs and trackers.  
  Tech: react,next,web,node,ts. Method: pattern + review + process. Detect: analytics, Sentry, GA, segment calls (track, identify, setUser, captureException with extra) with email, token, password; full user objects forwarded to AI services; third-party keys with broad scope; integration list  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3) [5](./sources.md#s5)
- **D08-055** Nest entity columns holding secrets are excluded from responses and queries.  
  Tech: nest,ts. Method: review + pattern. Detect: @Column named password, passwordHash, token, apiKey, privateKey, ssn without @Exclude() or select: false; no ClassSerializerInterceptor via APP_INTERCEPTOR; logger.log(user)  
  Existing: eslint-plugin-nestjs-security no-exposed-private-fields. Sources: [31](./sources.md#s31) [47](./sources.md#s47)
- **D08-057** Handlers using raw @Res() bypass Nest interceptors and serialization.  
  Tech: nest,express. Method: pattern. Detect: @Res() res without { passthrough: true } in handlers returning entities; res.json(user)  
  Existing: none. Sources: [31](./sources.md#s31) [47](./sources.md#s47)
- **D08-058** Server Functions and Server Actions return only a minimal result and never the raw record.  
  Tech: react,next,ts,js. Method: review + flow. Detect: 'use server' function returning prisma findUnique, db.update, create, sql rows or full user object  
  Existing: none. Sources: [24](./sources.md#s24) [28](./sources.md#s28)
- **D08-059** Server Components do not pass whole rows, user objects, tokens, passwords or env to Client Component props.  
  Tech: react,next,ts. Method: flow + review + pattern. Detect: <Client user={user} /> or {...user}; props named token, secret, password, creditCard, phoneNumber passed to a 'use client' component  
  Existing: none. Sources: [24](./sources.md#s24) [47](./sources.md#s47)
- **D08-063** Closure variables of inline Server Actions are not a secret store.  
  Tech: next,ts,js. Method: pattern + review. Detect: inline 'use server' function referencing an outer secret or record; action.bind(null, secret)  
  Existing: none. Sources: [28](./sources.md#s28) [47](./sources.md#s47)
- **D08-081** gRPC clients and servers are not created with insecure credentials.  
  Tech: node,js,ts. Method: pattern. Detect: credentials.createInsecure() in a file requiring grpc; semgrep grpc-nodejs-insecure-connection; njsscan grpc_insecure_connection  
  Existing: semgrep grpc-nodejs-insecure-connection; njsscan grpc_insecure_connection. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D08-084** Express trust proxy matches the deployment and is a CIDR list or hop count, not true.  
  Tech: express. Method: pattern + review + config. Detect: app.set('trust proxy', true); app.enable('trust proxy'); missing trust proxy behind nginx or load balancer; direct access to app port  
  Existing: none. Sources: [21](./sources.md#s21) [21d](./sources.md#s21d)
- **D08-056** Class serialization only affects class instances, so plain objects and spread copies leak hidden fields.  
  Tech: nest. Method: flow + review. Detect: handler returning { ...user }, raw query result or lean object while relying on @Exclude()  
  Existing: none. Sources: [31](./sources.md#s31)
- **D08-060** Props of use client components have narrow types, not full User or database model types.  
  Tech: next,ts. Method: review + lint (typed). Detect: exported component in a 'use client' file whose props reference a Prisma or drizzle model type  
  Existing: none. Sources: [28](./sources.md#s28)
- **D08-061** Data access functions returning sensitive objects call experimental_taintObjectReference.  
  Tech: react,next,ts. Method: pattern. Detect: function in data layer returning db row without experimental_taintObjectReference(msg, obj)  
  Existing: none. Sources: [24](./sources.md#s24)
- **D08-062** Taint is not a boundary: derived values lose the taint.  
  Tech: react,next. Method: review. Detect: spread of tainted object, user.ssn copied into new object, taintUniqueValue with short low-entropy value  
  Existing: none. Sources: [24](./sources.md#s24)
- **D08-065** sessionStorage is preferred over localStorage for transient state, and apps do not share one origin storage.  
  Tech: js,ts. Method: pattern + review. Detect: localStorage.setItem for transient state; several apps on one origin sharing keys  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-066** Web SQL is not used and IndexedDB does not hold session tokens or credentials.  
  Tech: js,ts. Method: pattern. Detect: window.openDatabase(...); indexedDB.open, idb put or localforage setItem with token or credential keys  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-067** Persisting the whole TanStack QueryClient cache to web storage writes sensitive query data to disk.  
  Tech: react,js,ts. Method: pattern. Detect: createSyncStoragePersister({ storage: window.localStorage }); persistQueryClient without dehydrateOptions.shouldDehydrateQuery  
  Existing: keur WEB-SEC-020 (setItem key names only). Sources: [47](./sources.md#s47)
- **D08-068** Persisting the query cache for every user needs a remember-me or consent gate.  
  Tech: react,js,ts. Method: pattern + review. Detect: PersistQueryClientProvider at app root without condition on consent or login choice  
  Existing: none. Sources: [47](./sources.md#s47)
- **D08-069** Access tokens and JWTs are not stored as query data.  
  Tech: react,js,ts. Method: pattern. Detect: useQuery or setQueryData with queryKey 'token', 'jwt', 'accessToken', 'refreshToken'  
  Existing: none. Sources: [47](./sources.md#s47)
- **D08-070** Secrets and PII do not appear in queryKey.  
  Tech: react,js,ts. Method: pattern. Detect: queryKey array with email, ssn, apiKey, token or process.env  
  Existing: none. Sources: [47](./sources.md#s47)
- **D08-071** A long or infinite gcTime on per-user data keeps the previous user's data after logout.  
  Tech: react,js,ts. Method: pattern. Detect: gcTime: Infinity or large literal on user-specific queries  
  Existing: none. Sources: [47](./sources.md#s47)
- **D08-072** Hiding columns with column visibility leaves values in data and DOM.  
  Tech: react,js,ts. Method: review. Detect: columnVisibility false for columns whose values come from the API payload  
  Existing: none. Sources: [47](./sources.md#s47)
- **D08-074** Authorization uses claims from a verified token only, and sensitive data is kept out of the payload.  
  Tech: node,nest. Method: flow + review. Detect: jwt.decode(token).role used for access control without verify  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-076** Credentials are sent only over TLS in the request body and basic or digest auth is not used without TLS.  
  Tech: express,web. Method: pattern + dynamic. Detect: login via GET; passport-http basic strategy or express-basic-auth over HTTP  
  Existing: none. Sources: [3](./sources.md#s3)
- **D08-078** String literals with plain http, ftp, telnet or ws URLs use the encrypted protocol.  
  Tech: web,node,js,ts. Method: lint + pattern. Detect: string literal /^(ftp\|http\|telnet\|ws):\/\//i; eslint sdl/no-insecure-url  
  Existing: eslint sdl/no-insecure-url. Sources: [43](./sources.md#s43)
- **D08-079** Database driver connections use TLS.  
  Tech: node,ts. Method: pattern + config. Detect: mongodb:// without tls=true or ssl=true on non-localhost; mongoose.connect({ tls: false }); sslmode=require missing  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-080** Sequelize connections enable TLS.  
  Tech: node,js,ts. Method: pattern. Detect: Sequelize options with host, database and dialect but without dialectOptions.ssl  
  Existing: njsscan sequelize_tls. Sources: [38](./sources.md#s38)
- **D08-083** Only browser-facing routes redirect HTTP to HTTPS and API endpoints reject plain HTTP.  
  Tech: express,nest,web. Method: pattern + config. Detect: global middleware redirecting every req.protocol==='http' including /api; Cloudflare Always Use HTTPS on API hostnames  
  Existing: none. Sources: [2](./sources.md#s2)
- **D08-085** The proxy overwrites X-Forwarded-Proto so clients cannot forge req.secure.  
  Tech: express,docker. Method: external + review. Detect: nginx or ingress proxy_set_header X-Forwarded-Proto $scheme rather than passing the client header  
  Existing: none. Sources: [21d](./sources.md#s21d)
- **D08-087** Per-user data is cached with use cache only when keyed by a user id argument.  
  Tech: next,ts. Method: review. Detect: 'use cache' or 'use cache: remote' function returning user data without user id argument; cacheTag without user id  
  Existing: none. Sources: [28](./sources.md#s28)
- **D08-088** Sensitive responses are not stored in the Cache API.  
  Tech: react,next,cloudflare. Method: pattern + review. Detect: caches.open(n).then(c => c.put(req, res)) or cache.addAll for authenticated routes in service workers and Cloudflare Workers  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-090** Password inputs use type=password and allow paste and password managers.  
  Tech: react,vue,angular,web. Method: pattern. Detect: input for password without type="password"; onPaste preventDefault on password fields  
  Existing: none. Sources: [2](./sources.md#s2)
- **D08-091** Private resources send X-Robots-Tag noindex, nofollow.  
  Tech: express,next,cloudflare. Method: runtime header. Detect: X-Robots-Tag: noindex, nofollow on admin, staging and private file routes; Next metadata robots  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-092** Third-party scripts are self-hosted where possible to avoid leaking user data.  
  Tech: web,react,next. Method: pattern. Detect: script src or next/script src to external hosts (analytics, ads, chat widgets, tag managers)  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-093** Tag manager containers are restricted: no custom HTML or JavaScript tags, protected publishing.  
  Tech: web,next. Method: review + external. Detect: tag manager snippet in layout or _document; container allows Custom HTML; no MFA on container accounts  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-096** Data read from local files is not sent in outbound requests without validation.  
  Tech: js,ts,node. Method: flow. Detect: sources: file access argument; sinks: client request url or data; codeql file-access-to-http  
  Existing: codeql js/file-access-to-http. Sources: [39](./sources.md#s39)
- **D08-097** A beforeRedirect callback must not re-add Authorization headers that the library stripped.  
  Tech: node. Method: pattern. Detect: beforeRedirect option whose function sets headers.authorization or cookie (axios, follow-redirects, got)  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-098** Package scripts do not echo secrets and do not use sudo.  
  Tech: npm. Method: pattern. Detect: package.json scripts with sudo, printenv, env, echo $NPM_TOKEN, echo $npm_config__authToken  
  Existing: none. Sources: [19](./sources.md#s19)
- **D08-099** Authorization dependent data is not served inside script resources.  
  Tech: express,next,web. Method: review + dynamic. Detect: dynamic .js endpoint returning user data as var x = {...}; res.type('js') with user data; next/script src to API route  
  Existing: none. Sources: [2](./sources.md#s2)
- **D08-100** EXIF and GPS metadata is removed from user uploaded files.  
  Tech: node,ts. Method: pattern. Detect: sharp pipelines without metadata stripping; multer storing raw images and serving them  
  Existing: none. Sources: [2](./sources.md#s2)
- **D08-101** Production data is not used in non-production environments and non-production hosts are not public.  
  Tech: node,docker,ci. Method: config + external. Detect: staging or test config with production database URLs; shared credentials; staging domains without access control  
  Existing: none. Sources: [5](./sources.md#s5)
- **D08-102** Backup, temporary and VCS files are not reachable over HTTP or in the deployed artifact.  
  Tech: web,express,next,docker. Method: dynamic + config. Detect: GET /.git/HEAD, /.env, /.env.local, /config.js.bak, *.old, *.orig, *.swp, /package.json, /.npmrc, /docker-compose.yml  
  Existing: none. Sources: [3](./sources.md#s3)
- **D08-103** System prompts do not hold confidential business rules.  
  Tech: node,ts. Method: pattern + review. Detect: buildSystemPrompt template string with CONFIDENTIAL - INTERNAL ONLY section, discount rules and coupon policy  
  Existing: none. Sources: [8](./sources.md#s8)
- **D08-104** Buffer.allocUnsafe and allocUnsafeSlow return uninitialised memory that can hold earlier secrets.  
  Tech: node,js,ts. Method: lint + pattern. Detect: Buffer.allocUnsafe or allocUnsafeSlow; allocUnsafe(0) exempt; use Buffer.alloc; eslint sdl/no-unsafe-alloc  
  Existing: eslint sdl/no-unsafe-alloc. Sources: [43](./sources.md#s43)
- **D08-105** CDK S3 buckets set encryption to KMS, KMS-managed or S3-managed.  
  Tech: ts. Method: pattern. Detect: new Bucket(...) from @aws-cdk/aws-s3 without encryption: BucketEncryption.*  
  Existing: semgrep awscdk-bucket-encryption. Sources: [37](./sources.md#s37)
- **D08-106** CDK SQS queues set encryption at rest to KMS or KMS-managed.  
  Tech: ts. Method: pattern. Detect: new Queue(...) from @aws-cdk/aws-sqs without encryption: QueueEncryption.KMS  
  Existing: semgrep awscdk-sqs-unencryptedqueue. Sources: [37](./sources.md#s37)

<a id="c33"></a>
## C33 Hardcoded secrets and committed credentials (CWE-798, OWASP A02)

- **D07-073** Credentials, keys, tokens and user names are not literal strings in source; they are loaded from env or a vault.  
  Tech: node,js,ts,docker,ci. Method: pattern + flow + review. Detect: variables named like pass, user, secret, api key assigned a string literal; apiKey, token, password literals; provider key shapes; key material Buffer.from('<hex>'); PEM blocks in .ts; third-party provider keys; keys in config not code  
  Existing: njsscan node_password; njsscan node_username; njsscan node_api_key; njsscan node_secret; codeql js/hardcoded-credentials; keur KEUR-SEC-002, KEUR-SEC-007, KEUR-SECRET-001; gitleaks-style SECRETS rules; keur KEUR-SEC-002, KEUR-SEC-007, KEUR-SECRET-001; secret scanners; keur secret rules; keur secret rules (not verified); gitleaks private-key rules; gitleaks; keur secrets rules. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [4](./sources.md#s4) [5](./sources.md#s5) [7](./sources.md#s7) [38](./sources.md#s38) [39](./sources.md#s39) [47](./sources.md#s47)
- **D07-080** No default, vendor, weak or empty credentials remain in seeds, fixtures, compose files or datastore connections.  
  Tech: node,ts,docker,web. Method: pattern + config + review. Detect: admin/admin, root/root, test/test, changeme, Password1, 123456 in seed scripts, migrations, docker-compose; postgres/postgres, redis without password; MYSQL_PASSWORD=passw0rd in committed vars.env; basic auth defaults  
  Existing: gitleaks generic rules; gitleaks; KEUR-SEC-007. Sources: [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [9](./sources.md#s9) [45](./sources.md#s45)
- **D07-061** Session secret is not a string literal or well-known example string in source or config, and comes from env or a secret store.  
  Tech: node,express,js. Method: pattern. Detect: session({secret: 'keyboard cat'\|'your-secret-key'\|literal}); variable assigned a literal; short tutorial secrets  
  Existing: keur KEUR-SEC-002, KEUR-SECRET-001; semgrep express-session-hardcoded-secret; ESLint none; semgrep express-session-hardcoded-secret; keur secret rules. Sources: [1](./sources.md#s1) [37](./sources.md#s37) [44](./sources.md#s44) [45](./sources.md#s45)
- **D07-085** Secret scanning runs in pre-commit and CI to block commits and pushes containing secrets.  
  Tech: node,ci,web. Method: config + process + pattern. Detect: gitleaks, trufflehog, detect-secrets, git-secrets in .pre-commit-config.yaml, husky, CI jobs; GitHub push protection  
  Existing: keur secret rules (best effort); KEUR-SEC-007. Sources: [1](./sources.md#s1) [12](./sources.md#s12) [13](./sources.md#s13) [16](./sources.md#s16)
- **D07-062** Secrets (session, JWT, signing) support rotation, with a secret array or key id rather than a single value.  
  Tech: node,process,express. Method: process + review. Detect: single session or JWT secret with no array; express-session secret array; no key id; no documented rotation runbook  
  Existing: none. Sources: [1](./sources.md#s1) [7](./sources.md#s7) [45](./sources.md#s45)
- **D07-063** JWT and HMAC secrets are long random values from secure configuration, not guessable, default or fallback literals.  
  Tech: node,nest,express,ts,web. Method: pattern + review + dynamic. Detect: jwt.sign(payload, 'secret'); process.env.JWT_SECRET \|\| 'fallback'; short HS256 secret; secret shared with other uses; 'changeme'  
  Existing: gitleaks; keur secrets rules. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3)
- **D07-074** Secrets come from a secret manager or injected environment, not from files in the repository, config files or images.  
  Tech: node,js,ts,docker,ci. Method: pattern + config + process. Detect: committed .env, .env.production, config/*.json with passwords or keys; Dockerfile ENV/ARG with secrets; secrets only in env without vault; repositories scanned  
  Existing: KEUR-SEC-007, KEUR-SECRET-003, H7; gitleaks; keur secrets rules; secret scanners; keur secret rules. Sources: [2](./sources.md#s2) [7](./sources.md#s7) [9](./sources.md#s9)
- **D07-064** jsonwebtoken sign and verify do not use a string literal secret.  
  Tech: node,js,ts. Method: pattern + flow. Detect: jsonwebtoken sign(payload, "...") and verify(token, "..."), also a variable assigned a literal  
  Existing: semgrep hardcoded-jwt-secret; njsscan hardcoded_jwt_secret. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D07-065** NestJS JwtModule secret does not come from a constants file or literal in source.  
  Tech: nest,ts. Method: pattern. Detect: JwtModule.register({secret: 'literal'}); export const jwtConstants = {secret: '...'}  
  Existing: keur KEUR-SEC-002-hardcoded-secret; SEC-023-default-secret-key; keur KEUR-SEC-002, SEC-016. Sources: [31](./sources.md#s31) [47](./sources.md#s47)
- **D07-066** express-jwt secret is not a string literal.  
  Tech: express,js,node,ts. Method: pattern. Detect: JWT({secret: "..."}) from express-jwt, also via variable or options object  
  Existing: semgrep express-jwt-hardcoded-secret; njsscan jwt_express_hardcoded. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D07-069** Passport strategies are not configured with a literal clientSecret or secretOrKey.  
  Tech: node,js,express,ts. Method: pattern + flow. Detect: new Strategy({clientSecret: "..."}); {secretOrKey: "..."}; passport-auth0 Strategy with literal clientSecret  
  Existing: semgrep hardcoded-passport-secret; njsscan hardcoded_passport_secret. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D07-070** Signed cookie secrets are not literals and come from configuration with rotation support.  
  Tech: nest,node,express. Method: pattern + config. Detect: cookieParser('kekse'); NestFactory.create(..., {cookies: {secret: '<literal>'}}); cookieParser('<literal>')  
  Existing: semgrep hardcoded-cookie-secret. Sources: [8](./sources.md#s8) [31](./sources.md#s31)
- **D07-076** .env files with real secrets are not committed and are listed in .gitignore.  
  Tech: next,ts,js,nest,node. Method: config + pattern. Detect: git ls-files matching ^\.env(\..+)?$ except .env.example/.sample; .gitignore lacks .env*.local; .env.local present in git ls-files; ConfigModule defaults with literal secrets  
  Existing: keur KEUR-SECRET-003, SEC-100; typescript-hardening H7. Sources: [28](./sources.md#s28) [47](./sources.md#s47)
- **D07-079** Database credentials and connection strings are not hardcoded in source, images or CI config.  
  Tech: node,ts,docker,js. Method: pattern. Detect: mongodb://user:pass@host and postgres://user:pass@host literals in .ts/.js; Dockerfile ENV; docker-compose environment; committed .env; password: 'xxx' in DB config  
  Existing: keur secret rules; gitleaks; secret scanners. Sources: [1](./sources.md#s1) [7](./sources.md#s7)
- **D07-067** The jose key or secret used to sign or verify tokens is not a string literal.  
  Tech: node,js. Method: pattern. Detect: jose JWT.sign / verify with a literal secret or a variable holding one  
  Existing: semgrep hardcoded-jwt-secret. Sources: [37](./sources.md#s37)
- **D07-068** crypto.createHmac does not use a string literal key.  
  Tech: node,js. Method: pattern. Detect: $CRYPTO.createHmac(algo, 'literal') or a const bound to a literal  
  Existing: semgrep hardcoded-hmac-key. Sources: [37](./sources.md#s37)
- **D07-071** @fastify/secure-session uses a random key or secret and salt from the environment, not a committed key file or literal.  
  Tech: nest,fastify. Method: pattern. Detect: register(secureSession, {secret: '<literal>', salt: '<literal>'}); key read from a file in the repo  
  Existing: none. Sources: [31](./sources.md#s31)
- **D07-072** Next.js session signing secret comes from an environment variable generated with a strong random source, not from source code.  
  Tech: next,ts,js. Method: pattern + config. Detect: const secretKey = process.env.SESSION_SECRET with TextEncoder().encode for jose; openssl rand -base64 32  
  Existing: none. Sources: [28](./sources.md#s28)
- **D07-075** Local .env files hold references to a secret manager and not plaintext values.  
  Tech: node. Method: pattern. Detect: .env with DATABASE_PASSWORD=..., API_KEY=sk-..., high entropy values; op:// or infisical:// references accepted  
  Existing: keur secret rules (best effort). Sources: [14](./sources.md#s14)
- **D07-077** A plaintext password is not kept in a configuration file.  
  Tech: js,node,npm. Method: pattern. Detect: config key password, passwd or secret with a literal value in package.json, .npmrc, yaml, properties  
  Existing: codeql js/password-in-configuration-file. Sources: [39](./sources.md#s39)
- **D07-078** A configuration file does not set a password to the empty string.  
  Tech: js,node. Method: pattern. Detect: config key password with empty value in json, yaml, properties or env files  
  Existing: codeql js/empty-password-in-configuration-file. Sources: [39](./sources.md#s39)
- **D07-081** Admin consoles and databases are not published to the network with default credentials or exposed ports.  
  Tech: docker,web. Method: config. Detect: docker-compose ports on 0.0.0.0 for mongo 27017, redis 6379, postgres 5432, mongo-express  
  Existing: none. Sources: [3](./sources.md#s3)
- **D07-082** Secrets reach containers at runtime through orchestrator mounts or a secret store, with compose using the top-level secrets key.  
  Tech: docker,ci. Method: config. Detect: docker-compose environment entries like DB_PASSWORD=literal or *_TOKEN=literal; Kubernetes Secret yaml with literal data; fix secrets: with file: or _FILE variables  
  Existing: none. Sources: [1](./sources.md#s1)
- **D07-083** Build-time credentials are not passed with ARG, ENV or COPY then rm, but with BuildKit secret mounts.  
  Tech: docker. Method: pattern. Detect: Dockerfile ARG/ENV named *TOKEN*, *SECRET*, *PASSWORD*, *KEY*; COPY .npmrc or .env then rm; fix RUN --mount=type=secret  
  Existing: none. Sources: [1](./sources.md#s1)
- **D07-084** A .dockerignore exists and excludes node_modules, .git, .env files, .npmrc, logs and key files.  
  Tech: docker. Method: config. Detect: .dockerignore missing or lacking node_modules, .git, .env*, .npmrc, npm-debug.log, *.pem; COPY . .  
  Existing: none. Sources: [1](./sources.md#s1)
- **D07-086** No secrets are hardcoded in pipeline files.  
  Tech: ci. Method: pattern. Detect: literal tokens in workflow env:, .gitlab-ci.yml variables:, Jenkinsfile  
  Existing: keur secret rules (best effort). Sources: [1](./sources.md#s1)
- **D07-087** Dependency URLs contain no embedded credentials.  
  Tech: npm. Method: pattern. Detect: package.json and lockfile resolved values like https://user:password@host/ or git+https://token@github.com/org/repo  
  Existing: none. Sources: [19](./sources.md#s19)
- **D07-088** A secret found in code or git history is revoked and rotated, not only deleted from the latest commit.  
  Tech: process. Method: process. Detect: incident record per leaked secret with revocation and rotation; scanner finding in history for a still-valid secret  
  Existing: none. Sources: [1](./sources.md#s1)
- **D07-089** A pepper is kept outside the database in a secrets store, not in source or next to the hash.  
  Tech: node. Method: pattern + review. Detect: PEPPER constant literal in source or in the hash table; process.env.PEPPER with hardcoded fallback  
  Existing: none. Sources: [1](./sources.md#s1)
- **D07-090** Application config reads secrets from one module that fails at start when a secret is missing and has no literal fallback.  
  Tech: node,next. Method: pattern. Detect: process.env.X \|\| 'literal' for secret-named variables; config objects with default secret values; missing startup validation  
  Existing: none. Sources: [1](./sources.md#s1)
- **D07-091** Confidential OAuth clients authenticate on token, PAR and revocation requests, and the client secret is not shipped in code.  
  Tech: node,express,ts. Method: pattern. Detect: client_secret literal in source or NEXT_PUBLIC env; token endpoint call without client authentication  
  Existing: gitleaks. Sources: [2](./sources.md#s2)
- **D07-092** Payment provider secrets stay on the server, and provider webhooks are signature verified and idempotent.  
  Tech: node,web. Method: pattern + flow. Detect: Stripe sk_live_ key in client code or repo; webhook route without stripe.webhooks.constructEvent  
  Existing: none. Sources: [3](./sources.md#s3)
- **D07-093** Hardcoded credentials in test and example folders are triaged separately from application code.  
  Tech: node,js. Method: review. Detect: secret in tests/*.spec.js flagged by SAST tagged as test or mock  
  Existing: none. Sources: [44](./sources.md#s44)
- **D07-094** Key material folders are not served through an HTTP route.  
  Tech: node,express,ts. Method: pattern + dynamic. Detect: app.use('/encryptionkeys/:file', serveKeyFiles()); GET /encryptionkeys returning key files  
  Existing: none. Sources: [8](./sources.md#s8)
- **D07-095** Terraform does not take a TLS private key from a variable shipped in the repository or deliverable.  
  Tech: ci,cloudflare. Method: config + review. Detect: private_key = var.tls_private_key with value in tfvars or default; key file should be read from a secure path  
  Existing: none. Sources: [8](./sources.md#s8)
- **D07-096** The LLM API key is read from the environment and never set in source.  
  Tech: node,ts. Method: pattern. Detect: createOpenAICompatible({apiKey: process.env.LLM_API_KEY ?? ''} ) correct; literal apiKey bad  
  Existing: none. Sources: [8](./sources.md#s8)
- **D07-097** Worker secrets are stored as Cloudflare secrets and not as plain vars in the wrangler config or bundle.  
  Tech: cloudflare,ci,next. Method: config + pattern. Detect: wrangler.toml [vars] or wrangler.jsonc vars with *KEY, *SECRET, *TOKEN, *PASSWORD; literal KEYCLOAK_CLIENT_SECRET or JWT_SECRET  
  Existing: keur KEUR-SEC-002, KEUR-SEC-007; typescript-hardening H27. Sources: [30](./sources.md#s30)
- **D07-099** A committed nxCloudAccessToken in nx.json is not allowed.  
  Tech: node,ci. Method: pattern. Detect: key nxCloudAccessToken with literal value in nx.json  
  Existing: none. Sources: [47](./sources.md#s47)
- **D07-100** A literal accessToken under legacy tasksRunnerOptions in nx.json is not allowed.  
  Tech: node,ci. Method: pattern. Detect: tasksRunnerOptions.default.options.accessToken string literal in nx.json  
  Existing: none. Sources: [47](./sources.md#s47)
- **D07-101** A committed nxCloudEncryptionKey is not allowed.  
  Tech: node,ci. Method: pattern. Detect: key nxCloudEncryptionKey in nx.json  
  Existing: none. Sources: [47](./sources.md#s47)
- **D07-102** nx-cloud.env is not tracked.  
  Tech: node,ci. Method: config. Detect: nx-cloud.env in git ls-files or missing from .gitignore  
  Existing: none. Sources: [47](./sources.md#s47)
- **D07-103** Nx Cloud tokens come from CI secrets, not literals in workflow files.  
  Tech: ci. Method: pattern. Detect: NX_CLOUD_ACCESS_TOKEN literal or nxcg_ prefixed value in .github/workflows or .gitlab-ci.yml  
  Existing: keur KEUR-SECRET-001 (generic assignment shape). Sources: [47](./sources.md#s47)
- **D07-104** Personal Nx Cloud access tokens are not committed in shared configuration.  
  Tech: node. Method: pattern. Detect: token-shaped strings in tracked nx.json, .env or CI files  
  Existing: keur KEUR-SECRET-001 (generic). Sources: [47](./sources.md#s47)
- **D07-105** Secrets are not written into nx.json or project.json.  
  Tech: node. Method: pattern. Detect: secret-shaped strings or fields named token, key, secret, password in nx.json and project.json  
  Existing: keur KEUR-SEC-002, KEUR-SECRET-001 (if json is in their targets). Sources: [47](./sources.md#s47)

<a id="c34"></a>
## C34 Sensitive data in logs (CWE-532, OWASP A09)

- **D08-016** Passwords, tokens, session ids, keys, connection strings, card and personal data are not written to logs, and loggers redact them.  
  Tech: node,express,nest,ts,web,js. Method: pattern + config + flow. Detect: logger/console.* arguments named password\|token\|secret\|authorization\|cookie; whole req.headers, req.body, user objects or process.env logged; pino without redact paths; winston without masking; codeql clear-text-logging password and env sources  
  Existing: keur C34 rules (4); codeql js/clear-text-logging. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [7](./sources.md#s7) [39](./sources.md#s39)
- **D08-024** Log files and directories are not served by the web server or placed in a public path.  
  Tech: node,docker,express,ts. Method: config + pattern + dynamic. Detect: express.static or serve-index on a logs directory (app.use('/support/logs', serveIndex('logs'))); logs under public/; world-readable log files  
  Existing: semgrep express-serve-index; none in keur. Sources: [1](./sources.md#s1) [8](./sources.md#s8)
- **D08-017** HTTP request logging omits sensitive headers and query parameters.  
  Tech: node,express,nest. Method: config. Detect: pino-http without redact for req.headers.authorization and req.headers.cookie; morgan combined with URLs carrying tokens; axios error logging of config headers  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-018** Rejected input is not logged verbatim and logged untrusted values are escaped for the log format.  
  Tech: node,ts. Method: pattern + flow. Detect: logger.warn(`invalid input: ${JSON.stringify(req.body)}`); console.log(req.body) in validation error paths  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-019** Session identifiers are not exposed in URLs, error messages or logs.  
  Tech: node,express. Method: pattern + flow. Detect: sessionID, req.headers.cookie, Authorization header passed to console.log or logger; token in query string  
  Existing: none. Sources: [7](./sources.md#s7)
- **D08-020** Browser telemetry and session replay do not capture sensitive form fields or credential URLs.  
  Tech: react,next,web. Method: config. Detect: Sentry, LogRocket, Datadog RUM or PostHog with session replay and no maskAllInputs, or network capture of request bodies  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-021** Raw query errors are not forwarded whole to trackers or logs, since they hold response bodies and PII.  
  Tech: react,js,ts. Method: pattern + flow. Detect: error or error.response passed to Sentry.captureException, console.error, logger in onError or QueryCache handlers  
  Existing: none. Sources: [47](./sources.md#s47)
- **D08-022** Console logging calls in production code can print sensitive values.  
  Tech: node,js,ts. Method: pattern. Detect: console.log, info, warn, error and other console methods  
  Existing: ESLint no-console. Sources: [42](./sources.md#s42)
- **D08-023** Sequelize query logging is disabled in production.  
  Tech: node,js. Method: pattern + config. Detect: new Sequelize(db, user, pass, { host, dialect }) without logging: false  
  Existing: none. Sources: [45](./sources.md#s45)

<a id="c50"></a>
## C50 Security logging and monitoring (CWE-778, OWASP A09)

- **D08-001** Security events (auth failures, authorization denials, validation failures, admin and high-value actions, unhandled errors) are logged.  
  Tech: node,express,nest,ts,web. Method: review + pattern + process + dynamic. Detect: auth, guard and validation failure branches that return or throw without a logger call; login, signup, role change, admin and data-export handlers without audit entry; missing global exception filter or error middleware; no alert or block after repeated 401/403/failed MFA  
  Existing: keur C50 rule (1). Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [7](./sources.md#s7) [9](./sources.md#s9)
- **D08-005** Log entries carry timestamp (UTC), level, request or correlation id, user or source address, event type and outcome in one structured format via one central logging routine.  
  Tech: node,express,nest,ts. Method: review + pattern + config. Detect: logger configured as plain console.log text; no timestamp, requestId or correlationId (AsyncLocalStorage, pino-http genReqId, cls-rtracer, nestjs-pino); missing traceparent or x-request-id propagation on outbound calls; mixed console.log and several logger instances  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [7](./sources.md#s7)
- **D08-007** Logs go to stdout or a separate protected central system with integrity protection and alerting, not only local or world-writable files.  
  Tech: node,docker,ci. Method: config + review + process. Detect: winston File transport with mode 0o666; transports only File or Console; no remote transport (pino-loki, pino-datadog, OpenTelemetry); log volumes world-writable; no alert thresholds  
  Existing: none. Sources: [2](./sources.md#s2) [4](./sources.md#s4) [45](./sources.md#s45)
- **D08-003** Failed logins, password failures and lockouts are logged without logging the submitted password.  
  Tech: node,express,nest,js. Method: pattern + review. Detect: login handler failure branch with no logger call; passport LocalStrategy invalid-password branch without logging; logger.info(req.body) in login; winston File transport  
  Existing: none. Sources: [1](./sources.md#s1) [45](./sources.md#s45)
- **D08-006** Application logging uses a structured logger (pino, winston) and not console.log.  
  Tech: express,node. Method: pattern + review. Detect: console.log and console.error in server code; no pino, winston or equivalent in dependencies; logger calls with authorization or passwords; pino without redact  
  Existing: no-console. Sources: [9](./sources.md#s9) [21b](./sources.md#s21b)
- **D08-009** Each 5xx response carries an opaque reference that maps to a detailed server log entry, and the detail itself stays in the log.  
  Tech: node,express,nest,web. Method: review + pattern. Detect: 500 responses without random correlation id; error body with log file path or log URL; error handler without logging call or logging only with console.log  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D08-002** Authorization denials are logged with user, resource and action in a structured format.  
  Tech: node,express,nest. Method: pattern + review. Detect: guard or middleware reject branch that throws or sends 403 without logger.warn, pino or winston call  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-004** Session creation, use, destruction and failed id guessing are logged with a non-reversible session id.  
  Tech: node,express,nest. Method: review. Detect: session middleware without logging of login, logout, invalid-session events; full session ids written to logs  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-008** Log level cannot be set to fully silent for security events and debug is not the production default.  
  Tech: node. Method: config. Detect: LOG_LEVEL default debug or trace in production config; logger silent: true; pino level silent in non-test code  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-010** CI platform audit logs are retained and shipped to a central store.  
  Tech: ci. Method: external. Detect: audit log streaming enabled on the CI platform; retention period set  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-011** Unexpected child processes are detected at runtime through execve audit logging.  
  Tech: node,ci. Method: external. Detect: auditd execve/execveat rules or Falco on hosts and containers running Node services  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-012** CSP violation reporting is configured with report-to and Reporting-Endpoints, plus report-uri for older browsers.  
  Tech: web,express,next. Method: runtime header. Detect: Content-Security-Policy contains report-to name and report-uri https://...; response header Reporting-Endpoints: name="https://..."  
  Existing: none. Sources: [1](./sources.md#s1)
- **D08-013** Alerting thresholds and an incident response plan exist for suspicious activity.  
  Tech: node,ci. Method: process + external. Detect: alert rules in Prometheus, Datadog or CloudWatch for auth failures and 5xx spikes; runbook file in repository  
  Existing: none. Sources: [4](./sources.md#s4)
- **D08-014** Runtime self protection or similar runtime monitoring (RASP, WAF) is considered where no pentests happen.  
  Tech: node. Method: process. Detect: RASP agent or WAF in the deployment; not derivable from code  
  Existing: none. Sources: [13](./sources.md#s13)

<a id="c72"></a>
## C72 Secrets exposed to the client bundle (CWE-200, OWASP A02)

- **D08-107** Only public values carry the NEXT_PUBLIC_, VITE_ or REACT_APP_ prefix, since they are inlined in the client bundle.  
  Tech: next,ts,js,web. Method: pattern + config. Detect: NEXT_PUBLIC_*(SECRET\|KEY\|TOKEN\|PASSWORD\|PRIVATE\|DATABASE) in .env*, CI, Dockerfile, next.config; VITE_*, REACT_APP_* names holding secrets; keur KEUR-NEXT-001; typescript-hardening H26  
  Existing: keur KEUR-NEXT-001; typescript-hardening H26; typescript-hardening H26; keur KEUR-NEXT-001-next-public-secret. Sources: [28](./sources.md#s28) [34](./sources.md#s34) [47](./sources.md#s47)
- **D08-111** Built client bundles and frontend source hold no API keys, credentials, internal endpoints or developer comments.  
  Tech: react,next,js,ts,web,node,angular. Method: pattern + dynamic. Detect: scan .next/static/** and .next/server/app/**/*.html after next build; key shapes AKIA, sk_live_, Bearer, -----BEGIN, password=; string literals for password, apiKey, token in frontend code and dist; gitleaks, trufflehog  
  Existing: secret scanners (gitleaks, trufflehog); keur secret rules. Sources: [3](./sources.md#s3) [8](./sources.md#s8) [28](./sources.md#s28)
- **D08-115** Server-only modules import server-only and are not imported by use client modules.  
  Tech: next,ts,js,react. Method: pattern + flow. Detect: files importing db client, fs or secrets without import 'server-only'; 'use client' import graph reaching db client, node:fs, process.env  
  Existing: none. Sources: [24](./sources.md#s24) [28](./sources.md#s28) [47](./sources.md#s47)
- **D08-114** Client Components do not read non-public process.env values and secrets stay in the data access layer.  
  Tech: next,ts,js. Method: pattern + flow + review. Detect: process.env.<NAME> without NEXT_PUBLIC_ in a 'use client' file or module imported from one; {...process.env} passed as prop; keur BUILD-005  
  Existing: keur BUILD-005. Sources: [28](./sources.md#s28) [47](./sources.md#s47)
- **D08-117** experimental.taint is enabled in next.config so taint calls work.  
  Tech: next,ts,react. Method: config + review. Detect: next.config experimental: { taint: true }; taint APIs used without it; no taint calls in data layer  
  Existing: none. Sources: [28](./sources.md#s28) [47](./sources.md#s47)
- **D08-108** Server secrets are not put in the next.config env block.  
  Tech: next. Method: pattern. Detect: env: { KEY: process.env.SECRET_X } or literal secret values in next.config  
  Existing: typescript-hardening H26 (public prefixes only). Sources: [47](./sources.md#s47)
- **D08-109** Secrets are not baked into build output through bundler defines.  
  Tech: js,ts,node,web. Method: flow. Detect: new webpack.DefinePlugin({ "process.env": JSON.stringify(process.env) }); define entry with secret  
  Existing: codeql js/build-artifact-leak. Sources: [39](./sources.md#s39)
- **D08-110** NEXT_PUBLIC values are fixed at build time, so one image promoted between environments must not receive secrets via them.  
  Tech: next,docker. Method: config. Detect: Dockerfile ARG/ENV NEXT_PUBLIC_* from build args for per-environment secrets  
  Existing: none. Sources: [28](./sources.md#s28)
- **D08-112** Hiding secrets by obfuscation or removing source maps is not protection.  
  Tech: web. Method: review. Detect: secrets in built bundle regardless of sourcemap settings; scan dist for key patterns; keur WEB-SEC-021  
  Existing: keur WEB-SEC-021-source-maps. Sources: [34](./sources.md#s34)
- **D08-113** Calls to third parties that need credentials go through a server or edge proxy.  
  Tech: web. Method: review. Detect: browser code calling API with Authorization header holding a static key; secret in query string  
  Existing: none. Sources: [34](./sources.md#s34)
- **D08-116** Secret values are registered with experimental_taintUniqueValue.  
  Tech: react,next,ts. Method: pattern. Detect: process.env.<SECRET> or session token read without experimental_taintUniqueValue(msg, lifetime, value)  
  Existing: none. Sources: [24](./sources.md#s24)
- **D08-118** Production bundles do not ship source maps or revealing comments.  
  Tech: react,next,ts,js,web. Method: config + dynamic. Detect: productionBrowserSourceMaps: true; webpack devtool source-map; vite build.sourcemap true; //# sourceMappingURL  
  Existing: none. Sources: [3](./sources.md#s3)
- **D08-119** Feature flag and remote config endpoints and SDK keys do not expose the flag set or server keys to the browser.  
  Tech: node,web. Method: dynamic + pattern. Detect: server-side SDK key (LaunchDarkly sdk-key, Unleash admin token) in client bundle or NEXT_PUBLIC_ variable; flag endpoint returning full set  
  Existing: none. Sources: [3](./sources.md#s3)
- **D08-120** Unannounced features are removed from the production client bundle.  
  Tech: angular,ts. Method: review. Detect: hidden route component reachable by direct URL; obfuscated path in router config  
  Existing: none. Sources: [8](./sources.md#s8)
