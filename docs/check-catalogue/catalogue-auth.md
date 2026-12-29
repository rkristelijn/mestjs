# Check catalogue: auth

[Index](./catalogue.md). Sources: [sources.md](./sources.md).

<a id="c25"></a>
## C25 Session management (fixation, cookie flags, stores) (CWE-384, OWASP A07)

- **D06-051** Session cookies set HttpOnly, Secure and SameSite together.  
  Tech: node,express,nest,next,web,js. Method: pattern + runtime header + dynamic + config. Detect: express-session, cookie-session and res.cookie options missing httpOnly, secure or sameSite; Set-Cookie header lacking the flags; Nest res.cookie or setCookie with no options; cookie with broad domain, path and lifetime  
  Existing: keur MEST-AUTH-001, KEUR-SESS-001/002 (NodeGoat N04 not found); semgrep express-cookie-session rules; keur KEUR-SESS-002-session-cookie-flags; SESS-010-insecure-cookie; BE-SEC-021-session-cookie; keur KEUR-SESS-002-session-cookie-flags; keur KEUR-NEST-001 (empty options only), KEUR-SESS-002, SESS-010, BE-SEC-021; KEUR-SEC-007; ESLint none; semgrep express-cookie-session-* rules. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [6](./sources.md#s6) [7](./sources.md#s7) [9](./sources.md#s9) [21](./sources.md#s21) [31](./sources.md#s31) [34](./sources.md#s34) [47](./sources.md#s47)
- **D06-069** The session id is regenerated at login and after privilege change, and an attacker-supplied session id is not kept.  
  Tech: node,express,nest,ts,web,js. Method: pattern + flow + dynamic + review. Detect: login handler setting req.session.user without req.session.regenerate; regenerate missing before password or role change; regenerate on logout; pre-login session reused  
  Existing: keur KEUR-SESS-001-session-fixation; codeql js/session-fixation. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [6](./sources.md#s6) [7](./sources.md#s7) [13](./sources.md#s13) [31](./sources.md#s31) [34](./sources.md#s34) [39](./sources.md#s39)
- **D06-055** Session and auth cookies set HttpOnly and are not duplicated into JS-readable storage.  
  Tech: express,next,nest,node,fastify,js,ts. Method: config + runtime header + pattern. Detect: cookie httpOnly: false or missing; res.cookie('session', token) without httpOnly; document.cookie writes of tokens  
  Existing: keur BE-SEC-021; semgrep express-cookie-session-no-httponly; njsscan cookie_session_no_httponly; codeql js/client-exposed-cookie. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [13](./sources.md#s13) [37](./sources.md#s37) [38](./sources.md#s38) [39](./sources.md#s39) [44](./sources.md#s44)
- **D06-053** Session cookies set the Secure attribute.  
  Tech: node,express,next,js,ts. Method: pattern + runtime header. Detect: cookie: { secure: false } or secure missing in express-session, cookie-session, res.cookie; session(...) without cookie.secure  
  Existing: semgrep express-cookie-session-no-secure; njsscan cookie_session_no_secure; codeql js/clear-text-cookie. Sources: [1](./sources.md#s1) [13](./sources.md#s13) [37](./sources.md#s37) [38](./sources.md#s38) [39](./sources.md#s39)
- **D06-064** Default session cookie names are changed so they do not reveal the framework.  
  Tech: express,web,node,js,ts. Method: pattern + runtime header + config. Detect: Set-Cookie name connect.sid; express-session or cookie-session without name option  
  Existing: semgrep express-cookie-session-default-name; njsscan cookie_session_default. Sources: [3](./sources.md#s3) [9](./sources.md#s9) [13](./sources.md#s13) [37](./sources.md#s37) [38](./sources.md#s38)
- **D06-067** The default in-memory store is not used in production; sessions live in a persistent server-side store with restricted access.  
  Tech: node,express,ts,web,nest. Method: pattern + config + review. Detect: express-session without store option (MemoryStore warning); authentication state in process memory; Redis store open to the network  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [6](./sources.md#s6) [31](./sources.md#s31)
- **D06-066** Sessions have an idle timeout and an absolute lifetime enforced on the server.  
  Tech: node,express,nest,ts,web. Method: pattern + review + config + dynamic. Detect: cookie.maxAge unset or very long; rolling: true without absolute limit; store ttl absent; JWT exp missing or days long  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [7](./sources.md#s7)
- **D06-070** Logout destroys the server-side session and clears the cookie.  
  Tech: node,express,nest,web,ts,js. Method: pattern + flow + dynamic + review. Detect: logout handler with only res.clearCookie or client-side deletion and no req.session.destroy; idle timeout without server invalidation  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [4](./sources.md#s4) [6](./sources.md#s6)
- **D06-056** Session cookies set an explicit SameSite of Lax or Strict.  
  Tech: express,next,nest,node,fastify,js,ts. Method: config + runtime header + pattern. Detect: sameSite omitted or 'none' on session cookies; session options lacking cookie.sameSite  
  Existing: keur BE-SEC-021; njsscan cookie_session_no_samesite. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [38](./sources.md#s38)
- **D06-057** SameSite None is used only together with Secure and a concrete cross-site need or other CSRF protection.  
  Tech: express,nest,next,web,js,ts,node. Method: config + runtime header + pattern. Detect: sameSite: 'none' without secure: true; SameSite=None on auth cookie without CSRF defence  
  Existing: keur BE-SEC-021; keur KEUR-SESS-002-session-cookie-flags; codeql js/samesite-none-cookie. Sources: [1](./sources.md#s1) [34](./sources.md#s34) [39](./sources.md#s39)
- **D06-065** Session ids are random with at least 128 bits from a CSPRNG, and the session secret is long, random, from configuration and not a default.  
  Tech: node,express,ts,nest. Method: pattern + config + flow. Detect: express-session genid using Math.random, Date.now or counter; session({ secret: 'literal' }) with short or placeholder string; secret hardcoded; no store  
  Existing: KEUR-SEC-007; keur KEUR-SESS-002-session-cookie-flags; SEC-023-default-secret-key. Sources: [2](./sources.md#s2) [13](./sources.md#s13) [31](./sources.md#s31)
- **D06-074** Sessions are invalidated or renewed after password change, reset, recovery, account disabling or deletion.  
  Tech: node,express,nest,ts,web. Method: review + flow. Detect: change-password, reset, deactivate and delete user handlers without deleting sessions, refresh tokens or API keys  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3)
- **D06-058** Session cookies use the __Host- prefix (Secure, Path=/, no Domain), or __Secure- where subdomains are needed.  
  Tech: express,nest,next,node,fastify. Method: config + runtime header + pattern. Detect: cookie names without __Host- or __Secure-; __Host- cookie with Domain or non-root Path  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2)
- **D06-059** Session cookies do not carry a broad Domain attribute that covers all subdomains, and Path is narrow.  
  Tech: express,nest,next,node,web. Method: config + runtime header + pattern. Detect: cookie: { domain: '.example.com' } or domain: 'example.com' on session cookies  
  Existing: keur BE-SEC-021. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D06-060** Session cookie options set a domain.  
  Tech: express,js,node,ts. Method: pattern. Detect: session(...) from express-session or cookie-session without cookie.domain  
  Existing: semgrep express-cookie-session-no-domain; njsscan cookie_session_no_domain. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D06-061** Session cookie options set a path.  
  Tech: express,js,node,ts. Method: pattern. Detect: session(...) from express-session or cookie-session without cookie.path  
  Existing: semgrep express-cookie-session-no-path; njsscan cookie_session_no_path. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D06-062** Session cookie options set an expiry through maxAge or expires.  
  Tech: express,js,node,ts. Method: pattern. Detect: session(...) without cookie.maxAge or expires  
  Existing: semgrep express-cookie-session-no-expires; njsscan cookie_session_no_maxage. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D06-068** Session ids are accepted only from the cookie and are not placed in URLs or body parameters.  
  Tech: node,express,nest,ts. Method: pattern. Detect: req.query.sessionId, req.params.sid, req.body.token used for lookup; ?sid= or ;jsessionid in URL  
  Existing: none. Sources: [1](./sources.md#s1) [4](./sources.md#s4)
- **D06-052** Next.js cookies().set for session and ID token cookies uses httpOnly, secure, sameSite lax or strict, expiry and path.  
  Tech: next,ts,js,web. Method: pattern + runtime header. Detect: cookieStore.set(name, value, options); response.cookies.set; cookies().set('id_token', ...) without flags  
  Existing: keur KEUR-SESS-002, SESS-010, BE-SEC-021 (generic cookie shapes). Sources: [28](./sources.md#s28)
- **D06-054** Behind a TLS terminating proxy, secure cookies need trust proxy or they are not set.  
  Tech: nest,express. Method: config. Detect: cookie: { secure: true } without app.set('trust proxy', 1) behind a proxy  
  Existing: none. Sources: [31](./sources.md#s31)
- **D06-063** Session cookies are non-persistent unless remember me is a needed feature.  
  Tech: node,express. Method: pattern. Detect: cookie maxAge or expires set to long values on the session cookie  
  Existing: none. Sources: [13](./sources.md#s13)
- **D06-071** clearCookie receives the same path and domain used when the cookie was set, otherwise it stays after logout.  
  Tech: nest. Method: pattern. Detect: setCookie with domain or path option and clearCookie without  
  Existing: none. Sources: [31](./sources.md#s31)
- **D06-072** maxAge units match the API: seconds in Nest setCookie, milliseconds in Express res.cookie.  
  Tech: nest,express. Method: review. Detect: maxAge such as 86400000 passed to setCookie; seconds passed to res.cookie  
  Existing: none. Sources: [31](./sources.md#s31)
- **D06-073** Logout is visible and works from every page and for SSO sessions, and cached pages are not shown after logout.  
  Tech: web. Method: dynamic + review. Detect: back button shows authenticated page; IdP session left active; no single logout path  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-075** Concurrent session limits and session listing or revocation exist where risk calls for them.  
  Tech: express,nest,web. Method: review + dynamic. Detect: no way to list or revoke sessions; unlimited parallel sessions  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-076** Session variables are set only for the flow that owns them, so one flow cannot satisfy the checks of another.  
  Tech: express,nest,web. Method: flow + review. Detect: same req.session key (user, email, resetUser) set by reset, signup and login flows  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-077** Session creation stores client IP, User-Agent and time and later requests are compared against them.  
  Tech: express,nest,node. Method: pattern + review. Detect: session.save({ ip, user_agent: req.get('User-Agent'), accept_language }); comparison middleware  
  Existing: none. Sources: [1](./sources.md#s1)
- **D06-078** A suspected session hijack triggers re-authentication and a new session cookie, and the request is stopped.  
  Tech: express,nest,node. Method: pattern + review. Detect: middleware returning res.status(403) on IP or User-Agent change; regenerate on mismatch  
  Existing: none. Sources: [1](./sources.md#s1)
- **D06-079** Short lived session cookies with Device Bound Session Credentials limit the value of a stolen cookie.  
  Tech: web,express,next. Method: config + runtime header. Detect: short cookie maxAge, refresh endpoint, Secure-Session-Registration header  
  Existing: none. Sources: [1](./sources.md#s1)
- **D06-080** Client scripts do not read or write document.cookie; use Web Storage or server-side httpOnly cookies.  
  Tech: web,js,ts. Method: lint + pattern. Detect: MemberExpression .cookie on document in client code  
  Existing: eslint sdl/no-cookies. Sources: [43](./sources.md#s43)
- **D06-081** The query cache is cleared on logout or user switch.  
  Tech: react,js,ts. Method: pattern + flow. Detect: logout, signOut or switchUser handler without queryClient.clear()  
  Existing: none. Sources: [47](./sources.md#s47)
- **D06-082** Cookie name plus value stays under 4096 bytes.  
  Tech: node,express,ts. Method: review + dynamic. Detect: whole user object or JWT with large claims in a cookie; cookie-session with large payload  
  Existing: none. Sources: [2](./sources.md#s2)

<a id="c26"></a>
## C26 JWT and token misuse (CWE-347, OWASP A07)

- **D06-083** JWT verification passes an explicit algorithm allowlist chosen from server configuration, so alg switching, RS to HS key confusion and unsigned tokens are rejected.  
  Tech: node,nest,express,ts,web,js,next. Method: pattern + dependency. Detect: jwt.verify(token, key) without { algorithms: [...] }; algorithm from token header; verify(token, publicKey) with HS256 allowed; jwtVerify(session, key, { algorithms: ['HS256'] }); jose or Nest verifyAsync without algorithms  
  Existing: no keur rule found; semgrep jwt rules; ESLint none; semgrep jwt-none-alg; keur BE-SEC-020 (none algorithm only). Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [8](./sources.md#s8) [28](./sources.md#s28) [47](./sources.md#s47)
- **D06-087** Tokens are verified and not only decoded, since decode does not check the signature.  
  Tech: node,express,nest,ts,js. Method: pattern + lint + flow. Detect: jwt.decode(token) or jwtService.decode(token) result used for authorization; jwt.decode used where verify required  
  Existing: semgrep jwt-decode-without-verify. Sources: [2](./sources.md#s2) [37](./sources.md#s37) [47](./sources.md#s47)
- **D06-090** Keys are not taken from jwk, jku, x5u or x5c in the token header, kid is validated before lookup, and keys come from preconfigured sources.  
  Tech: node,express,nest,ts,web. Method: flow + pattern. Detect: jwt.decode(token, { complete: true }).header.jku or header.jwk; getKey callback fetching a URL from header; header.kid used in file path or SQL query; createRemoteJWKSet with attacker URL  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3)
- **D06-094** Tokens are verified for issuer, audience and the exp, nbf and iss claims are required and set at signing.  
  Tech: node,nest,express,ts,web. Method: pattern. Detect: jwt.verify or jwtVerify options without issuer and audience; passport-jwt, @nestjs/jwt, express-jwt without audience; jwt.sign without iss or aud  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3)
- **D06-095** Token validity time is enforced and expiration is not ignored.  
  Tech: node,express,nest,ts. Method: pattern. Detect: jwt.verify options ignoreExpiration: true or ignoreNotBefore: true; Nest JwtStrategy super({ ignoreExpiration: true })  
  Existing: semgrep jwt-ignore-expiration; keur KEUR-NEST-001. Sources: [2](./sources.md#s2) [31](./sources.md#s31) [47](./sources.md#s47)
- **D06-096** Tokens carry an expiry and a short lifetime set at signing, and access tokens are renewed with a refresh token.  
  Tech: node,nest,web,next. Method: pattern + review. Detect: jwt.sign without expiresIn or exp; expiresIn '365d'; JwtModule.register without signOptions.expiresIn; SignJWT without setExpirationTime  
  Existing: keur BE-SEC-020 (long expiry only, not missing); keur BE-SEC-020 (long expiry only). Sources: [1](./sources.md#s1) [9](./sources.md#s9) [47](./sources.md#s47)
- **D06-097** Stateless JWT sessions have a revocation path for logout, password change and privilege change.  
  Tech: node,nest,express,ts. Method: review + pattern + config. Detect: logout that only deletes the client-side token; no jti denylist or token version check; no session store behind the JWT  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [4](./sources.md#s4)
- **D06-102** Access and refresh tokens are kept on the server and not stored in JS-readable browser storage; tokens reach the browser in HttpOnly cookies.  
  Tech: react,next,web,js,ts. Method: review + pattern. Detect: localStorage or sessionStorage setItem of access_token, refresh_token, id_token or JWT; access token returned in JSON to the SPA; backend for frontend absent  
  Existing: semgrep react-jwt-in-localstorage. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [37](./sources.md#s37)
- **D06-107** ID tokens are validated for signature against the issuer keys, iss, aud, exp and nonce.  
  Tech: node,next,express,ts,web. Method: pattern + review + flow. Detect: jose jwtVerify or jsonwebtoken.verify of id_token without issuer and audience; openid-client callback without nonce check; jwt.decode on id_token  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3)
- **D06-084** The accepted algorithms list does not include none.  
  Tech: node,js,ts. Method: pattern. Detect: jsonwebtoken verify(t, key, { algorithms: [..., 'none'] }); jwt.verify with algorithms containing none  
  Existing: semgrep jwt-none-alg; njsscan node_jwt_none_algorithm. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D06-098** express-jwt is configured with an isRevoked callback so leaked tokens can be revoked.  
  Tech: express,js,node,ts. Method: pattern. Detect: JWT(...) from express-jwt without isRevoked option  
  Existing: semgrep express-jwt-not-revoked; njsscan jwt_not_revoked. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D06-103** A function parameter is not passed whole as the payload of jose JWT.sign, and the payload is reviewed for sensitive data.  
  Tech: node,js,ts. Method: pattern + review. Detect: $JOSE.JWT.sign(param, ...) in a file requiring jose; payload object passed in from callers  
  Existing: semgrep jose-exposed-data; njsscan jwt_exposed_data. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D06-106** The JWT secret is long and random and not a literal or default value.  
  Tech: nest,node,next. Method: pattern + config + review. Detect: JwtModule.register({ secret: '<literal>' }); secret 'secret' or 'changeme'; short JWT_SECRET; signing key under 32 bytes  
  Existing: keur BE-SEC-020-jwt-weaknesses; SEC-016-jwt-weak-secret; keur SEC-016, BE-SEC-020. Sources: [31](./sources.md#s31) [47](./sources.md#s47)
- **D06-110** Resource servers check audience and scope claims of access tokens before authorizing.  
  Tech: node,express,nest,ts,web. Method: pattern + review. Detect: jwt verify without audience option; handlers using sub only with no scope check; access token of provider A accepted by API B  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3)
- **D06-114** A Node authorization server issues single-use short-lived codes bound to client and PKCE verifier, requires PKCE, matches redirect URIs exactly and disables implicit and password grants.  
  Tech: node,ts,web. Method: config + dynamic. Detect: oidc-provider config pkce.required returning false; features and grant types enabling implicit or password; oauth2-server with redirect wildcard  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3)
- **D06-085** jose JWT.verify is not given the unsecured none key.  
  Tech: node,js. Method: pattern. Detect: JWT.verify(token, JWK.None, ...)  
  Existing: semgrep jwt-none-alg. Sources: [37](./sources.md#s37)
- **D06-086** JWT verification is given a real secret or key and never a falsy value that selects none.  
  Tech: js,ts,node,express. Method: pattern. Detect: jwt.verify(token, false); jwt.verify(token, ""); jwt.verify(token, undefined)  
  Existing: codeql js/jwt-missing-verification. Sources: [39](./sources.md#s39)
- **D06-088** jwt-simple decode is not called with the noVerify flag.  
  Tech: node,js. Method: pattern. Detect: $JWT.decode(token, secret, noVerify) where noVerify is true or a literal string  
  Existing: semgrep jwt-simple-noverify. Sources: [37](./sources.md#s37)
- **D06-089** Properties read from a token decoded with jwt-decode are not trusted because decoding does not verify the signature.  
  Tech: react,ts,js. Method: pattern. Detect: import jwt_decode from "jwt-decode"; d = jwt_decode(token); d.role used for decisions  
  Existing: semgrep react-jwt-decoded-property. Sources: [37](./sources.md#s37)
- **D06-091** Keys are selected from the key set of the validated issuer and not from a union of several issuers.  
  Tech: node. Method: review. Detect: multi-tenant verifier merging JWKS of several issuers into one key resolver  
  Existing: none. Sources: [1](./sources.md#s1)
- **D06-092** Verifiers check the typ header or use separate keys and claims per token kind.  
  Tech: node,nest. Method: pattern + review. Detect: jwtVerify without typ option; same secret in JwtModule for access and refresh tokens; id_token accepted as access token  
  Existing: none. Sources: [1](./sources.md#s1)
- **D06-093** The same JWT secret is not shared across audiences, issuers or purposes, and MAC keys are shared only with services allowed to issue tokens.  
  Tech: node. Method: review. Detect: one JWT_SECRET env var used by several services or also for cookie signing; HS256 with the same secret in several microservices  
  Existing: none. Sources: [1](./sources.md#s1)
- **D06-099** A JWT denylist is kept in an external store, not process memory.  
  Tech: node,express. Method: review + config. Detect: express-jwt-blacklist with default in-memory store  
  Existing: none. Sources: [9](./sources.md#s9)
- **D06-100** A JWT denylist is keyed by jti or token id and not by the raw token or its hash, which is malleable.  
  Tech: node. Method: pattern. Detect: redis.set('deny:' + token); createHash('sha256').update(token) as denylist key  
  Existing: none. Sources: [1](./sources.md#s1)
- **D06-101** Tokens are short lived and bound to a nonce or to the sender (DPoP, mTLS) where replay matters.  
  Tech: node. Method: review. Detect: OIDC flow without nonce validation; bearer access tokens with long lifetime and no sender binding  
  Existing: none. Sources: [1](./sources.md#s1)
- **D06-104** A function parameter is not passed whole as the payload of jsonwebtoken sign.  
  Tech: node,js. Method: pattern. Detect: $JWT.sign(param, ...) inside a function taking that parameter  
  Existing: semgrep jwt-exposed-data. Sources: [37](./sources.md#s37)
- **D06-105** Passwords are not placed in a JWT payload.  
  Tech: node,js,ts. Method: pattern. Detect: jose JWT.sign({ password: ... }, ...) directly or through an object  
  Existing: njsscan jwt_exposed_credentials. Sources: [38](./sources.md#s38)
- **D06-108** Users are identified by (iss, sub) and not by mutable claims such as email, and accounts from several identity providers are keyed by issuer plus subject.  
  Tech: node,express,nest,ts. Method: pattern + review. Detect: findOne({ email: profile.email }) after OAuth login; lookup by decoded.email or preferred_username; account linking on email alone  
  Existing: none. Sources: [2](./sources.md#s2)
- **D06-109** Clients that use several authorization servers check the issuer in the response and in discovery metadata.  
  Tech: node,express,ts. Method: pattern. Detect: callback without iss parameter check; discovery metadata issuer not compared  
  Existing: none. Sources: [2](./sources.md#s2)
- **D06-111** The OAuth or OIDC client uses authorization code with PKCE, a random state and nonce checked on return, and exact redirect URIs.  
  Tech: node,express,nest,next,web. Method: flow + config + pattern + review. Detect: passport-openidconnect, openid-client or next-auth config without pkce, state or nonce; authorization URL without code_challenge and state; callback not comparing req.query.state  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-112** The OAuth client checks state on the callback, validates the issuer and stores tokens server side, not in URLs or local storage.  
  Tech: node,express,next,web. Method: flow + pattern. Detect: callback handler reading code without comparing state; tokens in URL fragment or localStorage  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-113** OAuth flows do not use the implicit flow or the password grant, and the client secret stays server side.  
  Tech: node,web,next. Method: config + pattern. Detect: response_type=token or id_token in client config; grant_type=password; client secret in browser code  
  Existing: keur OAUTH-010, OAUTH-011, KEUR-NEXT-001. Sources: [3](./sources.md#s3)
- **D06-115** Refresh tokens rotate on use for public clients and have an absolute lifetime.  
  Tech: node,ts. Method: config + pattern. Detect: refresh handler returning the same refresh token again; rotateRefreshToken disabled; no absolute expiry  
  Existing: none. Sources: [2](./sources.md#s2)
- **D06-116** Consent, state and client authentication cannot be skipped, and token endpoint errors do not reveal client or user existence.  
  Tech: node,web. Method: dynamic + review. Detect: missing consent screen for third-party client; state not echoed back; distinct token endpoint errors  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-117** SAML responses are verified for assertion signature, audience, recipient, time window and replay, and XML signature wrapping is not possible.  
  Tech: node,express,nest,web. Method: pattern + config. Detect: passport-saml, node-saml, samlify options wantAssertionsSigned false; audience unset; no InResponseTo check  
  Existing: none. Sources: [3](./sources.md#s3)

<a id="c27"></a>
## C27 Brute force, rate limiting and user enumeration (CWE-307, OWASP A07)

- **D06-002** Login failures are limited per account as well as per IP, with lockout or progressive delay after a few failures, and failures are logged.  
  Tech: node,express,nest,ts,web. Method: pattern + config + dynamic + review. Detect: per-account and per-IP keys; failed-attempt counter and lockout after about five failures; per user+IP pair limit plus daily IP cap; limiter keyed by IP or user id with shared store; MFA and reset endpoints included  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [4](./sources.md#s4) [6](./sources.md#s6) [9](./sources.md#s9) [13](./sources.md#s13)
- **D06-016** Login, registration, reset and verification answer identically for known and unknown accounts in message, status code and timing.  
  Tech: node,express,nest,ts,web. Method: pattern + dynamic + review + flow. Detect: 'user not found' vs 'invalid password'; 'email already registered'; 404 vs 401; response time difference  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [5](./sources.md#s5) [7](./sources.md#s7)
- **D06-001** Login, password reset, account recovery and verification endpoints are rate limited, not only the login page.  
  Tech: node,express,nest,fastify,ts. Method: pattern + config + dependency. Detect: routes /login /auth /token /reset /forgot /verify without express-rate-limit or rate-limiter-flexible middleware; login registered with app.get; credentials in query string  
  Existing: keur C27 rules (4). Sources: [1](./sources.md#s1) [2](./sources.md#s2) [5](./sources.md#s5) [7](./sources.md#s7) [21e](./sources.md#s21e)
- **D06-005** Expensive or sensitive routes have a rate limiter in front, and the application has rate limiting at all.  
  Tech: node,express,nest,fastify,js,ts. Method: pattern + config. Detect: absence of express-rate-limit, rate-limiter-flexible, @nestjs/throttler, @fastify/rate-limit; handlers doing file access, command or database work without limiter  
  Existing: njsscan rate_limit_control (missing_controls.yaml); codeql js/missing-rate-limiting. Sources: [2](./sources.md#s2) [12](./sources.md#s12) [38](./sources.md#s38) [39](./sources.md#s39)
- **D06-037** Password reset and verification tokens are random, single use, short lived, stored hashed and not derived from the user name, and reset does not bypass MFA.  
  Tech: node,express,ts,nest,js. Method: review + pattern. Detect: reset token without usedAt or expiresAt; md5(login) token; Math.random or uuid v1 token; plaintext token storage; token sent to registered address  
  Existing: none. Sources: [2](./sources.md#s2) [7](./sources.md#s7) [31](./sources.md#s31) [45](./sources.md#s45)
- **D06-014** Behind a reverse proxy trust proxy is configured, otherwise all clients share the proxy address as the limiter key.  
  Tech: express,nest. Method: review + flow + config + pattern. Detect: express-rate-limit or throttler keyed by req.ip with trust proxy unset; NestFactory.create without app.set('trust proxy', n)  
  Existing: keur KEUR-NEST-001-insecure-server-config (partial). Sources: [21d](./sources.md#s21d) [21e](./sources.md#s21e) [31](./sources.md#s31)
- **D06-015** Client IP for rate limits, allowlists and session binding comes from trusted proxy data and not from a raw forwarded header.  
  Tech: express,nest,cloudflare,node,fastify,ts. Method: config + pattern. Detect: req.headers['x-forwarded-for'] split used as key or allowlist; rateLimit keyGenerator reading X-Forwarded-For; CF-Connecting-IP behind Cloudflare; req.ip with trust proxy n  
  Existing: semgrep express-rate-limit none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [8](./sources.md#s8)
- **D06-033** Privileged accounts can enroll and are required to use MFA, enforced on the server.  
  Tech: node,web,express,nest. Method: review. Detect: admin login handlers with no second-factor step; no TOTP or WebAuthn library (otplib, speakeasy, @simplewebauthn/server) or IdP MFA claim check  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [4](./sources.md#s4)
- **D06-035** Security questions, password hints and knowledge-based answers are not used for authentication or recovery.  
  Tech: node,web,express,ts. Method: pattern. Detect: schema fields or routes named securityQuestion, secretAnswer, passwordHint, mothersMaidenName  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [4](./sources.md#s4)
- **D06-003** Account lockout cannot be abused to lock out other users and cannot be bypassed by IP header, username case or parallel requests.  
  Tech: node,express,nest,web. Method: review + flow. Detect: permanent locked flag set by failed-attempt counter; lockout keyed only on username without unlock or backoff; limiter key from X-Forwarded-For without trust proxy; case variants of username  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D06-006** The rate limiter uses a shared store when several instances run, and other state is not kept in process memory.  
  Tech: node,express. Method: review. Detect: rateLimit() without store option on multiple instances; in-memory rate limiter or MemoryStore with cluster  
  Existing: none. Sources: [1](./sources.md#s1) [21b](./sources.md#s21b)
- **D06-007** Nest ThrottlerModule must be registered and ThrottlerGuard bound globally, otherwise no rate limit applies.  
  Tech: nest. Method: pattern. Detect: no ThrottlerModule.forRoot() or forRootAsync(); no APP_GUARD with ThrottlerGuard  
  Existing: keur KEUR-NEST-003-module-no-rate-limit; KEUR-NEST-004-nestjs-auth-no-throttler; keur KEUR-NEST-003, SEC-036. Sources: [31](./sources.md#s31) [47](./sources.md#s47)
- **D06-009** Sensitive Nest routes carry a tighter Throttle than the global default.  
  Tech: nest. Method: pattern + review + flow. Detect: @Post('login'\|'signin'\|'token'\|'reset') handler without @Throttle({ default: { limit, ttl } })  
  Existing: keur KEUR-NEST-004; eslint-plugin-nestjs-security require-throttler. Sources: [31](./sources.md#s31) [47](./sources.md#s47)
- **D06-013** Trust proxy is a hop count or explicit address list, never true, so a client cannot spoof X-Forwarded-For.  
  Tech: node,express,nest. Method: pattern. Detect: app.set('trust proxy', true); Fastify trustProxy: true; Nest app.set('trust proxy', true) on a public app  
  Existing: none. Sources: [1](./sources.md#s1) [31](./sources.md#s31)
- **D06-017** Login failures return one generic message and do not tell whether the user name or the password was wrong.  
  Tech: node,express,js. Method: pattern + review + dynamic. Detect: handleLoginRequest or login route returning different errors for unknown user and wrong password  
  Existing: none. Sources: [6](./sources.md#s6) [9](./sources.md#s9)
- **D06-024** Sensitive business flows have per-user and per-IP limits and anti-automation controls.  
  Tech: node,express,nest,ts. Method: pattern + config + review. Detect: sign-up, order, coupon, invite, booking, comment, referral and email-send handlers without limiter, captcha (hCaptcha, Turnstile) or quota  
  Existing: none. Sources: [4](./sources.md#s4) [5](./sources.md#s5)
- **D06-032** One-time codes and TOTP windows have a short lifetime, are single use and bound to the user and session; backup codes are stored hashed.  
  Tech: node,ts,express,nest,web. Method: pattern + dynamic. Detect: otplib or speakeasy window option greater than 1; otp expiry constants over 10 minutes; reusable codes; plaintext backup codes  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3)
- **D06-036** Where security questions exist, the questions are not guessable or publicly findable.  
  Tech: web,node. Method: review. Detect: question seed list with pet name, mother's maiden name, birth date; recovery flow offering such questions  
  Existing: none. Sources: [3](./sources.md#s3) [8](./sources.md#s8)
- **D06-043** Authentication logic is not custom built, and session handling uses a maintained library, when a vetted library or identity provider exists.  
  Tech: node,express,nest,ts. Method: review. Detect: hand-written login, token issuing, Map-based session objects or home-made cookie signing  
  Existing: none. Sources: [1](./sources.md#s1) [5](./sources.md#s5)
- **D06-004** Password reset route has its own strict rate limit.  
  Tech: node,express. Method: config + review. Detect: app.use('/rest/user/reset-password', rateLimit({ max: 100 })) with a limit that is too loose for reset  
  Existing: none. Sources: [8](./sources.md#s8)
- **D06-008** SkipThrottle is not applied to login, password reset, token or other sensitive Nest endpoints.  
  Tech: nest. Method: pattern. Detect: @SkipThrottle() on controller or handler of login, reset, token routes  
  Existing: none. Sources: [31](./sources.md#s31)
- **D06-010** Nest ThrottlerModule uses shared storage when deployed on multiple instances.  
  Tech: nest. Method: review. Detect: ThrottlerModule.forRoot without storage option in a multi-replica deployment  
  Existing: none. Sources: [31](./sources.md#s31)
- **D06-011** ThrottlerGuard is adapted for WebSocket and GraphQL contexts so those entry points are limited.  
  Tech: nest. Method: review. Detect: @WebSocketGateway or @Resolver handlers with the global ThrottlerGuard and no getRequestResponse override  
  Existing: none. Sources: [31](./sources.md#s31)
- **D06-012** The throttler tracker groups IPv6 clients by subnet so one client cannot rotate addresses to avoid the limit.  
  Tech: nest. Method: config. Detect: ThrottlerModule options without ipv6SubnetPrefix; custom getTracker keyed on the full IPv6 address  
  Existing: none. Sources: [31](./sources.md#s31)
- **D06-018** Password reset and magic link endpoints answer the same whether or not the account exists, in similar time.  
  Tech: nest. Method: flow + dynamic. Detect: reset handler returning 404 or a different message for unknown email; response time difference  
  Existing: none. Sources: [31](./sources.md#s31)
- **D06-019** The login path does hash work even when the user does not exist, to avoid a timing difference.  
  Tech: node. Method: pattern + dynamic. Detect: early return after findOne(email) returns null, before bcrypt.compare  
  Existing: none. Sources: [1](./sources.md#s1)
- **D06-020** User identifiers are not guessable or sequential, and lookup endpoints do not allow harvesting usernames.  
  Tech: express,nest,web. Method: review + dynamic. Detect: sequential integer ids in /users/:id; public profile or username lookup answering differently for existing names  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-021** Tenant identifiers cannot be enumerated or used in URLs, tokens or errors to reveal other tenants.  
  Tech: node,web. Method: dynamic + review. Detect: tenant slug lookup answering differently for existing and unknown tenants; tenant ids in error messages  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-022** Error responses are the same for different internal causes where the difference helps an attacker.  
  Tech: web. Method: dynamic. Detect: different status or message for 403 vs 404 on another user's resource; SQL error vs validation error  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-023** Registration is protected from automated mass sign-up and from reuse of one identity under case or Unicode variants.  
  Tech: express,nest,web. Method: pattern + dynamic. Detect: register route without rate limiter or captcha; email or username compared without case and Unicode normalisation  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-025** Functions that may run only a limited number of times are limited by a server-side counter.  
  Tech: express,nest,web. Method: flow + dynamic. Detect: redeem, vote, claim, trial or invite handlers without a used counter or per-user limit  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-026** Calls to paid third-party services (SMS, email, AI APIs) are capped per user and per period.  
  Tech: node,ts. Method: pattern + review. Detect: send SMS, email or OpenAI handlers without per-user quota or rate limit  
  Existing: none. Sources: [5](./sources.md#s5)
- **D06-027** Automation signals such as headless browsers, Tor and datacenter IPs are handled for sensitive flows.  
  Tech: node,express,ts. Method: config + external. Detect: Cloudflare Bot Management or WAF rules on checkout, signup and login  
  Existing: none. Sources: [5](./sources.md#s5)
- **D06-028** Expensive or abuse-prone Next.js Server Actions are rate limited.  
  Tech: next,ts. Method: review. Detect: server action calling a mailer, SMS or auth function (signup, password reset) without rate limit  
  Existing: none. Sources: [28](./sources.md#s28)
- **D06-029** API authentication endpoints have rate limits, strong credentials and no weak or default keys.  
  Tech: express,nest,fastify,web. Method: pattern + dynamic. Detect: token, login, API key and refresh routes with no limiter; short or sequential API keys  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-030** API keys are required on public endpoints, rate limited with 429, revocable and not the only protection for high-value routes.  
  Tech: node,express,nest. Method: review. Detect: API key middleware comparing with === to a single static env value; no per-key limits or revocation  
  Existing: none. Sources: [1](./sources.md#s1)
- **D06-031** Code-based out-of-band verification endpoints are rate limited against code guessing.  
  Tech: node,express,nest,ts. Method: pattern + config. Detect: /verify /otp /2fa /confirm routes without per-user attempt counter  
  Existing: none. Sources: [2](./sources.md#s2)
- **D06-034** The second factor is enforced on the server after the first step; the session is not fully authenticated until MFA passes.  
  Tech: express,nest,web. Method: flow + dynamic. Detect: session or JWT issued after password check without mfaPending state; MFA step skippable by calling later routes directly  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-038** Password change requires the current password, and a reset does not log the user in automatically.  
  Tech: express,nest,web. Method: flow + review. Detect: change-password handler without oldPassword check; reset endpoint returning a session  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-039** No periodic forced password expiry is implemented.  
  Tech: node,express,ts. Method: pattern + review. Detect: passwordChangedAt or passwordExpiresAt compared with Date.now() to force change  
  Existing: none. Sources: [2](./sources.md#s2)
- **D06-040** WebAuthn registration looks up an existing credential by credentialID only, so another user cannot overwrite it.  
  Tech: node,express,ts. Method: pattern + review. Detect: PasskeyModel.findOne({ where: { credentialID, UserId } }) scoped by user instead of by credentialID  
  Existing: none. Sources: [8](./sources.md#s8)
- **D06-041** A WebAuthn assertion is accepted only when verification.verified is true, before a session is created.  
  Tech: node,express,ts. Method: pattern. Detect: verifyAuthenticationResponse result not checked for .verified  
  Existing: none. Sources: [8](./sources.md#s8)
- **D06-042** WebAuthn verification requires user verification and does not set requireUserVerification false for login.  
  Tech: node,ts. Method: pattern. Detect: verifyRegistrationResponse or verifyAuthenticationResponse with requireUserVerification: false  
  Existing: none. Sources: [8](./sources.md#s8)
- **D06-044** Weak or unprotected authentication flows are absent: unsigned tokens, tokens in URL, missing expiry, weak passwords accepted.  
  Tech: node,express,nest,ts. Method: pattern. Detect: jwt.verify without algorithms; algorithm none accepted; token in query string; no expiry; weak password policy  
  Existing: semgrep jwt rules. Sources: [5](./sources.md#s5)
- **D06-045** Authentication state is not held in client-controlled values such as a plain cookie, hidden field or header.  
  Tech: express,web. Method: pattern + dynamic. Detect: cookies loggedIn=true, isAdmin=1, role=admin, userId used as auth state  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-046** Remember-me tokens are random, stored hashed server side, expire and are revoked on logout; no password is stored in a cookie.  
  Tech: express,web. Method: pattern + review. Detect: cookie holding base64 or encrypted password, or username plus static value; remember-me token stored in clear  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-047** APIs reject missing, expired, malformed and unsigned tokens uniformly and accept auth only from the expected place.  
  Tech: node,express,nest,web. Method: dynamic + pattern. Detect: no Authorization header accepted as anonymous on protected route; auth accepted from query or alternative header  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-048** Inbound webhook routes verify the sender with a signature or shared secret over the raw body, a constant-time comparison and a timestamp window.  
  Tech: node,express,nest,next,web. Method: flow + pattern. Detect: webhook handlers (stripe, github, slack, twilio) without HMAC check; JSON-parsed body used for signature; === comparison  
  Existing: none. Sources: [3](./sources.md#s3)
- **D06-049** Role and permission changes take effect immediately, not only when a long-lived JWT expires.  
  Tech: node,express,nest,ts. Method: review. Detect: roles read from JWT claims with long exp and no database lookup  
  Existing: none. Sources: [2](./sources.md#s2)
- **D06-050** Session tokens are verified by the backend and generated per session, not static shared API keys.  
  Tech: node,express,nest,ts. Method: review + pattern. Detect: Authorization compared to a single process.env.API_KEY as user session  
  Existing: none. Sources: [2](./sources.md#s2)
