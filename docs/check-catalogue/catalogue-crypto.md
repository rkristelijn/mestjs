# Check catalogue: crypto

[Index](./catalogue.md). Sources: [sources.md](./sources.md).

<a id="c28"></a>
## C28 Weak password storage (CWE-916, OWASP A02)

- **D07-005** Passwords are stored with a slow salted password hash (argon2id, scrypt, bcrypt, PBKDF2) with a tuned work factor, not a fast digest, plain text or reversible encryption.  
  Tech: node,ts,js,web,nest,next. Method: pattern + flow. Detect: createHash('md5'\|'sha1'\|'sha256'\|'sha512').update(password); createCipheriv on a password; plaintext password column; bcrypt rounds below 10 or 12; pbkdf2 low iterations  
  Existing: semgrep weak-password-hash; semgrep weak-password-hash rules; keur SEC-038-weak-crypto-algorithms (partial); codeql js/insufficient-password-hash. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [7](./sources.md#s7) [9](./sources.md#s9) [13](./sources.md#s13) [28](./sources.md#s28) [31](./sources.md#s31) [39](./sources.md#s39)
- **D07-001** Password policy follows current guidance: a real minimum length, a maximum of at least 64 characters, and no forced composition rules.  
  Tech: node,express,nest,ts,web,js. Method: pattern + review. Detect: @MinLength below 8; @MaxLength under 64; zod/Joi/IsLength .min() small or .max() under 64; regex requiring upper, digit, symbol; length-only regex such as /^.{1,20}$/; no forced rotation  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [6](./sources.md#s6)
- **D07-007** Passwords are not stored or compared as plain text.  
  Tech: node,express,js,nest. Method: pattern + flow + review. Detect: var user = {password: password} inserted raw; user.password === password in validateUser or local strategy; Mongo query matching password by equality; users array with literal passwords; no bcrypt/argon2 import  
  Existing: keur none; semgrep plaintext-password rules (partial); keur KEUR-NEST-001. Sources: [6](./sources.md#s6) [31](./sources.md#s31) [44](./sources.md#s44) [47](./sources.md#s47)
- **D07-002** New and changed passwords are checked against a breached or common password list.  
  Tech: node,web,express,nest,ts. Method: review + pattern. Detect: registration, reset and change-password handlers without Pwned Passwords k-anonymity range API, zxcvbn(-ts) or a top-N list; setter with min length ten plus top-one-million check  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [8](./sources.md#s8)
- **D07-003** Passwords are not trimmed, truncated, case-folded or restricted to ASCII before hashing or comparing.  
  Tech: node,express,nest,ts. Method: pattern. Detect: password.trim(); toLowerCase(); slice(0,n); substring(0,n); /^[\x20-\x7e]+$/; Buffer.from(password,'ascii'\|'latin1')  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2)
- **D07-004** Passwords longer than the bcrypt 72-byte limit are rejected or handled explicitly, not silently truncated.  
  Tech: node,nest. Method: review + pattern. Detect: bcrypt.hash on unvalidated input; DTO password without @MaxLength(72); prehash handling  
  Existing: none. Sources: [1](./sources.md#s1) [31](./sources.md#s31)
- **D07-006** MD5 is not used to hash passwords.  
  Tech: node,js,ts. Method: pattern + flow. Detect: crypto.createHash("md5") result flowing to a function whose name contains password; security.hash = createHash('md5').update(data).digest('hex')  
  Existing: semgrep md5-used-as-password; ESLint none; semgrep md5-password rules. Sources: [8](./sources.md#s8) [37](./sources.md#s37)
- **D07-008** Argon2 uses the argon2id type with adequate memory, passes and parallelism (npm argon2 package).  
  Tech: node,js. Method: pattern + config + flow. Detect: argon2.hash(pw, {type: argon2.argon2i\|argon2d}); memoryCost below 19456 KiB; timeCost below 2; parallelism not 1; default type  
  Existing: semgrep unsafe-argon2-config. Sources: [1](./sources.md#s1) [37](./sources.md#s37)
- **D07-010** scrypt uses OWASP-level cost parameters and a random salt of at least 16 bytes.  
  Tech: node,js,ts. Method: pattern. Detect: crypto.scrypt / scryptSync with N below 2^17 or default N=16384; r not 8; p not 1; missing maxmem; short or constant salt  
  Existing: none. Sources: [1](./sources.md#s1) [42](./sources.md#s42)
- **D07-011** bcrypt and bcryptjs use cost 10 or higher and a generated salt.  
  Tech: node,js,ts. Method: pattern + config. Detect: bcrypt.hash(pw, 4..9); genSalt(rounds below 10); saltRounds constant below 10; bcryptjs.hashSync(pw, 8); string-literal salt  
  Existing: none. Sources: [1](./sources.md#s1) [42](./sources.md#s42)
- **D07-012** PBKDF2 uses enough iterations and a random salt of at least 16 bytes, and not SHA-1 for new data.  
  Tech: node,js,ts. Method: pattern. Detect: crypto.pbkdf2 / pbkdf2Sync iterations below 600000 (sha256), 210000-220000 (sha512), 1300000 (sha1); sha1 digest; salt under 16 bytes  
  Existing: none. Sources: [1](./sources.md#s1) [42](./sources.md#s42)
- **D07-013** A pre-hash before bcrypt uses an HMAC with a secret pepper and encoded output, not a bare fast digest.  
  Tech: node,js,ts. Method: pattern + flow. Detect: bcrypt.hash(createHash('sha256').update(pw).digest(), ...); .digest('hex') feeding bcrypt/bcryptjs hash or hashSync; correct form is HMAC with secret key and base64  
  Existing: none. Sources: [1](./sources.md#s1) [42](./sources.md#s42)
- **D07-009** Core crypto argon2 and argon2Sync use argon2id or argon2i with enough passes, memory and a random nonce.  
  Tech: node,js,ts. Method: pattern. Detect: crypto.argon2 / argon2Sync with algorithm argon2d; memory and passes below OWASP combinations; short or constant nonce  
  Existing: none. Sources: [42](./sources.md#s42)
- **D07-014** Each password gets its own random salt from a CSPRNG, never a constant, username or Math.random value.  
  Tech: node. Method: pattern + flow. Detect: constant salt string passed to scrypt, pbkdf2 or createHash; salt = username, email or id; salt from Math.random  
  Existing: none. Sources: [1](./sources.md#s1)
- **D07-015** Login re-hashes the password when the stored hash uses old parameters or a legacy algorithm.  
  Tech: node,nest. Method: review. Detect: verify with no bcrypt.getRounds or argon2.needsRehash check; legacy md5/sha1 hashes accepted with no migration  
  Existing: none. Sources: [1](./sources.md#s1)
- **D07-016** Recovery codes, backup codes and other short lookup secrets are stored hashed.  
  Tech: node,ts. Method: pattern + review. Detect: recoveryCodes / backupCodes / otp column stored as plaintext string; compared with === instead of hash  
  Existing: none. Sources: [2](./sources.md#s2)

<a id="c29"></a>
## C29 Insecure randomness (CWE-338, OWASP A02)

- **D07-017** Security values (tokens, keys, ids, salts, IVs, passwords) come from a CSPRNG and not from Math.random or other predictable sources.  
  Tech: node,ts,js,react,web. Method: pattern + flow + lint + lint (typed). Detect: Math.random() in token, filename, id, secret, nonce, otp, salt or key generation; Date.now as source; crypto.pseudoRandomBytes; fix crypto.randomBytes, randomInt, randomUUID, getRandomValues  
  Existing: keur C29 rules (4); ESLint security/detect-pseudoRandomBytes; semgrep rules exist (not verified); ESLint sonarjs/pseudo-random; keur rule on Math.random; ESLint sonarjs/pseudo-random; ESLint security/detect-pseudoRandomBytes; semgrep insecure-random; keur rule; keur SEC-022, BE-SEC-033; ESLint sonarjs/pseudo-random; njsscan node_insecure_random_generator; sdl/no-insecure-random; eslint sdl/no-insecure-random; security/detect-pseudoRandomBytes; njsscan node_insecure_random_generator; eslint security/detect-pseudoRandomBytes; codeql js/insecure-randomness; security/detect-pseudoRandomBytes. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [7](./sources.md#s7) [9](./sources.md#s9) [38](./sources.md#s38) [39](./sources.md#s39) [42](./sources.md#s42) [43](./sources.md#s43) [47](./sources.md#s47)
- **D07-018** crypto.pseudoRandomBytes is not used because its output is not cryptographically strong.  
  Tech: node,js,ts. Method: pattern + lint. Detect: any reference or MemberExpression with property pseudoRandomBytes; fix crypto.randomBytes  
  Existing: semgrep detect-pseudoRandomBytes; eslint security/detect-pseudoRandomBytes. Sources: [37](./sources.md#s37) [40](./sources.md#s40)
- **D07-020** Custom session ids come from a CSPRNG with at least 128 bits, not from Math.random, Date.now, counters or user data.  
  Tech: node,express,nest,next,web. Method: pattern + flow + dynamic. Detect: express-session genid built from Math.random(), Date.now(), uuid v1, counter, hash of user id  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D07-021** CSP nonces are random per request from a CSPRNG and not hardcoded or built from Math.random, Date.now or uuid.  
  Tech: node,express,next. Method: pattern. Detect: nonce = Math.random(); uuid.v4() nonce; 'nonce-<literal>'; fix crypto.randomBytes(16).toString('base64') or randomUUID  
  Existing: keur BE-SEC-033. Sources: [1](./sources.md#s1) [47](./sources.md#s47)
- **D07-022** Initial passwords, activation codes, OTPs, email verification and password reset tokens come from a CSPRNG, expire, are single use and are stored hashed.  
  Tech: node,ts,js,express,nest,web. Method: pattern + flow + review. Detect: Math.random(), Date.now(), uuid v1, sequential ids, nanoid non-secure, base64 of email or hash of userId as token; no expiry field; plaintext token storage  
  Existing: ESLint no-math-random plugins; keur SEC rules on Math.random. Sources: [2](./sources.md#s2) [3](./sources.md#s3)
- **D07-019** Secret tokens do not use UUID v1; only v4 from a CSPRNG.  
  Tech: node. Method: pattern. Detect: uuid.v1() or uuidv1() for reset tokens, API keys, session ids, invite links  
  Existing: none. Sources: [1](./sources.md#s1)
- **D07-023** WebAuthn challenges are random, single use and server stored, and origin, rpId, counter and user verification are checked.  
  Tech: node,web. Method: flow + config. Detect: @simplewebauthn/server verify with expectedOrigin or expectedRPID missing or wildcard; requireUserVerification false; client-chosen challenge  
  Existing: none. Sources: [3](./sources.md#s3)
- **D07-024** Random values are not reduced with modulo or scaling, which skews the distribution; use randomInt.  
  Tech: js,ts,node. Method: pattern. Detect: crypto.randomBytes(1)[0] % 10; randomBytes(4).readUInt32BE() % n; fix crypto.randomInt  
  Existing: codeql js/biased-cryptographic-random. Sources: [39](./sources.md#s39)

<a id="c30"></a>
## C30 Weak cryptographic algorithm or mode (CWE-327, OWASP A02)

- **D07-030** IVs and nonces are random per message and never empty, constant or reused with the same key.  
  Tech: node,ts,js. Method: pattern + flow. Detect: createCipheriv(alg, key, Buffer.alloc(16)); literal or empty-string IV; module-level const iv; IV derived from key; hardcoded cryptoKey in source  
  Existing: njsscan node_aes_noiv; ESLint none; semgrep node-crypto rules. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [4](./sources.md#s4) [6](./sources.md#s6) [38](./sources.md#s38)
- **D07-025** MD5 and SHA-1 (and similar weak digests) are not used for security purposes.  
  Tech: node,ts,js. Method: pattern. Detect: createHash('md5'\|'sha1'\|'md4'\|'md2'\|'ripemd160'); createHmac('md5'); createSign('RSA-SHA1'); md5() and sha1() packages; etag libraries  
  Existing: ESLint security plugins; semgrep insecure-hash; njsscan node_md5; njsscan node_sha1; njsscan node_md5, node_sha1. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [38](./sources.md#s38) [42](./sources.md#s42)
- **D07-026** Broken or old algorithms and short keys are not used: DES, 3DES, RC4, Blowfish, MD5, SHA-1, ECB, PKCS#1 v1.5, RSA below 2048.  
  Tech: node,ts,js,web. Method: pattern + flow. Detect: createHash('md5'\|'sha1'); createCipher('des', ...); createCipheriv('des'\|'des-ede3'\|'rc4'\|'bf'\|'aes-*-ecb'); modulusLength below 2048; RSA_PKCS1_PADDING  
  Existing: ESLint security plugins; semgrep node crypto rules; codeql js/weak-cryptographic-algorithm; njsscan node_weak_crypto. Sources: [3](./sources.md#s3) [4](./sources.md#s4) [38](./sources.md#s38) [39](./sources.md#s39)
- **D07-027** Symmetric encryption uses an authenticated mode (AES-GCM, CCM, ChaCha20-Poly1305), never ECB, and CBC or CTR only with a separate MAC.  
  Tech: node,ts,js,nest. Method: pattern. Detect: createCipheriv('aes-*-ecb'\|'aes-*-cbc'\|'aes-*-ctr') without createHmac over ciphertext; aes with key under 128 bits; regex /^aes-[0-9]+-ecb$/i  
  Existing: semgrep node crypto rules; keur SEC-038-weak-crypto-algorithms; njsscan node_aes_ecb. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [31](./sources.md#s31) [38](./sources.md#s38)
- **D07-034** Generated keys meet minimum strength: RSA at least 2048 bits, AES at least 128, EC P-256 or better, no deprecated DH groups.  
  Tech: node,ts,js. Method: pattern + config. Detect: generateKeyPair('rsa'\|'rsa-pss', {modulusLength: 512\|1024}); createDiffieHellman(512\|1024); secp192; node-forge or node-rsa short key size; short key given to cipher  
  Existing: codeql js/insufficient-key-size. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [39](./sources.md#s39)
- **D07-038** Home-made cryptography is not used; vetted libraries and node:crypto are used instead of custom or abandoned primitives.  
  Tech: node,ts,js. Method: review + pattern + dependency. Detect: XOR loops over buffers with a key; charCode shifting; base64 as encryption; custom hash loops; custom token signing without HMAC; crypto-js (unmaintained)  
  Existing: ESLint none; semgrep weak-crypto rules. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [7](./sources.md#s7)
- **D07-032** GCM decryption sets an explicit auth tag length so truncated tags are not accepted.  
  Tech: node,js. Method: pattern. Detect: createDecipheriv('<alg>-gcm', key, iv) with three arguments and no authTagLength; authTagLength under 16; setAuthTag on short buffer  
  Existing: semgrep gcm-no-tag-length. Sources: [1](./sources.md#s1) [37](./sources.md#s37)
- **D07-035** Passwords or other low-entropy values are not used directly as encryption keys; keys come from a random source or a proper KDF.  
  Tech: node,ts,js. Method: pattern + flow. Detect: createCipheriv(alg, password, iv); key = Buffer.from('some string'); md5/sha digest of a word as key; EVP_BytesToKey pattern; createCipher  
  Existing: keur SEC-038, SEC-022 (md5 misses on literal blanking). Sources: [1](./sources.md#s1) [4](./sources.md#s4)
- **D07-041** TLS servers allow only TLS 1.2 and 1.3 with strong cipher suites and no SSLv3, TLS 1.0 or 1.1.  
  Tech: node,express,fastify,nest,web,docker. Method: config + pattern + dynamic. Detect: https.createServer / tls.createServer minVersion below 'TLSv1.2'; secureProtocol: 'TLSv1_method'; weak ciphers; testssl.sh, sslyze, nmap ssl-enum-ciphers  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3)
- **D07-043** Sequelize database TLS does not allow TLS 1.0 or 1.1 as the minimum version.  
  Tech: node,js,ts. Method: pattern. Detect: dialectOptions.ssl.minVersion 'TLSv1' or 'TLSv1.1' for mariadb, mysql, postgres  
  Existing: njsscan sequelize_weak_tls; semgrep sequelize-weak-tls-version. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D07-044** Next.js Server Actions encryption key is set explicitly (base64 AES 16, 24 or 32 bytes, from a secret) when several instances or builds serve one app.  
  Tech: next,docker,ci. Method: config + review + process. Detect: NEXT_SERVER_ACTIONS_ENCRYPTION_KEY missing in deployment config or committed; set from secret store in CI build env  
  Existing: none. Sources: [28](./sources.md#s28) [47](./sources.md#s47)
- **D07-028** Encrypted values sent to the client use authenticated encryption and decryption errors do not reveal padding validity.  
  Tech: node,web. Method: pattern + dynamic. Detect: createCipheriv aes-128-cbc / aes-256-cbc without HMAC on cookies or tokens; distinct padding error responses  
  Existing: none. Sources: [3](./sources.md#s3)
- **D07-029** The deprecated createCipher and createDecipher are not used because they derive a fixed IV from the password.  
  Tech: node,js. Method: pattern. Detect: crypto.createCipher(...); crypto.createDecipher(...); replace with createCipheriv / createDecipheriv  
  Existing: semgrep create-de-cipher-no-iv. Sources: [37](./sources.md#s37)
- **D07-031** Authenticated decipher calls final so the GCM, CCM, OCB or ChaCha20-Poly1305 tag is checked.  
  Tech: node,js. Method: pattern. Detect: d = createDecipheriv('<alg>-gcm\|-ccm\|-ocb\|chacha20-poly1305', ...); d.update(...) without d.final(); setAuthTag missing before final  
  Existing: semgrep aead-no-final. Sources: [37](./sources.md#s37)
- **D07-033** RSA encryption uses OAEP padding, not PKCS#1 v1.5.  
  Tech: node. Method: pattern. Detect: publicEncrypt / privateDecrypt with padding crypto.constants.RSA_PKCS1_PADDING or no padding option on older Node  
  Existing: none. Sources: [1](./sources.md#s1)
- **D07-036** JWT signature algorithm is reviewed against current guidance (PS or ES384 preferred, RS256 and ES256 on a migration plan, HS256 only with long keys).  
  Tech: node. Method: pattern. Detect: jwt.sign options algorithm 'RS256'\|'ES256'\|'HS256'; setProtectedHeader({alg: 'RS256'})  
  Existing: none. Sources: [1](./sources.md#s1)
- **D07-037** Encrypted JWTs use an allowlisted alg and enc pair, are not compressed, and the header does not pick the algorithm.  
  Tech: node. Method: pattern. Detect: jose compactDecrypt / jwtDecrypt without keyManagementAlgorithms and contentEncryptionAlgorithms; zip: 'DEF'  
  Existing: none. Sources: [1](./sources.md#s1)
- **D07-039** Data records carry a key id or version so keys can rotate and old data can be decrypted or re-encrypted.  
  Tech: node,process. Method: review. Detect: encrypt helper writing ciphertext without kid or version prefix; single global key constant  
  Existing: none. Sources: [1](./sources.md#s1)
- **D07-040** Coupon codes and similar tokens are not derivable from a known scheme; use a keyed MAC or random values.  
  Tech: node,js. Method: review + pattern. Detect: code derived from campaign and discount with reversible encoding; md5 or sha1 digest of known inputs  
  Existing: ESLint none; semgrep weak-hash rules. Sources: [8](./sources.md#s8)
- **D07-042** Server TLS configuration has no known protocol weaknesses and offers forward secrecy.  
  Tech: web. Method: dynamic. Detect: scanner findings for renegotiation, compression (CRIME), static RSA key exchange only, weak DH parameters  
  Existing: none. Sources: [3](./sources.md#s3)
- **D07-045** Nx Cloud end-to-end encryption is enabled so cache artifacts are not stored in plaintext.  
  Tech: node,ci. Method: config + external. Detect: NX_CLOUD_ENCRYPTION_KEY secret absent from CI variables while remote cache is on  
  Existing: none. Sources: [47](./sources.md#s47)

<a id="c31"></a>
## C31 Timing attack on secret comparison (CWE-208, OWASP A02)

- **D07-046** Secrets, tokens, MACs, signatures and password hashes are compared in constant time, not with == or ===.  
  Tech: node,ts,js,web,express. Method: pattern + flow + lint. Detect: ===, ==, !=, !== between computed HMAC, token, API key, signature, password or hash and request input; user.password === password; fix crypto.timingSafeEqual or library verify function  
  Existing: semgrep timing-attack rules; njsscan node_timing_attack; eslint security/detect-possible-timing-attacks; eslint security/detect-possible-timing-attacks. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [5](./sources.md#s5) [9](./sources.md#s9) [10](./sources.md#s10) [38](./sources.md#s38) [40](./sources.md#s40)
- **D07-047** Login and secret lookups take equal time whether or not the user or secret exists.  
  Tech: nest,node,web. Method: flow + review + dynamic. Detect: login service returning early when findByEmail yields null before any hash compare; measured timing difference between valid and invalid user, token or code  
  Existing: none. Sources: [3](./sources.md#s3) [31](./sources.md#s31)
- **D07-048** Security logic does not rely on Date.now or performance.now advancing within one Worker execution, and secret comparison is constant time.  
  Tech: cloudflare,ts,js. Method: pattern + review. Detect: Date.now() deltas for rate limiting or token age in a loop; timing a comparison in Workers  
  Existing: none. Sources: [30](./sources.md#s30)

<a id="c42"></a>
## C42 TLS certificate verification disabled (CWE-295, OWASP A02)

- **D07-049** TLS clients (https, tls, axios, got, node-fetch, ws, db and cache clients) do not disable certificate verification.  
  Tech: node,ts,js,docker,ci,web. Method: pattern + config + dynamic. Detect: rejectUnauthorized: false in https.Agent, tls.connect, pg ssl, ioredis, vault client; ssl: {rejectUnauthorized: false}; trust-all CA  
  Existing: typescript-hardening TLS check; ESLint security plugins; typescript-hardening TLS check; ESLint none; semgrep tls-reject-unauthorized; keur rule; codeql js/disabling-certificate-validation. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [5](./sources.md#s5) [7](./sources.md#s7) [39](./sources.md#s39)
- **D07-054** Sequelize database connections validate the server certificate.  
  Tech: node,js,ts. Method: pattern. Detect: dialectOptions.ssl.rejectUnauthorized: false for mariadb, mysql, postgres  
  Existing: njsscan sequelize_tls_cert_validation; semgrep sequelize-tls-disabled-cert-validation. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D07-050** The process does not disable TLS verification through the environment.  
  Tech: node,js,ts. Method: pattern. Detect: process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0' (dot or bracket form); in Dockerfile, CI or scripts  
  Existing: njsscan node_tls_reject. Sources: [38](./sources.md#s38)
- **D07-051** TLS host name verification is not overridden.  
  Tech: node,ts. Method: pattern. Detect: tls.connect or https options with checkServerIdentity: () => undefined; servername mismatch ignored  
  Existing: none. Sources: [4](./sources.md#s4)
- **D07-052** mTLS servers require client certificates and verify them against a trusted CA before the identity is used.  
  Tech: node,ts. Method: pattern + config. Detect: https.createServer({requestCert: true, rejectUnauthorized: false}); req.socket.authorized not checked  
  Existing: none. Sources: [2](./sources.md#s2)
- **D07-053** node-curl calls keep peer certificate verification on.  
  Tech: node,js,ts. Method: pattern. Detect: options object with SSL_VERIFYPEER: 0  
  Existing: njsscan node_curl_ssl_verify_disable. Sources: [38](./sources.md#s38)
- **D07-055** Sequelize postgres connections turn TLS on.  
  Tech: node,js. Method: pattern. Detect: config {host, database, dialect} without dialectOptions: {ssl: true or ssl object}  
  Existing: semgrep sequelize-enforce-tls. Sources: [37](./sources.md#s37)
- **D07-056** npm client TLS settings stay strict and client certificates are registry-scoped and not committed.  
  Tech: npm. Method: config. Detect: .npmrc strict-ssl=false; //host/:certfile= or :keyfile= pointing to committed files; NODE_TLS_REJECT_UNAUTHORIZED in npm scripts  
  Existing: none. Sources: [19](./sources.md#s19)
- **D07-057** Registry URLs use https.  
  Tech: npm. Method: config. Detect: .npmrc registry=http://...; lockfile resolved http:// URLs; publishConfig.registry http://  
  Existing: none. Sources: [19](./sources.md#s19)
- **D07-058** WebSocket URLs use wss, not ws, except for localhost.  
  Tech: web,js,ts. Method: pattern. Detect: regex \bws:// outside ws://localhost and ws://127.0.0.1  
  Existing: semgrep detect-insecure-websocket. Sources: [37](./sources.md#s37)
- **D07-059** Axios and fetch requests do not use plain http URLs except for localhost.  
  Tech: react,ts,js,web. Method: pattern. Detect: axios.get/post/put/delete/patch("http://..."); axios({url: "http://..."}); fetch("http://...")  
  Existing: semgrep react-insecure-request. Sources: [37](./sources.md#s37)
- **D07-060** CDK S3 buckets set enforceSSL so the bucket policy rejects plain HTTP.  
  Tech: ts. Method: pattern. Detect: new Bucket(...) from @aws-cdk/aws-s3 without {enforceSSL: true}  
  Existing: semgrep aws-cdk-bucket-enforcessl. Sources: [37](./sources.md#s37)
