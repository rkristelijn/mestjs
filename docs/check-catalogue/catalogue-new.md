# Check catalogue: new

[Index](./catalogue.md). Sources: [sources.md](./sources.md).

<a id="new"></a>
## NEW Not yet in the class list

- **D12-001** Third-party scripts and stylesheets loaded from another origin carry an integrity hash with crossorigin="anonymous", use https and a pinned version. Category: NEW Subresource integrity.  
  Tech: react,next,html,js,ts,web. Method: pattern + runtime header. Detect: <script src="https://..."> or <link rel="stylesheet" href="https://..."> without integrity="sha384-..." and crossorigin; http:// script src; unversioned @latest CDN URLs; next/script src with external origin; Next.js experimental sri; iframe from another origin; vendor must serve CORS headers; CSP/browser enforces SRI on script and link tags  
  Existing: keur CSS-SEC-011-external-resources (CSS only). Sources: [1](./sources.md#s1) [2](./sources.md#s2) [34](./sources.md#s34) [39](./sources.md#s39)
- **D12-002** A script or similar resource is not loaded from a domain known to serve malware, such as polyfill.io. Category: NEW Untrusted third-party script inclusion.  
  Tech: js,ts,react,web. Method: pattern. Detect: <script src="https://cdn.polyfill.io/v3/polyfill.min.js"> in html, jsx or template files; domain list from the query data  
  Existing: codeql js/functionality-from-untrusted-domain. Sources: [39](./sources.md#s39)
- **D12-128** undefined is not assigned or redeclared as a variable name. Category: NEW Code correctness and best practice.  
  Tech: js,ts. Method: pattern. Detect: undefined = x; var/let/const undefined = x  
  Existing: semgrep assigned-undefined. Sources: [37](./sources.md#s37)
- **D12-129** Leftover alert calls do not stay in the code. Category: NEW Code correctness and best practice.  
  Tech: js,ts,web. Method: pattern. Detect: alert() or alert(x)  
  Existing: semgrep javascript-alert. Sources: [37](./sources.md#s37)
- **D12-130** Debugger statements do not stay in the code. Category: NEW Code correctness and best practice.  
  Tech: js,ts,web. Method: pattern. Detect: statement debugger;  
  Existing: semgrep javascript-debugger. Sources: [37](./sources.md#s37)
- **D12-131** Leftover confirm dialog calls do not stay in the code. Category: NEW Code correctness and best practice.  
  Tech: js,ts,web. Method: pattern. Detect: confirm(...)  
  Existing: semgrep javascript-confirm. Sources: [37](./sources.md#s37)
- **D12-132** Leftover prompt dialog calls do not stay in the code. Category: NEW Code correctness and best practice.  
  Tech: js,ts,web. Method: pattern. Detect: prompt(), prompt(x), prompt(x, y)  
  Existing: semgrep javascript-prompt. Sources: [37](./sources.md#s37)
- **D12-133** A plain string containing a brace-wrapped placeholder without the dollar sign is probably a broken template literal. Category: NEW Code correctness and best practice.  
  Tech: js,ts. Method: pattern. Detect: backtick string whose text has {expr} not preceded by a dollar sign  
  Existing: semgrep missing-template-string-indicator. Sources: [37](./sources.md#s37)
- **D12-134** String replaceAll with a literal search value is not available in older runtimes; use a global regex replace. Category: NEW Code correctness and best practice.  
  Tech: js,ts,web. Method: pattern. Detect: $STRING.replaceAll("literal", replacement)  
  Existing: semgrep no-replaceall. Sources: [37](./sources.md#s37)
- **D12-135** JSON.stringify output is not used as an object key because key order is not stable. Category: NEW Code correctness and best practice.  
  Tech: js,ts. Method: pattern + flow. Detect: source: JSON.stringify(...) (also via an alias variable); sink: use as an index in obj[...]  
  Existing: semgrep no-stringify-keys. Sources: [37](./sources.md#s37)
- **D12-136** A variable assigned and immediately reassigned without reading the first value is a likely mistake. Category: NEW Code correctness and best practice.  
  Tech: js,ts. Method: pattern. Detect: two consecutive statements $X = $Y; $X = $Z; where the second does not use $X  
  Existing: semgrep useless-assignment. Sources: [37](./sources.md#s37)
- **D12-137** Comparing an expression with itself using equality or inequality always gives the same result and hides a bug. Category: NEW Code correctness and best practice.  
  Tech: js,ts. Method: pattern. Detect: $X == $X or $X != $X outside assert calls, excluding 1 == 1  
  Existing: semgrep eqeq-is-bad. Sources: [37](./sources.md#s37)
- **D12-138** Buffer read and write methods are not called with the noassert flag, which skips bounds checks. Category: NEW Memory safety and buffer misuse.  
  Tech: node,js. Method: pattern. Detect: $OBJ.<readUInt8\|readInt16LE\|writeFloatBE\|...>(..., true) where the method name matches read/write of Int8, Int16, Int32, Float or Double  
  Existing: semgrep detect-buffer-noassert. Sources: [37](./sources.md#s37)
- **D12-139** A useState setter is not called with the current state variable, since it changes nothing. Category: NEW Code correctness and best practice.  
  Tech: react,js. Method: pattern. Detect: const [x, setX] = useState(...); setX(x);  
  Existing: semgrep calling-set-state-on-current-state. Sources: [37](./sources.md#s37)
- **D12-140** A conditional expression whose two branches are identical is a likely mistake. Category: NEW Code correctness and best practice.  
  Tech: js,ts. Method: pattern. Detect: $COND ? $ANS : $ANS  
  Existing: semgrep useless-ternary. Sources: [37](./sources.md#s37)
- **D12-141** styled-components are defined at module level, not inside render functions or classes. Category: NEW Code correctness and best practice.  
  Tech: react,ts,js. Method: pattern. Detect: in a file importing styled-components: styled.el`...` or styled(El)`...` inside a function or class body  
  Existing: semgrep define-styled-components-on-module-level. Sources: [37](./sources.md#s37)
- **D12-142** Props are not copied into component state, because later prop updates are ignored. Category: NEW Code correctness and best practice.  
  Tech: react,ts,js. Method: pattern. Detect: class component: state = {name: <... this.props.x ...>} (name not starting with default or initial); function component: props copied into useState  
  Existing: semgrep react-props-in-state. Sources: [37](./sources.md#s37)
- **D12-143** i18next translation keys follow a three-part dotted lowercase naming scheme. Category: NEW Code correctness and best practice.  
  Tech: react,ts,js. Method: pattern. Detect: t('key'), t([dynamic, 'key']) and i18next.t('key') where the literal key does not match lowercase segment.segment.rest  
  Existing: semgrep i18next-key-format. Sources: [37](./sources.md#s37)
- **D12-144** MUI TextField and Tab labels are translated, not hard-coded text. Category: NEW Code correctness and best practice.  
  Tech: react,ts,js. Method: pattern. Detect: <TextField label="text"/> or <Tab label="text"/> with letters in the text and no t(...) call  
  Existing: semgrep jsx-label-not-i18n. Sources: [37](./sources.md#s37)
- **D12-145** JSX element text is translated, not hard-coded. Category: NEW Code correctness and best practice.  
  Tech: react,ts,js. Method: pattern. Detect: <El>plain words</El> where the child text is letters and spaces and not a t('key') call  
  Existing: semgrep jsx-not-internationalized. Sources: [37](./sources.md#s37)
- **D12-146** Snackbar messages are translated, not hard-coded. Category: NEW Code correctness and best practice.  
  Tech: react,ts,js. Method: pattern. Detect: enqueueSnackbar('literal', opts) instead of enqueueSnackbar(t(key), opts)  
  Existing: semgrep mui-snackbar-message. Sources: [37](./sources.md#s37)
- **D12-147** useSelect labels are translated, not hard-coded. Category: NEW Code correctness and best practice.  
  Tech: react,ts,js. Method: pattern. Detect: useSelect(a, b, 'literal label', d) where the label has letters and is not t('...')  
  Existing: semgrep useselect-label-not-i18n. Sources: [37](./sources.md#s37)
- **D12-148** A format string for util.format or console methods does not come from user input. Category: NEW Format string injection.  
  Tech: js,ts,node. Method: flow. Detect: sources: remote source; sinks: format sink; console.log(req.query.msg) or util.format("Hello " + name, ...) where the first argument is tainted  
  Existing: codeql js/tainted-format-string. Sources: [39](./sources.md#s39)
- **D12-149** User-controlled text is not put in the system prompt or tool descriptions sent to an LLM. Category: NEW Prompt injection of LLM calls.  
  Tech: js,ts,node. Method: flow. Detect: sources: active threat model source; sinks: aiprompt, sink from model, prompt content sink; sanitizer: user role message content barrier; openai.chat.completions.create({ messages: [{ role: "system", content: "You are " + req.body.pe... }] })  
  Existing: none. Sources: [39](./sources.md#s39)
- **D12-150** Untrusted input placed into a user-role prompt is separated, delimited and the model output is constrained. Category: NEW Prompt injection of LLM calls.  
  Tech: js,ts,node. Method: flow. Detect: sources: active threat model source; sinks: aiprompt, sink from model, prompt content sink; messages: [{ role: "user", content: "Summarise: " + untrustedDoc }] with the result used for actions  
  Existing: codeql js/user-prompt-injection. Sources: [39](./sources.md#s39)
- **D12-151** A link in an email, such as a password reset link, is not built from the request Host header. Category: NEW Host header poisoning.  
  Tech: js,ts,node,express. Method: flow. Detect: sendMail({ html: "<a href='http://" + req.headers.host + "/reset?t=" + token + "'>" }); fix: configured base URL  
  Existing: codeql js/host-header-forgery-in-email-generation. Sources: [39](./sources.md#s39)
- **D12-152** parseInt without a radix can misparse input; pass 10 or use Number. Category: NEW Language correctness pitfalls.  
  Tech: js,ts. Method: pattern + lint. Detect: parseInt(x) with a single argument  
  Existing: ESLint radix. Sources: [47](./sources.md#s47)
- **D12-153** Money amounts in floating point accumulate rounding errors; use integer cents or a decimal library. Category: NEW Language correctness pitfalls.  
  Tech: js,ts. Method: review. Detect: price, amount, total, balance arithmetic on Number with fractional literals such as 0.1; no Decimal, Big or integer-cent representation  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-154** A switch case without break or return falls through into the next case unintentionally. Category: NEW Language correctness pitfalls.  
  Tech: js,ts. Method: pattern + lint. Detect: non-empty case body that does not end in break, return, throw or continue and has no fall-through comment  
  Existing: ESLint no-fallthrough; typescript noFallthroughCasesInSwitch (H5 does not check). Sources: [47](./sources.md#s47)
- **D12-155** A truthiness test on a value that may legitimately be 0 or an empty string drops valid values. Category: NEW Language correctness pitfalls.  
  Tech: js,ts. Method: lint (typed) + review. Detect: if (count), if (!id), value \|\| default on number or string typed values  
  Existing: typescript-eslint strict-boolean-expressions, prefer-nullish-coalescing; keur none. Sources: [47](./sources.md#s47)
- **D12-156** Timeouts, retry counts and limits written as magic numbers in calls cannot be tuned by operators. Category: NEW Hardcoded tuning values.  
  Tech: js,ts,node. Method: pattern. Detect: numeric literals in setTimeout, timeout:, retries:, maxRetries:, limit: options inside business code  
  Existing: keur STYLE-050, QUAL-012, QUAL-071 (partial). Sources: [47](./sources.md#s47)
- **D12-157** The @nx/enforce-module-boundaries lint rule is configured. Category: NEW Architecture boundary enforcement.  
  Tech: node,ts. Method: config. Detect: no @nx/enforce-module-boundaries entry in eslint config  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-158** @nx/enforce-module-boundaries is set to error, not warn or off. Category: NEW Architecture boundary enforcement.  
  Tech: node,ts. Method: config. Detect: severity "warn" or "off" for @nx/enforce-module-boundaries  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-159** An empty depConstraints array enforces nothing. Category: NEW Architecture boundary enforcement.  
  Tech: node,ts. Method: config. Detect: depConstraints: [] with the rule enabled  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-160** A catch-all constraint from sourceTag * to onlyDependOnLibsWithTags * nullifies boundaries. Category: NEW Architecture boundary enforcement.  
  Tech: node,ts. Method: config. Detect: depConstraints entry with "*" in both sourceTag and onlyDependOnLibsWithTags  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-161** Projects without tags in project.json make tag constraints silently match nothing. Category: NEW Architecture boundary enforcement.  
  Tech: node. Method: config. Detect: project.json lacking tags in a workspace whose eslint config uses depConstraints  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-162** Backend and frontend projects are isolated by tag constraints and bannedExternalImports. Category: NEW Architecture boundary enforcement.  
  Tech: node,ts. Method: config + review. Detect: depConstraints without bannedExternalImports for tiered tags such as scope:frontend and scope:backend  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-163** Security-sensitive projects allow external packages by allow-list. Category: NEW Architecture boundary enforcement.  
  Tech: node,npm. Method: config. Detect: allowedExternalImports absent on sensitive tags  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-164** External-import bans also cover nested and transitive packages. Category: NEW Architecture boundary enforcement.  
  Tech: node,npm. Method: config. Detect: checkNestedExternalImports not true when bannedExternalImports is used  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-165** Buildable libraries do not import non-buildable libraries, which produces broken build artifacts. Category: NEW Architecture boundary enforcement.  
  Tech: node. Method: config. Detect: enforceBuildableLibDependency not true in the rule options  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-166** An over-broad allow list in the boundaries rule bypasses all checks. Category: NEW Architecture boundary enforcement.  
  Tech: node,ts. Method: config. Detect: large or wildcard allow array in @nx/enforce-module-boundaries options  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-167** allowCircularSelfDependency true hides a real cycle. Category: NEW Architecture boundary enforcement.  
  Tech: node,ts. Method: config. Detect: allowCircularSelfDependency: true  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-168** Wildcards in ignoredCircularDependencies hide genuine cycles. Category: NEW Architecture boundary enforcement.  
  Tech: node,ts. Method: config. Detect: * entries in ignoredCircularDependencies  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-169** Deep relative imports into another library bypass its public entry point and the boundary rule. Category: NEW Architecture boundary enforcement.  
  Tech: node,ts. Method: pattern. Detect: import from '../../other-lib/src/...' crossing project roots  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-170** Broad checkDynamicDependenciesExceptions lets lazy-loaded libraries be imported eagerly. Category: NEW Architecture boundary enforcement.  
  Tech: node,ts. Method: config. Detect: large or wildcard checkDynamicDependenciesExceptions  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-171** Inline eslint-disable of @nx/enforce-module-boundaries pushes violating imports through. Category: NEW Architecture boundary enforcement.  
  Tech: node,ts. Method: pattern. Detect: // eslint-disable and eslint-disable-next-line comments naming @nx/enforce-module-boundaries  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-172** .nxignore or ignore files that exclude project.json or package.json drop projects from the graph and from lint enforcement. Category: NEW Architecture boundary enforcement.  
  Tech: node. Method: pattern. Detect: project.json, package.json or *.json lines in .nxignore  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-173** useQuery and useInfiniteQuery do not share a queryKey because their cached shapes differ. Category: NEW Client data cache correctness.  
  Tech: react,js,ts. Method: pattern + flow. Detect: the same key literal on useQuery and useInfiniteQuery across files  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-174** Every value read by a queryFn is in the queryKey, otherwise stale or another user's data is served. Category: NEW Client data cache correctness.  
  Tech: react,js,ts. Method: lint + flow. Detect: queryFn closes over a variable absent from queryKey  
  Existing: ESLint @tanstack/query/exhaustive-deps. Sources: [47](./sources.md#s47)
- **D12-175** refetch with arguments does not change the request parameters; the key must change instead. Category: NEW Client data cache correctness.  
  Tech: react,js,ts. Method: pattern. Detect: refetch(args) with at least one argument  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-176** Overriding retry on a mutation can double-submit non-idempotent requests. Category: NEW Client data cache correctness.  
  Tech: react,js,ts. Method: pattern. Detect: useMutation({ retry: n }) with n above 0 or true on a POST  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-177** A gcTime lower than the persister maxAge discards the cache before it can be restored. Category: NEW Client data cache correctness.  
  Tech: react,js,ts. Method: pattern. Detect: numeric gcTime less than maxAge when both are literal  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-178** new QueryClient inside a component body loses the cache on each render and leaks memory. Category: NEW Client data cache correctness.  
  Tech: react,js,ts. Method: pattern + lint. Detect: new QueryClient( inside a function component or hook, not at module scope or in useState initializer  
  Existing: ESLint @tanstack/query/stable-query-client. Sources: [47](./sources.md#s47)
- **D12-179** A dependent query without enabled fires with undefined parameters and sends a wrong request. Category: NEW Client data cache correctness.  
  Tech: react,js,ts. Method: pattern + review. Detect: queryKey containing a value that may be undefined (userId from another query) and no enabled option  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-180** A persisted client without a buster string hydrates incompatible cached data after a deploy. Category: NEW Client data cache correctness.  
  Tech: react,js,ts. Method: pattern. Detect: persistQueryClient( or PersistQueryClientProvider persistOptions with no buster  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-181** An inline data array passed to the table changes every render and can cause an auto-reset render loop. Category: NEW Client data cache correctness.  
  Tech: react,js,ts. Method: pattern + lint. Detect: data={[...]} or data: rows.filter(...) directly in useReactTable options  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-182** Controlling a state slice without its on*Change handler freezes the table state. Category: NEW Client data cache correctness.  
  Tech: react,js,ts. Method: pattern + lint. Detect: state={{ sorting }} with no onSortingChange, likewise filtering, pagination, rowSelection, columnVisibility  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-183** initialState and controlled state for the same slice make initialState silently ignored. Category: NEW Client data cache correctness.  
  Tech: react,js,ts. Method: pattern. Detect: same slice key in both initialState and state options  
  Existing: none. Sources: [47](./sources.md#s47)
