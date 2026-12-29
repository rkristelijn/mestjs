# Check catalogue: access

[Index](./catalogue.md). Sources: [sources.md](./sources.md).

<a id="c20"></a>
## C20 Insecure direct object reference (CWE-639, OWASP A01)

- **D04-044** An object loaded by an id from the request must be restricted to the caller (owner, tenant or role) in the same query or check.  
  Tech: node,express,nest,next,ts,web,fastify. Method: flow + review + dynamic. Detect: findById(req.params.id), findOne({ where: { id } }), findUnique({where:{id}}), repository.findOne(id), findOneBy with req.params.id, query or body id and no ownerId/tenantId; update/delete handlers with id from params and no ownership check; role-only check (@Roles('user')) before reading a record by id; id in path, query, body and nested objects  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [5](./sources.md#s5) [6](./sources.md#s6) [7](./sources.md#s7)
- **D04-046** The caller's own objects must be loaded from the authenticated identity (session or verified token), and owner or user ids sent in URL, body, hidden field or cookie must not be trusted.  
  Tech: node,express,js,ts,web. Method: pattern + flow + review + dynamic. Detect: /users/:id or /accounts/:accountId handlers reading req.params.id instead of req.user.id; req.body.user_id, userId, accountId flowing into update/destroy/save; db.User.find({where:{id: req.body.id}}); review update filter with author from body; userId/orderId from body or cookies  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [5](./sources.md#s5) [6](./sources.md#s6) [8](./sources.md#s8) [45](./sources.md#s45)
- **D04-053** Public and user identifiers should be random, not sequential primary keys, as an extra layer only.  
  Tech: node,nest,web,ts. Method: config + review + pattern + dynamic. Detect: Prisma @default(autoincrement()) or TypeORM @PrimaryGeneratedColumn('increment') ids exposed in URLs; sequential order or ticket ids replayed with another id  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [5](./sources.md#s5)
- **D04-045** Nest handlers that load an object by @Param('id') need an ownership check against the authenticated user.  
  Tech: nest. Method: flow + review. Detect: @Param('id') passed to findOne or findOneBy with no comparison to request.user.id or owner  
  Existing: keur KEUR-NEST-011-idor-param-lookup; keur KEUR-NEST-011, SEC-017. Sources: [31](./sources.md#s31) [47](./sources.md#s47)
- **D04-047** Every data query must be scoped by the tenant taken from the authenticated session, never from a client-supplied value.  
  Tech: node,express,nest,next,web,ts. Method: flow + pattern. Detect: queries without tenantId/orgId/accountId predicate; tenant id read from req.body or headers instead of token; ORM find, aggregate, raw SQL lacking tenant filter  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3)
- **D04-051** File and document endpoints must select a record by id, check ownership, and then serve a stored file name, not a client provided path or key.  
  Tech: node,express,next,web. Method: flow + review. Detect: req.params.filename or key query parameter used to build a path, S3 getObject key or download response; res.download(req.params.file); sendFile(path.join(dir, req.query.name)) with no ownership check  
  Existing: none. Sources: [1](./sources.md#s1) [21h](./sources.md#s21h)
- **D04-054** Object-level access must be tested with two users (user A requesting user B objects for read, update, delete, export).  
  Tech: node,nest,express,ts,ci. Method: dynamic + process + review. Detect: supertest or Nest e2e tests asserting 403 or 404 on cross-user requests for every route with an id  
  Existing: none. Sources: [1](./sources.md#s1) [5](./sources.md#s5)
- **D04-057** Server Functions and Server Actions taking a resource id must check ownership of the resource, not only that a user is logged in.  
  Tech: react,next,ts,js. Method: review + flow. Detect: action parameter (id, postId, userId) used in db.<model>.update\|delete\|findUnique without comparing the owner to the session user  
  Existing: none. Sources: [24](./sources.md#s24) [28](./sources.md#s28)
- **D04-048** Tenants must be separated by design in the data layer and domain model, and the design must have a threat model.  
  Tech: node,ts,nest. Method: review + process. Detect: repository layer accepting tenantId from caller input; no row level security or tenant column  
  Existing: none. Sources: [4](./sources.md#s4)
- **D04-049** Caches, queues, files, search indexes, jobs and logs must use tenant-aware keys so one tenant cannot read another's data.  
  Tech: node,web. Method: pattern + review. Detect: Redis or in-memory cache keys without tenant prefix; S3 or file path without tenant segment  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-050** Backend calls made for a user must use that user's permissions rather than a service account that bypasses checks.  
  Tech: node,ts. Method: review. Detect: data access from request handlers through an admin DB role or service token with no per-user filter  
  Existing: none. Sources: [2](./sources.md#s2)
- **D04-052** Random identifiers must not be treated as the access control; the owner check stays in place when UUIDs are used.  
  Tech: node. Method: review. Detect: handlers fetching by uuid from the URL with no owner filter on the assumption that the id is unguessable  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-055** When object existence is sensitive, a missing object and a forbidden object must return the same response.  
  Tech: node,nest,express. Method: review. Detect: handler throwing NotFoundException for a missing id and ForbiddenException for another owner's id  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-056** GraphQL object ids in queries and mutations must be scoped to the caller to prevent IDOR.  
  Tech: node,nest. Method: flow. Detect: resolvers calling findById(args.id) or findOne({ where: { id: args.id } }) without ownerId or tenantId  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-058** List and search endpoints and error responses must not reveal bulk data or metadata beyond the caller's rights, and pagination must be bounded.  
  Tech: web. Method: dynamic. Detect: endpoints returning all rows when limit absent; limit parameter accepted at 1000 or more  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-059** Webhook events must be bound to the right tenant and object, be idempotent and not be replayable or reorderable.  
  Tech: node,web. Method: flow + dynamic. Detect: handler trusting account or tenant ids in the payload without matching the verified signature or account  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-060** A tool that returns order data must check that the order belongs to the authenticated user and return an error otherwise.  
  Tech: node,ts. Method: pattern. Detect: getOrderById tool: db.ordersCollection.findOne({ orderId }) returned without comparing the order email to the authenticated user  
  Existing: none. Sources: [8](./sources.md#s8)
- **D04-061** Client-side row models over a full dataset ship rows the user should not see to the browser.  
  Tech: react,js,ts. Method: pattern + review. Detect: getFilteredRowModel, getSortedRowModel, getPaginationRowModel on sensitive tables with the full dataset sent to the client  
  Existing: none. Sources: [47](./sources.md#s47)

<a id="c21"></a>
## C21 Missing function-level access control (CWE-285, OWASP A01)

- **D04-062** Every non-public route must enforce authentication and authorization on the server by default (deny by default, one central component, explicit public list).  
  Tech: node,express,nest,next,fastify,web,ts. Method: pattern + review + config + lint. Detect: routes registered without auth middleware or guard (Express app.get/post without auth earlier in chain; Nest controller without @UseGuards or global guard; Next route.ts with no session check); app.use(authMiddleware) after route definitions; APP_GUARD absent; per-route allow rules instead of deny by default; scattered if (user.role === 'admin') in handlers; internal and service-to-service routes; AI generated routes without auth  
  Existing: keur NEST-015 (unguarded /admin*), NEST-001; keur SEC auth rules; semgrep nestjs-missing-guard. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [5](./sources.md#s5) [7](./sources.md#s7) [8](./sources.md#s8) [12](./sources.md#s12) [45](./sources.md#s45)
- **D04-064** Administrative and privileged endpoints must check role or permission on the server at function level, regardless of method or path form, and not rely on hiding links in the UI.  
  Tech: node,express,nest,next,web,ts,js. Method: pattern + review + flow. Detect: routes under /admin, /internal, /manage, /users/:id/role, /export without role guard; app.get("/benefits", isLoggedIn, handler) without role check; /admin/api/users with only isAuthenticated; @Controller('admin') or admin paths lacking @UseGuards; requireRole middleware; roles defined server side  
  Existing: semgrep nestjs-missing-guard; keur KEUR-NEST-015, KEUR-NEST-001 (name-based shapes). Sources: [3](./sources.md#s3) [5](./sources.md#s5) [6](./sources.md#s6) [45](./sources.md#s45) [49](./sources.md#s49)
- **D04-078** Authorization must apply to every HTTP method of a route, so other verbs, write methods or catch-all handlers do not skip checks.  
  Tech: node,express,nest,ts,web. Method: pattern + dynamic. Detect: app.all('/admin/*') or router.use with per-method auth logic; router.get('/x', auth, h) next to unguarded router.post/put/patch/delete; app.post('/api/Products', isAuthorized()) with app.delete open; HEAD or arbitrary verb; Next route handlers per method; missing 405  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [4](./sources.md#s4) [5](./sources.md#s5) [8](./sources.md#s8)
- **D04-063** Nest authentication and authorization guards should be global (APP_GUARD or useGlobalGuards) with an explicit Public opt-out, so a new controller cannot be left open.  
  Tech: nest. Method: pattern + review + config. Detect: no APP_GUARD provider and no app.useGlobalGuards(); controllers or handlers without @UseGuards; @Public() or SetMetadata('isPublic', true) read through Reflector; AuthGuard('jwt') per route without APP_GUARD { useClass: JwtAuthGuard }  
  Existing: keur KEUR-NEST-015-unguarded-admin-route (admin routes only); keur KEUR-NEST-015 (admin routes only); eslint-plugin-nestjs-security require-guards. Sources: [1](./sources.md#s1) [31](./sources.md#s31) [47](./sources.md#s47)
- **D04-070** Roles, admin flags and user ids must be read from server-side state or a verified token, not from a client-controlled header, body field, cookie or unverified token claim.  
  Tech: node,express,web,ts. Method: flow + pattern. Detect: req.headers['x-role'], req.body.role, req.body.isAdmin, req.query.isAdmin or role, cookie value or unverified JWT payload reaching an authorization comparison  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [4](./sources.md#s4)
- **D04-081** Private files must not be served by express.static or public folders registered before authentication, and static mounts must point at a dedicated public folder.  
  Tech: express,next,web. Method: flow + pattern + review. Detect: app.use(express.static(...)) above the auth middleware; express.static('.'), express.static(__dirname), express.static(process.cwd()); express.static pointed at an uploads or private directory; user documents under Next.js public/  
  Existing: none. Sources: [1](./sources.md#s1) [21g](./sources.md#s21g) [21h](./sources.md#s21h)
- **D04-083** Changing email, phone, MFA, password and other high risk actions must require the current credential or recent re-authentication, enforced server side.  
  Tech: web,react,node,express,nest,ts. Method: review. Detect: handlers for email change, phone change, payment details, OAuth consent or MFA with no password or recent-auth check (auth_time, stepUp claim); single click actions without re-auth  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [5](./sources.md#s5)
- **D04-090** Access control must have automated tests that assert 401 and 403 for unauthenticated and wrong-role requests on each protected route.  
  Tech: node,ts,express,nest,ci. Method: review + process. Detect: supertest or Nest e2e specs asserting 401 and 403 per protected route; no test file referencing the guard or middleware  
  Existing: none. Sources: [1](./sources.md#s1) [4](./sources.md#s4) [7](./sources.md#s7)
- **D04-091** Multi-step flows (checkout, onboarding, approval, reset) must enforce step order and state on the server, so steps cannot be skipped, repeated or done out of order.  
  Tech: node,express,nest,next,web,ts. Method: review + dynamic + flow. Detect: final step endpoints (confirm, pay, approve, activate, finalize) not checking an earlier step; client flag or hidden field for the step; no state check before update  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3)
- **D04-115** Every exported Server Function or Server Action must authorize the caller inside the function, because each is directly reachable by a POST request.  
  Tech: react,next,ts,js. Method: pattern + review + flow. Detect: 'use server' module or function (exported async function, inline 'use server' directive) with no call to an auth/session function (auth(), getServerSession, verifySession)  
  Existing: none. Sources: [24](./sources.md#s24) [28](./sources.md#s28) [47](./sources.md#s47)
- **D04-066** Admin and internal pages and APIs, and every role against every endpoint, must be tested for force browsing as anonymous or low-privilege users.  
  Tech: express,nest,next,web. Method: dynamic + pattern. Detect: request /admin, /internal, /api/admin/*, /_next/data/* with no session and with low role token; expect 401 or 403; admin routes or server actions reachable with a normal user token  
  Existing: none. Sources: [3](./sources.md#s3) [4](./sources.md#s4)
- **D04-068** Access decisions must be made on the server and not only by hiding UI or by client-side route guards.  
  Tech: react,next,angular,vue,ts. Method: review + pattern. Detect: role checks only in React components, Angular canActivate route guards or Vue router guards; Routes entry { path: 'administration', canActivate } with admin component shipped in the bundle  
  Existing: none. Sources: [1](./sources.md#s1) [8](./sources.md#s8)
- **D04-074** Next.js page logic must not use searchParams, params, headers or form fields for authorization decisions such as an isAdmin flag.  
  Tech: next,ts,js. Method: pattern + flow. Detect: (await searchParams).isAdmin, searchParams.role, params.team used in an if gating a component or data  
  Existing: none. Sources: [28](./sources.md#s28) [47](./sources.md#s47)
- **D04-075** Guards and middleware must deny when no rule matches and not return true or call next() as a fallback.  
  Tech: nest,express. Method: pattern + review. Detect: canActivate() returning true on missing metadata or roles; if (!roles) return true; Express middleware calling next() when no rule matches  
  Existing: none. Sources: [1](./sources.md#s1) [31](./sources.md#s31)
- **D04-080** Authentication and authorization middleware must be mounted before every route it protects.  
  Tech: express. Method: flow + review. Detect: route registered above app.use('/admin', requireAdmin); route files without a router-level auth middleware  
  Existing: none. Sources: [21](./sources.md#s21) [21g](./sources.md#s21g)
- **D04-082** The change-password handler must require an authenticated session and verify the current password.  
  Tech: node,express,nest. Method: review. Detect: POST /change-password or PATCH /me/password updating the hash without reading the current password from the request  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2)
- **D04-099** GraphQL resolvers must enforce authentication and authorization on objects, fields, edges and nodes, not only at the schema or top-level query.  
  Tech: node,nest,web. Method: pattern + review + dynamic. Detect: query resolvers with checks but nested field resolvers without; no @UseGuards on resolvers; no graphql-shield; resolvers without context.user check  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D04-065** Role middleware must load the user from the database by session id and check the admin flag, redirecting or denying otherwise.  
  Tech: node,express,js. Method: review. Detect: isAdminUserMiddleware reading req.session.userId then userDAO.getUserById and checking isAdmin  
  Existing: none. Sources: [6](./sources.md#s6)
- **D04-067** Admin interfaces must sit behind authentication, not rely on guessable paths, and be limited by network or IP where possible.  
  Tech: express,nest,next,web. Method: pattern + dynamic. Detect: routes under /admin, /manage, /console, /dashboard, /actuator, /phpmyadmin, /wp-admin reachable from the internet  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-069** Security decisions must not be encoded only in types; the same rule must be enforced by a runtime check.  
  Tech: ts. Method: review. Detect: role or permission types with no runtime check on the server for the same action  
  Existing: none. Sources: [34](./sources.md#s34)
- **D04-071** A security decision must not depend on a value the caller controls, such as a request parameter that decides whether authorization is checked.  
  Tech: js,ts,node,express. Method: flow. Detect: sources: active threat model source; sinks: sensitive action guard condition  
  Existing: codeql js/user-controlled-bypass. Sources: [39](./sources.md#s39)
- **D04-072** A request value must not be compared to another client-controlled value such as a cookie or hidden field to prove identity.  
  Tech: js,ts,node,express. Method: pattern. Detect: comparison of req.body/query input to cookie or hidden field value used as authentication  
  Existing: codeql js/different-kinds-comparison-bypass. Sources: [39](./sources.md#s39)
- **D04-073** Feature flags and debug toggles must not be switchable by the client through query strings, headers, cookies or local storage.  
  Tech: node,web. Method: flow + pattern. Detect: req.query.debug, req.headers['x-feature-*'], cookie values or localStorage keys enabling features  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-076** A guard whose canActivate returns true unconditionally gives a false sense of protection.  
  Tech: nest. Method: pattern + review. Detect: canActivate(...) { return true } or Promise.resolve(true) as the only statement  
  Existing: none. Sources: [47](./sources.md#s47)
- **D04-077** Switches over roles, permissions or states must be exhaustive so a new case cannot fall through to an allow.  
  Tech: ts. Method: pattern + lint (typed). Detect: switch on role or status without default assigning to never; if-chains over role unions  
  Existing: typescript-eslint switch-exhaustiveness-check. Sources: [33](./sources.md#s33)
- **D04-079** HTTP method override headers must not be honoured unless needed, since they let a client bypass method-based controls.  
  Tech: express,nest,web. Method: pattern + dynamic. Detect: method-override middleware in use; code reading X-HTTP-Method-Override or X-HTTP-Method  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-084** Disabling, resetting or re-enrolling MFA needs strong re-authentication, and SMS or email fallback must not undo the factor.  
  Tech: web. Method: review + dynamic. Detect: endpoint that removes the TOTP secret with only a session; reset flow skipping the second factor  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-085** Passkey registration and recovery require an authenticated session and strong re-verification, and credential ids are bound to the user.  
  Tech: web. Method: review + dynamic. Detect: add-credential endpoint accepting userId from the body; recovery that silently falls back to a weaker factor  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-086** An email change must be a pending change confirmed by time-limited tokens sent to the new address, with notification to the old one.  
  Tech: node,express,nest. Method: review. Detect: PATCH /me writing req.body.email straight to the user record; no pending-email field or confirmation token  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-087** CORS must not be treated as access control; every route must still authenticate and authorize on the server.  
  Tech: express,nest,next. Method: review. Detect: routes relying on CORS origin checks instead of auth middleware, guards (NestJS @UseGuards) or session checks  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-088** Preflight OPTIONS handlers must not require a session or perform actions, and the real request must be authorized.  
  Tech: express,nest,next. Method: review + dynamic. Detect: app.options('*', ...) handler with side effects; auth middleware placed before cors middleware so OPTIONS gets 401  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-089** Access control must run on every request, since GET and form POST are processed without preflight.  
  Tech: express,nest,next. Method: review. Detect: routes applying auth only when a custom header or JSON content type is present; auth skipped for OPTIONS  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-092** Approval and maker-checker rules must not be satisfiable by the same user, and a state machine must reject invalid transitions.  
  Tech: web. Method: review + pattern. Detect: status updates by plain assignment (order.status = req.body.status) with no transition table or approver check  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-093** External identities must be keyed by issuer and subject and not auto-linked by matching email.  
  Tech: node,next,nest. Method: pattern + review. Detect: Passport verify callback or NextAuth signIn/linking doing User.findOne({ email: profile.email }) and attaching the identity  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-094** Internal service accounts must not be able to log in through the public front end.  
  Tech: node,web. Method: review. Detect: login handler accepting system or database users from the same user table without a type or realm check  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-095** Services behind a gateway must not be reachable directly in a way that bypasses the gateway checks.  
  Tech: node,nest,cloudflare. Method: config + external. Detect: service listening on a public port with auth done only in the gateway; no network policy or origin lock  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-096** Each service must enforce authorization on its own operations, including internal calls.  
  Tech: node,nest. Method: pattern + review. Detect: internal routes with no guard because only the gateway calls them; Nest microservice @MessagePattern or @EventPattern handlers without guard  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-097** User identity must be propagated as a verifiable token or signed assertion, not as a plain header.  
  Tech: node,nest. Method: flow. Detect: req.headers['x-user-id'], x-user-role or x-tenant read to build the user without signature check  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-098** Service calls must be authenticated with mTLS or signed tokens, and token validation failure must reject the request.  
  Tech: node,nest,docker. Method: config + review. Detect: https.Agent without cert and key for internal calls; internal HTTP calls with no Authorization header; token validation error swallowed  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-100** WebSocket handshakes must check the Origin header and authenticate the connection, with authorization per message or channel.  
  Tech: node,express,nest,web. Method: pattern + dynamic. Detect: ws or socket.io server without verifyClient or origin check (socket.io cors option); no per-message authorization  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-101** SSE endpoints must require authentication, apply per-user authorization to channels and events, and restrict cross-origin access.  
  Tech: node,express,nest,web. Method: pattern + dynamic. Detect: text/event-stream routes (res.writeHead with that type, Nest @Sse) without auth or per-user channel filter  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-102** JSON-RPC and MCP endpoints must authenticate and authorize each method call, and not rely on the HTTP status alone.  
  Tech: node,express,nest,web. Method: pattern + dynamic. Detect: JSON-RPC handlers dispatching on req.body.method without per-method permission check; errors returned in the response body with HTTP 200  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-103** OAuth clients must request only the scopes they need.  
  Tech: node,express,ts. Method: pattern. Detect: scope strings like 'admin', '*', 'offline_access' or all-scope lists in authorize requests or passport strategy config  
  Existing: none. Sources: [2](./sources.md#s2)
- **D04-104** OIDC logout endpoints must verify the logout token or request before ending sessions.  
  Tech: node,express,ts. Method: pattern + review. Detect: back-channel logout handler without verifying signature, aud, events claim and absence of nonce; front-channel logout without validation  
  Existing: none. Sources: [2](./sources.md#s2)
- **D04-105** Intercom boot settings that identify a user by email or user_id must also carry a server-computed user_hash.  
  Tech: web,js. Method: pattern. Detect: window.intercomSettings = {email\|user_id: ...} or Intercom('boot', {email\|user_id}) without user_hash  
  Existing: semgrep intercom-settings-user-identifier-without-user-hash. Sources: [37](./sources.md#s37)
- **D04-106** Only authorised callers can create, modify or delete accounts, and a lower privileged user must not provision an account with higher rights.  
  Tech: express,nest,web. Method: pattern + dynamic. Detect: POST/PUT/DELETE /users, /invite, /admin/users routes without admin guard; invite accepting a role field  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-107** Mobile, API, legacy and admin channels must apply the same authentication strength as the main login, including MFA and lockout.  
  Tech: express,nest,web. Method: review + dynamic. Detect: /api/v1 or /mobile routes accepting basic auth or static keys while the web login requires MFA  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-108** Role or permission changes must take effect on the server at once, cached tokens must not keep old rights, and a user must not grant rights higher than their own.  
  Tech: web. Method: review + dynamic. Detect: roles embedded in long-lived JWT with no re-check; grant-permission handler without level comparison  
  Existing: none. Sources: [3](./sources.md#s3)
- **D04-109** A global guard registered with useGlobalGuards() in main.ts cannot inject dependencies; registration through APP_GUARD in a module is the usual form.  
  Tech: nest. Method: pattern. Detect: app.useGlobalGuards(new SomeGuard()) when the guard needs services; APP_GUARD { provide, useClass }  
  Existing: none. Sources: [31](./sources.md#s31)
- **D04-110** In a hybrid application global guards do not cover connected microservices or gateways by default, so those transports need their own guard binding.  
  Tech: nest. Method: review. Detect: NestFactory.create + connectMicroservice() or @WebSocketGateway() without { inheritAppConfig: true } or own guard  
  Existing: none. Sources: [31](./sources.md#s31)
- **D04-111** A global authentication guard must run before the authorization guard, which depends on provider and import order.  
  Tech: nest. Method: review. Detect: AppModule imports order and APP_GUARD registration order: authentication guard must be first  
  Existing: none. Sources: [31](./sources.md#s31)
- **D04-112** A policy-wide bypass for admins also skips rules that should bind everyone.  
  Tech: nest. Method: review. Detect: before(user) { if (user.role === 'admin') return true } in a policy that has constraints for all users  
  Existing: none. Sources: [31](./sources.md#s31)
- **D04-113** Unauthenticated callers should get 401 and authenticated but denied callers 403, with no permission detail leaked.  
  Tech: nest. Method: dynamic + review. Detect: guard throws ForbiddenException for missing token, or UnauthorizedException for denied user; error message naming the required role  
  Existing: none. Sources: [31](./sources.md#s31)
- **D04-114** Passport strategies are global singletons and must not hold per-request state.  
  Tech: nest. Method: review. Detect: PassportStrategy subclass with Scope.REQUEST and fields set per request; use ModuleRef or request-scoped provider  
  Existing: none. Sources: [31](./sources.md#s31)
- **D04-116** Checks in proxy or middleware that only read the session cookie are optimistic; sensitive reads and writes need a secure check against the session store or database.  
  Tech: next,ts. Method: review. Detect: proxy.ts reading cookie and decrypting session as the only gate for /dashboard or sensitive data  
  Existing: none. Sources: [28](./sources.md#s28)
- **D04-120** File upload endpoints must require authentication and authorization.  
  Tech: node,ts,express,nest. Method: review + dynamic. Detect: POST upload route with no auth middleware or guard (passport, Nest AuthGuard, getServerSession); anonymous upload accepted  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-121** The application must connect with a least privilege database account and not the root or admin user.  
  Tech: node,ts. Method: pattern + review. Detect: connection URI with root/admin user, authSource=admin for the app, mongoose.connect with admin credentials  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-132** LLM tool functions that perform a privileged action must verify the claim server side (order exists, belongs to the user, status) and not rely on the prompt.  
  Tech: node,ts. Method: pattern + review. Detect: generateCoupon tool execute: async ({ discount }) => security.generateCoupon(discount) trusting the model output without server-side checks  
  Existing: none. Sources: [8](./sources.md#s8)

<a id="c22"></a>
## C22 Cross-site request forgery (CWE-352, OWASP A01)

- **D04-001** Cookie or session authenticated state-changing routes (POST/PUT/PATCH/DELETE) must be protected by anti-CSRF token middleware, and not by deprecated csurf.  
  Tech: express,nest,next,fastify,node,web,js,ts. Method: pattern + dependency + config + dynamic + flow + review. Detect: cookie/session auth with state-changing routes and no csrf-csrf, csrf-sync, lusca, csrf, Nest csrf middleware, Next Server Action check; app = express() without csrf import; dependency csurf; app.use(cookieParser()) then app.post without token middleware; csrf mounted after session; SameSite only as defense in depth  
  Existing: semgrep express-check-csurf-middleware-usage; hardening H9 could flag csurf; keur WEB-SEC-025; semgrep express-csrf; semgrep express-csrf (partial); keur WEB-SEC-025-csrf; njsscan anti_csrf_control (missing_controls.yaml); codeql js/missing-token-validation. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [6](./sources.md#s6) [7](./sources.md#s7) [12](./sources.md#s12) [13](./sources.md#s13) [21](./sources.md#s21) [34](./sources.md#s34) [37](./sources.md#s37) [38](./sources.md#s38) [39](./sources.md#s39) [45](./sources.md#s45) [47](./sources.md#s47)
- **D04-005** GET, HEAD and OPTIONS handlers must not change state, because CSRF checks never cover them.  
  Tech: express,nest,next,web. Method: pattern + review. Detect: app.get('/...delete\|remove\|update\|logout\|transfer'); router.get calling db write methods; @Get handler calling repository save/update/delete or sending mail; @Get path or name containing delete, remove, drop, update, create; state change on GET with only a custom header check  
  Existing: keur WEB-SEC-025; keur KEUR-NEST-001 (path-name shape only). Sources: [1](./sources.md#s1) [31](./sources.md#s31) [34](./sources.md#s34) [47](./sources.md#s47)
- **D04-023** CSRF middleware must not be registered before method-override middleware, because a spoofed method bypasses the CSRF check.  
  Tech: express,node,js. Method: pattern + lint. Detect: express.csrf() followed by express.methodOverride(); app.use(methodOverride()) placed after app.use(csrf()); GET carrying a spoofed POST  
  Existing: semgrep detect-no-csrf-before-method-override; eslint security/detect-no-csrf-before-method-override. Sources: [6](./sources.md#s6) [37](./sources.md#s37) [40](./sources.md#s40)
- **D04-004** CSRF exclusions and trusted origins must stay minimal and exact, because predicate exclusions on the raw URL are bypassed by a normalized proxy path.  
  Tech: nest,express. Method: pattern + review. Detect: enableCsrfProtection({ exclude: (req) => req.url.startsWith('/public/') }); CSRF skip condition with request.url.startsWith; broad trusted origins  
  Existing: none. Sources: [31](./sources.md#s31) [47](./sources.md#s47)
- **D04-006** Next.js state-changing work (cookie deletion, db writes, logout) must not run during render from searchParams or inside a Route Handler GET export.  
  Tech: next,ts,js. Method: pattern + review. Detect: Server Component body or route.ts export function GET calling cookieStore.delete, db create/update/delete/insert/save  
  Existing: none. Sources: [28](./sources.md#s28) [47](./sources.md#s47)
- **D04-007** CORS is not CSRF protection: state-changing routes must not accept simple content types (urlencoded, multipart, text/plain) that skip preflight.  
  Tech: express,nest,next,web. Method: review + pattern + dynamic. Detect: routes accepting application/x-www-form-urlencoded, multipart/form-data or text/plain with only CORS as defense; express.urlencoded, bodyParser.text or express.text on JSON-only routes; no Content-Type check  
  Existing: keur WEB-SEC-025. Sources: [1](./sources.md#s1) [2](./sources.md#s2)
- **D04-008** CSRF tokens must be random, secret, bound to the session or request, compared server side on every state change, and not accepted from GET.  
  Tech: express,nest,web. Method: pattern + review + flow + dynamic. Detect: token from crypto.randomBytes(32) or library; crypto.timingSafeEqual comparison; token not derived from Math.random; missing token still accepted; token of another user accepted  
  Existing: keur BE-SEC-033. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D04-009** CSRF tokens must be sent in a custom request header or body and token storage must match the auth model, not only a cookie or hidden field.  
  Tech: express,nest,next,node. Method: pattern. Detect: server reads req.get('X-CSRF-Token') or req.headers['x-xsrf-token']; csurf({cookie:true}) without session or secure cookie options; token only in cookie  
  Existing: none. Sources: [1](./sources.md#s1) [13](./sources.md#s13)
- **D04-018** Login and logout forms need CSRF protection through a pre-session and token (login CSRF).  
  Tech: express,nest,next,web. Method: review + dynamic. Detect: POST /login accepted without CSRF token; csrf middleware mounted after the login route or skipped by an ignore list; logout without token  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D04-002** Cookie or session authenticated Nest apps must enable the built-in CSRF protection or a token scheme.  
  Tech: nest. Method: pattern + review. Detect: no app.enableCsrfProtection() (NestJS 12.1 or later) and no csrf-csrf or @fastify/csrf-protection  
  Existing: keur WEB-SEC-025-csrf. Sources: [31](./sources.md#s31)
- **D04-003** enableCsrfProtection must be called before app.init, app.listen and before middleware registered with app.use, or earlier handlers skip it.  
  Tech: nest. Method: pattern. Detect: order in main.ts: app.use or app.useGlobal* before app.enableCsrfProtection()  
  Existing: none. Sources: [31](./sources.md#s31)
- **D04-010** Stateless CSRF must use a signed double-submit cookie (HMAC-SHA-256 over session id and random value), not an unsigned cookie-to-cookie or cookie-to-body comparison.  
  Tech: express,nest,next. Method: pattern + config. Detect: crypto.createHmac('sha256', secret).update(sessionId + ':' + random); csrf-csrf secret, getSessionIdentifier options; req.cookies.csrf === req.body._csrf with unsigned random value  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-011** CSRF tokens must not carry timestamps as expiry or use static user data such as email as the HMAC session value.  
  Tech: node,express. Method: review. Detect: HMAC input built from user email or user id only; token format includes exp timestamp  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-012** Servers should reject non-safe methods when Sec-Fetch-Site is cross-site, and fall back to Origin verification when Sec-Fetch headers are absent.  
  Tech: express,nest,next,cloudflare. Method: pattern + dynamic. Detect: middleware reading req.get('Sec-Fetch-Site'); reject cross-site POST/PUT/PATCH/DELETE; allow same-origin and none  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-013** Responses that vary on Sec-Fetch-Site or Origin must send Vary for those headers, and the policy should start in log-only mode.  
  Tech: express,next,cloudflare. Method: runtime header + process. Detect: Vary: Sec-Fetch-Site, Origin on affected routes; log-only flag in middleware before enforcement  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-014** Fetch Metadata CSRF defense needs HTTPS everywhere and HSTS, since Sec-Fetch headers are only sent to trustworthy URLs.  
  Tech: express,next,cloudflare. Method: runtime header. Detect: Strict-Transport-Security present; no plain http origin for the app  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-015** The Origin (then Referer) of state-changing requests must be compared with the exact target origin, rejecting missing or null values unless a token is valid.  
  Tech: express,nest,next. Method: pattern. Detect: middleware comparing new URL(req.get('Origin')).origin to configured APP_ORIGIN; Referer hostname check  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-016** The CSRF target origin must come from configuration, or from Host or X-Forwarded-Host only behind trusted proxies.  
  Tech: express,nest,next. Method: config + pattern. Detect: app.set('trust proxy', hop count or subnet, not true); code reading req.headers['x-forwarded-host'] for origin  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-017** Critical operations must require re-authentication or a one-time token, and CAPTCHA must not be the only CSRF defense.  
  Tech: web. Method: review. Detect: password change, payment, email change handlers without step-up auth; CAPTCHA used as the only check  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-019** Client code must attach the CSRF token only to trusted same-app endpoints, not to every outgoing request or third-party URL.  
  Tech: js,ts,react. Method: pattern. Detect: axios.defaults.headers.common['X-CSRF-Token'] = t; axios.defaults.baseURL tricks; fetch wrapper adding the token to any URL  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-020** Request method, endpoint or parameters of client fetch calls must not be taken from URL hash, query, window.name, referrer or postMessage.  
  Tech: js,ts,react,next. Method: flow. Detect: sources location.hash, location.search, window.name, document.referrer, event.data flowing to fetch(url, {method})  
  Existing: keur WEB-SEC-025. Sources: [1](./sources.md#s1)
- **D04-021** The file upload endpoint must be protected against CSRF.  
  Tech: express,next. Method: review. Detect: multipart POST route cookie-authenticated without csurf-style token, SameSite cookie or Origin check  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-022** Switching GET to POST, HTTPS URLs, popups, confirmation pages or hidden cookie values must not be treated as CSRF protection.  
  Tech: node,web. Method: review. Detect: routes where the only claimed defense is method change, referer or confirmation  
  Existing: none. Sources: [13](./sources.md#s13)
- **D04-024** Token based CSRF middleware needs cookie-parser or session middleware registered first.  
  Tech: nest. Method: pattern. Detect: doubleCsrf() or @fastify/csrf-protection registered without cookie-parser or express-session before it  
  Existing: none. Sources: [31](./sources.md#s31)
- **D04-025** WebSocket upgrade requests are not CSRF checked, so cookie authenticated gateways must validate the handshake Origin themselves.  
  Tech: nest. Method: review. Detect: @WebSocketGateway with cookie or session auth and no Origin check in handleConnection  
  Existing: none. Sources: [31](./sources.md#s31)
- **D04-026** The OAuth client must bind the authorization response to the initiating session with state, nonce and PKCE and verify them on callback.  
  Tech: node,express,next,ts. Method: pattern + flow. Detect: callback handler not comparing req.query.state to a session value; authorize URL built without state, nonce or code_challenge  
  Existing: none. Sources: [2](./sources.md#s2)
- **D04-027** experimental.serverActions.allowedOrigins must list only exact trusted hosts, with no broad wildcard or public tunnel domain.  
  Tech: next,ts. Method: config. Detect: next.config experimental.serverActions.allowedOrigins entries '**', '*', tunnel domains  
  Existing: none. Sources: [28](./sources.md#s28)
- **D04-028** Server Actions skip the Origin versus Host comparison when Origin is missing, so the reverse proxy must forward x-forwarded-host consistently.  
  Tech: next,web. Method: dynamic + config. Detect: POST with Next-Action header and a forged Origin to a different host must be rejected; proxy not forwarding x-forwarded-host  
  Existing: none. Sources: [28](./sources.md#s28)
- **D04-029** Custom Next.js Route Handlers need their own CSRF protection because Server Action checks do not apply to them.  
  Tech: next. Method: review. Detect: route.ts POST, PUT, PATCH, DELETE handlers using cookie auth with no Origin check or token  
  Existing: keur WEB-SEC-025 (generic). Sources: [47](./sources.md#s47)

<a id="c23"></a>
## C23 Open redirect (CWE-601, OWASP A01)

- **D04-030** Redirect targets from request data must not reach res.redirect or res.location without a local-path check or host allowlist.  
  Tech: express,node,next,react,js,ts,web. Method: flow + pattern + dynamic + review. Detect: res.redirect(req.query.url\|next\|returnTo\|redirect\|to), res.redirect(req.body.x), res.location(req.query.x), redirect appended to http(s) prefix, NextResponse.redirect(searchParams); window.location = param; allowlist or mapping instead; unknown-value-in-redirect via query.x variable  
  Existing: semgrep express-open-redirect; ESLint security plugins; semgrep open-redirect; semgrep unknown-value-in-redirect; njsscan express_open_redirect; codeql js/server-side-unvalidated-url-redirection. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [6](./sources.md#s6) [9](./sources.md#s9) [21f](./sources.md#s21f) [21i](./sources.md#s21i) [37](./sources.md#s37) [38](./sources.md#s38) [39](./sources.md#s39) [44](./sources.md#s44) [45](./sources.md#s45)
- **D04-041** Client-side navigation must not use unvalidated input (URL, DOM, function parameter, query) as the target.  
  Tech: js,ts,react,next,web. Method: flow + lint + pattern. Detect: window.location = x, location.href = x, location.assign/replace(x), window.open(x); source new URLSearchParams(location.search).get(...); any function parameter without fixed prefix; electron shell open  
  Existing: semgrep js-open-redirect-from-function; semgrep js-open-redirect; codeql js/client-side-unvalidated-url-redirection. Sources: [3](./sources.md#s3) [37](./sources.md#s37) [39](./sources.md#s39)
- **D04-035** Absolute URLs for reset links and redirects must be built from a configured canonical host, not from the Host or X-Forwarded-Host header.  
  Tech: node,express,next. Method: pattern + flow. Detect: req.headers.host, req.hostname, req.get('host'), x-forwarded-host, headers().get('host') used to build a link or redirect  
  Existing: none. Sources: [1](./sources.md#s1) [21d](./sources.md#s21d)
- **D04-038** Redirect validation must parse the URL and compare scheme, host and port to an allowlist, not use startsWith, includes, indexOf, endsWith or regex on the string.  
  Tech: node,ts,express. Method: pattern + review. Detect: url.startsWith('/') (accepts //evil.com and /\evil.com); url.includes('mysite.com'); indexOf; endsWith; allowlist.includes via substring of encodeURI; decoy query string containing an allowed URL  
  Existing: semgrep express-open-redirect. Sources: [1](./sources.md#s1) [8](./sources.md#s8)
- **D04-031** redirect() and NextResponse.redirect must not take a user-controlled target.  
  Tech: next. Method: pattern + flow. Detect: redirect(searchParams.next); NextResponse.redirect(new URL(req.nextUrl.searchParams...))  
  Existing: keur SEC-015, BE-SEC-024, TS-SEC-030. Sources: [47](./sources.md#s47)
- **D04-032** A NestJS method decorated with @Redirect must not return a non-literal url.  
  Tech: nest,ts. Method: pattern. Detect: class method decorated @Redirect(...) returning {url: x} with x not a literal  
  Existing: semgrep nestjs-open-redirect. Sources: [37](./sources.md#s37)
- **D04-033** Request values must not be placed in a Location header, which is an open redirect.  
  Tech: node,express,js,ts. Method: flow. Detect: res.header or res.writeHead with case-insensitive 'location' name and a req-derived value  
  Existing: njsscan express_open_redirect2. Sources: [38](./sources.md#s38)
- **D04-034** res.render, res.links and res.set (as well as redirect) must only get values chosen by application code.  
  Tech: express. Method: flow. Detect: req.* flowing into res.redirect, res.location, res.render view or locals, res.links, res.set  
  Existing: none. Sources: [21](./sources.md#s21)
- **D04-036** The redirect destination should be chosen by key or ID mapped server-side to a fixed URL.  
  Tech: node,ts,express. Method: review. Detect: const targets = { home: '/', docs: 'https://...' }; res.redirect(targets[key] ?? '/')  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-037** Post-login return URLs (returnTo, callbackUrl, next) must be restricted to local paths.  
  Tech: node,ts,express,next. Method: flow. Detect: returnTo / callbackUrl / next query parameter used in login or NextAuth callback redirect without local path check  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-039** A redirect allowlist must contain only active targets; retired addresses must be removed.  
  Tech: node,express,ts. Method: review. Detect: redirectAllowlist Set with retired addresses  
  Existing: none. Sources: [8](./sources.md#s8)
- **D04-040** Redirects to external sites should go through a confirmation page that shows the destination.  
  Tech: web. Method: review. Detect: redirect endpoint such as /out?url= sending users to external hosts directly  
  Existing: none. Sources: [1](./sources.md#s1)
- **D04-042** Assigning a non-literal value to $window.location.href can redirect users to an attacker site.  
  Tech: angular,js. Method: pattern. Detect: $window.location.href = <anything but a string literal>  
  Existing: semgrep detect-angular-open-redirect. Sources: [37](./sources.md#s37)
- **D04-043** Redirect URIs at an authorization server must be compared exactly against pre-registered values.  
  Tech: node,express,ts. Method: pattern + config. Detect: oidc-provider / node-oauth2-server redirectUri validation using startsWith, includes or regex; wildcard redirect URIs  
  Existing: none. Sources: [2](./sources.md#s2)

<a id="c24"></a>
## C24 Server-side request forgery (CWE-918, OWASP A10)

- **D05-001** Server-side HTTP clients must not be called with a URL or host built from request data unless it is validated against an allowlist of schemes, hosts and ports.  
  Tech: node,ts,js,express,next,nest,web,cloudflare. Method: flow + pattern + dynamic. Detect: fetch/axios/got/undici.request/http.get/http.request/node-fetch/needle/request/bent/urllib/superagent with req.query/req.body/headers/JSON fields; webhook, avatar and image import, link preview, file import, OAuth callbacks; var url = req.query.url + req.query.symbol; allowlist of protocols, hosts, paths, ports; block loopback, link-local and metadata ranges; user URL fetched to reach internal or hidden endpoints  
  Existing: semgrep ssrf rules; keur SEC-014; ESLint no-ssrf plugins; semgrep ssrf; semgrep ssrf rules (partial); semgrep express-ssrf; njsscan node_ssrf; codeql js/request-forgery. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [5](./sources.md#s5) [6](./sources.md#s6) [8](./sources.md#s8) [37](./sources.md#s37) [38](./sources.md#s38) [39](./sources.md#s39)
- **D05-008** HTTP clients do not follow redirects to unvalidated locations, and raw upstream responses are not sent to the client.  
  Tech: node,ts,js. Method: pattern + config. Detect: fetch redirect: 'follow' default; axios maxRedirects not 0; got followRedirect true; undici maxRedirections; node-fetch; res.send(await fetch(...)); redirects from third-party services  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [4](./sources.md#s4) [5](./sources.md#s5)
- **D05-016** Outbound destinations are restricted by deny-by-default egress policy and cloud metadata access is hardened.  
  Tech: node,ts,docker,cloudflare. Method: config + external + review. Detect: Kubernetes NetworkPolicy egress rules; Cloudflare Workers fetch; IMDSv1 disabled (HttpTokens required, hop limit 1); Docker network without wide egress; container with host network; HTTP client wrapper without host allowlist  
  Existing: none. Sources: [2](./sources.md#s2) [4](./sources.md#s4) [5](./sources.md#s5)
- **D05-003** GraphQL resolvers must not pass an argument as the host or URL of an outgoing request.  
  Tech: node,nest,ts,js. Method: flow + pattern. Detect: fetch, axios, got or axios.request with URL or host from args or input in a resolver (Query method(parent, args, context, info)) without allowlist  
  Existing: semgrep apollo-axios-ssrf. Sources: [1](./sources.md#s1) [37](./sources.md#s37)
- **D05-010** Resolved addresses are validated and the connection is pinned to the validated IP, and each redirect hop is re-checked, to defeat DNS rebinding.  
  Tech: node,ts,web. Method: flow + review. Detect: dns.lookup(host) check followed by a separate fetch(host) (time-of-check to time-of-use); custom lookup or agent pinning the IP; validation by hostname string or regex; axios maxRedirects  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D05-017** Headless browsers and document renderers are not given user-controlled URLs or HTML with remote resources, so they cannot read local files or reach internal hosts.  
  Tech: node,ts,web. Method: flow + dynamic. Detect: puppeteer, playwright, html-pdf, wkhtmltopdf, pdfkit, pdfmake, docx templating; page.goto(req.body.url); page.setContent(userHtml); puppeteer.launch without request interception  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D05-018** Request data must not reach Puppeteer goto, setContent, evaluate, evaluateHandle or evaluateOnNewDocument.  
  Tech: node,express,js. Method: flow + pattern. Detect: file requires puppeteer; page.goto, setContent, evaluate, evaluateHandle, evaluateOnNewDocument with req.query/req.body from an Express handler  
  Existing: semgrep express-puppeteer-injection; njsscan puppeteer_ssrf. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D05-024** Request data must not reach PhantomJS page open, openUrl, setContent, evaluateJavaScript or the content property.  
  Tech: node,express,js,ts. Method: flow + pattern. Detect: file requires phantom; PAGE.open, openUrl, setContent, evaluateJavaScript, property("content") with req.query/req.body from an Express handler  
  Existing: semgrep express-phantom-injection; njsscan phantom_ssrf. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D05-026** Request-controlled input must not reach wkhtmltoimage generate.  
  Tech: node,express,js,ts. Method: flow + pattern. Detect: file requires wkhtmltoimage; wkhtmltoimage.generate(req value) as first argument from an Express handler  
  Existing: semgrep express-wkhtmltoimage-injection; njsscan wkhtmltoimage_ssrf. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D05-028** Request-controlled input must not be passed to wkhtmltopdf.  
  Tech: node,express,js,ts. Method: flow + pattern. Detect: file requires wkhtmltopdf; wkhtmltopdf(req.VAR or req.VAR.FOO), direct or via variable; first argument of the function from require('wkhtmltopdf')  
  Existing: semgrep express-wkhtmltopdf-injection; njsscan wkhtmltopdf_ssrf. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D05-033** URLs passed to fetch and XMLHttpRequest.open in the browser must not be built from the page URL or other user-controlled values without validation.  
  Tech: js,ts,react,next,web. Method: flow. Detect: fetch(x), axios.get(x), xhr.open(m, x) where x derives from location, props or postMessage; fetch("/api/" + location.hash.slice(1)); axios.get(base + params.get("id"))  
  Existing: codeql js/client-side-request-forgery. Sources: [1](./sources.md#s1) [39](./sources.md#s39)
- **D05-036** next/image remotePatterns and domains are restricted to trusted hosts, with no wildcard hostname, so the image optimizer is not an open proxy.  
  Tech: next,ts. Method: config. Detect: images.remotePatterns hostname '**' or '*' or wildcard in the middle of a hostname; images.domains with broad hosts; dangerouslyAllowSVG  
  Existing: keur NJS-SEC-011. Sources: [28](./sources.md#s28) [47](./sources.md#s47)
- **D05-002** A Route Handler or server action that fetches a URL taken from the request is an SSRF vector.  
  Tech: node,ts,express,next. Method: pattern + flow. Detect: fetch(url) or axios.get(url) in route.ts or a server action where url derives from searchParams, request.json() or headers  
  Existing: keur SEC-028, BE-SEC-015. Sources: [47](./sources.md#s47)
- **D05-004** Arguments of an MCP tool or request handler must not be used as a request URL without validation.  
  Tech: node,ts. Method: pattern + flow. Detect: parameters of $SRV.setRequestHandler, $SRV.tool and $SRV.registerTool callbacks (including destructured) reaching a request URL  
  Existing: semgrep mcp-ssrf-typescript. Sources: [37](./sources.md#s37)
- **D05-005** Outbound requests use an allowlist of schemes, hosts, ports and media types and do not follow redirects.  
  Tech: node,ts. Method: pattern + flow. Detect: allowlist check missing before request; URL parsed with new URL and hostname compared but DNS result not checked  
  Existing: none. Sources: [5](./sources.md#s5)
- **D05-006** Hosts are matched exactly against an allowlist after lowercase normalization; substring, endsWith, startsWith and regex host checks are flagged.  
  Tech: node,ts. Method: review + flow + pattern. Detect: const ALLOWED = new Set([...]); ALLOWED.has(new URL(x).hostname); hostname.endsWith('.example.com') matches evil-example.com; includes('example.com'); unanchored regex; domain format validation without DNS resolution  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-007** Complete URLs are not accepted from users when a host or ID would do.  
  Tech: node,ts. Method: review. Detect: API fields named url, callbackUrl, webhookUrl, imageUrl, avatarUrl passed to a fetcher  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-009** IP address strings are parsed with a proper library and the normalized value is compared, not string prefixes.  
  Tech: node,ts. Method: pattern + review. Detect: host.startsWith('127.') or '10.'; net.isIP then compare normalized value; hex, octal and decimal IP forms; ip-address library  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-011** When any external destination is allowed, loopback, private, link-local, multicast, unique local and metadata addresses are blocked for IPv4 and IPv6.  
  Tech: node,ts. Method: review + flow. Detect: block list with 127.0.0.0/8, 10/8, 172.16/12, 192.168/16, 169.254/16, 0.0.0.0/8, ::1, fc00::/7, fe80::/10, 169.254.169.254  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-012** Mapped IPv6 and NAT64 addresses are converted to native IPv4 before the range check.  
  Tech: node,ts. Method: review. Detect: ::ffff:169.254.169.254 or 64:ff9b::a9fe:a9fe passing a private-range filter; ipaddr.js process()  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-013** Only http and https schemes are accepted for outbound requests.  
  Tech: node,ts. Method: pattern. Detect: new URL(x).protocol not compared with 'http:' or 'https:'; file:, gopher:, ftp:, data: reachable; url.parse() use  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-014** URLs that are parsed in two places use the same parser and a mismatch is rejected.  
  Tech: node,ts. Method: review. Detect: validation with url.parse() or regex and request with new URL() or the reverse; backslash and @ userinfo inputs  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-015** Webhook or callback calls send only validated data in a POST with a fixed shape and a token agreed with the receiver.  
  Tech: node,ts. Method: review. Detect: webhook sender forwarding arbitrary headers/body or URL-supplied paths; no per-endpoint secret or signature  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-019** Non-literal URLs must not be passed to Puppeteer page.goto.  
  Tech: node,js. Method: pattern. Detect: in a file requiring puppeteer: $PAGE.goto(x) where x is not a string literal or literal-assigned variable  
  Existing: semgrep puppeteer-goto-injection. Sources: [37](./sources.md#s37)
- **D05-020** Non-literal HTML must not be passed to Puppeteer page.setContent.  
  Tech: node,js. Method: pattern. Detect: in a file requiring puppeteer: $PAGE.setContent(x) where x is not a string literal  
  Existing: semgrep puppeteer-setcontent-injection. Sources: [37](./sources.md#s37)
- **D05-021** Request values given to Playwright page navigation or evaluation are SSRF.  
  Tech: node,express,js,ts. Method: flow. Detect: file requires playwright; PAGE.goto, setContent, evaluate with req.query or req.body value  
  Existing: njsscan playwright_ssrf. Sources: [38](./sources.md#s38)
- **D05-022** Non-literal URLs must not be passed to Playwright page.goto.  
  Tech: node,js. Method: pattern. Detect: in a file requiring playwright: $PAGE.goto(x) where x is not a string literal or literal-assigned variable  
  Existing: semgrep playwright-goto-injection. Sources: [37](./sources.md#s37)
- **D05-023** Non-literal HTML must not be passed to Playwright page.setContent.  
  Tech: node,js. Method: pattern. Detect: in a file requiring playwright: $PAGE.setContent(x) where x is not a literal  
  Existing: semgrep playwright-setcontent-injection. Sources: [37](./sources.md#s37)
- **D05-025** Non-literal values must not be given to PhantomJS page open, setContent, openUrl, evaluateJavaScript or the content property.  
  Tech: node,js. Method: pattern. Detect: in a file requiring phantom: $PAGE.open(x), property("content", x), setContent(x), openUrl(x), evaluateJavaScript(x)  
  Existing: semgrep phantom-injection. Sources: [37](./sources.md#s37)
- **D05-027** Non-literal input must not be passed to wkhtmltoimage generate.  
  Tech: node,js. Method: pattern. Detect: $WK.generate(x, ...) with $WK = require('wkhtmltoimage') where x is not a literal  
  Existing: semgrep wkhtmltoimage-injection. Sources: [37](./sources.md#s37)
- **D05-029** Non-literal input must not be passed to wkhtmltopdf.  
  Tech: node,js. Method: pattern. Detect: $WK(x, ...) with $WK = require('wkhtmltopdf') where x is not a literal  
  Existing: semgrep wkhtmltopdf-injection. Sources: [37](./sources.md#s37)
- **D05-030** Function parameters must not reach chrome-remote-interface compileScript, evaluate, navigate, printToPDF templates or setDocumentContent.  
  Tech: node,js. Method: pattern + flow. Detect: sources: any function parameter; sinks: Runtime.compileScript/evaluate({expression}), Page.navigate({url}), printToPDF, setDocumentContent  
  Existing: semgrep chrome-remote-interface-compilescript-injection. Sources: [37](./sources.md#s37)
- **D05-031** When curl, wget or similar fetchers are invoked from Node, one validated URL is passed as one argument and the host is allowlisted.  
  Tech: node,docker. Method: flow + review. Detect: execFile('curl', [url]) lacking --globoff; URL scheme and host allowlist; prefer fetch/undici with SSRF controls  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-032** Where the app fetches JWKS by URL, the URL is fixed configuration and not influenced by the token or the user.  
  Tech: node. Method: flow. Detect: fetch or axios to a URL built from the iss claim or the jku header; jwks-rsa jwksUri from a variable derived from the token  
  Existing: none. Sources: [1](./sources.md#s1)
- **D05-034** Worker fetch calls with a URL built from user input still need an allowlist, since the platform limit on outbound requests does not stop abuse of public targets or the zone origin.  
  Tech: cloudflare,ts,js. Method: flow. Detect: fetch(url) or new Request(url) in a Worker handler where url derives from request.url searchParams, body or headers  
  Existing: none. Sources: [30](./sources.md#s30)
- **D05-035** Local and internal services check the Host header against an allowlist so DNS rebinding cannot reach them from a browser (possibly better in C45 or C41).  
  Tech: node,express,web. Method: pattern + dynamic. Detect: dev, admin, debug and MCP-style HTTP servers bound to localhost or 0.0.0.0 accepting any Host value  
  Existing: none. Sources: [3](./sources.md#s3)
- **D05-037** next/image remotePatterns entries without pathname or search imply wildcard paths.  
  Tech: next. Method: config. Detect: images.remotePatterns entry having hostname but no pathname or search  
  Existing: keur NJS-SEC-011 (wildcard hostname only). Sources: [47](./sources.md#s47)
- **D05-038** images.dangerouslyAllowLocalIP enables SSRF to the internal network.  
  Tech: next. Method: config. Detect: dangerouslyAllowLocalIP: true in next.config images  
  Existing: none. Sources: [47](./sources.md#s47)
- **D05-039** Unbounded redirect following in the image optimizer is an SSRF pivot.  
  Tech: next. Method: config. Detect: images.maximumRedirects set high or unlimited  
  Existing: none. Sources: [47](./sources.md#s47)

<a id="c76"></a>
## C76 Framework authorization bypass via path normalization (CWE-290, OWASP A01)

- **D04-122** Path matching in URL-based guards, middleware, proxy and cache must agree, so case, trailing slash, dots, double encoding, encoded slashes or internal headers do not skip auth or caching rules.  
  Tech: express,next,nest,web. Method: pattern + dynamic. Detect: Next middleware matching req.nextUrl.pathname with startsWith or exact string; Express app.use('/admin', auth) with regex or string prefix variants; case, trailing slash, double encoding, suffixes  
  Existing: none. Sources: [3](./sources.md#s3) [5](./sources.md#s5)
- **D04-127** Next.js proxy or middleware must not be the only access control, because its matcher can skip paths and Server Functions are POSTs to the page route.  
  Tech: next,ts. Method: review + flow + config. Detect: proxy.ts or middleware.ts config.matcher with negative lookahead for api or static; routes protected only by middleware.ts matcher and redirect with no check in the handler  
  Existing: keur NJS-SEC-010 (redirect shape only). Sources: [28](./sources.md#s28) [47](./sources.md#s47)
- **D04-123** Authorization checks must be mounted at a path (app.use('/admin', check)) rather than comparing req.url, req.path or req.originalUrl as strings.  
  Tech: express. Method: pattern. Detect: middleware with req.url.startsWith('/admin'), req.path === '/admin', req.originalUrl comparisons  
  Existing: none. Sources: [21g](./sources.md#s21g)
- **D04-124** Path filtering in a proxy, WAF or firewall must match Express routing semantics (case insensitive, optional trailing slash, encoded characters).  
  Tech: express,docker. Method: external + review. Detect: nginx location or WAF rule blocking '/admin' exactly while Express also serves variants  
  Existing: none. Sources: [21g](./sources.md#s21g)
- **D04-125** A middleware route given as a case-sensitive regular expression can be bypassed with a differently cased URL.  
  Tech: js,ts,node,express. Method: pattern. Detect: app.use(/\/admin\/.*/, authMiddleware) with no i flag while the router matches case-insensitively  
  Existing: codeql js/case-sensitive-middleware-path. Sources: [39](./sources.md#s39)
- **D04-126** @nestjs/platform-fastify below 11.1 with Fastify path-normalization options can skip guards and middleware on protected routes.  
  Tech: nest,fastify,npm. Method: dependency + config. Detect: @nestjs/platform-fastify version below 11.1 in lockfile; FastifyAdapter options ignoreTrailingSlash, ignoreDuplicateSlashes, caseSensitive  
  Existing: keur KEUR-NEST-012, KEUR-NEST-013, KEUR-NEST-016. Sources: [49](./sources.md#s49)
- **D04-128** Without a matcher the proxy runs on every request including static files, and matcher values must be build-time constants.  
  Tech: next,ts. Method: pattern. Detect: proxy.ts/middleware.ts with no export const config.matcher; matcher built from a variable  
  Existing: none. Sources: [28](./sources.md#s28)
- **D04-129** The middleware matcher must also cover RSC and JSON payload requests, not only HTML routes.  
  Tech: next. Method: config + review. Detect: config.matcher excluding _next/data, ?_rsc= requests, .json or api paths that serve protected data  
  Existing: none. Sources: [47](./sources.md#s47)
- **D04-130** Middleware authorization written as a deny-list or prefix exclusion lets unlisted or new paths through; it must default to protecting paths.  
  Tech: next. Method: review + pattern. Detect: middleware.ts blocking listed prefixes and returning next() otherwise; custom public pattern with negative lookahead listing public or marketing prefixes  
  Existing: keur NJS-SEC-010 (partial). Sources: [47](./sources.md#s47)
- **D04-131** Server-side forwards, rewrites and internal routing must not use user input and must still check authorization on the target.  
  Tech: node,ts,express,next. Method: flow + review. Detect: req.url = req.query.path; next(); NextResponse.rewrite(request.nextUrl from param); http-proxy-middleware target from input  
  Existing: none. Sources: [1](./sources.md#s1)
