# Check catalogue: quality

[Index](./catalogue.md). Sources: [sources.md](./sources.md).

<a id="c48"></a>
## C48 Error handling (unhandled, swallowed, floating promises) (CWE-755, OWASP A05)

- **D10-059** Process-level failures are handled: uncaughtException and unhandledRejection handlers log, do only synchronous cleanup and exit non-zero, and never resume.  
  Tech: node,express,nest,ts,web,js. Method: pattern + lint + review. Detect: process.on('uncaughtException', fn) or process.on('unhandledRejection') missing, or handler that swallows and continues, does async work, or has no process.exit(non-zero); --unhandled-rejections flag  
  Existing: keur research jsts#40; typescript-eslint rules (no-floating-promises); ESLint @typescript-eslint/no-floating-promises; @typescript-eslint/no-floating-promises. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [9](./sources.md#s9) [47](./sources.md#s47)
- **D10-061** Callback and async handler errors are propagated; on Express 4 every async handler passes errors to next or uses a wrapper, or the app uses Express 5.  
  Tech: node,express. Method: pattern + review + dependency. Detect: (err, data) callbacks that never reference err; express ^4 with async (req,res) handlers without try/catch or wrapper; promises without catch; four-argument error middleware  
  Existing: keur BUILD-039 express-async-no-catch; @typescript-eslint/no-misused-promises. Sources: [1](./sources.md#s1) [9](./sources.md#s9) [21b](./sources.md#s21b) [21c](./sources.md#s21c)
- **D10-067** Authorization, validation and authentication code fails closed: when a check throws or gets unexpected input, the request is denied and processing stops.  
  Tech: node,express,nest,next,ts,web. Method: pattern + review + lint. Detect: try { await authorize() } catch {} followed by the action; catch in guard or middleware calling next(); try { validate() } catch (e) { log(e) } then normal flow; == against undefined; catch continuing as authorized  
  Existing: ESLint no-empty, @typescript-eslint/no-floating-promises. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [7](./sources.md#s7)
- **D10-055** Errors are not swallowed: no empty catch block, no empty promise catch, and failures are surfaced.  
  Tech: js,ts,node,express,nest. Method: lint (typed) + pattern + lint. Detect: catch (e) {} or catch {} with no statements; .catch(() => {}) or .catch(noop); console.log(e) only  
  Existing: typescript-eslint no-floating-promises, no-empty; keur cannot (needs types); ESLint no-empty, no-floating-promises; keur KEUR-ERR-001, QUAL-050; ESLint no-empty; keur KEUR-SLOP-001. Sources: [1](./sources.md#s1) [4](./sources.md#s4) [47](./sources.md#s47)
- **D10-072** Errors are thrown as Error objects or subclasses, not strings or plain objects.  
  Tech: node,ts,js. Method: lint + lint (typed) + pattern. Detect: throw 'text', throw `text`, throw {code}; rule @typescript-eslint/only-throw-error  
  Existing: @typescript-eslint/only-throw-error, no-throw-literal; typescript-eslint only-throw-error; ESLint no-throw-literal, @typescript-eslint/only-throw-error; keur KEUR-ERR-002, QUAL-057. Sources: [9](./sources.md#s9) [35](./sources.md#s35) [47](./sources.md#s47)
- **D10-057** Promises are awaited, returned, voided or caught; floating promises lose errors, ordering and security checks.  
  Tech: ts,js,node. Method: lint (typed) + flow. Detect: expression statement of type Promise with no await, return, void or .catch; guard.canActivate or authorize() called without await; rule @typescript-eslint/no-floating-promises  
  Existing: typescript-eslint no-floating-promises; typescript-eslint no-floating-promises, no-misused-promises; keur QUAL-068, QUAL-060 (partial). Sources: [35](./sources.md#s35) [47](./sources.md#s47)
- **D10-060** Emitters that can emit 'error' (streams, servers, sockets, custom) have an 'error' listener so a bad request cannot crash the process.  
  Tech: node. Method: pattern. Detect: http.createServer, net.createServer(cb) without socket.on('error'), net.connect, fs.createReadStream/WriteStream, new EventEmitter without .on('error')  
  Existing: none (typed analysis helps). Sources: [1](./sources.md#s1) [10](./sources.md#s10)
- **D10-063** Express has a final four-argument error middleware that logs and returns a fixed message, and covers 404, so no default error page is returned.  
  Tech: node,express,nest,web. Method: pattern. Detect: no app.use((err, req, res, next) => ...) after the routes; error handler registered before routes; missing 404 handler  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D10-064** NestJS has a global exception filter that logs, shapes errors consistently and hides internals.  
  Tech: nest. Method: pattern. Detect: no app.useGlobalFilters(...) or APP_FILTER provider; filters bound only per controller; filter copying exception.message to the response  
  Existing: none. Sources: [1](./sources.md#s1) [31](./sources.md#s31)
- **D10-056** A catch that only logs and carries on pretends the operation succeeded; it should recover, rethrow or fail.  
  Tech: js,ts. Method: pattern + review. Detect: catch body containing only console.log or logger call, no throw, return or state change  
  Existing: keur QUAL-055. Sources: [47](./sources.md#s47)
- **D10-058** Promise chains are flat and end in a terminal error handler.  
  Tech: js,ts. Method: pattern. Detect: .then(...) chain whose last link is not .catch(...) or awaited in try/catch  
  Existing: typescript-eslint promise rules (typed). Sources: [1](./sources.md#s1)
- **D10-062** A request handler does not throw from an asynchronous callback or event handler that no error handler catches, as that terminates the process.  
  Tech: js,ts,node,express. Method: flow. Detect: app.get('/x', (req,res) => { fs.readFile(f, (err,d) => { JSON.parse(d) }) }) throwing inside callback  
  Existing: codeql js/server-crash. Sources: [39](./sources.md#s39)
- **D10-065** Next.js has error boundaries and route handlers that catch errors and return generic responses.  
  Tech: next. Method: pattern. Detect: app/ directory without error.tsx or global-error.tsx; route.ts handlers without try/catch  
  Existing: none. Sources: [1](./sources.md#s1)
- **D10-066** Validation errors return 4xx and unexpected failures return 5xx, never 200 or a redirect with an error body.  
  Tech: node,express,nest. Method: pattern + dynamic. Detect: res.status(200).json({success:false, error}); redirect to / on error; 404 versus 403 mismatches that reveal objects  
  Existing: none. Sources: [1](./sources.md#s1)
- **D10-068** After res.redirect() or after headers are sent, the handler stops and does not send a second response; errors are logged and the connection ended.  
  Tech: node,express. Method: pattern. Detect: res.redirect(...) not followed by return before res.send/json; error middleware calling res.status().json() without checking res.headersSent or delegating to next(err)  
  Existing: none. Sources: [1](./sources.md#s1)
- **D10-069** A failure in the logging path does not crash the app or leak data, and logs have bounded size.  
  Tech: node. Method: review. Detect: winston transport without 'error' handler; file transport without rotation or maxsize  
  Existing: none. Sources: [1](./sources.md#s1)
- **D10-070** The app handles SIGTERM and SIGINT by closing the server and connections before exit.  
  Tech: node,docker. Method: pattern. Detect: no process.on('SIGTERM'/'SIGINT') in the entry file; server.close not called  
  Existing: none. Sources: [1](./sources.md#s1)
- **D10-071** Multi-write business operations run inside one database transaction that rolls back on failure.  
  Tech: node,ts. Method: pattern + review. Detect: several awaited writes in one handler without prisma.$transaction or sequelize.transaction  
  Existing: none. Sources: [2](./sources.md#s2)
- **D10-073** Promise rejections use Error objects.  
  Tech: ts. Method: lint (typed). Detect: reject('x'), Promise.reject(obj); rule @typescript-eslint/prefer-promise-reject-errors  
  Existing: typescript-eslint prefer-promise-reject-errors. Sources: [35](./sources.md#s35)
- **D10-074** Promises are not used where a boolean or void return is expected.  
  Tech: ts. Method: lint (typed). Detect: if (asyncCheck()) always true; async callback to forEach or event handler; rule @typescript-eslint/no-misused-promises  
  Existing: typescript-eslint no-misused-promises. Sources: [35](./sources.md#s35)
- **D10-075** Awaiting a value that is not a promise is flagged.  
  Tech: ts. Method: lint (typed). Detect: rule @typescript-eslint/await-thenable  
  Existing: typescript-eslint await-thenable. Sources: [35](./sources.md#s35)
- **D10-076** Catch callbacks of promises type the error as unknown and narrow it before use.  
  Tech: ts. Method: lint (typed). Detect: .catch((e) => e.message); rule @typescript-eslint/use-unknown-in-catch-callback-variable  
  Existing: typescript-eslint use-unknown-in-catch-callback-variable. Sources: [35](./sources.md#s35)
- **D10-077** useUnknownInCatchVariables is on so caught errors must be narrowed before use.  
  Tech: ts. Method: config. Detect: compilerOptions.useUnknownInCatchVariables false  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-078** Wrapping an existing promise in new Promise (explicit construction antipattern) hides rejections.  
  Tech: js,ts. Method: pattern. Detect: new Promise((resolve, reject) => { x.then(resolve).catch(reject) }) or async executor  
  Existing: keur KEUR-PROM-001, QUAL-040; ESLint no-async-promise-executor. Sources: [47](./sources.md#s47)
- **D10-079** A useQuery that ignores error and isError hides failures such as a 403.  
  Tech: react,js,ts. Method: pattern + review. Detect: useQuery result destructured without error or isError and without throwOnError or global QueryCache onError  
  Existing: none. Sources: [47](./sources.md#s47)
- **D10-080** A queryFn using fetch checks response.ok because fetch does not reject on 4xx or 5xx.  
  Tech: react,js,ts. Method: pattern. Detect: queryFn containing fetch( and .json() with no res.ok, res.status or throw before parsing  
  Existing: none. Sources: [47](./sources.md#s47)

<a id="c73"></a>
## C73 Type safety and strict mode (any, ts-ignore, casts) (CWE-1287, OWASP A04)

- **D10-083** External input is typed unknown and narrowed by a schema, never any; any is replaced by precise forms such as unknown or Record<string, unknown>.  
  Tech: ts. Method: lint (typed) + lint. Detect: explicit any and values typed any flowing into calls, members, returns; JSON.parse result or catch variable typed any; function(arg: any); req.body as Foo  
  Existing: typescript-eslint no-explicit-any, no-unsafe-*; typescript-eslint no-explicit-any; typescript-eslint no-unsafe-argument, no-non-null-assertion. Sources: [1](./sources.md#s1) [33](./sources.md#s33) [34](./sources.md#s34)
- **D10-084** Explicit and implicit any switch off type checking and let untrusted values flow unchecked.  
  Tech: ts. Method: lint + pattern. Detect: annotations : any, as any, <any>, any[], Promise<any>; any in parameters; rule @typescript-eslint/no-explicit-any (fixToUnknown, ignoreRestArgs); // @ts-ignore  
  Existing: typescript-eslint no-explicit-any; typescript-eslint no-explicit-any, ban-ts-comment; keur KEUR-TS-001, STYLE-030, SEC-011. Sources: [33](./sources.md#s33) [35](./sources.md#s35) [47](./sources.md#s47)
- **D10-086** Type assertions and non-null assertions are not used on untrusted data, since they override the checker.  
  Tech: ts. Method: pattern + flow + lint (typed). Detect: 'as T' on JSON.parse(...), response.json(), req.body, event.data; value as Foo, <Foo>value, as unknown as Foo; rule no-unsafe-type-assertion  
  Existing: typescript-eslint no-non-null-assertion, consistent-type-assertions (syntax only); typescript-eslint consistent-type-assertions, no-unsafe-type-assertion; typescript-eslint no-unsafe-type-assertion. Sources: [1](./sources.md#s1) [33](./sources.md#s33) [35](./sources.md#s35)
- **D10-093** strictNullChecks must not be disabled, null and undefined are handled at the edge, and Zod pipes need it on.  
  Tech: nest,ts. Method: config + review. Detect: compilerOptions.strictNullChecks false while zod schemas are used; non-null assertions (!) in core auth or data code  
  Existing: keur BUILD-023-ts-strict-null-check; typescript-hardening H5; typescript-eslint no-non-null-assertion; keur BUILD-023-ts-strict-null-check. Sources: [31](./sources.md#s31) [33](./sources.md#s33) [36](./sources.md#s36)
- **D10-082** Code runs in strict mode (ES modules, use strict, alwaysStrict).  
  Tech: js,ts. Method: config. Detect: package.json "type":"module"; tsconfig alwaysStrict/strict; 'use strict' directive in CommonJS; alwaysStrict false or noImplicitUseStrict true  
  Existing: hardening H5 (strict true). Sources: [1](./sources.md#s1) [36](./sources.md#s36)
- **D10-090** tsconfig has strict on, resolved through extends, plus noUncheckedIndexedAccess where affordable.  
  Tech: ts. Method: config. Detect: compilerOptions.strict true after extends; strict false or missing; tsc --showConfig  
  Existing: hardening H5 covers strict only; typescript-hardening H5. Sources: [1](./sources.md#s1) [36](./sources.md#s36)
- **D10-091** The effective tsconfig after extends still resolves to strict settings, since a child can turn flags back off.  
  Tech: ts. Method: config. Detect: child tsconfig overriding strict, noImplicitAny or strictNullChecks to false; tsc --showConfig output  
  Existing: typescript-hardening H5. Sources: [33](./sources.md#s33) [36](./sources.md#s36)
- **D10-092** noImplicitAny must not be disabled, and a JS to TS migration is not done while it is off.  
  Tech: ts. Method: config. Detect: compilerOptions.noImplicitAny false while strict true or unset; allowJs with checkJs missing  
  Existing: typescript-hardening H5. Sources: [33](./sources.md#s33) [36](./sources.md#s36)
- **D10-112** TypeScript-only runtime constructs (enums, namespaces, parameter properties) fit badly with type stripping; erasableSyntaxOnly rejects them.  
  Tech: ts,node. Method: lint + config. Detect: non-const enum declarations, namespace blocks, constructor parameter properties; compilerOptions.erasableSyntaxOnly missing when running .ts with node  
  Existing: typescript-eslint no-namespace, no-unsafe-enum-comparison. Sources: [33](./sources.md#s33) [36](./sources.md#s36)
- **D10-113** Permission and auth state is modelled as a discriminated union and role as a literal union, so invalid combinations cannot be built.  
  Tech: ts. Method: review. Detect: isAdmin?: boolean plus user?: User instead of Anonymous \| Authenticated union; isAdmin: boolean or role: string in session and user types  
  Existing: none. Sources: [33](./sources.md#s33) [34](./sources.md#s34)
- **D10-116** The postfix non-null assertion operator bypasses null checks and can crash at runtime.  
  Tech: ts. Method: lint + pattern + lint (typed). Detect: postfix ! on an expression whose type includes null or undefined: user!.id, map.get(k)!; rule no-non-null-assertion  
  Existing: typescript-eslint no-non-null-assertion; typescript-eslint no-non-null-assertion, no-unnecessary-type-assertion; keur none. Sources: [35](./sources.md#s35) [47](./sources.md#s47)
- **D10-133** Loose equality (== and !=) causes coercion bugs and type confusion; strict equality and type checks are used.  
  Tech: ts,js,node. Method: lint + pattern. Detect: == or != outside the == null idiom; truthiness checks on password/token/amount; req.query values compared loosely  
  Existing: ESLint eqeqeq; typescript-hardening strict; ESLint eqeqeq; keur STYLE-044. Sources: [2](./sources.md#s2) [47](./sources.md#s47)
- **D10-081** The with statement is not used.  
  Tech: js,ts. Method: pattern. Detect: AST node WithStatement; ESLint no-with  
  Existing: ESLint no-with. Sources: [1](./sources.md#s1)
- **D10-085** Where any is unavoidable it is confined to the smallest expression, not a whole variable or function.  
  Tech: ts. Method: review. Detect: declarations typed any living beyond one expression; function return type any  
  Existing: none. Sources: [33](./sources.md#s33)
- **D10-087** Unavoidable casts live inside one small typed helper so call sites stay checked.  
  Tech: ts. Method: review. Detect: repeated as casts at many call sites for the same conversion; casts mixed into business logic  
  Existing: none. Sources: [33](./sources.md#s33)
- **D10-088** Known holes in the type system (any, assertions, index signatures, mutable arrays, bivariance) let runtime values differ from the declared type.  
  Tech: ts. Method: review + lint (typed). Detect: any leaking through JSON.parse and Object.keys; assertions; optional props; bivariance  
  Existing: typescript-eslint strict-type-checked preset. Sources: [33](./sources.md#s33)
- **D10-089** Type coverage is tracked in CI so it cannot regress.  
  Tech: ts,ci. Method: process + dynamic. Detect: type-coverage CLI with --at-least threshold or --strict; baseline file under version control  
  Existing: none. Sources: [33](./sources.md#s33)
- **D10-094** strictFunctionTypes must not be disabled.  
  Tech: ts. Method: config. Detect: compilerOptions.strictFunctionTypes false  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-095** strictBindCallApply must not be disabled.  
  Tech: ts. Method: config. Detect: compilerOptions.strictBindCallApply false  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-096** strictPropertyInitialization must not be disabled, so class fields (guards, services) cannot stay undefined.  
  Tech: ts. Method: config. Detect: compilerOptions.strictPropertyInitialization false; often disabled in NestJS code  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-097** noImplicitThis must not be disabled.  
  Tech: ts. Method: config. Detect: compilerOptions.noImplicitThis false  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-098** noUncheckedIndexedAccess adds undefined to indexed reads so missing keys must be handled.  
  Tech: ts. Method: config. Detect: compilerOptions.noUncheckedIndexedAccess missing or false (not part of strict)  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-099** exactOptionalPropertyTypes separates a missing property from one explicitly set to undefined.  
  Tech: ts. Method: config. Detect: compilerOptions.exactOptionalPropertyTypes missing (not part of strict)  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-100** noImplicitOverride makes subclasses mark overrides so a renamed base method is not silently skipped.  
  Tech: ts. Method: config. Detect: compilerOptions.noImplicitOverride missing or false; classes extending framework guard or filter base  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-101** noImplicitReturns reports code paths that return nothing, which for access checks can flip allow and deny.  
  Tech: ts. Method: config. Detect: compilerOptions.noImplicitReturns missing or false; canActivate or validate functions  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-102** noFallthroughCasesInSwitch reports switch cases that run on into the next one, such as role checks granting more access.  
  Tech: ts. Method: config. Detect: compilerOptions.noFallthroughCasesInSwitch missing or false  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-103** noPropertyAccessFromIndexSignature forces bracket access on index signature keys so dynamic key reads are visible.  
  Tech: ts. Method: config. Detect: compilerOptions.noPropertyAccessFromIndexSignature missing; process.env.X reads  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-104** Unreachable code and unused labels are errors, since dead code after return can hide skipped checks.  
  Tech: ts. Method: config. Detect: compilerOptions.allowUnreachableCode true or allowUnusedLabels true  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-105** Unused locals and parameters are errors in CI so abandoned checks and leftover credentials are visible.  
  Tech: ts,ci. Method: config. Detect: compilerOptions.noUnusedLocals and noUnusedParameters missing or false  
  Existing: keur BUILD-024-ts-no-unused-locals-ci. Sources: [36](./sources.md#s36)
- **D10-106** noEmitOnError is on so a build with type errors does not produce JavaScript to deploy.  
  Tech: ts. Method: config. Detect: compilerOptions.noEmitOnError false or missing where the build uses tsc  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-107** Legacy suppression flags that hide type errors are not set.  
  Tech: ts. Method: config. Detect: compilerOptions.suppressImplicitAnyIndexErrors, suppressExcessPropertyErrors, noStrictGenericChecks  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-108** skipLibCheck skips checking of declaration files, which can hide problems in dependencies; low severity.  
  Tech: ts. Method: config. Detect: compilerOptions.skipLibCheck true  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-109** JavaScript files included with allowJs escape type checking unless checkJs or ts-check is set.  
  Tech: ts,js. Method: config. Detect: compilerOptions.allowJs true with checkJs missing or false  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-110** Restricting compilerOptions.types limits globally injected ambient declarations from every @types package.  
  Tech: ts. Method: config. Detect: compilerOptions.types not set so every @types/* is loaded; typeRoots  
  Existing: none. Sources: [36](./sources.md#s36)
- **D10-111** tsconfig includes all source folders that hold security code so none is left unchecked by tsc.  
  Tech: ts. Method: config. Detect: include or exclude patterns leaving src subfolders, scripts or test helpers outside the project  
  Existing: keur BUILD-029-ts-include-test-files. Sources: [36](./sources.md#s36)
- **D10-114** Fields such as role, status, HTTP method or table name are literal unions, not string.  
  Tech: ts. Method: review. Detect: role: string, method: string, orderBy: string passed into queries or checks  
  Existing: none. Sources: [33](./sources.md#s33)
- **D10-115** @ts-ignore, @ts-nocheck and @ts-expect-error without description are banned, in security code in particular.  
  Tech: ts. Method: lint + pattern. Detect: rule @typescript-eslint/ban-ts-comment; allow-with-description, minimumDescriptionLength; @ts-check comments; guards, auth, validation code  
  Existing: typescript-eslint ban-ts-comment. Sources: [35](./sources.md#s35)
- **D10-117** Non-null assertion directly after an optional chain defeats the optional chain's undefined result.  
  Tech: ts. Method: lint. Detect: a?.b! and a?.b!.c; rule no-non-null-asserted-optional-chain  
  Existing: typescript-eslint no-non-null-asserted-optional-chain. Sources: [35](./sources.md#s35)
- **D10-118** Type or non-null assertions that change nothing hide code that needs a real check.  
  Tech: ts. Method: lint (typed). Detect: rule @typescript-eslint/no-unnecessary-type-assertion  
  Existing: typescript-eslint no-unnecessary-type-assertion. Sources: [35](./sources.md#s35)
- **D10-119** Assigning a value of type any to a variable or property lets untrusted data enter typed code.  
  Tech: ts. Method: lint (typed). Detect: rule no-unsafe-assignment; const x: Foo = JSON.parse(s); destructuring from any  
  Existing: typescript-eslint no-unsafe-assignment. Sources: [35](./sources.md#s35)
- **D10-120** Property access on values of type any is flagged.  
  Tech: ts. Method: lint (typed). Detect: rule no-unsafe-member-access; req.body.name where body is any  
  Existing: typescript-eslint no-unsafe-member-access. Sources: [35](./sources.md#s35)
- **D10-121** Calling a value of type any as a function is flagged.  
  Tech: ts. Method: lint (typed). Detect: rule no-unsafe-call; anyValue()  
  Existing: typescript-eslint no-unsafe-call. Sources: [35](./sources.md#s35)
- **D10-122** Passing any or any[] to a typed parameter, such as untrusted input into query or exec calls, is flagged.  
  Tech: ts. Method: lint (typed). Detect: rule no-unsafe-argument; fn(anyValue), fn(...anyArray)  
  Existing: typescript-eslint no-unsafe-argument. Sources: [35](./sources.md#s35)
- **D10-123** Returning any from a function spreads unchecked values out of it.  
  Tech: ts. Method: lint (typed). Detect: rule no-unsafe-return; return JSON.parse(s)  
  Existing: typescript-eslint no-unsafe-return. Sources: [35](./sources.md#s35)
- **D10-124** Arithmetic, bitwise or relational operations on any values are flagged.  
  Tech: ts. Method: lint (typed). Detect: rule no-unsafe-operand; anyValue + 1, anyValue < n  
  Existing: typescript-eslint no-unsafe-operand. Sources: [35](./sources.md#s35)
- **D10-125** Negation of a value that is not a number or bigint is flagged.  
  Tech: ts. Method: lint (typed). Detect: rule no-unsafe-unary-minus; -stringValue  
  Existing: typescript-eslint no-unsafe-unary-minus. Sources: [35](./sources.md#s35)
- **D10-126** Using a value typed never signals a path the types say cannot occur.  
  Tech: ts. Method: lint (typed). Detect: rule no-unsafe-never; neverValue.prop, fn(neverValue)  
  Existing: typescript-eslint no-unsafe-never. Sources: [35](./sources.md#s35)
- **D10-127** The built-in Function type accepts any callable and returns any.  
  Tech: ts. Method: lint. Detect: rule no-unsafe-function-type; param: Function  
  Existing: typescript-eslint no-unsafe-function-type. Sources: [35](./sources.md#s35)
- **D10-128** An interface and a class with the same name merge and hide missing property initialisation.  
  Tech: ts. Method: lint. Detect: rule no-unsafe-declaration-merging; interface Foo {} next to class Foo  
  Existing: typescript-eslint no-unsafe-declaration-merging. Sources: [35](./sources.md#s35)
- **D10-129** Comparing enum values to non-enum values such as plain strings or numbers is flagged.  
  Tech: ts. Method: lint (typed). Detect: rule no-unsafe-enum-comparison; if (role === 'admin') with enum Role  
  Existing: typescript-eslint no-unsafe-enum-comparison. Sources: [35](./sources.md#s35)
- **D10-130** Assigning non-enum values to enum typed locations is flagged.  
  Tech: ts. Method: lint (typed). Detect: rule no-unsafe-enum-assignment; role = 'admin' where role is enum Role  
  Existing: typescript-eslint no-unsafe-enum-assignment. Sources: [35](./sources.md#s35)
- **D10-131** Assigning plain objects to locations typed as a class instance leaves class methods missing at run time.  
  Tech: ts. Method: lint (typed). Detect: rule no-unsafe-class-instance-assignment; DTO class instances  
  Existing: typescript-eslint no-unsafe-class-instance-assignment. Sources: [35](./sources.md#s35)
- **D10-132** The delete operator on array elements leaves holes instead of removing items.  
  Tech: ts. Method: lint (typed). Detect: rule no-array-delete; delete arr[i]  
  Existing: typescript-eslint no-array-delete. Sources: [35](./sources.md#s35)
- **D10-134** The 'use server' directive is the first statement with single or double quotes, otherwise it silently does nothing and the function is exposed or not treated as an action.  
  Tech: react,next,ts,js. Method: pattern. Detect: 'use server' not first statement; wrong quoting; action expected to be server-only  
  Existing: none. Sources: [24](./sources.md#s24)
- **D10-135** 'use server' on a non-async function is invalid, and Server Functions are not used for data fetching.  
  Tech: react,next,ts,js. Method: pattern. Detect: function with 'use server' that is not async; actions used for fetching data  
  Existing: none. Sources: [24](./sources.md#s24)
- **D10-136** Raw >, ", ' and } characters in JSX text are flagged as markup typos or broken text injection.  
  Tech: react,js,ts. Method: lint + pattern. Detect: JSXText nodes containing > " ' }; react/no-unescaped-entities  
  Existing: ESLint react/no-unescaped-entities. Sources: [26](./sources.md#s26)

<a id="c74"></a>
## C74 Runtime and version drift (CWE-1104, OWASP A06)

- **D12-045** NODE_ENV=production is set in the deployed image, service unit or manifest, not in code.  
  Tech: docker,node,express. Method: config. Detect: Dockerfile final stage lacking ENV NODE_ENV=production (or ENV NODE_ENV production); compose environment NODE_ENV=development in prod files; k8s manifest, systemd Environment=NODE_ENV=production or process manager lacking it; express then enables stack traces and disables caching  
  Existing: none. Sources: [1](./sources.md#s1) [9](./sources.md#s9) [21b](./sources.md#s21b)
- **D12-046** Production traffic does not run on next dev.  
  Tech: next. Method: config + review. Detect: Dockerfile CMD or start script running next dev; NODE_ENV not production in deploy manifests  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-047** Base images use a specific version tag or digest, not latest or an implicit tag.  
  Tech: node,docker. Method: config. Detect: FROM node, FROM node:latest or no tag; prefer FROM node:<major>.<minor>-slim or @sha256 digest  
  Existing: none. Sources: [9](./sources.md#s9)
- **D12-048** Images are rebuilt on a schedule so patched base images and OS packages are picked up.  
  Tech: docker. Method: process + config. Detect: scheduled pipeline (cron) rebuilding with --pull --no-cache; Renovate or Dependabot docker ecosystem watching FROM lines  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-049** Experimental Node.js flags and APIs are not used in production.  
  Tech: node,docker. Method: config + pattern. Detect: --experimental-* flags in start scripts, Dockerfile CMD, NODE_OPTIONS; experimental warnings in logs  
  Existing: none. Sources: [10](./sources.md#s10)
- **D12-050** Frameworks using Server Functions pin an exact react version because the bundler APIs are not semver stable.  
  Tech: react,npm. Method: config. Detect: react, react-dom and react-server-dom-* versions without ^ or ~ in package.json when RSC is used  
  Existing: none. Sources: [24](./sources.md#s24)
- **D12-051** wrangler and workerd are kept current because local installs get no automatic V8 patches.  
  Tech: cloudflare,npm. Method: dependency. Detect: wrangler and workerd versions in lockfile or devDependencies against latest release; wrangler.toml compatibility_date not many months old  
  Existing: none. Sources: [30](./sources.md#s30)
- **D12-052** Worker dependencies are JavaScript or WebAssembly only, since native addons cannot run there.  
  Tech: cloudflare,npm. Method: dependency + config. Detect: lockfile packages with binding.gyp or install scripts building native code in a Worker project; .node files; prebuilt binaries; wrangler build errors about unsupported modules  
  Existing: none. Sources: [30](./sources.md#s30)
- **D12-053** File name casing is enforced so imports resolve the same on case sensitive and insensitive systems.  
  Tech: ts. Method: config. Detect: compilerOptions.forceConsistentCasingInFileNames false  
  Existing: none. Sources: [36](./sources.md#s36)
- **D12-054** Side-effect imports that fail to resolve are reported so path typos are not ignored.  
  Tech: ts. Method: config. Detect: compilerOptions.noUncheckedSideEffectImports missing; import './polyfill' or import 'x' with no resolution check  
  Existing: none. Sources: [36](./sources.md#s36)
- **D12-055** preserveSymlinks and noResolve are not set in an application tsconfig, since they make the type check resolve different files than the runtime.  
  Tech: ts. Method: config. Detect: compilerOptions.preserveSymlinks true or noResolve true  
  Existing: none. Sources: [36](./sources.md#s36)
- **D12-056** Library CI also tests against the newest dependency versions, not only the locked ones.  
  Tech: npm,ci. Method: config. Detect: CI job npm install --no-package-lock; matrix across dependency versions  
  Existing: none. Sources: [18](./sources.md#s18)
- **D12-057** The project declares engines (node and npm) and devEngines with onFail error, and engine-strict is enabled for apps.  
  Tech: npm,node. Method: config. Detect: package.json engines.node and engines.npm; devEngines.runtime, devEngines.packageManager with onFail: "error"; .npmrc engine-strict=true; engines "*" or missing  
  Existing: none. Sources: [19](./sources.md#s19)
- **D12-058** The effective npm config is known across project, user, global and builtin npmrc, and the project .npmrc applies only at the root.  
  Tech: npm,node. Method: config. Detect: npm config ls -l --json shows origin of ignore-scripts, registry, min-release-age; repo .npmrc, ~/.npmrc, $PREFIX/etc/npmrc; npm_config_* environment variables override  
  Existing: none. Sources: [19](./sources.md#s19)
- **D12-059** Unknown or custom keys are not placed in .npmrc (npm 11.2+ warns, later may fail).  
  Tech: npm. Method: config. Detect: .npmrc keys like electron_mirror, sass_binary_site, custom underscored keys; move to package.json config or environment variables  
  Existing: none. Sources: [19](./sources.md#s19)
- **D12-060** NEXT_PUBLIC_ values are fixed at build time and are not used as runtime configuration.  
  Tech: next. Method: review. Detect: process.env.NEXT_PUBLIC_* expected to differ per deployment of one built image  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-061** Hosts, ports, paths, account ids and URLs that differ per deployment come from config, not literals in code.  
  Tech: js,ts,node. Method: pattern. Detect: quoted https:// URLs, hostnames, ports, ARNs and account ids in non-test source files  
  Existing: keur QUAL-065, 12F-010, 12F-011, IAC-SEC-011. Sources: [47](./sources.md#s47)
- **D12-062** Tasks do not read or write files outside their declared inputs and outputs, since the Nx cache key becomes wrong and can replay stale or poisoned output.  
  Tech: node. Method: dynamic + review. Detect: Nx Cloud sandbox violation report for a task; build target reading .env, local state files or network at build time without declaring them as inputs  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-063** Broad exclude-reads, exclude-writes or task-exclusions are not used to silence Nx sandbox violations.  
  Tech: node,ci. Method: config. Detect: many or wildcard entries in .nx/workflows/sandboxing-config.yaml  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-064** A task that depends on an env var lists it as an env input, otherwise the cache is reused across different secrets and configs.  
  Tech: node. Method: pattern + review. Detect: process.env.X read in a project with no { "env": "X" } in its inputs or namedInputs  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-065** Narrowed externalDependencies inputs do not omit plugins a task uses, or cache hits survive a dependency version change.  
  Tech: node,npm. Method: config. Detect: externalDependencies array in nx.json or project.json that omits a plugin the task uses  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-066** Non-deterministic targets are not marked cache true.  
  Tech: node. Method: config + review. Detect: cache: true on deploy, e2e, publish or network-dependent targets  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-067** A runtime input that runs a .sh or .bat script gives different hashes across platforms.  
  Tech: node. Method: pattern. Detect: { "runtime": "..." } input string containing .sh or .bat  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-068** dependentTasksOutputFiles globs are scoped, since a broad glob causes false cache hits.  
  Tech: node. Method: config. Detect: dependentTasksOutputFiles with **/* or an unscoped glob  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-069** A directory input has a trailing slash or glob, otherwise it matches no files and source changes never invalidate the cache.  
  Tech: node. Method: pattern. Detect: input string ending in a bare directory name such as {projectRoot}/src without / or glob  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-070** Gitignored files are not used as task inputs because Nx excludes them from hashing and the cache never invalidates.  
  Tech: node. Method: config + review. Detect: input globs overlapping .gitignore entries  
  Existing: none. Sources: [47](./sources.md#s47)

<a id="c75"></a>
## C75 Static analysis and security linting in place (CWE-0, OWASP A04)

- **D10-137** eslint-plugin-security (and related security plugins) is enabled in the lint config and CI, at error level, and findings are audited; linters do not replace SAST with flow tracking.  
  Tech: node,ts,ci,js. Method: config + lint. Detect: resolved eslint config contains plugin:security/recommended (legacy) or security.configs.recommended (flat); eslint-plugin-security, eslint-plugin-node-security, tslint-config-security, anti-trojan-source missing; warnings escalated to errors in CI  
  Existing: none. Sources: [1](./sources.md#s1) [9](./sources.md#s9) [12](./sources.md#s12) [13](./sources.md#s13) [40](./sources.md#s40)
- **D10-144** A SAST or static analysis step runs in CI on pull requests or all commits, with security gates for blocking findings.  
  Tech: node,ci. Method: process + config. Detect: workflow using github/codeql-action init and analyze (languages javascript-typescript); semgrep p/nodejs, p/typescript; eslint-plugin-security; njsscan; CI job lacking SAST or scan not failing the build  
  Existing: keur CI rules. Sources: [1](./sources.md#s1) [4](./sources.md#s4) [7](./sources.md#s7) [17](./sources.md#s17)
- **D10-145** Semgrep community or custom rules (including an SSRF ruleset) run in the project and in CI.  
  Tech: node,ci. Method: config + process. Detect: semgrep --config=auto or semgrep.yml; config p/nodejs, p/typescript, ssrf rule ids in .gitlab-ci.yml or .semgrep.yml  
  Existing: none. Sources: [1](./sources.md#s1) [7](./sources.md#s7)
- **D10-153** Configuration and infrastructure files (Dockerfile, YAML, k8s) are linted or scanned automatically for misconfiguration.  
  Tech: ci,node,docker. Method: config + process. Detect: hadolint in CI or pre-commit; Trivy config, checkov, kube-linter, semgrep on Dockerfile and yaml  
  Existing: none. Sources: [5](./sources.md#s5) [9](./sources.md#s9)
- **D10-138** ESLint runs typescript-eslint recommended plus no-eval, no-implied-eval, no-new-func.  
  Tech: js,ts. Method: config. Detect: resolved eslint config includes the rule names  
  Existing: none. Sources: [1](./sources.md#s1)
- **D10-139** Security-relevant react ESLint rules are enabled.  
  Tech: react,js,ts. Method: config + lint. Detect: react/no-danger, no-danger-with-children, jsx-no-target-blank, jsx-no-script-url in eslint config  
  Existing: none. Sources: [26](./sources.md#s26)
- **D10-140** no-unsanitized rules are enabled at error level and needed HTML is wrapped in a sanitiser.  
  Tech: web,js,ts,react. Method: lint + config. Detect: eslint plugin no-unsanitized with no-unsanitized/method and no-unsanitized/property at error; DOMPurify  
  Existing: none. Sources: [41](./sources.md#s41)
- **D10-141** The Microsoft SDL ESLint config is loaded so its security rules run in lint.  
  Tech: node,js,ts. Method: config + lint. Detect: pluginMicrosoftSdl.configs.recommended (flat) or common, node, required configs  
  Existing: none. Sources: [43](./sources.md#s43)
- **D10-142** The strict-type-checked typescript-eslint preset is enabled so unsafe-any, promise and assertion rules are active together.  
  Tech: ts. Method: config + lint (typed). Detect: eslint.config with tseslint.configs.strictTypeChecked or recommendedTypeChecked  
  Existing: none. Sources: [35](./sources.md#s35)
- **D10-143** Typed lint rules need parser type information; a config without projectService or project silently skips them.  
  Tech: ts. Method: config. Detect: languageOptions.parserOptions without projectService or project while typed rules are enabled  
  Existing: none. Sources: [35](./sources.md#s35)
- **D10-147** SAST, SCA, secret and IaC scanning steps exist in the pipeline.  
  Tech: ci. Method: config. Detect: workflow or .gitlab-ci.yml with codeql, semgrep, npm audit, gitleaks, trivy steps  
  Existing: none. Sources: [1](./sources.md#s1)
- **D10-148** Dependabot, SBOM export, code scanning and OpenSSF Scorecard run on the repository.  
  Tech: ci. Method: config. Detect: .github/dependabot.yml; workflows with codeql-action and ossf/scorecard-action; dependency graph SBOM export  
  Existing: none. Sources: [15](./sources.md#s15)
- **D10-149** OpenSSF Scorecard runs in CI on GitHub repositories.  
  Tech: ci. Method: config. Detect: .github/workflows/scorecard.yml using ossf/scorecard-action with publish_results  
  Existing: none. Sources: [16](./sources.md#s16)
- **D10-150** Tests run in CI before PRs are merged.  
  Tech: ci. Method: config. Detect: GitHub check runs or workflow named test; jenkins, circleci, travis-ci, buildkite, woodpecker config  
  Existing: none. Sources: [17](./sources.md#s17)
- **D10-151** Property-based tests or fuzzing exist for parsers and input handling.  
  Tech: js,ts. Method: config. Detect: fast-check in devDependencies and fc.assert tests; OSS-Fuzz project; ClusterFuzzLite workflow  
  Existing: none. Sources: [17](./sources.md#s17)
- **D10-152** Tests cover abuse cases and failure of security controls, not only the happy path.  
  Tech: node,ts,ci. Method: process + review. Detect: test files with negative cases for auth, validation limits and rate limiting; coverage reports  
  Existing: none. Sources: [4](./sources.md#s4)
- **D10-154** A DAST scan (ZAP baseline) runs against a deployed preview or running build after each deployment.  
  Tech: ci,web. Method: dynamic + process + config. Detect: zap-baseline.py or zap-security-scan component in post-deploy stage with TARGET_URL; no DAST step  
  Existing: none. Sources: [7](./sources.md#s7)
- **D10-155** Runtime vulnerability agents get their project id from the environment, not source.  
  Tech: node,npm. Method: review. Detect: @snyk/nodejs-runtime-agent started in app.js with SNYK_PROJECT_ID from process.env  
  Existing: none. Sources: [44](./sources.md#s44)

<a id="c83"></a>
## C83 Security policy and project hygiene (CWE-1059, OWASP A05)

- **D12-072** A SECURITY.md or private reporting channel with contact link, disclosure timeline and published advisories exists.  
  Tech: node,npm,ci,express. Method: config + process. Detect: SECURITY.md at root, .github/ or docs/; mailto or https reporting link; mentions vulnerability and disclosure and days expectation; package.json bugs and security contact; GitHub private vulnerability reporting enabled; GHSA or CVE published; Express security policy and threat model as reference  
  Existing: keur KEUR-QUAL-002, PROJ-003. Sources: [16](./sources.md#s16) [17](./sources.md#s17) [18](./sources.md#s18) [23](./sources.md#s23) [47](./sources.md#s47)
- **D12-071** A security.txt exists under /.well-known/ with Contact and Expires, and metafiles list no sensitive paths.  
  Tech: web,node. Method: pattern + dynamic + config + process. Detect: public/.well-known/security.txt missing, Expires in the past, no Contact field; GET /.well-known/security.txt returns 200 with Contact; sitemap.xml listing non-public URLs; SECURITY.md in repo as alternative; humans.txt  
  Existing: none. Sources: [3](./sources.md#s3) [8](./sources.md#s8) [9](./sources.md#s9)
- **D12-073** OpenSSF Scorecard runs against published packages and repositories.  
  Tech: node,express,npm,ci. Method: process + config. Detect: scorecard GitHub action or CLI in CI; branch protection, pinned actions, security policy file; Best Practices badge  
  Existing: none. Sources: [10](./sources.md#s10) [23](./sources.md#s23)
- **D12-075** A top-level license file exists and package.json declares an SPDX license, with UNLICENSED paired with private true.  
  Tech: npm. Method: config. Detect: LICENSE, LICENCE, COPYING, LICENSES/ directory; package.json license missing, "SEE LICENSE IN", UNLICENSED without private: true; OSI identifier  
  Existing: none. Sources: [17](./sources.md#s17) [19](./sources.md#s19)
- **D12-074** The project has an OpenSSF Best Practices badge.  
  Tech: ci. Method: external. Detect: bestpractices.coreinfrastructure.org / bestpractices.dev project id for the repo URL; passing, silver or gold  
  Existing: none. Sources: [17](./sources.md#s17)
- **D12-076** Fixes to vendored dependencies are disclosed with the existing CVE id of the upstream package.  
  Tech: npm. Method: process. Detect: vendor or third_party directory, copied library source, SECURITY.md mentioning vendored fixes and upstream CVE ids  
  Existing: none. Sources: [16](./sources.md#s16)
- **D12-077** Published packages keep the dependency count small and use platform features instead of micro packages.  
  Tech: npm. Method: review. Detect: package.json dependencies count; lodash for Set/unique, axios for simple fetch, is-* micro packages  
  Existing: none. Sources: [14](./sources.md#s14)
- **D12-078** Unused dependencies are removed.  
  Tech: npm. Method: dependency. Detect: npm prune, depcheck or knip output; dependencies declared but never imported  
  Existing: none. Sources: [18](./sources.md#s18)
- **D12-079** Permissions are reviewed periodically for privilege creep against the designed role matrix.  
  Tech: process. Method: process. Detect: recurring access review record or permission matrix document stored with the repo  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-080** A recovery process exists to update or unregister a bad service worker and delete caches.  
  Tech: web. Method: process. Detect: documented kill switch: serve a service worker calling registration.unregister() and caches.delete() for all keys  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-081** The Next.js production checklist security items are followed.  
  Tech: next,ts,ci. Method: process + review. Detect: taint enabled in next.config, auth inside every Server Action, server-only DAL, .gitignore .env*, only public NEXT_PUBLIC_ variables, CSP header  
  Existing: none. Sources: [28](./sources.md#s28)
