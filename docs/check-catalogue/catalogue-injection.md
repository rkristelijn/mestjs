# Check catalogue: injection

[Index](./catalogue.md). Sources: [sources.md](./sources.md).

<a id="c01"></a>
## C01 SQL injection (CWE-89, OWASP A03)

- **D01-001** SQL text is not built from untrusted values by concatenation or template interpolation; queries use bound parameters or an ORM bind.  
  Tech: node,ts,js,express,nest,next,web. Method: pattern + flow. Detect: pg/mysql2/sqlite3/better-sqlite3 query(`..${x}`) or query("..."+x); db.all/run/exec with interpolated string; sequelize.query, knex.raw, prisma $queryRawUnsafe, typeorm query; req.query/params/body/headers reaching db.query/pool.query/client.query; request values concatenated into SQL of mysql, pg, mssql, oracledb clients; also NoSQL, LDAP and GraphQL query assembly; probes ' OR 1=1--, pg_sleep, UNION SELECT  
  Existing: ESLint security/detect-sql-injection (limited); semgrep node-sql-injection rules; ESLint security/detect-sql; semgrep node-sqli; semgrep sql-injection rules; njsscan node_sqli_injection; codeql js/sql-injection. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [6](./sources.md#s6) [7](./sources.md#s7) [9](./sources.md#s9) [38](./sources.md#s38) [39](./sources.md#s39)
- **D01-008** Table names, column names, sort direction and numeric inputs taken from the client are mapped through a fixed allowlist or cast, not appended to the query.  
  Tech: node,ts,express,nest,web. Method: flow + review + pattern. Detect: ORDER BY ${req.query.sort}, FROM ${req.params.table}, LIMIT/OFFSET interpolated, column names built from req.body keys; sequelize order: [[req.query.sort, req.query.dir]]; knex.orderBy(req.query.col); typeorm addOrderBy(userValue); @Query() sort/order/column into orderBy; ok shape: const col = SORTABLE[req.query.sort] ?? 'id'; dir === 'desc' ? 'DESC' : 'ASC'  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [4](./sources.md#s4) [47](./sources.md#s47)
- **D01-002** A string literal or template that contains SQL keywords and an interpolated or concatenated non-literal is passed to a call as hand-built SQL.  
  Tech: node,js,ts,express. Method: pattern + flow. Detect: TemplateLiteral or "..." + x, .concat, util.format whose literal text matches SELECT ... FROM, INSERT INTO, DELETE FROM, UPDATE ... SET, create, alter, drop; as argument of db.query/exec/prepare; sources Lambda handler event, req.query/body/params; console logging excluded; SQL or GraphQL embedded in strings cannot be linted as SQL  
  Existing: semgrep javascript sql-injection rules; keur QUAL-030, QUAL-030b, MIG-026, KEUR-SQLI-001, KEUR-SQLI-002; semgrep tainted-sql-string. Sources: [37](./sources.md#s37) [42](./sources.md#s42) [47](./sources.md#s47)
- **D01-017** Sequelize query and literal are not given strings built from request or event data by concatenation or interpolation; replacements or bind are used.  
  Tech: node,express,ts,js. Method: pattern + flow. Detect: sequelize.query("... login='" + req.body.login + "'"), models.sequelize.query(`... LIKE '%${criteria}%'`), db.sequelize.query(x), Sequelize.literal(`..${x}`) directly or via variable; Lambda handler event or req data as source; fix replacements/bind  
  Existing: semgrep sequelize-injection; semgrep sequelize-raw-query rules; semgrep express-sequelize-injection; semgrep sequelize-sqli; semgrep sequelize-raw-query. Sources: [8](./sources.md#s8) [37](./sources.md#s37) [45](./sources.md#s45)
- **D01-003** Values are bound with placeholders and a values array, for every user value including login email and password hash.  
  Tech: node,ts,express. Method: review + pattern. Detect: client.query('... WHERE id = $1', [id]) for pg; ? placeholders for mysql2/sqlite; sequelize.query(`... email = $1 AND password = $2`, { bind: [email, hash] }); flag queries with request data and no values array  
  Existing: none. Sources: [1](./sources.md#s1) [8](./sources.md#s8)
- **D01-006** ORM raw query APIs and query-builder methods are not given interpolated strings, raw fragments or whole operator objects from user input.  
  Tech: node,ts,nest,next,web. Method: pattern + flow. Detect: knex.raw(`..${x}`), sequelize.query(`..${x}`), prisma.$queryRawUnsafe(str), $executeRawUnsafe(str), typeorm manager.query(`..${x}`), createQueryBuilder().where(`col = ${x}`); Sequelize where with req.body operator object (Op.or via JSON), Sequelize.fn with input; Knex whereRaw/orderByRaw; Objection raw()  
  Existing: semgrep knex/sequelize/typeorm sql-injection rules. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D01-009** Hand-written escaping or a regex blocklist is not accepted as the SQL injection defense; placeholders are required.  
  Tech: node,ts,express. Method: pattern + flow + review. Detect: custom escapeSql(), str.replace(/'/g, "''"), mysql.escape()/sqlstring used to build a query string; criteria.replace(/"\|'\|;\|and\|or/i, "") with discarded result; if (req.body.email.match(/.*['-;].*/)) { res.status(451) } without return, then a concatenated SELECT  
  Existing: semgrep sequelize-raw-query rules. Sources: [1](./sources.md#s1) [8](./sources.md#s8)
- **D01-013** Prisma.raw is not used with user input and $queryRaw is not given a faked tagged-template array.  
  Tech: node,nest,ts. Method: pattern + flow. Detect: Prisma.raw(x) with request-derived x; prisma.$queryRaw(Prisma.raw(str)); $queryRaw called with an array or object cast to TemplateStringsArray; safe form is $queryRaw`SELECT ... ${x}`  
  Existing: typescript-hardening H19 (partial). Sources: [1](./sources.md#s1) [47](./sources.md#s47)
- **D01-018** Request or event data must not flow into knex raw, whereRaw or fromRaw SQL.  
  Tech: node,express,js,ts. Method: pattern + flow. Detect: source: Lambda event, Express req data, req.query value; sinks: first argument of knex.raw, whereRaw, fromRaw in files importing knex; sanitizer parseInt  
  Existing: semgrep knex-sqli; semgrep node-knex-sqli; njsscan node_knex_sqli_injection. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D01-004** A query that binds some values but still interpolates another user value is injectable.  
  Tech: node,express,ts. Method: pattern. Detect: sequelize.query with bind: [req.body.email] but password = '${security.hash(req.body.password \|\| '')}' still interpolated; mixed bound and concatenated parts  
  Existing: none. Sources: [8](./sources.md#s8)
- **D01-005** SQL and shell commands are composed through tagged templates or parameter binding that understand the grammar, not plain string building.  
  Tech: node,js,ts. Method: pattern. Detect: plain template literals or concatenation into query(); fix with safesql, sql-template-tag or parameterized APIs; same for shell with sh-template-tag  
  Existing: none. Sources: [12](./sources.md#s12)
- **D01-007** Knex, Sequelize and TypeORM raw identifier and order placeholders are not fed user text.  
  Tech: node,ts. Method: pattern + flow. Detect: knex.whereRaw/orderByRaw/havingRaw with ${x}; Sequelize.literal(x); order: [[req.query.sort]]; queryBuilder.orderBy(req.query.sort); .where({ [Op.and]: x })  
  Existing: none. Sources: [1](./sources.md#s1)
- **D01-010** Stored procedure calls bind their arguments and the procedures do not build dynamic SQL.  
  Tech: node,ts. Method: pattern + review. Detect: query(`CALL sp_x('${x}')`), EXEC sp with concatenated args (mssql, mysql2); review procedure bodies for EXECUTE with concatenation  
  Existing: none. Sources: [1](./sources.md#s1)
- **D01-011** Parameterization happens in the server database driver, not in a client-side library that concatenates strings into raw queries.  
  Tech: node,ts,web. Method: review. Detect: query helpers that interpolate params into SQL text client-side; GraphQL or REST endpoints that accept raw SQL fragments from the browser  
  Existing: none. Sources: [1](./sources.md#s1)
- **D01-012** Prisma $queryRawUnsafe and $executeRawUnsafe are not called with concatenated or interpolated input.  
  Tech: nest,ts. Method: pattern + flow. Detect: $queryRawUnsafe(, $executeRawUnsafe( with a non-literal, concatenated or template string argument  
  Existing: typescript-hardening H19; keur KEUR-SQLI-001, KEUR-SQLI-002. Sources: [47](./sources.md#s47)
- **D01-014** Prisma $queryRaw is used as a tagged template and not called as a function with a built string.  
  Tech: nest,ts. Method: pattern. Detect: $queryRaw(`...`) or $queryRaw(str + x) instead of $queryRaw`...${x}`  
  Existing: keur KEUR-SQLI-002 (partial). Sources: [47](./sources.md#s47)
- **D01-015** TypeORM query() is not called with concatenated SQL; parameters are passed.  
  Tech: nest,ts. Method: pattern + flow. Detect: .query('SELECT ... ' + x), .query(`... ${x}`) on DataSource, EntityManager or Repository  
  Existing: keur KEUR-SQLI-001, KEUR-SQLI-002. Sources: [47](./sources.md#s47)
- **D01-016** TypeORM query builder where predicates are not concatenated; :param binding is used.  
  Tech: nest,ts. Method: pattern. Detect: .where("name = '" + name + "'"), .andWhere(`x = ${y}`), .orderBy(userValue)  
  Existing: keur KEUR-SQLI-001, KEUR-SQLI-002. Sources: [47](./sources.md#s47)
- **D01-019** Event data or function parameters must not be used as the SQL text of mysql or mysql2 query or execute.  
  Tech: node,js,ts. Method: pattern + flow. Detect: sinks: pool.query(x), pool.execute(x) in files importing mysql, mysql2 or mysql2/promise; sources: Lambda event, function parameter (excluding number-typed); sanitizer parseInt  
  Existing: semgrep mysql-sqli; semgrep node-mysql-sqli. Sources: [37](./sources.md#s37)
- **D01-020** Event data or function parameters must not be used as the SQL text of the node-postgres query call.  
  Tech: node,js. Method: pattern + flow. Detect: first argument of $DB.query(x) / db.query(x) where db is a Client or Pool from require('pg') or a pool connect callback; sources: Lambda event, any function parameter  
  Existing: semgrep pg-sqli; semgrep node-postgres-sqli. Sources: [37](./sources.md#s37)
- **D01-021** A function parameter must not be used as the SQL text of an mssql request query.  
  Tech: node,js. Method: pattern + flow. Detect: first argument of request.query(x) where request = pool.request() in files importing mssql  
  Existing: semgrep node-mssql-sqli. Sources: [37](./sources.md#s37)
- **D01-022** SQL built from user input inside a Next.js Server Component or Server Action is not passed to raw query methods.  
  Tech: next,ts. Method: pattern + flow. Detect: string-concatenated or template SQL passed to db.query, sql.unsafe or prisma raw methods in 'use server' or server files  
  Existing: keur KEUR-SQLI-001, KEUR-SQLI-002; typescript-hardening H19. Sources: [47](./sources.md#s47)

<a id="c02"></a>
## C02 NoSQL injection (CWE-943, OWASP A03)

- **D01-023** Request objects are not passed directly as a NoSQL filter, so operators such as $ne, $gt, $regex cannot be injected.  
  Tech: node,ts,js,express,nest,web. Method: pattern + flow. Detect: collection.find(req.body), Model.find(req.query), findOne(req.body), updateOne(req.body, ...), deleteMany(req.body); find({ username: req.body.username, password: req.body.password }) without type check; qs bracket syntax user[$ne]=x; mongoose sanitizeFilter not set; express-mongo-sanitize absent; sink OBJ.findOne(query) with req source, sanitizer mongo-sanitize  
  Existing: semgrep nosql-injection; njsscan node_nosqli_injection. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [9](./sources.md#s9) [21i](./sources.md#s21i) [38](./sources.md#s38)
- **D01-024** Request values used in a MongoDB query are checked to be the expected primitive type, so an object like {"$gt": ""} or {"$ne": null} cannot reach the query.  
  Tech: node,ts,js,express. Method: flow + pattern + review. Detect: find({ name: req.query.name }), User.find({ username: req.body.username, password: req.body.password }), update({ _id: req.body.id }, ...) with no typeof === 'string' check or schema validation; guarding a single operator such as req.body.id['$ne'] is not enough; fix String(), mongo-sanitize  
  Existing: semgrep javascript.mongoose / express nosql rules (partial); semgrep mongoose-nosql rules (partial). Sources: [1](./sources.md#s1) [6](./sources.md#s6) [8](./sources.md#s8) [13](./sources.md#s13) [44](./sources.md#s44)
- **D01-025** MongoDB $where is not built from a JavaScript string that includes request values.  
  Tech: node,js,ts,express. Method: pattern + flow. Detect: $where: "this.country == '" + req.query.country + "'"; db.collection.find({ $where: "this.userId == '" + id + "' ..." }); QRY["$where"] from req.query/req.body; $function, mapReduce with input  
  Existing: semgrep nodejs mongo-injection rules (partial); njsscan node_nosqli_js_injection. Sources: [6](./sources.md#s6) [13](./sources.md#s13) [38](./sources.md#s38)
- **D01-027** Regex search from user input is escaped or limited, and operator forms cannot be used to extract data character by character.  
  Tech: node,ts,express. Method: flow. Detect: { $regex: req.query.q } or new RegExp(req.query.q) in a mongo filter without escaping; {$regex}, {$ne}, {$gt} object forms in req.body/req.query; responses that differ by match  
  Existing: none. Sources: [1](./sources.md#s1) [13](./sources.md#s13)
- **D01-026** Client-controlled query operators $where, $regex and $expr are not accepted unless validated.  
  Tech: node,ts. Method: flow. Detect: user-supplied keys starting with $ reaching a mongodb/mongoose filter; $where with string/function from request data  
  Existing: none. Sources: [1](./sources.md#s1)
- **D01-028** Regex and JavaScript execution features of the NoSQL store are not fed user input.  
  Tech: node,web. Method: flow. Detect: { field: { $regex: req.query.q } } without escaping; db.eval, $where function strings, server-side JavaScript enabled in mongod config (javascriptEnabled)  
  Existing: none. Sources: [3](./sources.md#s3)
- **D01-029** MongoDB server-side JavaScript is disabled when not needed.  
  Tech: node,docker. Method: config. Detect: mongod.conf security.javascriptEnabled: false; --noscripting in docker-compose/Dockerfile/k8s args  
  Existing: none. Sources: [1](./sources.md#s1)
- **D01-030** A MongoDB filter is not built by concatenating a string and passing it to eval.  
  Tech: node,ts. Method: pattern. Detect: eval("(" + q + ")") or JSON-like string concatenated from req.query then used as a find filter  
  Existing: ESLint no-eval; keur SEC-011. Sources: [1](./sources.md#s1)
- **D01-031** A JSON.stringify(...).includes('"$') check is only a denylist and does not replace field-level validation.  
  Tech: node,express. Method: pattern + review. Detect: JSON.stringify(req.body).includes('"$') as the sole guard; better express-mongo-sanitize plus per-field schema  
  Existing: none. Sources: [1](./sources.md#s1)
- **D01-032** Mongo update calls do not enable multi: true when the filter comes from request input.  
  Tech: node,express,ts. Method: pattern. Detect: collection.update(filterFromRequest, update, { multi: true }) letting one request change many documents  
  Existing: none. Sources: [8](./sources.md#s8)
- **D01-033** A Lambda event must not flow unfiltered into DynamoDB query, scan, put, update, delete or PartiQL parameters.  
  Tech: node,js. Method: pattern + flow. Detect: source: Lambda handler event parameter; sinks: first argument of query/send/scan/delete/put/transactWrite/update/batchExecuteStatement/executeStatement on DocumentClient, DynamoDB or DynamoDBDocumentClient; sanitizer: building a fresh object literal  
  Existing: semgrep dynamodb-request-object. Sources: [37](./sources.md#s37)

<a id="c03"></a>
## C03 OS command injection (CWE-78, OWASP A03)

- **D01-034** child_process exec/execSync is not called with a command string built from input by concatenation or interpolation; execFile or spawn with an argument array is used.  
  Tech: node,ts,js,express,nest,web. Method: pattern + flow + lint + review. Detect: child_process.exec/execSync(`cmd ${x}`), exec('cmd ' + x), spawn(cmd, { shell: true }) with non-literal string; exec('ping -c 2 ' + req.body.address); sources req.query/body/params/headers; probes ; \| && $( ) backtick newline sleep; fix execFile('ping', ['-c','2', address])  
  Existing: ESLint security/detect-child-process; keur KEUR-SEC-004; semgrep detect-child-process; semgrep; keur SEC-010; keur SEC-011; njsscan generic_os_command_exec; keur KEUR-CMDI-001, KEUR-SEC-003, KEUR-SEC-008; codeql js/command-line-injection. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [9](./sources.md#s9) [38](./sources.md#s38) [39](./sources.md#s39) [40](./sources.md#s40) [45](./sources.md#s45) [47](./sources.md#s47)
- **D01-041** User values passed as arguments to commands cannot be read as options: they are validated, checked not to start with a dash, and placed after a -- separator.  
  Tech: node,ts,js,web. Method: flow + review + pattern. Detect: execFile('git', ['ls-remote', req.query.x]), execFile('curl', [url]), spawn('git', ['clone', url]), ['convert', userFile] with value starting with -, --upload-pack, --output; missing '--'; git, curl, wget, tar, ssh, find, ffmpeg, imagemagick targets; execFile is not enough alone  
  Existing: security/detect-child-process; codeql js/second-order-command-line-injection. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [13](./sources.md#s13) [39](./sources.md#s39)
- **D01-035** Request data does not reach operating system commands in general; only a selection among fixed values is run.  
  Tech: node,js,express. Method: flow + pattern. Detect: req.* flowing into child_process exec, execSync, execFile, spawn, fork arguments or command; require('child_process') in request handlers; exec/spawn with request data  
  Existing: ESLint security/detect-child-process; keur SEC rules. Sources: [7](./sources.md#s7) [21i](./sources.md#s21i)
- **D01-037** spawn and spawnSync are not run with the shell option enabled.  
  Tech: node,ts,js. Method: pattern. Detect: spawn(bin, [args], { shell: true }) or shell: x except {shell: false}; sh -c / bash -c wrappers; execFile(bin, [args]) and spawn without shell are the safe forms  
  Existing: ESLint security/detect-child-process (partial); semgrep spawn-shell-true. Sources: [1](./sources.md#s1) [37](./sources.md#s37)
- **D01-038** shelljs exec is not given non-literal commands or request values.  
  Tech: node,js,ts,express. Method: pattern + flow. Detect: shelljs.exec(x) in a file requiring shelljs where x is not a string literal; X.exec(req.query value) direct or via variable  
  Existing: semgrep shelljs-exec-injection; njsscan shelljs_os_command_exec. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D01-044** Library functions are used instead of shelling out for tasks such as mkdir, copy, delete, zip or reading a file.  
  Tech: node,ts. Method: pattern. Detect: exec('mkdir ' + x), exec('rm -rf ' + x), exec('cp ...'), exec('tar ...'); exec("cat " + file) / execSync("cat " + file) used only to read content; use fs.mkdir, fs.rm, fs.cp, fs.readFile  
  Existing: semgrep child-process rules; codeql js/unnecessary-use-of-cat. Sources: [1](./sources.md#s1) [39](./sources.md#s39)
- **D01-036** A function parameter or Lambda event must not reach the command of child_process exec, execSync, spawn or spawnSync.  
  Tech: node,js. Method: pattern + flow. Detect: source: first parameter of exports.handler, any function parameter; sinks: exec/execSync/spawn/spawnSync bare or on a child_process object with a non-literal command; literal commands and arrays excluded  
  Existing: semgrep detect-child-process. Sources: [37](./sources.md#s37)
- **D01-039** A function parameter must not be passed to spawn or spawnSync when the program is a shell invoked with -c or the argument list starts with the value.  
  Tech: node,js. Method: pattern + flow. Detect: spawn/spawnSync with first argument sh, bash, ksh, csh, tcsh or zsh (literal or variable) and args [-c, x] or [x]  
  Existing: semgrep dangerous-spawn-shell. Sources: [37](./sources.md#s37)
- **D01-040** A function parameter must not reach the command array of Deno.run, including the shell -c form.  
  Tech: node,js. Method: pattern + flow. Detect: Deno.run({cmd: [x, ...]}) and Deno.run({cmd: [sh\|bash\|zsh, "-c", x]}) with any function parameter  
  Existing: semgrep deno-dangerous-run. Sources: [37](./sources.md#s37)
- **D01-042** git clone is not spawned with a non-literal repository URL, because ext transport URLs can run commands.  
  Tech: node,js. Method: pattern. Detect: spawn('git', ['clone', ..., url]) or $X.spawn(...) where the url argument (last, or last after one option) is not a literal  
  Existing: semgrep spawn-git-clone. Sources: [37](./sources.md#s37)
- **D01-043** The executable is hardcoded or chosen from an allowlist and never taken from user input.  
  Tech: node,ts. Method: flow. Detect: first argument of spawn/execFile/exec/fork derived from req.*, process.env or config set by a user  
  Existing: none. Sources: [1](./sources.md#s1)
- **D01-045** Command-line arguments or environment values of the own process are not forwarded unescaped into a shell command.  
  Tech: node,ts,js. Method: flow. Detect: sources: process.env, process.argv; sink: exec/execSync string command; sanitizers: safe env variable, system controlled argument  
  Existing: codeql js/indirect-command-line-injection. Sources: [39](./sources.md#s39)
- **D01-046** A shell command string is not built by concatenating file paths or names from the local environment without quoting.  
  Tech: node,ts,js. Method: flow. Detect: exec("cp " + __filename + " dest"), exec("rm " + path.join(dir, name)); sources: file names, absolute paths; sanitizer: quoting  
  Existing: codeql js/shell-command-injection-from-environment. Sources: [39](./sources.md#s39)
- **D01-047** An exported library function does not build a shell command from its own parameters without escaping.  
  Tech: node,ts,js,npm. Method: flow. Detect: string concat, array append or formatted string ending in a command execution sink, shell: true; source: parameters of exported functions  
  Existing: codeql js/shell-command-constructed-from-input. Sources: [39](./sources.md#s39)
- **D01-048** npm script-shell is not pointed at an unexpected shell or binary.  
  Tech: npm. Method: config. Detect: .npmrc script-shell=<path> pointing outside /bin/sh, /bin/bash or cmd.exe  
  Existing: none. Sources: [19](./sources.md#s19)
- **D01-049** Arguments of an MCP tool or request handler do not reach exec, execSync or eval without schema validation.  
  Tech: node,ts. Method: pattern + flow. Detect: sources: parameter of $SRV.setRequestHandler(..., async (req) => {}) and $SRV.tool/registerTool callbacks; sinks: exec, execSync, child_process exec/execSync, eval; sanitizer: schema.parse(...)  
  Existing: semgrep mcp-command-injection-typescript. Sources: [37](./sources.md#s37)
- **D01-050** No shell command, expression or template is built from user input.  
  Tech: node,ts,js,express. Method: pattern + flow. Detect: child_process exec/execSync/spawn({shell:true}) with interpolation; eval/new Function/vm; template engine compile with user strings; shelljs exec with input; use execFile with array args  
  Existing: ESLint security/detect-child-process; keur SEC-011. Sources: [4](./sources.md#s4)

<a id="c04"></a>
## C04 Code injection (eval, new Function) (CWE-95, OWASP A03)

- **D01-051** eval, new Function and string-argument timers do not receive input-derived strings.  
  Tech: node,js,ts,express,nest,next,web. Method: pattern + flow + lint. Detect: eval(x), new Function(x), Function(..., x), setTimeout(str)/setInterval(str) with non-literal argument; sources req.body/query/params, Lambda event, Express and Next.js handler request; eval(req.body.preTax) used as number conversion (use parseInt); also vm.runInContext, template and expression sinks (angular jsexpression, gray-matter)  
  Existing: ESLint no-eval, no-implied-eval, no-new-func; keur SEC-011; ESLint security/detect-eval-with-expression; njsscan eval_nodejs; keur KEUR-SEC-004; codeql js/code-injection; semgrep tainted-eval; semgrep code-string-concat; eslint-plugin-security detect-eval-with-expression. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [6](./sources.md#s6) [9](./sources.md#s9) [37](./sources.md#s37) [38](./sources.md#s38) [39](./sources.md#s39) [47](./sources.md#s47)
- **D01-062** Untrusted code is run in a separate process or isolate; node:vm and vm2 are not used as the security boundary.  
  Tech: node,js,ts,express. Method: pattern + review. Detect: require('vm') or node:vm with runInContext/runInNewContext/new vm.Script on non-literal code; vm2 dependency (unmaintained, escapes known); sandbox package with user code; this.constructor.constructor("return process")() escape; sandbox timeout as the only protection  
  Existing: ESLint no-eval; semgrep vm-injection; njsscan vm_code_injection (taint variant). Sources: [1](./sources.md#s1) [8](./sources.md#s8) [9](./sources.md#s9) [42](./sources.md#s42)
- **D01-052** Implied eval is flagged: setTimeout, setInterval, setImmediate and execScript called with a string, or the Function constructor.  
  Tech: node,js,ts. Method: pattern + flow + lint (typed). Detect: setTimeout("code", 0), setInterval(str), new Function(str), Function(str); values typed as string or Function type; rule @typescript-eslint/no-implied-eval  
  Existing: ESLint no-implied-eval, no-new-func; ESLint no-implied-eval (extended); typescript-eslint no-implied-eval. Sources: [6](./sources.md#s6) [35](./sources.md#s35)
- **D01-054** Files run in strict mode or as ES modules, and eval, new Function and string timers are avoided where JSON.parse or parseInt would do.  
  Tech: node,js. Method: pattern + lint. Detect: CommonJS file without 'use strict'; eval used where JSON.parse or parseXXX would do; eval(), new Function(), setTimeout("code")  
  Existing: ESLint strict; no-eval, no-new-func, no-implied-eval. Sources: [6](./sources.md#s6) [13](./sources.md#s13)
- **D01-055** eval is called only with a string literal, never a variable or expression.  
  Tech: web,node,js,ts. Method: pattern + lint. Detect: CallExpression with callee eval and arguments[0] not a Literal; does not cover new Function, setTimeout(string) or indirect eval; browser code  
  Existing: semgrep eval-detected; eslint security/detect-eval-with-expression; ESLint no-eval. Sources: [37](./sources.md#s37) [40](./sources.md#s40)
- **D01-061** A method looked up with a request-controlled or non-constant key is restricted to an allowlist, since names like constructor reach Function or eval.  
  Tech: node,js,ts,express. Method: pattern + flow. Detect: obj[req.query.method](args), handlers[name].call(...) on a plain object; obj[x](...) or y = obj[x]; y(...) where x is not a literal, outside for loops and forEach/map/reduce callbacks  
  Existing: semgrep unsafe-dynamic-method; codeql js/unsafe-dynamic-method-access. Sources: [37](./sources.md#s37) [39](./sources.md#s39)
- **D01-063** Request or event data does not reach the code argument of vm run or compile functions.  
  Tech: node,express,js,ts. Method: pattern + flow. Detect: vm.runInContext/runInNewContext/runInThisContext/compileFunction, new vm.Script, new vm.SourceTextModule (also destructured imports) with Lambda event, req.body or req.query code  
  Existing: semgrep vm-runincontext-injection; semgrep express-vm-injection; njsscan vm_code_injection; njsscan vm_compilefunction_injection. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D01-065** Request data is not executed by vm2 VM, NodeVM or VMScript, and vm2 is not a safe sandbox.  
  Tech: node,express,js,ts. Method: pattern + flow. Detect: VM or NodeVM .run(x), new VMScript(x), new VM(x), new NodeVM(x) in files requiring vm2; x from req.query, req.body or not a literal  
  Existing: semgrep express-vm2-injection; njsscan vm2_code_injection; semgrep vm2-code-injection. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D01-066** A function parameter or request data is not used as the vm2 sandbox object or context.  
  Tech: node,express,js,ts. Method: pattern + flow. Detect: new VM({sandbox: <... $INPUT ...>}) also via context variable; vm.compileFunction with parsingContext from req; runInNewContext or runInThisContext with req value  
  Existing: semgrep vm2-context-injection; njsscan vm2_context_injection. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D01-067** Request data or non-literal code is not run through the sandbox package, which is not a security boundary.  
  Tech: node,express,js,ts. Method: pattern + flow. Detect: sandbox = require('sandbox'); new Sandbox(opts).run(x) or s.run(x) with x from req.query, req.body or non-literal  
  Existing: semgrep express-sandbox-code-injection; njsscan sandbox_code_injection; semgrep sandbox-code-injection. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D01-053** Core lint rules banning eval, new Function and implied eval are set to error.  
  Tech: node,js,ts. Method: lint + pattern. Detect: no-eval, no-new-func, no-implied-eval and @typescript-eslint/no-implied-eval (typed) set to error  
  Existing: ESLint no-eval; no-new-func; no-implied-eval; @typescript-eslint/no-implied-eval. Sources: [43](./sources.md#s43)
- **D01-056** Values read from the URL query string do not reach eval, window.eval, new Function, setTimeout or setInterval.  
  Tech: js,web. Method: pattern + flow. Detect: source: new URLSearchParams(location.search).get(...); sinks: eval, window.eval, new Function (optionally called), setTimeout, setInterval with expression containing it; sanitizers: any function applied to location.href/hash/search assignments  
  Existing: semgrep detect-eval-with-expression. Sources: [37](./sources.md#s37)
- **D01-057** Client code does not execute strings or dynamic code built from user input.  
  Tech: js,ts,web. Method: pattern + lint. Detect: eval(), new Function(), setTimeout/setInterval with string, script element created with user text, import() of user URL, Function.prototype.constructor; ESLint no-eval, no-implied-eval, no-new-func  
  Existing: none. Sources: [3](./sources.md#s3)
- **D01-058** setAttribute with an event handler name, and string timers or Function, execute attacker data even if encoded.  
  Tech: js,ts. Method: pattern + flow. Detect: setAttribute('onclick'\|'onload'\|'onerror', x), setTimeout(str), setInterval(str), new Function(x), window['eval']  
  Existing: ESLint no-implied-eval, no-new-func. Sources: [1](./sources.md#s1)
- **D01-059** eval() and Function() calls in a package signal code that can run arbitrary or hidden code.  
  Tech: node,js,ts,npm. Method: pattern. Detect: CallExpression eval(...) or Function(...) / new Function(...); also Function("return this")() to reach globalThis  
  Existing: eslint no-eval, no-new-func; security/detect-eval-with-expression. Sources: [42](./sources.md#s42)
- **D01-060** eval, Function and child_process.exec with request-derived input give code or command execution in Nest handlers.  
  Tech: nest,node. Method: pattern + flow. Detect: eval(x), new Function(x), exec(x) where x derives from @Body, @Query, @Param  
  Existing: keur KEUR-SEC-004, KEUR-CMDI-001. Sources: [47](./sources.md#s47)
- **D01-064** Request data is not used in the context object given to vm.runInContext or vm.runInNewContext.  
  Tech: node,express,js,ts. Method: flow. Detect: VM.runInContext(code, ctx) or VM.runInNewContext(code, ctx) where ctx holds req.query or req.body values  
  Existing: njsscan vm_runincontext_injection; njsscan vm_runinnewcontext_injection. Sources: [38](./sources.md#s38)
- **D01-068** A function parameter does not reach bluebird toFastProperties because it evaluates its argument as code.  
  Tech: node,js. Method: pattern + flow. Detect: first argument of Bluebird util.toFastProperties(x) or toFastProperties(x) in files importing bluebird  
  Existing: semgrep tofastproperties-code-execution. Sources: [37](./sources.md#s37)
- **D01-069** Non-literal values are not passed to Playwright addInitScript.  
  Tech: node,js. Method: pattern. Detect: in a file requiring playwright: $CONTEXT.addInitScript(x, ...) where x is not a literal string or inline function  
  Existing: semgrep playwright-addinitscript-code-injection. Sources: [37](./sources.md#s37)
- **D01-070** Non-literal code is not passed to Playwright page.evaluate, evaluateHandle or evaluateOnNewDocument.  
  Tech: node,js. Method: pattern. Detect: $PAGE.evaluate(x), evaluateHandle(x), evaluateOnNewDocument(x) in a file requiring playwright where x is not a literal string or inline function  
  Existing: semgrep playwright-evaluate-code-injection. Sources: [37](./sources.md#s37)
- **D01-071** A function parameter is not passed as the extra argument of Playwright page.evaluate or evaluateHandle.  
  Tech: node,js. Method: pattern. Detect: in a file requiring playwright, inside a function taking $INPUT: $PAGE.evaluate(code, ..., <... $INPUT ...>) or evaluateHandle  
  Existing: semgrep playwright-evaluate-arg-injection. Sources: [37](./sources.md#s37)
- **D01-072** Non-literal code is not passed to Puppeteer evaluate, evaluateHandle or evaluateOnNewDocument.  
  Tech: node,js. Method: pattern. Detect: $PAGE.evaluate(x), evaluateHandle(x), evaluateOnNewDocument(x) in a file requiring puppeteer where x is not a literal string or inline function  
  Existing: semgrep puppeteer-evaluate-code-injection. Sources: [37](./sources.md#s37)
- **D01-073** A function parameter is not passed as the extra argument of Puppeteer evaluate, evaluateHandle or evaluateOnNewDocument.  
  Tech: node,js. Method: pattern. Detect: in a file requiring puppeteer, inside a function taking $INPUT: $PAGE.evaluate(code, ..., <... $INPUT ...>), evaluateHandle, evaluateOnNewDocument  
  Existing: semgrep puppeteer-evaluate-arg-injection. Sources: [37](./sources.md#s37)
- **D01-074** thenify is not called with a multiArgs option other than false, because older versions build code from it.  
  Tech: node,js. Method: pattern. Detect: thenify(fn, {multiArgs: x}) also via a variable where x is not false, with thenify imported  
  Existing: semgrep multiargs-code-execution. Sources: [37](./sources.md#s37)
- **D01-075** mathjs.eval is not called with user supplied expressions, and the mathjs version is patched.  
  Tech: node,npm,js. Method: pattern + flow + dependency. Detect: mathjs.eval(req.body.eqn) with outdated mathjs; escape payload via cos.constructor(...) reaching process.binding  
  Existing: semgrep none; keur dependency rules. Sources: [45](./sources.md#s45)
- **D01-076** Code built by concatenation with a value that was only HTML-escaped or JSON-stringified is not safely encoded for script context.  
  Tech: js,ts,node. Method: flow. Detect: new Function("return " + JSON.stringify(x)); sources: html sanitizer call, JSON.stringify; sink: function string construction  
  Existing: codeql js/bad-code-sanitization. Sources: [39](./sources.md#s39)
- **D01-077** A library function that builds code from its parameters and evaluates it is flagged, since callers may pass strings that become code.  
  Tech: js,ts,node,npm. Method: flow. Detect: exported function (name) { return new Function("return " + name) } or eval("x = " + param)  
  Existing: codeql js/unsafe-code-construction. Sources: [39](./sources.md#s39)
- **D01-078** Messages exchanged with Web Workers are validated, no code strings are sent for evaluation, and worker scripts are same-origin trusted code.  
  Tech: js,ts. Method: pattern + flow. Detect: new Worker(x) with tainted URL or blob built from user data; worker.postMessage with code string later eval'd in the worker; importScripts(x) with tainted x  
  Existing: none. Sources: [1](./sources.md#s1)

<a id="c05"></a>
## C05 Dynamic require or import of user input (CWE-98, OWASP A03)

- **D01-079** require with a non-literal or request-derived argument does not load attacker-chosen modules or files; static imports or an allowlist map are used.  
  Tech: node,ts,js,express. Method: pattern + flow + lint. Detect: require(req.body.x), require(variable), require(`./${x}`), require(path.join(base, x)); module[req.body.method](...), global[name](); source request data, function parameter; ESLint security/detect-non-literal-require  
  Existing: ESLint security/detect-non-literal-require, import/no-dynamic-require; semgrep require-request; semgrep detect-non-literal-require; njsscan eval_require; eslint security/detect-non-literal-require; typescript-eslint no-require-imports; keur KEUR-NODE-011. Sources: [1](./sources.md#s1) [9](./sources.md#s9) [37](./sources.md#s37) [38](./sources.md#s38) [40](./sources.md#s40) [47](./sources.md#s47) [49](./sources.md#s49)
- **D01-080** Dynamic import() with a non-constant specifier is checked as a code loading sink.  
  Tech: web,js,ts. Method: lint + pattern. Detect: ImportExpression or call with callee type Import; arguments[0] (source) not a literal  
  Existing: eslint no-unsanitized/method. Sources: [41](./sources.md#s41)
- **D01-081** Input does not select files or modules to load, render or include, and remote URLs cannot be included.  
  Tech: node,express,web. Method: flow. Detect: require(req.query.x), import(input), res.render(req.params.view) with attacker path, fs.readFile(input) then eval or render; template include with a user path; fetch(url) result evaluated  
  Existing: none. Sources: [3](./sources.md#s3)

<a id="c06"></a>
## C06 Path traversal and arbitrary file access (CWE-22, OWASP A01)

- **D02-001** Request-derived file paths reaching fs reads, writes or sendFile must be resolved and confirmed to stay inside an allowed base directory.  
  Tech: node,express,nest,next,js,ts,web. Method: flow + pattern. Detect: sources: req.query/body/params; sinks: fs.readFile, readFileSync, createReadStream, writeFile, res.sendFile, res.download, readdir, unlink, express.static root, res.render(userInput); bad: path.join(base, input) with no resolve plus startsWith(base + sep) check; probes ../, ..%2f, %2e%2e/, ..%252f, ..\, absolute /etc/passwd, null byte; fix: resolved-prefix check or fixed allow-list  
  Existing: keur KEUR-NODE-010, QUAL-079; ESLint security/detect-non-literal-fs-filename; njsscan generic_path_traversal; codeql js/path-injection. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [9](./sources.md#s9) [38](./sources.md#s38) [39](./sources.md#s39) [49](./sources.md#s49)
- **D02-006** The storage name of an uploaded file is generated by the application, and the client supplied filename is never used in the file path.  
  Tech: node,ts,express,nest. Method: flow + pattern. Detect: multer diskStorage filename: (req, file, cb) => cb(null, file.originalname); path.join(uploadDir, file.originalname); fs.writeFile(path.join(dir, file.name)); fs.writeFile(req.body.name ...); trusting file.mimetype or originalname; fix: crypto.randomUUID() and a fixed upload directory  
  Existing: semgrep path-traversal rules; ESLint security/detect-non-literal-fs-filename. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [21h](./sources.md#s21h) [31](./sources.md#s31)
- **D02-011** Uploaded files are stored outside any statically served or executable directory and are never served in a way that executes them.  
  Tech: express,node,nest,web. Method: pattern + config + review + flow. Detect: express.static pointing at the upload directory or at project root or '.'; uploads under public/ with original extension .js .html .svg; require()/import()/vm of an uploaded path; multer diskStorage destination under public; ServeStaticModule rootPath over uploads; .html or .svg served inline as text/html or image/svg+xml; multer without limits  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3) [21](./sources.md#s21) [31](./sources.md#s31)
- **D02-003** Values passed to path.join or path.resolve must be checked for traversal before use, and string-replace blacklists of ../ are not enough.  
  Tech: express,node,js,ts,web. Method: pattern + flow + review. Detect: source: Express req data or function parameter (also destructured); sinks: path.join(..., x, ...), path.resolve(..., x, ...), direct or via variable; sanitizers recognised by semgrep: replace or indexOf calls; bad: string replace of '../' (bypass ....//); sendFile without root option; fix: startsWith(path.resolve(base) + path.sep)  
  Existing: semgrep express-path-join-resolve-traversal; semgrep path-join-resolve-traversal; njsscan join_resolve_path_traversal. Sources: [3](./sources.md#s3) [37](./sources.md#s37) [38](./sources.md#s38)
- **D02-013** Archive entry names must be validated before use as a write target, so ../ in an entry cannot escape the extraction directory (zip slip), and vulnerable extractor versions are patched.  
  Tech: ts,node,js,npm. Method: pattern + flow + dependency. Detect: entry.pipe(fs.createWriteStream(path.join(dest, entry.path))) in unzip, adm-zip, jszip loops with no startsWith(dest) check; adm-zip extractAllTo, unzipper.Extract, tar older than 6.1.9; vulnerable library version in lockfile; fixed target folders  
  Existing: semgrep zip-slip; semgrep zip-slip rules; codeql js/zipslip. Sources: [2](./sources.md#s2) [8](./sources.md#s8) [39](./sources.md#s39)
- **D02-021** File paths, redirect targets, dynamic includes and shell arguments are built only from allowlisted values or index maps.  
  Tech: node,express,ts,js. Method: flow + pattern. Detect: req.* values reaching res.sendFile, res.download, res.redirect(req.query.url), fs calls, child_process calls, require(req.query.x), import(userValue); path.join(root, req.*) lacking resolve plus startsWith(root + sep); express.static with user-controlled root  
  Existing: ESLint security/detect-non-literal-fs-filename; ESLint security/detect-non-literal-require. Sources: [4](./sources.md#s4) [7](./sources.md#s7) [21](./sources.md#s21)
- **D02-002** fs functions must not receive a non-static path argument, since the value may be attacker controlled.  
  Tech: node,express,js,ts. Method: lint + pattern + flow. Detect: ESLint security/detect-non-literal-fs-filename: CallExpression on fs, node:fs, fs/promises, fs-extra with a non-static path argument at the table index; semgrep: any function parameter used as file name of fs/appendFile/chmod calls (callback, sync, promise forms); literal-only calls skipped  
  Existing: semgrep detect-non-literal-fs-filename; eslint security/detect-non-literal-fs-filename. Sources: [37](./sources.md#s37) [40](./sources.md#s40)
- **D02-004** res.sendFile and res.download must be given a constant root option, and the root must never come from request data.  
  Tech: express,node,js. Method: pattern + flow. Detect: res.sendFile(req.params.name) or res.sendfile with no options object; res.download(userPath) resolved against cwd; {root: req.query.dir}; root set to a broad parent folder; symlinks inside root  
  Existing: semgrep express-res-sendfile. Sources: [21h](./sources.md#s21h) [37](./sources.md#s37)
- **D02-018** A request-controlled object must not be passed as data or options of a template render, because engines may read files or execute code from its keys.  
  Tech: node,express,js,ts. Method: flow. Detect: res.render("view", req.body); res.render("view", { ...req.query }); RES.render(view, req-derived object) without the hbs import; engines reading options such as layout or settings  
  Existing: njsscan express_lfr_warning; codeql js/template-object-injection. Sources: [38](./sources.md#s38) [39](./sources.md#s39)
- **D02-005** Path containment checks must resolve symlinks first, so a path inside the base directory is still inside after resolving links.  
  Tech: node. Method: pattern + review. Detect: startsWith(baseDir) on an unresolved path; path.resolve without fs.realpath before the containment check  
  Existing: none. Sources: [12](./sources.md#s12)
- **D02-007** Upload filenames with double extensions, null bytes, colons or case tricks are rejected.  
  Tech: node,ts. Method: pattern. Detect: originalname containing %00, \0, ':' or multiple dots; case-sensitive comparison of the extension without toLowerCase  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-008** When client filenames are kept, their length and characters are restricted, leading dot or hyphen is rejected, and the resolved path stays inside the upload directory.  
  Tech: node,ts. Method: flow + review. Detect: path.resolve(dir, name).startsWith(dir + path.sep) check missing; path.basename not applied; leading '-' or '.' not rejected  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-009** Users cannot upload per-directory server config files such as .htaccess, web.config or .user.ini into a served directory.  
  Tech: node,docker. Method: pattern. Detect: upload filter that does not block names beginning with a dot or named web.config/.htaccess when stored in a served path  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-010** User provided files are served with Content-Disposition: attachment, a safe Content-Type and nosniff.  
  Tech: express,nest,next,cloudflare. Method: runtime header + pattern. Detect: res.download(), res.attachment(), res.sendFile of uploads without Content-Disposition: attachment; Content-Type application/octet-stream for unknown types; X-Content-Type-Options: nosniff  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-012** express.static sets dotfiles: 'ignore' and its root contains no .env, .git, backups or source.  
  Tech: express. Method: pattern. Detect: express.static(dir) without {dotfiles:'ignore'} on Express 4 (files inside dot directories such as .git/config are served); dotfiles: 'allow'; static root containing .env, .git, backups, source  
  Existing: none. Sources: [21h](./sources.md#s21h)
- **D02-014** Entries of unzip or unzipper style archives must not be written under their stored name.  
  Tech: node,js,ts. Method: pattern. Detect: files unzip or unzipper: X.pipe(Parse()).on("entry", ...) piped into fs.createWriteStream, writeFile or writeFileSync with an unchecked path; variant Parse(...).on("entry", fn) with no indexOf("..") test or basename; safe form joins dir with path.basename(name)  
  Existing: njsscan zip_path_overwrite; njsscan zip_path_overwrite2. Sources: [38](./sources.md#s38)
- **D02-015** adm-zip extraction (extractAllTo and per-entry writes) must not write outside the target directory.  
  Tech: node,js,ts. Method: pattern. Detect: file requires adm-zip; zipEntries.forEach callback calling fs.createWriteStream, writeFile or writeFileSync, no basename or indexOf guard  
  Existing: njsscan admzip_path_overwrite. Sources: [38](./sources.md#s38)
- **D02-016** tar-stream extraction must not write entries under untrusted names.  
  Tech: node,js,ts. Method: pattern. Detect: file requires tar-stream; EXTRACT.on("entry", fn) writing with fs without basename or indexOf guard  
  Existing: njsscan tar_path_overwrite. Sources: [38](./sources.md#s38)
- **D02-017** Request data in res.render options with the hbs engine can read local files.  
  Tech: node,express,js,ts. Method: flow. Detect: file requires hbs and express; RES.render(view, req.query or req.body value)  
  Existing: njsscan express_lfr. Sources: [38](./sources.md#s38)
- **D02-019** Client-supplied object keys or bucket names are not used directly to read or write cloud storage.  
  Tech: node,web. Method: flow. Detect: req.query/body value reaching s3.getObject/putObject Key, GCS or Azure blob names, or a bucket name, without a prefix check or allow-list  
  Existing: none. Sources: [3](./sources.md#s3)
- **D02-020** User input placed in client-side request paths is encoded so ../ sequences cannot redirect a fetch to another API endpoint.  
  Tech: react,next,js,ts,web. Method: flow + pattern. Detect: fetch(`/api/users/${id}`) or axios.get(`/items/${param}`) with id from route, query or hash and no encodeURIComponent or validation; probe ..%2f..%2fadmin; combined with CSRF on same-site GET actions  
  Existing: none. Sources: [3](./sources.md#s3)
- **D02-022** Data received from the network must not be written to a file without validation.  
  Tech: js,ts,node. Method: flow. Detect: http.get(url, res => res.pipe(fs.createWriteStream(path))); fs.writeFile(f, await (await fetch(u)).text())  
  Existing: codeql js/http-to-file-access. Sources: [39](./sources.md#s39)
- **D02-023** A file-extension check alone is not relied on, and backup files (.bak, .kdbx, .pyc) are not served.  
  Tech: node,express. Method: review + dynamic. Detect: app.use('/ftp(?!/quarantine)/:file', servePublicFiles()); extension allowlist (.md, .pdf) bypassed with %2500 poison null byte  
  Existing: none. Sources: [8](./sources.md#s8)

<a id="c07"></a>
## C07 Cross-site scripting (CWE-79, OWASP A03)

- **D03-001** Untrusted or non-literal values must not be assigned to innerHTML or outerHTML; use textContent, createTextNode or a framework text binding.  
  Tech: react,js,ts,web. Method: pattern + flow + lint. Detect: assignment (= and +=) to .innerHTML/.outerHTML with a non-literal value; ref.current.innerHTML from component params; safe sinks textContent, insertAdjacentText, createTextNode, value, className; ESLint option variableTracing; typed HTMLElement check; client code el.innerHTML = users[i].name  
  Existing: ESLint no-unsanitized/property; ESLint no-unsanitized/method; keur WEB-SEC-014; keur SEC-041; eslint sdl/no-inner-html; semgrep insecure-document-method; semgrep insecure-innerhtml; semgrep react-unsanitized-property. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [37](./sources.md#s37) [41](./sources.md#s41) [43](./sources.md#s43) [45](./sources.md#s45) [47](./sources.md#s47)
- **D03-024** Untrusted values in href, src or action attributes must be restricted to http and https (reject javascript:, data:, vbscript:) and encoded when building URLs.  
  Tech: react,next,js,ts,web. Method: pattern + flow. Detect: JSX <a href={x}>, <iframe src={x}>, <img src={x}> from props, query or API data without new URL(x).protocol allowlist; tainted URL to a.href, iframe.src, location.href, window.open; style.backgroundImage = `url(${x})`; a.setAttribute('href', x); component parameter used directly as href; JSX href\|src\|action\|formAction\|xlinkHref from non-literal; React.createElement with user-controlled href; regex ^https?: missing  
  Existing: ESLint react/jsx-no-script-url (literals only); keur WEB-SEC-022; keur WEB-SEC-024; semgrep react-href-var. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [26](./sources.md#s26) [37](./sources.md#s37)
- **D03-034** Untrusted data placed in HTML body, attribute, comment, JavaScript, CSS, URL or header context is encoded for that specific context at the output site, not only validated or filtered on input.  
  Tech: node,express,nest,next,react,web. Method: pattern + flow + lint + review. Detect: res.send/res.write with template strings containing req.*; string-built HTML; ejs <%-, pug !{}, handlebars {{{}}}; dangerouslySetInnerHTML, innerHTML, document.write, v-html; missing encoder (node-esapi, xss-filters, template auto-escape); stored profile fields returned unescaped; encoding just before the target for HTML, SQL, XML, LDAP, OS command  
  Existing: ESLint react/no-danger; ESLint react/jsx-no-script-url; ESLint no-unsanitized; semgrep express-xss. Sources: [2](./sources.md#s2) [4](./sources.md#s4) [6](./sources.md#s6) [7](./sources.md#s7) [13](./sources.md#s13)
- **D03-004** document.write and document.writeln must not receive non-literal markup; build DOM nodes instead.  
  Tech: web,js,ts. Method: pattern + lint. Detect: document.write(x) / document.writeln(x) where x is not a literal; sdl/no-document-write  
  Existing: eslint no-unsanitized/method; eslint sdl/no-document-write; keur WEB-SEC-014; keur SEC-041. Sources: [37](./sources.md#s37) [41](./sources.md#s41) [43](./sources.md#s43) [47](./sources.md#s47)
- **D03-008** Data from URL, hash, referrer, window.name, storage, cookie or postMessage must not reach HTML-rendering or code sinks (DOM XSS).  
  Tech: react,js,ts,web. Method: flow + lint. Detect: sources location.hash, location.search, location.href, document.URL, documentURI, document.referrer, document.cookie, window.name, localStorage, event.data; sinks innerHTML, outerHTML, document.write, insertAdjacentHTML, jQuery html/selector; taint through split, slice, substring, decodeURIComponent; var x = location.hash.split('#')[1]; document.write(x)  
  Existing: keur WEB-SEC-014; semgrep javascript dom-xss rules; njsscan dom_xss; eslint no-unsanitized/property; codeql js/xss. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [38](./sources.md#s38) [39](./sources.md#s39)
- **D03-013** HTML that must be rendered goes through a maintained allowlist sanitizer, not regexes, before it reaches a DOM or React sink.  
  Tech: js,ts,react. Method: pattern + flow + dependency. Detect: DOMPurify.sanitize / sanitize-html / isomorphic-dompurify before innerHTML, dangerouslySetInnerHTML, v-html, bypassSecurityTrustHtml, res.send of user HTML; custom replace(/<script/gi) filters; sanitizing before storing or rendering (WYSIWYG, comments)  
  Existing: ESLint react/no-danger; ESLint no-unsanitized/property. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [12](./sources.md#s12) [34](./sources.md#s34)
- **D03-018** dangerouslySetInnerHTML must only receive sanitized HTML (DOMPurify or equivalent), never raw user, database, markdown or component-prop data.  
  Tech: react,next,ts,js. Method: pattern + flow. Detect: JSX attribute dangerouslySetInnerHTML={{__html: x}} where x is not a literal and not the direct result of DOMPurify.sanitize(...); component props and parameters as source  
  Existing: ESLint react/no-danger; keur RCT-SEC-010; keur WEB-SEC-014; semgrep react-dangerouslysetinnerhtml. Sources: [1](./sources.md#s1) [24](./sources.md#s24) [37](./sources.md#s37) [47](./sources.md#s47)
- **D03-037** Request data must not be written straight into the response with res.write or res.send (reflected XSS).  
  Tech: express,node,js,ts. Method: pattern + flow + dynamic. Detect: source: Express handler req data; sinks res.write(x), res.send(x) unless a literal non-HTML content type is set; res.send(`<...${req.query.x}...>`); echoed values in HTML body, attribute, JavaScript, URL  
  Existing: semgrep direct-response-write; njsscan express_xss; codeql js/reflected-xss. Sources: [3](./sources.md#s3) [37](./sources.md#s37) [38](./sources.md#s38) [39](./sources.md#s39)
- **D03-046** EJS templates must print values with the escaping tag, not the raw output tag.  
  Tech: express,node,js. Method: pattern. Detect: EJS unescaped output tag <%- x %> (not include()) in .ejs/.ect views where x comes from the query string, a search term or stored fields; fix <%= %>  
  Existing: semgrep template-explicit-unescape; semgrep ejs-unescaped (raw output); semgrep ejs raw-output rules; njsscan ejs_ect_template. Sources: [37](./sources.md#s37) [38](./sources.md#s38) [44](./sources.md#s44) [45](./sources.md#s45)
- **D03-019** Any use of the dangerouslySetInnerHTML JSX attribute is flagged for review, including sanitized use.  
  Tech: react,js,ts. Method: lint + pattern. Detect: JSXAttribute name dangerouslySetInnerHTML on any element; option customComponentNames; JSX iframe without sandbox attribute (react/iframe-missing-sandbox)  
  Existing: ESLint react/no-danger; ESLint react/iframe-missing-sandbox. Sources: [26](./sources.md#s26) [27](./sources.md#s27) [43](./sources.md#s43)
- **D03-045** Values read from storage, such as file names, database fields, headers or logs, or stored user content shown to another user or in admin tools, must be encoded or sanitised when rendered.  
  Tech: js,ts,node,express,web. Method: flow + dynamic. Detect: file name source, user controlled torrent info, database fields written by one user and rendered unescaped for another; rich text stored raw and rendered with dangerouslySetInnerHTML; req.headers[...] (true-client-ip) saved and rendered; logs viewed in admin UI  
  Existing: codeql js/stored-xss. Sources: [3](./sources.md#s3) [8](./sources.md#s8) [39](./sources.md#s39)
- **D03-057** Template engine markup escaping must not be switched off.  
  Tech: node,js,ts,web. Method: pattern + lint. Detect: assignment $OBJ.escapeMarkup = false  
  Existing: semgrep detect-disable-mustache-escape; njsscan xss_disable_mustache_escape; eslint security/detect-disable-mustache-escape. Sources: [37](./sources.md#s37) [38](./sources.md#s38) [40](./sources.md#s40)
- **D03-076** Responses that echo JSON or user text carry an explicit non-HTML content type (and nosniff) so they are not rendered as HTML.  
  Tech: express,nest,node,web. Method: pattern + runtime header. Detect: res.send(`...${req.params.x}...`) or res.send('x' + req.query.y) without res.type('text/plain') or res.json; JSON API reflecting input with text/html; res.send(JSON.stringify(x)); res.type('html') on JSON data; missing X-Content-Type-Options  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [21f](./sources.md#s21f)
- **D03-009** Text read back from an input or DOM node must be treated as untrusted again and not written as HTML, since that undoes earlier escaping.  
  Tech: js,ts,react,web. Method: flow. Detect: document.forms[x].elements[y].value, input.value, dom property source, jQuery .text(), d3 text flowing to innerHTML or document.write  
  Existing: codeql js/xss-through-dom. Sources: [1](./sources.md#s1) [39](./sources.md#s39)
- **D03-020** An element must not have both children and dangerouslySetInnerHTML.  
  Tech: react,js,ts. Method: lint. Detect: JSXElement with dangerouslySetInnerHTML and non-empty children, children prop, spread variable or createElement children argument  
  Existing: ESLint react/no-danger-with-children. Sources: [24](./sources.md#s24) [26](./sources.md#s26)
- **D03-025** A javascript: URL literal in a link-like JSX attribute is flagged, including variants with control characters, spaces, tab or newline.  
  Tech: react,js,ts. Method: lint + pattern. Detect: JSXAttribute href on a (default link components; configurable name/props pairs, includeFromSettings) with a Literal parsing via new URL() to protocol javascript:; literals only  
  Existing: ESLint react/jsx-no-script-url. Sources: [26](./sources.md#s26) [27](./sources.md#s27)
- **D03-030** Untrusted data must not be interpolated into CSS source or style attributes.  
  Tech: web,react. Method: pattern + flow + dynamic. Detect: template strings in <style> or style attribute containing ${x}; element.style.cssText = x; styled-components or emotion css with user input; React style={{...userObject}}; user-provided CSS or theme values; attribute-selector exfiltration; use style.setProperty with a fixed property and allowlisted value  
  Existing: keur WEB-SEC-024. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D03-047** Handlebars and Mustache templates must not print unescaped variables.  
  Tech: node,express,js. Method: pattern. Detect: triple braces {{{x}}} or double brace followed by ampersand {{& x}} in template files  
  Existing: semgrep template-explicit-unescape; njsscan handlebar_mustache_template. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D03-048** Pug templates must not use unescaped buffered code or unescaped interpolation.  
  Tech: node,express,js. Method: pattern. Detect: != buffered output or !{expr} interpolation in .pug or .jade files  
  Existing: semgrep template-explicit-unescape; njsscan pug_jade_template. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D03-067** Vue templates must not bind untrusted data with v-html.  
  Tech: vue,web,js. Method: pattern. Detect: v-html="..." attribute in template text  
  Existing: semgrep avoid-v-html; njsscan vue_template; eslint vue/no-v-html. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D03-068** serialize-javascript must not be called with unsafe: true on untrusted data.  
  Tech: node,js,ts. Method: pattern. Detect: $S(data, {unsafe: true}) with $S = require('serialize-javascript') and no escape or encodeURI around it  
  Existing: semgrep unsafe-serialize-javascript; njsscan xss_serialize_javascript. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D03-069** Server rendered inline scripts must embed data through a serializer that escapes < and U+2028/2029, not raw JSON.stringify.  
  Tech: node,express,next,js,ts. Method: pattern + flow. Detect: <script>window.__DATA__=${JSON.stringify(x)}</script> in SSR templates without serialize-javascript or replace(/</g,'\\u003c'); dangerouslySetInnerHTML with JSON  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2)
- **D03-071** User supplied Markdown, CSS, XSL or BBCode is sanitized or has raw HTML and scripting disabled, and marked is patched.  
  Tech: node,react,js,ts. Method: pattern + config + dependency. Detect: markdown-it({html:true}); marked(userText) output without sanitizer or DOMPurify; showdown; remark with rehype-raw and no rehype-sanitize; user CSS injected into style tags; [x](javascript:alert(1)) links  
  Existing: none. Sources: [2](./sources.md#s2) [6](./sources.md#s6)
- **D03-072** Uploaded or user supplied SVG, HTML and similar files cannot execute script when opened or shown.  
  Tech: node,react,js,ts,web. Method: pattern + review + dynamic. Detect: accepts image/svg+xml uploads and serves them inline from the app origin; no DOMPurify USE_PROFILES svg or svgo/sanitize step; <img>-only rendering is fine; SVG with foreignObject  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3)
- **D03-081** The jQuery .html(value) setter must not be used with non-literal content.  
  Tech: js,ts,web. Method: lint + pattern. Detect: $X.html(arg) where arg is not a string literal (empty string and null exempt); no-argument getter is allowed  
  Existing: semgrep prohibit-jquery-html; eslint sdl/no-html-method. Sources: [37](./sources.md#s37) [43](./sources.md#s43)
- **D03-088** String replace with a single-character string search only replaces the first match, and escaping must also escape the escape character; use a global regex.  
  Tech: js,ts,node,web. Method: pattern. Detect: $STR.replace("c", ...) with a one-character string such as quotes or angle brackets; s.replace("'", "\\'"); s.replace(/'/g, "\\'") without escaping backslashes  
  Existing: semgrep incomplete-sanitization; codeql js/incomplete-sanitization. Sources: [37](./sources.md#s37) [39](./sources.md#s39)
- **D03-090** Removing a multi-character pattern with a single non-recursive replace lets the unsafe text reappear.  
  Tech: node,express,npm,js,ts,web. Method: pattern + review. Detect: s.replace(/<script/g, "") so "<scr<scriptipt" survives; single-pass /<script>/gi removal on comment or profile field; on* attribute removal; CSP value built from stored user data  
  Existing: codeql js/incomplete-multi-character-sanitization; semgrep none. Sources: [8](./sources.md#s8) [39](./sources.md#s39)
- **D03-094** String parameters, query parameters or user data must not reach the DomSanitizer bypassSecurityTrust methods.  
  Tech: angular,ts. Method: pattern + flow. Detect: source: function parameters typed string, query params; sink: this.sanitizer.bypassSecurityTrustHtml/Style/Script/Url/ResourceUrl(x)  
  Existing: eslint-plugin-angular none; semgrep angular-bypass-security-trust; semgrep angular-bypasssecuritytrust. Sources: [8](./sources.md#s8) [37](./sources.md#s37)
- **D03-100** Strict Contextual Escaping must stay on in an AngularJS app.  
  Tech: angular,js. Method: lint + pattern. Detect: $sceProvider.enabled(false) or any value other than literal true; $sceDelegate.trustAs(...); $sce.trustAs calls  
  Existing: semgrep detect-angular-sce-disabled; eslint sdl/no-angularjs-bypass-sce. Sources: [37](./sources.md#s37) [43](./sources.md#s43)
- **D03-111** DOM clobbering is avoided: scripts do not read globals or document properties that injected named elements can overwrite.  
  Tech: js,ts,web. Method: pattern + flow + review. Detect: reads of window[name] or document[name], implicit globals from element ids, window.x \|\| default, document.getElementById(...).href as trusted config, if (window.config); sanitizers strip id and name (DOMPurify SANITIZE_NAMED_PROPS); no state on document  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3)
- **D03-002** insertAdjacentHTML must only receive trusted markup in its second argument.  
  Tech: web,js,ts. Method: lint + pattern. Detect: call X.insertAdjacentHTML(position, html) with a non-literal, unescaped, unsanitised html argument  
  Existing: eslint no-unsanitized/method. Sources: [41](./sources.md#s41)
- **D03-003** createContextualFragment parses its argument as HTML and must not get untrusted strings.  
  Tech: web,js,ts. Method: lint + pattern. Detect: call X.createContextualFragment(html) with a non-literal, unescaped, unsanitised argument  
  Existing: eslint no-unsanitized/method. Sources: [41](./sources.md#s41)
- **D03-005** Parts of document.location or location must not be written into the page with document.write.  
  Tech: web,js. Method: pattern. Detect: document.write(<... location.X ...>) or document.write(<... document.location.X ...>)  
  Existing: semgrep dom-based-xss. Sources: [37](./sources.md#s37)
- **D03-006** The newer unsafe HTML setters must only get trusted values.  
  Tech: web,js,ts. Method: lint + pattern. Detect: setHTMLUnsafe, replaceWithHTMLUnsafe, beforeHTMLUnsafe, prependHTMLUnsafe, appendHTMLUnsafe and similar calls with non-literal markup  
  Existing: eslint no-unsanitized/method. Sources: [41](./sources.md#s41)
- **D03-007** Component parameters must not be passed to document.write, writeln or insertAdjacentHTML.  
  Tech: react,js,ts,web. Method: pattern + flow. Detect: source: function or component parameters; sinks: document.write/writeln(x), window.document.write(x), insertAdjacentHTML(pos, x)  
  Existing: semgrep react-unsanitized-method. Sources: [37](./sources.md#s37)
- **D03-011** EventSource URLs must be validated, and event.origin and event.data checked and handled as data.  
  Tech: js,ts. Method: flow. Detect: new EventSource(x) with tainted x; es.onmessage handler writing event.data to innerHTML  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-012** Untrusted variables must not reach string-eval sinks or inline script bodies.  
  Tech: js,ts. Method: pattern + flow. Detect: eval(x), new Function(x), setTimeout(string), setInterval(string) with tainted x  
  Existing: ESLint no-eval; ESLint no-implied-eval; ESLint no-new-func; keur SEC-011. Sources: [1](./sources.md#s1)
- **D03-014** Trusted Types must be enforced with no permissive default policy.  
  Tech: js,ts,react. Method: pattern + config. Detect: trustedTypes.createPolicy('default', ...) returning its input unchanged; sink assignment not preceded by a sanitizer; CSP lacks require-trusted-types-for 'script'  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-015** Sanitized HTML must not be modified between DOMPurify.sanitize and the sink.  
  Tech: js,ts,react. Method: flow. Detect: string manipulation (replace, concat, markdown) between DOMPurify.sanitize() and innerHTML or dangerouslySetInnerHTML  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-016** Sanitiser configuration must stay restrictive and its allowlists must not be widened without need.  
  Tech: web. Method: pattern + review. Detect: DOMPurify.sanitize with ADD_TAGS, ADD_ATTR, ALLOW_UNKNOWN_PROTOCOLS or emptied FORBID lists; custom allowlists  
  Existing: none. Sources: [34](./sources.md#s34)
- **D03-017** Framework escape hatches never receive untrusted input.  
  Tech: react,vue,angular. Method: pattern + flow. Detect: JSX dangerouslySetInnerHTML, template v-html, DomSanitizer.bypassSecurityTrustHtml/Script/Style/Url/ResourceUrl; flow: value not from a literal or a sanitizer  
  Existing: ESLint react/no-danger; semgrep react-dangerouslysetinnerhtml. Sources: [1](./sources.md#s1)
- **D03-021** The {__html} object should be built next to the code that produces the HTML so every raw HTML use stays reviewable.  
  Tech: react,js,ts. Method: review. Detect: { __html: x } created in one module and passed through props or context to a component that sets innerHTML  
  Existing: none. Sources: [24](./sources.md#s24)
- **D03-022** Use of the ref prop is a DOM access risk when refs write innerHTML or outerHTML.  
  Tech: react,js,ts. Method: pattern + review. Detect: JSXAttribute ref; ref.current.innerHTML\|outerHTML\|insertAdjacentHTML assignment or call with non-literal argument; string refs  
  Existing: ESLint react/no-string-refs (string refs only). Sources: [27](./sources.md#s27)
- **D03-023** Props must not be spread onto DOM elements because attacker supplied attributes pass through.  
  Tech: react,ts,js. Method: pattern. Detect: JSX <X {...props} />  
  Existing: semgrep react-props-spreading. Sources: [37](./sources.md#s37)
- **D03-026** Query parameter values placed in URLs must be encoded with encodeURIComponent.  
  Tech: js,ts. Method: pattern. Detect: string concatenation "https://host/path?x=" + param without encodeURIComponent(param); prefer new URL() and URLSearchParams  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-027** HTML attribute values in templates must be quoted and attribute names kept fixed.  
  Tech: web,react. Method: pattern. Detect: template attribute without quotes such as <input value=${x}>; dynamic attribute name such as <div ${name}=...>  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-028** Event handler attributes must not be built from strings; assign functions with addEventListener or React onClick.  
  Tech: js,react. Method: pattern. Detect: setAttribute('on...', x); element.setAttribute(name, x) with dynamic name; HTML string containing onclick= or srcdoc=; element.onclick = "string"  
  Existing: ESLint no-unsanitized/method. Sources: [1](./sources.md#s1)
- **D03-029** Output encoding must be applied once and per context; pre-encoding before textContent or setAttribute causes double encoding.  
  Tech: web. Method: review. Detect: encoder call (escape-html, he.encode, lodash escape) followed by textContent, setAttribute or a framework binding that already escapes  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-031** document.createElement must receive a constant or allowlisted tag name.  
  Tech: js. Method: flow. Detect: document.createElement(x) with tainted x not checked against a Set of allowed tags; special risk for script and iframe  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-032** innerText is not a safe sink on script or style elements created dynamically.  
  Tech: js. Method: pattern. Detect: const s = document.createElement('script'); s.innerText = x; s.textContent = x; s.text = x  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-033** XSS defense must not rely on a global request interceptor that encodes or filters all input; encode at output.  
  Tech: node,express. Method: review. Detect: app.use() middleware rewriting req.body/req.query with escape or sanitize on every request (xss-clean, express-sanitizer, global ValidationPipe transform)  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-035** Untrusted data must not be placed in script blocks, comments, attribute names, tag names or style blocks of a page.  
  Tech: node,web. Method: flow + review. Detect: template or string concatenation putting request or database data inside <script>, <style>, HTML comments, attribute names, tag names  
  Existing: none. Sources: [9](./sources.md#s9)
- **D03-036** Output encoding uses the right encoder per context: escape-html only for HTML text and quoted attributes, rendered user HTML via DOMPurify with jsdom or sanitize-html, and node-esapi is not used.  
  Tech: node,express. Method: pattern + flow. Detect: res.send/res.write of a string containing a request value with an HTML content type; unescaped template output (EJS <%- %>, Handlebars {{{ }}}, Pug !=); dependency on deprecated node-esapi  
  Existing: semgrep express xss rules; keur SEC-041; hardening H9 for deprecated libs. Sources: [1](./sources.md#s1)
- **D03-038** Request data must not be concatenated, formatted or interpolated into a hand-built HTML string.  
  Tech: express,node,js,ts. Method: pattern + flow. Detect: source: Express handler req data or Lambda event; sinks "<tag" + x, .concat, util.format, template literal containing tag text  
  Existing: semgrep tainted-html-string; semgrep raw-html-format. Sources: [37](./sources.md#s37)
- **D03-039** The Lambda event must not be placed in the body of a response whose content type is text/html.  
  Tech: node,js. Method: pattern + flow. Detect: source: handler event parameter; sink: body of returned object literal with headers Content-Type text/html  
  Existing: semgrep tainted-html-response. Sources: [37](./sources.md#s37)
- **D03-040** A template literal that looks like HTML and interpolates variables is a likely unescaped injection point.  
  Tech: js,ts,web. Method: pattern. Detect: template literal where text before or after an interpolation matches an opening or closing tag start  
  Existing: semgrep html-in-template-string. Sources: [37](./sources.md#s37)
- **D03-041** location.href, hash or search must not be concatenated or joined into an HTML string.  
  Tech: web,js. Method: pattern + flow. Detect: sources location.href, location.hash, location.search; sinks string + expr or [..].join where a side starts or ends an HTML tag  
  Existing: semgrep raw-html-concat. Sources: [37](./sources.md#s37)
- **D03-042** An array joined into an HTML string with non-literal elements can carry unescaped data.  
  Tech: web,js. Method: pattern. Detect: [..., x, ...].join(...) where an element looks like an opening or closing tag  
  Existing: semgrep raw-html-join. Sources: [37](./sources.md#s37)
- **D03-043** A value returned from an unknown function must not be combined with a string that contains an opening script tag.  
  Tech: js,web. Method: pattern. Detect: $UNK = anyFunc(...); then a call receiving an expression mixing $UNK with text matching <script  
  Existing: semgrep unknown-value-with-script-tag. Sources: [37](./sources.md#s37)
- **D03-044** An error message that can contain user input must not be written into an HTML response or the DOM without escaping.  
  Tech: js,ts,node,express,web. Method: flow. Detect: sources: xss source, JSON schema validation error; bad: res.send("<p>" + err.message + "</p>")  
  Existing: codeql js/xss-through-exception. Sources: [39](./sources.md#s39)
- **D03-049** Pug templates must not spread attributes with &attributes from user data.  
  Tech: express,node. Method: pattern. Detect: token &attributes on a line of Pug text  
  Existing: semgrep template-and-attributes. Sources: [37](./sources.md#s37)
- **D03-050** Pug anchor tags must not take a variable as the href value.  
  Tech: express,node. Method: pattern. Detect: a(...href=value) where value is not a quoted literal  
  Existing: semgrep var-in-href. Sources: [37](./sources.md#s37)
- **D03-051** EJS template variables must not be placed in the href of an anchor because javascript: URLs execute.  
  Tech: express,node. Method: pattern. Detect: anchor tag whose href value contains an EJS output tag not preceded by a path or query separator  
  Existing: semgrep var-in-href. Sources: [37](./sources.md#s37)
- **D03-052** EJS template variables must not be used as the src of a script tag.  
  Tech: express,node. Method: pattern. Detect: EJS scriptlet tag inside a script tag src attribute  
  Existing: semgrep var-in-script-src. Sources: [37](./sources.md#s37)
- **D03-053** EJS template variables must not be printed inside a script block.  
  Tech: express,node. Method: pattern. Detect: EJS tag inside <script> ... </script> that is not part of a script attribute with literal value  
  Existing: semgrep var-in-script-tag. Sources: [37](./sources.md#s37)
- **D03-054** Mustache variables must not be printed inside a script block.  
  Tech: express,node. Method: pattern. Detect: Mustache double-brace tag inside <script> ... </script>  
  Existing: semgrep var-in-script-tag. Sources: [37](./sources.md#s37)
- **D03-055** Pug script tags must not be assigned a variable or concatenated expression as content.  
  Tech: express,node. Method: pattern. Detect: Pug text: script = variable, script = text + var, and the same with an attribute list  
  Existing: semgrep var-in-script-tag. Sources: [37](./sources.md#s37)
- **D03-056** The Mustache escape function must not be replaced.  
  Tech: express,node,js. Method: pattern. Detect: assignment Mustache.escape = ... (or $M.escape = ... where $M = require("mustache"))  
  Existing: semgrep escape-function-overwrite. Sources: [37](./sources.md#s37)
- **D03-058** Handlebars SafeString must not wrap untrusted data.  
  Tech: node,js,ts. Method: pattern. Detect: X.SafeString(...) or new Handlebars.SafeString(...)  
  Existing: njsscan handlebars_safestring. Sources: [38](./sources.md#s38)
- **D03-059** Handlebars compile must not set noEscape.  
  Tech: node,js,ts. Method: pattern. Detect: X.compile(..., {noEscape: true}, ...)  
  Existing: njsscan handlebars_noescape. Sources: [38](./sources.md#s38)
- **D03-060** Squirrelly auto-escaping must not be turned off.  
  Tech: node,js,ts. Method: pattern. Detect: X.autoEscaping(false)  
  Existing: njsscan squirrelly_autoescape. Sources: [38](./sources.md#s38)
- **D03-061** Squirrelly templates must not use the safe filter on untrusted data.  
  Tech: node,js. Method: pattern. Detect: {{ x \| safe }} in template files  
  Existing: njsscan squirrelly_template. Sources: [38](./sources.md#s38)
- **D03-062** Dust templates must not print unescaped variables.  
  Tech: node,js. Method: pattern. Detect: {name\|s} suppression filter inside braces  
  Existing: njsscan dust_template. Sources: [38](./sources.md#s38)
- **D03-063** Underscore _.unescape on untrusted input reintroduces markup.  
  Tech: node,js. Method: pattern. Detect: _.unescape(...)  
  Existing: njsscan underscore_template. Sources: [38](./sources.md#s38)
- **D03-064** Hugo templates must not mark untrusted data as safeURL, safeHTML, safeCSS, safeJS or safeHTMLAttr.  
  Tech: web. Method: pattern. Detect: {{ x \| safeHTML }} and related safe* filters  
  Existing: njsscan hugo_template. Sources: [38](./sources.md#s38)
- **D03-065** The template engine auto-escape must be on and not turned off.  
  Tech: node,express,js. Method: config + pattern. Detect: swig.init({ autoescape: false }); autoescape: true is the default; template raw-output tags for user fields  
  Existing: eslint-plugin-security none; semgrep template-autoescape rules. Sources: [6](./sources.md#s6)
- **D03-066** Templates use the escaped syntax, and the raw syntax only for HTML the code itself produced.  
  Tech: express. Method: pattern. Detect: EJS <%- x %>, Pug !{x} and p!= x, Handlebars {{{x}}} in view files where x comes from a request or database  
  Existing: none. Sources: [21f](./sources.md#s21f)
- **D03-070** react-markdown must not be set to allow raw HTML, unescaped HTML or custom link and image URI transforms.  
  Tech: react,ts,js. Method: pattern. Detect: in a file importing react-markdown (or react-markdown/with-html): allowDangerousHtml, escapeHtml={false}, custom transformLinkUri/transformImageUri  
  Existing: semgrep react-markdown-insecure-html. Sources: [37](./sources.md#s37)
- **D03-073** images.dangerouslyAllowSVG without a restrictive CSP allows script in SVG files.  
  Tech: next. Method: config. Detect: dangerouslyAllowSVG: true without contentSecurityPolicy "script-src 'none'" and contentDispositionType attachment  
  Existing: none. Sources: [47](./sources.md#s47)
- **D03-074** Public access to uploads goes through a handler that maps an id to a file and sets safe headers.  
  Tech: node,express. Method: pattern + runtime header. Detect: express.static(uploadDir) without Content-Disposition: attachment, X-Content-Type-Options: nosniff or a restrictive CSP on served user files; SVG and HTML served inline  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-075** Uploaded files are stored outside every express.static directory so uploaded HTML or SVG cannot run from the app origin.  
  Tech: express. Method: pattern + review. Detect: multer destination or disk path inside public/ or the static root; sendFile serving uploaded HTML or SVG inline instead of as attachment  
  Existing: none. Sources: [21h](./sources.md#s21h)
- **D03-077** HTML responses declare Content-Type text/html; charset=UTF-8 and user-controlled content is not served with a guessable type.  
  Tech: express,nest,next,cloudflare. Method: runtime header. Detect: Content-Type on HTML includes charset=UTF-8; res.type('html') or res.send of user uploaded content; Workers new Response(body, {headers:{'Content-Type': ...}})  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-078** fbjs createNodesFromMarkup must only get literal strings.  
  Tech: js,web. Method: pattern. Detect: createNodesFromMarkup(x) or $X.createNodesFromMarkup(x) where x is not a literal  
  Existing: semgrep insecure-createnodesfrommarkup. Sources: [37](./sources.md#s37)
- **D03-079** jQuery HTML-inserting and script-loading methods must not receive non-literal arguments.  
  Tech: js,web. Method: pattern. Detect: $ or jQuery or $(...) calls of html, append, prepend, wrap, wrapInner, wrapAll, before, after, globalEval, getScript with non-literal argument  
  Existing: semgrep jquery-insecure-method. Sources: [37](./sources.md#s37)
- **D03-080** The jQuery $ function must not be called with a value derived from window or location, nor a function parameter.  
  Tech: js,web. Method: pattern. Detect: $(<... window ...>), $(<... location ...>), the same through a local variable, and a function parameter  
  Existing: semgrep jquery-insecure-selector. Sources: [37](./sources.md#s37)
- **D03-082** A jQuery plugin option used as a selector or HTML string is unsafe, since <img onerror=...> is treated as markup.  
  Tech: js,web. Method: flow. Detect: sources: jQuery plugin options; sinks: ambiguous html or selector argument  
  Existing: codeql js/unsafe-jquery-plugin. Sources: [39](./sources.md#s39)
- **D03-083** A library function that builds an HTML string from its parameters and returns or inserts it is flagged, because callers may pass unsafe fragments.  
  Tech: js,ts,react,web. Method: flow. Detect: sources: external input, jQuery plugin options; sinks: xss sink; exported function concatenating parameters into HTML  
  Existing: codeql js/html-constructed-from-input. Sources: [39](./sources.md#s39)
- **D03-084** Monaco hover content must not enable HTML support or trusted content for non-literal text.  
  Tech: js,web. Method: pattern. Detect: in a file importing monaco-editor: object {value: x, supportHtml: true} or {value: x, isTrusted: true}  
  Existing: semgrep monaco-hover-htmlsupport. Sources: [37](./sources.md#s37)
- **D03-085** MSApp.execUnsafeLocalFunction skips script injection checks of Windows store apps.  
  Tech: web,js. Method: lint + pattern. Detect: CallExpression with one argument on MSApp.execUnsafeLocalFunction  
  Existing: eslint sdl/no-msapp-exec-unsafe. Sources: [43](./sources.md#s43)
- **D03-086** WinJS unsafe HTML helpers insert markup without input validation.  
  Tech: web,js. Method: lint + pattern. Detect: WinJS.Utilities insertAdjacent*, setInnerHTMLUnsafe, setOuterHTMLUnsafe  
  Existing: eslint sdl/no-winjs-html-unsafe. Sources: [43](./sources.md#s43)
- **D03-087** HTML escaping done by chaining string replace or replaceAll calls for < > " ' & is incomplete; use a vetted escaper.  
  Tech: js,ts,web. Method: pattern. Detect: $STR.replace/replaceAll('<','&lt;'), '>' to '&gt;', '"' to '&quot;', "'" to '&apos;', '&' to '&amp;'  
  Existing: semgrep detect-replaceall-sanitization. Sources: [37](./sources.md#s37)
- **D03-089** A regular expression that removes or matches HTML tags must handle uppercase, attributes, line breaks, unclosed tags and comments.  
  Tech: js,ts,node,web. Method: pattern. Detect: /<script.*?>.*?<\/script>/gi or /<script>/ replace as the only filter; fix: use a sanitiser  
  Existing: codeql js/bad-tag-filter. Sources: [39](./sources.md#s39)
- **D03-091** Escaping or unescaping in the wrong order or twice can reintroduce special characters or corrupt data.  
  Tech: js,ts,node,web. Method: pattern. Detect: s.replace(/</g,"&lt;").replace(/&/g,"&amp;"); unescape of &amp; before &lt;  
  Existing: codeql js/double-escaping. Sources: [39](./sources.md#s39)
- **D03-092** A value placed in an HTML attribute must have quotes escaped as well as angle brackets and ampersands.  
  Tech: js,ts,node,web. Method: flow. Detect: sources: incomplete html sanitizer; sanitizers: encoding sanitizer; s.replace(/</g,"&lt;") without quote escaping before attribute use  
  Existing: codeql js/incomplete-html-attribute-sanitization. Sources: [39](./sources.md#s39)
- **D03-093** Expanding self-closing tags such as <div/> into <div></div> after sanitising can turn harmless attribute text into markup.  
  Tech: js,ts,node,web. Method: pattern. Detect: html.replace(/<(\w+)([^>]*)\/>/g, "<$1$2></$1>") applied to sanitised content  
  Existing: codeql js/unsafe-html-expansion. Sources: [39](./sources.md#s39)
- **D03-095** Angular code must not call the DomSanitizer bypass methods without a reviewed reason.  
  Tech: angular,ts. Method: lint + pattern. Detect: CallExpression with argument and callee property matching bypassSecurityTrust(Html\|ResourceUrl\|Script\|Style\|Url)  
  Existing: eslint sdl/no-angular-bypass-sanitizer. Sources: [43](./sources.md#s43)
- **D03-096** Stored data such as product descriptions must not be rendered through bypassSecurityTrustHtml, and hand-written angle bracket encoding is not an accepted fix.  
  Tech: node,ts,angular. Method: pattern. Detect: this.encodeProductDescription(products) replacing < and > then [innerHTML] with bypassSecurityTrustHtml  
  Existing: semgrep angular-bypass-security-trust. Sources: [8](./sources.md#s8)
- **D03-097** Stored content is sanitized on the server too, since API-only XSS works without the frontend.  
  Tech: angular,ts. Method: review. Detect: POST/PUT on /api/Products or feedback storing <iframe src="javascript:alert(1)"> and returning it  
  Existing: none. Sources: [8](./sources.md#s8)
- **D03-098** AngularJS scope or browser-controlled data must not reach angular.element HTML-inserting methods.  
  Tech: angular,js. Method: pattern + flow. Detect: sources: $scope, $rootScope, $injector.get, location.search, $location.search(), decoded location.hash/href/document.URL, $http response data; sinks: angular.element(...).after/append/html/prepend/replaceWith/wrap  
  Existing: semgrep detect-angular-element-methods; semgrep detect-angular-element-taint. Sources: [37](./sources.md#s37)
- **D03-099** The $sceDelegateProvider resource URL allowlist must not contain the double-wildcard entry.  
  Tech: angular,js. Method: pattern. Detect: $sceDelegateProvider.resourceUrlWhitelist([...]) with '**' or a URL containing '**' after a prefix  
  Existing: semgrep detect-angular-resource-loading. Sources: [37](./sources.md#s37)
- **D03-101** A scope value must not be passed to $sce.trustAsCss in a controller.  
  Tech: angular,js. Method: pattern. Detect: inside app.controller(..., function($scope, $sce){...}): $sce.trustAsCss($scope.x) directly or via a local variable  
  Existing: semgrep detect-angular-trust-as-css-method. Sources: [37](./sources.md#s37)
- **D03-102** A scope value must not be passed to $sce.trustAsHtml in a controller.  
  Tech: angular,js. Method: pattern. Detect: inside app.controller(..., function($scope, $sce){...}): $sce.trustAsHtml($scope.x) directly or via a local variable  
  Existing: semgrep detect-angular-trust-as-html-method. Sources: [37](./sources.md#s37)
- **D03-103** A scope value must not be passed to $sce.trustAsJs in a controller.  
  Tech: angular,js. Method: pattern. Detect: inside app.controller(..., function($scope, $sce){...}): $sce.trustAsJs($scope.x) directly or via a local variable  
  Existing: semgrep detect-angular-trust-as-js-method. Sources: [37](./sources.md#s37)
- **D03-104** Controller scope properties must not flow into the generic $sce.trustAs or $sce.trustAsHtml calls.  
  Tech: angular,js. Method: pattern + flow. Detect: source: $scope.<prop> inside app.controller(..., function($scope, $sce){}); sinks: $sce.trustAs(...), $sce.trustAsHtml(...)  
  Existing: semgrep detect-angular-trust-as-method. Sources: [37](./sources.md#s37)
- **D03-105** A scope value must not be passed to $sce.trustAsResourceUrl in a controller.  
  Tech: angular,js. Method: pattern. Detect: inside app.controller(..., function($scope, $sce){...}): $sce.trustAsResourceUrl($scope.x) directly or via a local variable  
  Existing: semgrep detect-angular-trust-as-resourceurl-method. Sources: [37](./sources.md#s37)
- **D03-106** A scope value must not be passed to $sce.trustAsUrl in a controller.  
  Tech: angular,js. Method: pattern. Detect: inside app.controller(..., function($scope, $sce){...}): $sce.trustAsUrl($scope.x) directly or via a local variable  
  Existing: semgrep detect-angular-trust-as-url-method. Sources: [37](./sources.md#s37)
- **D03-107** Data given to $translateProvider.translations inside a controller must not come from user input.  
  Tech: angular,js. Method: pattern. Detect: $translateProvider.translations(lang, data) inside app.controller(..., function($scope, $sce){...})  
  Existing: semgrep detect-angular-translateprovider-translations-method. Sources: [37](./sources.md#s37)
- **D03-108** The AngularJS sanitizer must not have SVG support enabled.  
  Tech: angular,js. Method: lint + pattern. Detect: $sanitizeProvider.enableSvg(x) where x is not a literal false or 0  
  Existing: eslint sdl/no-angularjs-enable-svg. Sources: [43](./sources.md#s43)
- **D03-109** Custom href and img src sanitisation allow-lists in AngularJS need review because a loose regex re-allows javascript: URLs.  
  Tech: angular,js. Method: lint + pattern. Detect: $compileProvider.aHrefSanitizationWhitelist(...), imgSrcSanitizationWhitelist(...), aHrefSanitizationTrustedUrlList(...), imgSrcSanitizationTrustedUrlList(...)  
  Existing: eslint sdl/no-angularjs-sanitization-whitelist; eslint sdl/no-angular-sanitization-trusted-urls. Sources: [43](./sources.md#s43)
- **D03-110** React and Next.js dependency set should not include out of date plugins or components that weaken built-in escaping.  
  Tech: react,next. Method: dependency. Detect: lockfile entries for react, react-dom, next and html-rendering plugins versus advisories  
  Existing: none. Sources: [1](./sources.md#s1)
- **D03-112** Self-XSS paths that become exploitable through login CSRF or cookie injection are removed, and fields echo values safely.  
  Tech: web. Method: dynamic + review. Detect: payload typed in the victim's own session deliverable by a forced login, a cookie set via subdomain or a copy-paste  
  Existing: none. Sources: [3](./sources.md#s3)
- **D03-113** User input inserted into HTML cannot add tags, forms, links or attributes that change the page (phishing, content spoofing, dangling markup).  
  Tech: web,react. Method: flow + dynamic. Detect: reflected or stored values placed into markup without encoding; injected <form action>, <img src='http://evil/? (dangling markup)  
  Existing: none. Sources: [3](./sources.md#s3)
- **D03-114** Service workers are served from a controlled path with correct scope and Content-Type, cannot import scripts from input, and caches hold no sensitive data.  
  Tech: react,next,js,ts,web. Method: pattern + dynamic. Detect: navigator.serviceWorker.register(userControlledUrl); importScripts(location.search value); sw.js served from a path where uploads or user content live  
  Existing: none. Sources: [3](./sources.md#s3)
- **D03-115** Rendering a table cell with dangerouslySetInnerHTML from cell.getValue is stored XSS.  
  Tech: react,js,ts. Method: pattern + flow. Detect: dangerouslySetInnerHTML={{ __html: cell.getValue() }} or row.original in cell, header, footer render  
  Existing: keur RCT-SEC-010 (only listed variable names); ESLint react/no-danger. Sources: [47](./sources.md#s47)
- **D03-116** Building table cell markup with innerHTML or template interpolation of row values is XSS in non-React adapters.  
  Tech: js,ts,web. Method: pattern + flow. Detect: el.innerHTML = cell.getValue() or template literal HTML with row data  
  Existing: keur WEB-SEC-014. Sources: [47](./sources.md#s47)
- **D03-117** Header labels from user-configurable report definitions must not be rendered as HTML.  
  Tech: react,js,ts. Method: pattern + review. Detect: header: userLabel rendered through an HTML sink  
  Existing: none. Sources: [47](./sources.md#s47)
- **D03-118** Passing the output of a column cell function to an unescaped HTML sink bypasses flexRender escaping.  
  Tech: react,js,ts. Method: pattern. Detect: column.columnDef.cell( ... ) output assigned to innerHTML or dangerouslySetInnerHTML  
  Existing: none. Sources: [47](./sources.md#s47)
- **D03-119** Echoing globalFilter or columnFilters values into markup unescaped is reflected XSS.  
  Tech: react,js,ts. Method: pattern + flow. Detect: getState().globalFilter or a filter value flowing into dangerouslySetInnerHTML or innerHTML  
  Existing: none. Sources: [47](./sources.md#s47)
- **D03-139** Escaper and sanitiser names accepted by the no-unsanitized rules must match the project, or sanitised values are still flagged and unknown helpers pass.  
  Tech: web,js,ts. Method: lint + config. Detect: options escape.methods (default Sanitizer.unwrapSafeHTML, unwrapSafeHTML) and escape.taggedTemplates  
  Existing: eslint no-unsanitized/method; eslint no-unsanitized/property. Sources: [41](./sources.md#s41)
- **D03-140** Sink lists can be extended or replaced per project; custom HTML-taking functions should be added so they are linted.  
  Tech: web,js,ts. Method: lint + config. Detect: second rule option object mapping function or property name to {properties: [argIndex]} or {objectMatches}  
  Existing: eslint no-unsanitized/method. Sources: [41](./sources.md#s41)
- **D03-141** Variable tracing is limited to const or let strings built only from literals, so any other variable reaching a sink is reported.  
  Tech: web,js,ts. Method: lint + pattern. Detect: option variableTracing (default true); identifiers resolve to their initialiser; TemplateLiteral and BinaryExpression parts must be literals  
  Existing: eslint no-unsanitized/property. Sources: [41](./sources.md#s41)

<a id="c08"></a>
## C08 Server-side template injection (CWE-1336, OWASP A03)

- **D01-082** Templates are not compiled or rendered from untrusted strings; user input is passed to the engine as data, never as template source.  
  Tech: node,express,nest,next,ts,js,web. Method: pattern + flow + dependency. Detect: ejs.render(userStr), pug.compile(userStr), handlebars.compile(userStr), nunjucks.renderString(userStr), lodash.template(userStr), mustache, eta, squirrelly, hogan, dot, hamljs with user template; compile, render, compileClient; probes {{7*7}}, ${7*7}, <%= 7*7 %>, #{7*7}; vulnerable engine versions in the lockfile  
  Existing: semgrep ssti rules; semgrep express-insecure-template-usage; njsscan server_side_template_injection; semgrep ssti rules (partial). Sources: [2](./sources.md#s2) [3](./sources.md#s3) [8](./sources.md#s8) [37](./sources.md#s37) [38](./sources.md#s38)
- **D01-083** The res.render view name is fixed or picked from an allowlist, and the locals object is built field by field.  
  Tech: express,node,js. Method: flow + pattern. Detect: res.render(req.params.page), res.render(req.query.view), res.render(x, ...) with request data as first argument; res.render('x', req.query), res.render('x', {...req.body})  
  Existing: semgrep res-render-injection. Sources: [21f](./sources.md#s21f) [37](./sources.md#s37)
- **D01-084** Request body fields are not passed as-is to a template render call, because extra keys such as layout are interpreted by the view engine and allow local file inclusion.  
  Tech: node,express,js. Method: pattern + flow. Detect: res.render('account_details', req.body) with Handlebars/hbs/express-handlebars where the object is not whitelisted; attacker adds "layout": "./../package.json"  
  Existing: none. Sources: [44](./sources.md#s44)
- **D01-085** User input is not compiled as a client-side template or expression.  
  Tech: angular,vue,react,web. Method: flow + pattern. Detect: Vue.compile, new Vue({ template: input }), v-html with directives, $compile, ng-bind-html; {{constructor.constructor('alert(1)')()}} and {{7*7}} probes; server-rendered pages embedding input in templates  
  Existing: none. Sources: [3](./sources.md#s3)

<a id="c09"></a>
## C09 Prototype pollution (CWE-1321, OWASP A08)

- **D02-024** Untrusted objects must not reach a recursive merge, extend or set-by-path helper without rejecting the keys __proto__, constructor and prototype.  
  Tech: js,ts,node,express,web,npm. Method: flow + pattern + dependency. Detect: sinks: lodash merge/mergeWith/defaultsDeep/set/setWith/zipObjectDeep (old versions), $.extend(true, {}, input), deepmerge, deep-extend, hoek, mixin-deep, merge-deep, hand-written recursive merge, qs with allowPrototypes; sources: req.body/query/params, JSON.parse(input); sanitizer: key check for the three names; removing __proto__ alone is not enough because constructor.prototype is reachable; probes {"__proto__":{"x":1}} then check {}.x; vulnerable lodash, minimist, qs versions  
  Existing: semgrep prototype-pollution rules (partial); ESLint no-proto; codeql js/prototype-pollution. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [10](./sources.md#s10) [21i](./sources.md#s21i) [39](./sources.md#s39)
- **D02-025** Code avoids prototype pollution in general: no merging of untrusted objects into plain objects and no writes through __proto__, constructor.prototype or prototype keys taken from input.  
  Tech: js,ts,node. Method: pattern + flow + dependency. Detect: obj[key] = value or deep merge where key comes from input without a key check, Map or Object.create(null); recursive merge/extend/defaultsDeep/set (lodash <4.17.21, mixin-deep, minimist <1.2.6); JSON.parse result merged; Object.hasOwn; source: owasp Prototype_pollution  
  Existing: ESLint no-prototype-builtins; semgrep prototype-pollution; keur SEC-029, WEB-SEC-013; ESLint security/detect-object-injection (noisy). Sources: [2](./sources.md#s2) [47](./sources.md#s47)
- **D02-026** A recursive merge, clone, extend or set-by-path function must skip the keys __proto__, constructor and prototype.  
  Tech: node,js,ts,npm. Method: flow + pattern. Detect: function merge(dst, src) { for (k in src) { if (typeof src[k] === "object") merge(dst[k], src[k]); else dst[k] = src[k]; } }; inside for, while or forEach: $SMTH = $SMTH[$A] (also = ..., && z, \|\| z forms) without a guard on those keys  
  Existing: semgrep prototype-pollution-loop; codeql js/prototype-pollution-utility. Sources: [37](./sources.md#s37) [39](./sources.md#s39)
- **D02-029** Request data must not be used as a property name when writing to an object, or as an HTTP header name.  
  Tech: express,node,js,ts. Method: flow + pattern. Detect: obj[req.query.key] = req.query.value; res.setHeader(req.query.name, v); semgrep: index expression of $OBJ[x] = ... (not a literal key or value; prefixed or suffixed concatenation excluded; a fresh var not taken from req is a sanitizer); fix: Map or key allow-list  
  Existing: semgrep remote-property-injection; codeql js/remote-property-injection. Sources: [37](./sources.md#s37) [39](./sources.md#s39)
- **D02-031** Dictionaries keyed by untrusted strings use Map or prototype-less objects, and own-property checks use Object.hasOwn.  
  Tech: js,ts,node. Method: pattern + flow + review. Detect: computed write obj[key] = value on a {} literal where key is request-derived; lookup[userKey]; Object.create(null) or { __proto__: null } for map objects; obj.hasOwnProperty(key) (can be shadowed or absent); prefer Map, Object.hasOwn  
  Existing: ESLint security/detect-object-injection. Sources: [1](./sources.md#s1) [10](./sources.md#s10)
- **D02-034** Built-in prototypes are frozen at startup where compatible, and application code does not modify them.  
  Tech: node,js,ts. Method: pattern + dynamic + config. Detect: Object.freeze(Object.prototype), Object.freeze(Array.prototype), Object.freeze(Function.prototype), Object.freeze(globalThis) in bootstrap; --frozen-intrinsics (experimental); freezing is shallow and seal does not stop value changes; assignments to Array.prototype, Object.prototype, String.prototype members in app code  
  Existing: none. Sources: [1](./sources.md#s1) [10](./sources.md#s10)
- **D02-035** Node is started with --disable-proto=delete (or throw) as defense in depth.  
  Tech: node,docker,ci. Method: config. Detect: node --disable-proto=delete in package.json scripts, Dockerfile CMD/ENTRYPOINT, start command or NODE_OPTIONS; Object.freeze(Object.prototype)  
  Existing: none. Sources: [1](./sources.md#s1) [10](./sources.md#s10)
- **D02-027** Assignment obj[key] = ... with a dynamic key must be guarded against the keys constructor and __proto__.  
  Tech: node,js,ts. Method: pattern. Detect: $X[$B] = ... not guarded by an if testing 'constructor' or '__proto__', not in a counted for loop or forEach index, not assigning a literal  
  Existing: semgrep prototype-pollution-assignment. Sources: [37](./sources.md#s37)
- **D02-028** Two-level assignments obj[a][b] = v with both keys from input can write to Object.prototype and must be checked.  
  Tech: js,ts,node,express. Method: flow. Detect: obj[req.query.a][req.query.b] = v with no check against __proto__, constructor and prototype; fix: Object.create(null) or Map  
  Existing: codeql js/prototype-polluting-assignment. Sources: [39](./sources.md#s39)
- **D02-030** Computed property access obj[key] with a variable key is reviewed because it may reach prototype or internal properties.  
  Tech: node,js,ts. Method: lint + review. Detect: MemberExpression with computed true and property of type Identifier; message depends on parent (assigned, call sink, generic); very noisy with many false positives  
  Existing: eslint security/detect-object-injection. Sources: [40](./sources.md#s40)
- **D02-032** Index signatures over untrusted keys hide missing keys and invite prototype key problems; Map or a Record with a literal union is safer.  
  Tech: ts. Method: pattern. Detect: { [key: string]: T } used as a lookup for user supplied keys; obj[userKey] without own-property check  
  Existing: none. Sources: [33](./sources.md#s33)
- **D02-033** Parsed or copied untrusted data is schema-validated and __proto__ keys dropped before Object.assign or spread.  
  Tech: js,ts,node. Method: flow. Detect: Object.assign(target, JSON.parse(x)) or Object.assign(target, req.body) without a schema parse step; Object.assign triggers the setter, spread creates an own property  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-036** Dependencies that write to native prototypes or globals change behaviour for the whole process and need inspection.  
  Tech: node,js,ts,npm. Method: pattern + review. Detect: assignment to Array.prototype.X, String.prototype.X etc.; Object.defineProperty(NativeType.prototype, ...)  
  Existing: none. Sources: [42](./sources.md#s42)
- **D02-037** JSON from outside is parsed with a parser that drops __proto__ and constructor keys.  
  Tech: node,js,ts. Method: pattern. Detect: JSON.parse on request, queue or file data without secure-json-parse or bourne; Fastify has this built in  
  Existing: none. Sources: [12](./sources.md#s12)
- **D02-038** Polluted prototype values cannot turn into gadgets such as isAdmin, shell options, template options or outputFunctionName.  
  Tech: node,web. Method: dynamic + review. Detect: req.user.isAdmin true by inheritance; child_process options shell/env/NODE_OPTIONS taken from {} defaults; ejs or pug options; headers; mitigations Object.create(null), Map, Object.freeze(Object.prototype), node --disable-proto=delete  
  Existing: none. Sources: [3](./sources.md#s3)
- **D02-039** References to __proto__ in code point to pollution gadgets or deliberate pollution.  
  Tech: node,js,ts. Method: pattern. Detect: member access obj.__proto__.x, computed obj["__proto__"].x, and the string literal "__proto__"  
  Existing: none. Sources: [42](./sources.md#s42)
- **D02-040** Objects read from polluted prototypes without own-property guards allow response tampering, as in the axios advisory.  
  Tech: js,ts,npm. Method: dependency + pattern. Detect: axios versions affected by GHSA-pf86-5x62-jrwf in lockfile; config or option objects read with obj.key instead of Object.hasOwn(obj, 'key') in merge or request code  
  Existing: keur SEC-029, WEB-SEC-013 (write side only). Sources: [49](./sources.md#s49)
- **D02-041** Shared config, permission tables and constants are readonly so other code cannot alter them at runtime.  
  Tech: ts. Method: review. Detect: exported mutable arrays or objects for allowed roles, origins or hosts; as const or Object.freeze missing  
  Existing: none. Sources: [33](./sources.md#s33)
- **D02-042** for-in loops over arrays iterate keys and prototype properties and are flagged.  
  Tech: ts. Method: lint (typed). Detect: rule @typescript-eslint/no-for-in-array; for (const i in arr)  
  Existing: typescript-eslint no-for-in-array. Sources: [35](./sources.md#s35)

<a id="c10"></a>
## C10 Mass assignment (CWE-915, OWASP A01)

- **D02-043** Create and update handlers copy only allow-listed fields from the request into models, so clients cannot set role, ownerId, isAdmin, tenantId, balance or similar fields.  
  Tech: node,express,nest,next,ts,js,web. Method: flow + pattern. Detect: Model.create(req.body), new Model(req.body), Object.assign(entity, req.body), {...req.body} into update or save, repository.save({ ...body }), prisma update({data: req.body}), Mongoose findByIdAndUpdate(id, req.body), TypeORM save(req.body), Sequelize create without fields option, lodash merge with req.body; Mongoose strict:false; fix: const {name} = req.body or a strict schema; GET response showing fields PUT accepts  
  Existing: semgrep mass-assignment rules (partial); semgrep mass-assignment; keur SEC-014 (Object.assign and Model.create shapes), KEUR-NEST-010 (NestJS only). Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [5](./sources.md#s5) [21](./sources.md#s21) [21i](./sources.md#s21i) [47](./sources.md#s47)
- **D02-054** Validation schemas reject or strip unknown properties instead of silently accepting them.  
  Tech: node,ts,express,js. Method: pattern + review. Detect: z.object({...}) without .strict(); ajv additionalProperties not false; Joi without allowUnknown false; class-validator without whitelist and forbidNonWhitelisted; validator checking only named fields while the whole req.body is used later (pick known keys)  
  Existing: none. Sources: [1](./sources.md#s1) [10](./sources.md#s10) [44](./sources.md#s44)
- **D02-044** Registration validates identity data and forces the role server-side to the lowest role, never taking role or verified flags from the request.  
  Tech: node,express,nest,ts,web. Method: flow + pattern. Detect: req.body spread into User.create / repository.save / insert with role, isAdmin, verified, emailVerified, tenantId, plan; register endpoint accepting role in payload; context.instance.role = context.instance.role ? ... : 'customer' in a finale-rest create hook (fix: always 'customer')  
  Existing: none. Sources: [3](./sources.md#s3) [8](./sources.md#s8)
- **D02-049** ValidationPipe is configured with whitelist: true so properties without validation decorators are stripped.  
  Tech: nest. Method: pattern. Detect: new ValidationPipe() or new ValidationPipe({ transform: true }) without whitelist: true; also APP_PIPE useValue/useFactory forms  
  Existing: keur KEUR-NEST-010-mass-assignment-body (partial). Sources: [31](./sources.md#s31) [47](./sources.md#s47)
- **D02-050** ValidationPipe also sets forbidNonWhitelisted: true so unexpected properties raise an error instead of being silently dropped.  
  Tech: nest. Method: pattern. Detect: ValidationPipe({ whitelist: true }) without forbidNonWhitelisted: true; whitelist: false or forbidNonWhitelisted: false  
  Existing: keur KEUR-NEST-010-mass-assignment-body (partial). Sources: [31](./sources.md#s31) [47](./sources.md#s47)
- **D02-051** NestJS controllers take DTO classes that omit privileged fields, and the ValidationPipe is set to strip and reject unknown properties.  
  Tech: nest,ts. Method: config + pattern. Detect: new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }); missing global pipe; DTO classes without decorators; no isAdmin/role/tenantId in DTOs; entity classes used as @Body() type  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2)
- **D02-058** API responses return only the fields the client needs, not whole database objects.  
  Tech: node,express,nest,next,ts. Method: pattern + flow. Detect: res.json(user) / return entity from Nest handler holding passwordHash, resetToken, tokens, role, internal flags; no select/projection or DTO mapper; missing class-transformer @Exclude with ClassSerializerInterceptor; toJSON without filtering; Mongoose without select:false on secrets  
  Existing: semgrep excessive-data-exposure. Sources: [2](./sources.md#s2) [5](./sources.md#s5)
- **D02-045** Users cannot change their own role, group, permissions or ownership through profile update or similar endpoints.  
  Tech: express,nest,web. Method: flow. Detect: PATCH /users/me or PUT profile handlers passing the whole body to update(); fields role, permissions, isAdmin, groupId, plan, balance writable from input  
  Existing: none. Sources: [3](./sources.md#s3)
- **D02-046** Values the server can compute (price, discount, total, role, owner) are not taken from the request.  
  Tech: node,web. Method: flow. Detect: req.body.price, total, discount, userId, status, isPaid used directly in order or invoice creation; hidden form fields carrying prices; client-calculated totals trusted  
  Existing: none. Sources: [3](./sources.md#s3)
- **D02-047** Input is filtered through an explicit field allowlist before building a Mongoose document.  
  Tech: node,ts. Method: review. Detect: _.pick(req.body, safeFields) or lodash/pick with a constant list before new Model(...)  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-048** Blocklist protection such as mongoose-mass-assign is weaker than an allowlist and needs review for missed fields.  
  Tech: node,ts. Method: dependency + review. Detect: mongoose-mass-assign plugin, schema field option protect: true, Model.massAssign(req.body)  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-052** A DTO that exposes a privilege field to the request body allows privilege escalation.  
  Tech: nest,ts. Method: pattern + review. Detect: DTO property named role, roles, isAdmin, permissions, userId, tenantId without @Exclude or an admin-only DTO  
  Existing: keur KEUR-NEST-010 (spread shapes only). Sources: [47](./sources.md#s47)
- **D02-053** Binding the request body directly to a TypeORM or Prisma entity instead of a DTO enables mass assignment.  
  Tech: nest,ts. Method: pattern + flow. Detect: @Body() param typed as an @Entity class; repository.save(body); prisma.x.create({ data: body })  
  Existing: keur KEUR-NEST-010, SEC-014. Sources: [47](./sources.md#s47)
- **D02-055** Zod style schemas used with StandardSchemaValidationPipe decide unknown-key handling themselves, so loose objects keep extra properties.  
  Tech: nest. Method: pattern. Detect: z.looseObject(...) or .passthrough() on body schemas; prefer z.object() (strips) or z.strictObject() (rejects)  
  Existing: none. Sources: [31](./sources.md#s31)
- **D02-056** GraphQL mutations are restricted to the needed roles and do not spread input objects into create or update calls.  
  Tech: node,nest. Method: pattern + flow. Detect: resolvers spreading args.input into create or update (...args.input, Object.assign(user, input)); input types that include role, isAdmin or ownerId fields  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-057** Request data or non-literal parsed JSON must not be merged with Object.assign, since it can add or overwrite fields that are later returned.  
  Tech: express,node,js. Method: pattern + flow. Detect: source: Express handler req data, or JSON.parse(x) of a non-literal; sink: any Object.assign(...) call  
  Existing: semgrep express-data-exfiltration; semgrep insecure-object-assign. Sources: [37](./sources.md#s37)
- **D02-059** Schema-based response validation or explicit serializers are used instead of returning ORM objects directly.  
  Tech: node,express,nest,ts. Method: pattern + review. Detect: absence of response schemas (fastify response schema, zod output parse, class-transformer expose strategy excludeAll); handlers returning ORM objects directly; generic to_json style methods  
  Existing: none. Sources: [5](./sources.md#s5)

<a id="c11"></a>
## C11 Unsafe deserialization (CWE-502, OWASP A08)

- **D01-086** Untrusted data is parsed with pure data formats, not with libraries or modes that revive code or types; serialized data is integrity-checked and strictly typed.  
  Tech: node,ts,js,npm,express,web. Method: pattern + flow + dependency + review. Detect: node-serialize unserialize, serialize-javascript output passed to eval, funcster, cryo, v8.deserialize(untrusted), js-yaml v3 yaml.load or unsafe schema, yaml with custom tags, JSON.parse with reviver creating classes, eval-based JSON parsing, cookie-session serialized objects without signature; request body as source  
  Existing: semgrep deserialization rules; semgrep node-deserialize; keur SEC-011; semgrep node-serialize rules; codeql js/unsafe-deserialization. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [7](./sources.md#s7) [39](./sources.md#s39)
- **D01-087** Request or uploaded data is not passed to node-serialize unserialize or serialize-to-js deserialize, which can execute code.  
  Tech: node,express,js,ts,npm. Method: pattern + flow + dependency. Detect: require('node-serialize').unserialize(x), require('serialize-to-js').deserialize(x); payload key _$$ND_FUNC$$_ with an IIFE; fix JSON.parse  
  Existing: semgrep express-third-party-object-deserialization; njsscan serializetojs_deserialize; njsscan node_deserialize; ESLint security none; semgrep node-serialize rules; keur dependency rules. Sources: [37](./sources.md#s37) [38](./sources.md#s38) [45](./sources.md#s45)
- **D01-090** Serialized data stored in cookies, caches, queues or sent by clients is signed or authenticated (HMAC) and verified before it is parsed.  
  Tech: node,ts,web. Method: review + pattern. Detect: cookie or hidden field values parsed with JSON.parse or a deserializer before verifying an HMAC (crypto.createHmac, cookie-signature, jose); JSON.parse of a client cookie used for authorisation; unsigned cookie-parser cookies with objects; Redis or queue messages deserialised without origin check  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D01-088** js-yaml load() with an unsafe schema on user data can execute code.  
  Tech: node,js,ts. Method: pattern. Detect: file requires js-yaml and calls X.load(...); older js-yaml versions only  
  Existing: njsscan yaml_deserialize. Sources: [38](./sources.md#s38)
- **D01-089** Parsed JSON is mapped to explicit DTOs or a schema, and the object type is never chosen by a field in the data.  
  Tech: node,ts. Method: review + flow. Detect: obj = JSON.parse(body) followed by new classes[obj.type](...), require(obj.module), registry[obj.type]() from client data; class-transformer plainToInstance with a type discriminator from the payload  
  Existing: none. Sources: [1](./sources.md#s1)

<a id="c12"></a>
## C12 Log, header and SSE injection (CRLF) (CWE-93, OWASP A03)

- **D02-060** Request-derived values written to plain-text logs have CR, LF and delimiters neutralised, or the logger is structured.  
  Tech: node,express,nest,js,ts. Method: flow + pattern. Detect: console.log, logger.info/warn, fs.appendFile with template or concatenation containing req.body, req.query, user-agent or username and no replace(/[\r\n]/g); structured JSON logging (pino, winston json) is the safe shape; winston.format.simple with user data; unmaintained logger packages; log viewer encoding  
  Existing: keur C12 rules (4); codeql js/log-injection. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [6](./sources.md#s6) [7](./sources.md#s7) [39](./sources.md#s39)
- **D02-063** Request values copied into response headers, redirect Location or cookies are rejected when they contain CR, LF or NUL, and header values are ASCII only.  
  Tech: node,express,next,js,ts,web. Method: flow + pattern. Detect: res.setHeader(name, req.query.x), res.set, res.header, res.writeHead(200, {x: input}), res.redirect(req.query.url), res.cookie(name, input), new Headers({ x: input }), fetch headers or request URL built from input; probes %0d%0a, %0a, %E5%98%8A%E5%98%8D; Node core rejects CRLF in setHeader but raw socket writers, proxies and older versions may not  
  Existing: semgrep header-injection; njsscan generic_header_injection. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [7](./sources.md#s7) [38](./sources.md#s38)
- **D02-067** Mail fields from user input cannot add extra headers, recipients or SMTP and IMAP commands through CR LF.  
  Tech: node,ts,js,web. Method: flow + pattern. Detect: nodemailer sendMail({to, cc, bcc, from, subject, headers}) with req values not validated as a single address and containing \r\n or commas; raw sendMail({raw}); raw net.Socket SMTP writes; contact-form relay letting a user choose the recipient  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3)
- **D02-062** Untrusted or concatenated strings are not used as the format string of util.format or console methods.  
  Tech: node,js. Method: pattern + flow. Detect: util.format(userStr, ...), console.log(userStr, x), printf-style % tokens from input; semgrep source: string concatenation, concat or template literal with a non-literal part, sinks: first argument of console.<level>(fmt, param, ...) and util.format(fmt, param, ...); log as argument not as format  
  Existing: semgrep unsafe-formatstring. Sources: [2](./sources.md#s2) [37](./sources.md#s37)
- **D02-064** Values are URL-decoded only once and before validation, never again after validating or sanitizing.  
  Tech: node,express,js,ts. Method: review + pattern. Detect: double decodeURIComponent/decodeURI/unescape on one value; decode call after a validate/sanitize call, such as decodeURIComponent(value) before setHeader; CRLF check on the encoded form missing %0d%0a; custom body middleware that decodes again after express.urlencoded  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2)
- **D02-065** Response header names, link rel names and Content-Type are chosen by the code and not by the request.  
  Tech: node,express. Method: flow. Detect: res.links({[req.query.rel]: url}), res.set(req.query.name, v), res.setHeader with request derived names, res.type(req.query.t), res.setHeader('Content-Type', req.headers.accept); JSON sent via res.send(string) as text/html; JSONP callback endpoints  
  Existing: none. Sources: [1](./sources.md#s1) [21f](./sources.md#s21f)
- **D02-070** The Host and X-Forwarded-Host headers are validated against an allow-list before they are used to build URLs, emails or redirects.  
  Tech: node,express,js,ts,web. Method: flow + pattern + dynamic. Detect: req.headers.host, req.hostname, req.get('host'), X-Forwarded-Host, X-Host, X-Original-URL used in links, reset mail, redirects, CORS decisions, cache keys; string "http(s)://" concatenated with req.host; app serving any Host; probes with evil.com in Host and duplicate Host headers  
  Existing: njsscan host_header_injection. Sources: [3](./sources.md#s3) [38](./sources.md#s38)
- **D02-061** Log content that may reach a log viewer web UI is encoded for the viewer context so a logged payload cannot become XSS there.  
  Tech: node,js. Method: review. Detect: tainted value logged, and a back-office log viewer renders the log as HTML without escaping  
  Existing: none. Sources: [6](./sources.md#s6)
- **D02-066** Download file names are validated and encoded in Content-Disposition.  
  Tech: express,nest,node. Method: pattern + flow. Detect: res.setHeader('Content-Disposition', `attachment; filename=${req.query.name}`); res.attachment(userName) without encoding; use content-disposition package or RFC 6266 filename*  
  Existing: none. Sources: [2](./sources.md#s2)
- **D02-068** Event data written to a Server-Sent Events stream cannot inject extra fields or events, and connections and buffering are limited.  
  Tech: node,express,web. Method: flow + review. Detect: res.write(`data: ${input}\n\n`) with input containing newlines (adds event:, id:, data: lines); JSON.stringify not used for payload; no maximum connections per user, no heartbeat or timeout, unbounded server buffers  
  Existing: none. Sources: [3](./sources.md#s3)
- **D02-069** @nestjs/core before 11.1 allows CR and LF from upstream data to inject events into SSE streams, so the dependency is upgraded and @Sse payloads are stripped of \r and \n.  
  Tech: nest,npm. Method: dependency + pattern. Detect: @nestjs/core in lockfile below 11.1; @Sse handler emitting request or upstream data in data or type fields without stripping \r and \n; CVE-2026-35515  
  Existing: keur KEUR-NEST-014 (code pattern only). Sources: [49](./sources.md#s49)
- **D02-071** Links in verification and reset emails are built from configuration, not from the request Host header, and reset tokens do not leak through Referer or third-party scripts.  
  Tech: express,nest,next,web. Method: flow + runtime header. Detect: URL built from req.headers.host, req.hostname or X-Forwarded-Host and sent via nodemailer or SES; base URL not from env config; reset page without Referrer-Policy: no-referrer and with third-party scripts; token in query string logged by access logs  
  Existing: none. Sources: [3](./sources.md#s3)
- **D02-072** Response content does not depend on unkeyed inputs such as X-Forwarded-Host, X-Forwarded-Scheme, X-Host or X-Original-URL when a cache sits in front.  
  Tech: express,next,web,cloudflare. Method: flow + dynamic. Detect: req.headers['x-forwarded-host'], req.hostname or req.get('host') used to build absolute URLs, script src, redirects or canonical links in cacheable responses; reflected header value with Cache-Control public and no Vary  
  Existing: none. Sources: [3](./sources.md#s3)
- **D02-073** The insecure HTTP parser is not enabled.  
  Tech: node. Method: pattern + config. Detect: insecureHTTPParser: true in http.createServer or http.request options; --insecure-http-parser in NODE_OPTIONS  
  Existing: none. Sources: [10](./sources.md#s10)
- **D02-074** The front end proxy normalizes ambiguous requests and HTTP/2 is used end to end, to prevent request smuggling.  
  Tech: node,docker. Method: external + review. Detect: proxy or ingress config allowing both Content-Length and Transfer-Encoding; HTTP/2 downgrade to HTTP/1.1 to the backend; proxy and Node versions behind on request smuggling advisories  
  Existing: none. Sources: [10](./sources.md#s10)

<a id="c14"></a>
## C14 HTTP parameter pollution (CWE-235, OWASP A03)

- **D02-075** Code does not assume a query or body value is a string, because repeated or bracketed parameters produce arrays or objects, and validation and use see the same value.  
  Tech: node,express,nest,fastify,ts,web. Method: pattern + flow + dynamic + review. Detect: req.query.x used with string methods (.toLowerCase, .split, .includes, .trim, .indexOf) or compared with === without typeof/Array.isArray or schema; foo[]=, foo[a]=b, foo[toString]=x, ?role=a&role[]=b; qs arrayLimit, parameterLimit and depth; req.query passed into a DB filter (NoSQL operator injection); Nest @Query() without @IsString; WAF or validator reading the first value while the handler reads the last  
  Existing: none (mestjs HPP and NOSQLI are false negatives). Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [21i](./sources.md#s21i) [47](./sources.md#s47)
- **D02-076** Repeated parameters are handled by the hpp middleware or explicit scalar validation, since the last value wins.  
  Tech: node,express. Method: pattern. Detect: a value read once for a check and again for the action; no hpp()/array rejection on query and body  
  Existing: none (mestjs HPP false negative). Sources: [1](./sources.md#s1)
- **D02-077** The query parser and urlencoded extended option are set deliberately, using simple mode where nesting is not needed.  
  Tech: express. Method: pattern + config. Detect: express 4 without app.set('query parser','simple') and express.urlencoded({extended:false}); app.set('query parser','extended'); ?id[$ne]=x parsing to an object  
  Existing: none. Sources: [21i](./sources.md#s21i)

<a id="c15"></a>
## C15 XML and LDAP injection (XXE, XML bomb) (CWE-611, OWASP A03)

- **D01-091** XML parsers do not resolve external entities or DTDs on untrusted XML, and limit entity expansion.  
  Tech: node,ts,js,web. Method: pattern + config + dependency + dynamic. Detect: libxmljs parseXml noent: true or dtdload: true, xml2js with external entities enabled, fast-xml-parser processEntities, xmldom older versions, sax with unsafe options; DOCTYPE accepted from users; SOAP/SAML libraries, docx/xlsx parsers on uploads; probes <!DOCTYPE ... SYSTEM "file:///etc/passwd">  
  Existing: semgrep xxe rules; semgrep libxmljs-noent; codeql js/xxe. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [8](./sources.md#s8) [39](./sources.md#s39)
- **D01-092** libxmljs and libxmljs2 parseXml and parseXmlString are not called with noent: true on request or uploaded data.  
  Tech: express,node,js,ts. Method: pattern + flow. Detect: parseXml(x, {noent: true}), parseXmlString(req.files.products.data.toString('utf8'), {noent:true, noblanks:true}), options in a variable, or the same call as a string given to vm.runIn*Context/compileFunction; SaxParser and SaxPushParser fed request data; fix noent:false  
  Existing: semgrep express-libxml-noent; semgrep express-libxml-vm-noent; njsscan node_xxe; semgrep libxmljs-noent; ESLint none. Sources: [37](./sources.md#s37) [38](./sources.md#s38) [45](./sources.md#s45)
- **D01-097** XPath expressions are not built by concatenating user input; variables or a fixed query is used.  
  Tech: node,js,ts,web. Method: flow. Detect: xpath.select("//user[name='" + req.query.name + "']", doc), xpath.evaluate, xpath.parse, document.evaluate, xmldom queries with concatenated input; probe ' or '1'='1; use parameterized xpath variables  
  Existing: codeql js/xpath-injection; njsscan node_xpath_injection. Sources: [3](./sources.md#s3) [38](./sources.md#s38) [39](./sources.md#s39)
- **D01-093** node-expat parsers are not fed request data, because they can resolve external entities and expand internal entities.  
  Tech: express,node,js,ts. Method: pattern + flow. Detect: require('node-expat'); new Parser(...) or new expat.Parser(); parser.parse(x) and parser.write(x) with req.query, req.body data  
  Existing: semgrep express-expat-xxe; semgrep expat-xxe; njsscan xxe_expat; njsscan node_entity_expansion. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D01-094** xml2json toJson is not used on request data or non-literal XML, because it can resolve external entities.  
  Tech: express,node,js,ts. Method: pattern + flow. Detect: XML.toJson(x) with x from req data, not a literal; toJson inside req.on('...', function(){...}) in a file importing xml2json  
  Existing: semgrep express-xml2json-xxe-event; semgrep express-xml2json-xxe; semgrep xml2json-xxe; njsscan xxe_xml2json. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D01-095** Custom doctype handling in a sax parser is reviewed because entity definitions in the doctype can be abused.  
  Tech: node,js,ts. Method: pattern + review. Detect: require('sax'); parser.ondoctype = ... or parser.on('doctype', ...)  
  Existing: semgrep sax-xxe; njsscan xxe_sax. Sources: [37](./sources.md#s37) [38](./sources.md#s38)
- **D01-096** XML from users is not parsed with entity expansion enabled, since nested entities expand exponentially.  
  Tech: js,ts,node. Method: flow. Detect: libxmljs.parseXml(req.body, { noent: true }) or a parser that expands internal entities; sources: remote request data, location  
  Existing: codeql js/xml-bomb. Sources: [39](./sources.md#s39)
- **D01-098** LDAP filters and DNs are built with escaping of special characters, not concatenation.  
  Tech: node,web. Method: flow. Detect: ldapjs or ldapts search filter built with `(uid=${input})` or + concat; special characters ( ) * \ NUL not escaped; ldap-escape or filter builder missing  
  Existing: none. Sources: [3](./sources.md#s3)
- **D01-099** LDAP filters and XPath expressions are not built by concatenating untrusted input.  
  Tech: node,js,ts. Method: pattern + flow. Detect: ldapjs search({filter: `(uid=${x})`}); xpath.select(`//u[@n='${x}']`); missing escape of ( ) * \ NUL; use parameterized xpath variables  
  Existing: none. Sources: [2](./sources.md#s2)
- **D01-100** XML or SOAP documents are built with an XML builder that escapes values, not by string concatenation.  
  Tech: node,web. Method: flow. Detect: template literal or + building <tag>${input}</tag>; input containing < > & ]]> or closing tags that changes document structure or creates extra elements  
  Existing: none. Sources: [3](./sources.md#s3)
- **D01-101** SOAP endpoints expose no WSDL publicly where not needed, parse XML safely and apply authentication and authorisation per operation.  
  Tech: node,web. Method: dynamic + pattern. Detect: ?wsdl served in production; soap or strong-soap server with unsafe XML parsing (DTD, entities); operations without WS-Security or auth check; SOAP action header differing from body operation accepted  
  Existing: none. Sources: [3](./sources.md#s3)
- **D01-102** The SAML XML parser is hardened against XXE and the relay state or ACS URL cannot be used for open redirect.  
  Tech: node,web. Method: pattern + dynamic. Detect: XML parser with external entities or DTD enabled (libxmljs noent: true); RelayState redirected to without allow-list check  
  Existing: none. Sources: [3](./sources.md#s3)

<a id="c71"></a>
## C71 Input validation at trust boundaries (CWE-20, OWASP A03)

- **D02-086** Every value from req.body, query, params, headers and cookies is validated server-side against an allowlist schema for type, length, range, format and required keys before use.  
  Tech: node,express,nest,next,ts,js,web. Method: flow + pattern + review + lint + dynamic. Detect: handlers using req.body/query/params/headers directly with no zod .parse/.safeParse, valibot, joi, yup, ajv, express-validator, validator.js or Nest ValidationPipe with DTO classes; sources reaching DB, fs, exec, redirect or render sinks; req.query.q.trim() assuming a string; presence checks like if (!id) only; schemas without additionalProperties false or required; negative, zero, huge or non-numeric values accepted; validation failures must reject  
  Existing: keur MEST-NEST-002 (ValidationPipe whitelist); gap C71 in matrix. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [3](./sources.md#s3) [4](./sources.md#s4) [7](./sources.md#s7) [9](./sources.md#s9) [13](./sources.md#s13) [21](./sources.md#s21) [21i](./sources.md#s21i)
- **D02-092** Server Action and Server Function arguments are client controlled and are validated with a schema on the server, and the session is checked; client-side validation is not enough.  
  Tech: react,next,node,ts,js. Method: review + flow + pattern. Detect: exported async function in a 'use server' file whose parameters or formData.get() values reach db, fs, fetch or exec without schema.parse/safeParse (zod, valibot); app/**/route.ts handlers reading formData or request.json() without parse; typed parameters or 'as string' casts; client-only validation (required, pattern attributes)  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [24](./sources.md#s24) [28](./sources.md#s28) [47](./sources.md#s47)
- **D02-095** Data from outside the program (JSON, request, storage, network) is typed unknown and validated with a runtime schema at the boundary, because TypeScript types are erased and assertions prove nothing.  
  Tech: ts,web. Method: flow + lint (typed) + review + pattern. Detect: const data = await res.json() or JSON.parse(text) used directly as a typed value; (await res.json()) as T, req.body as T, response.data as any; generic fetch<T> wrappers without parsing; req.body typed any; DTO or interface used as trust boundary with no zod, valibot, io-ts, ajv or class-validator behind it; localStorage.getItem and searchParams read without validation; type comes from the schema, not a parallel interface  
  Existing: typescript-eslint no-unsafe-assignment, no-unsafe-member-access; typescript-eslint no-unsafe-type-assertion; keur STYLE-039 (double cast only). Sources: [1](./sources.md#s1) [33](./sources.md#s33) [34](./sources.md#s34) [47](./sources.md#s47)
- **D02-098** Data from queues, internal APIs, webhooks, stored records and third-party API responses is validated like user input before it is stored, rendered or used.  
  Tech: node,express,nest,ts,web. Method: pattern + flow + review. Detect: message handlers (SQS, Kafka, Bull jobs, webhooks) using JSON.parse(msg) without schema; await fetch(...).json() or axios.get result passed to queries, templates, fs, child_process, DB write, res.send, innerHTML; third-party data used as URL, file path or command argument; webhook handlers trusting body without schema and signature check (Stripe constructEvent)  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3) [5](./sources.md#s5)
- **D02-101** Uploaded content is verified by magic bytes in addition to extension, and client file.mimetype is not the only type check.  
  Tech: node,ts,express,nest. Method: pattern + review. Detect: multer fileFilter checking only file.mimetype or originalname extension; req.file.mimetype === 'image/png' as sole check; file-type fileTypeFromBuffer / fileTypeFromFile, magic-bytes.js, or manual header comparison after upload; upload directory inside the static web root  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2) [7](./sources.md#s7)
- **D02-131** A ValidationPipe is bound globally (or per controller or parameter) so every endpoint and @Body() validates its input.  
  Tech: nest. Method: pattern + review + flow. Detect: no app.useGlobalPipes(new ValidationPipe(...)) in main.ts and no APP_PIPE provider with ValidationPipe or StandardSchemaValidationPipe; @Body() dto with no @UsePipes or @Body(ValidationPipe); DTO-typed handlers then run unvalidated; useGlobalPipes({whitelist: true, forbidNonWhitelisted: true}) missing; scattered ad hoc regex checks  
  Existing: eslint-plugin-nestjs-security no-missing-validation-pipe. Sources: [7](./sources.md#s7) [31](./sources.md#s31) [47](./sources.md#s47)
- **D02-104** Uploads and files from untrusted sources are scanned for malware (antivirus, sandbox, CDR) before other users can read them.  
  Tech: node,ts,ci,express. Method: pattern + external + review. Detect: clamscan / clamdjs / node-clam call or a scan-queue step between upload and publish; none found in the upload path  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2)
- **D02-106** CSV and spreadsheet exports neutralize cells that start with = + - @ tab or NUL.  
  Tech: node,js,ts,web. Method: pattern + review + flow. Detect: csv-stringify / json2csv / fast-csv / manual join(',') export code writing user fields without a leading single quote or quote for cells starting with = + - @ \t \0  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3)
- **D02-107** Numeric input is validated, not just coerced, and range checked before use in sizes, indexes, money or loops.  
  Tech: node,ts,express,js. Method: pattern + review. Detect: parseInt/Number(req.*) or +req.query.x used as array size, Buffer.alloc, limit, offset, id or amount without NaN, Number.isSafeInteger and min/max checks; z.coerce.number() without .min/.max/.int; schema without .int().min().max()  
  Existing: none. Sources: [1](./sources.md#s1) [2](./sources.md#s2)
- **D02-108** Unicode normalization and case mapping are applied consistently before validation, storage and comparison.  
  Tech: node,ts,web. Method: review + flow + dynamic. Detect: str.normalize('NFKC') used inconsistently or after the validation check; filter or blacklist run before toLowerCase/toUpperCase/normalize; duplicate account via fullwidth, dotless i or ligatures; usernames and emails compared with different forms  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D02-109** One parser is used for the same data type, so JSON and URL parsing cannot differ between components such as gateway, WAF and service.  
  Tech: node,express,ts,js,web. Method: review + dynamic. Detect: url.parse vs new URL on the same value; two JSON parsers; duplicate keys ({"role":"user","role":"admin"}), comments, __proto__ keys, numbers above 2^53, lone surrogates, BOM, trailing data; validation on one parse and use of another  
  Existing: none. Sources: [2](./sources.md#s2) [3](./sources.md#s3)
- **D02-110** Endpoints require the expected request Content-Type and return 415 otherwise.  
  Tech: node,express,nest,fastify,ts. Method: pattern + dynamic. Detect: handlers parsing a body without checking req.is('json') or content-type; express.json({ type: '*/*' }); text/plain accepted with a JSON body on state-changing routes; express.json plus urlencoded plus text plus raw all enabled on one API; fastify/Nest default parsers accepting XML or multipart where not needed  
  Existing: none. Sources: [1](./sources.md#s1) [5](./sources.md#s5)
- **D02-112** GraphQL inputs use specific types, enums and custom scalars with allowlist validation, and arguments are passed as variables to databases.  
  Tech: node,nest,web. Method: pattern + review + flow. Detect: mutation inputs typed as String or JSON/Any scalars for structured fields; resolver args interpolated into SQL, Mongo filters or shell calls; graphql-upload without size limits; subscriptions without auth on connection init; CSRF on GET queries or form-encoded POST  
  Existing: none. Sources: [1](./sources.md#s1) [3](./sources.md#s3)
- **D02-119** Regular expressions used to validate input or a URL are anchored to the whole value and alternation is grouped, otherwise allowed text can be embedded elsewhere.  
  Tech: js,ts,node,web. Method: pattern + lint. Detect: RegExp.test on /abc\|def/ without ^( )$; /^a\|b$/ where \| splits the anchors; /https?:\/\/example\.com/.test(url) or /example\.com$/ with no leading anchor; JavaScript $ is end-of-string only without the m flag; multiline m flag on validators  
  Existing: semgrep, ESLint regexp plugin (regexp/no-missing-g-flag not equal; best effort); codeql js/regex/missing-regexp-anchor. Sources: [16](./sources.md#s16) [39](./sources.md#s39)
- **D02-135** DTOs are concrete classes imported by value, not interfaces, generics or type-only imports, otherwise ValidationPipe has no metadata and validates nothing.  
  Tech: nest,ts. Method: pattern + lint (typed) + config. Detect: @Body()/@Query()/@Param() parameter typed with an interface or type alias, or DTO imported with import type; typescript-eslint consistent-type-imports with emitDecoratorMetadata; compilerOptions.verbatimModuleSyntax true plus emitDecoratorMetadata  
  Existing: typescript-eslint consistent-type-imports (misconfigured use). Sources: [31](./sources.md#s31) [36](./sources.md#s36)
- **D02-087** Every route, parameter, header and cookie the app reads is known and validated, including hidden fields and custom headers.  
  Tech: express,nest,next,web. Method: review. Detect: inventory of app.get/post/use, @Controller methods, Next route handlers; reads of req.headers['x-*'], req.cookies, hidden form fields trusted as authoritative  
  Existing: none. Sources: [3](./sources.md#s3)
- **D02-088** Input is checked against an allowlist of accepted shape and not by stripping or blocking bad characters.  
  Tech: node,ts. Method: review. Detect: replace(/[<>'";]/g, ''), blacklist arrays, validator.escape used as the only protection for query input  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-089** Interpreter calls use a parameterized or safe API instead of strings built from input.  
  Tech: node,ts. Method: review. Detect: query, shell, LDAP or XPath strings built by concatenation or template literals with request data; prefer parameter placeholders or builder APIs  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-090** Validated values are still bound as parameters and not concatenated into queries.  
  Tech: node,ts. Method: review. Detect: z.string().uuid() or Number() checks followed by string interpolation into SQL  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-091** Argument allowlist regexes for commands are anchored, length-bound, and exclude shell metacharacters and whitespace.  
  Tech: node,ts. Method: pattern. Detect: regex used for command arguments without ^...$ anchors, using .* or \S+, or allowing & \| ; $ > < ` \ ! ' " ( )  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-093** Dynamic route folders ([param]) validate their params, and proxy.ts and route.ts files get extra audit time.  
  Tech: next,ts. Method: review. Detect: app/**/[param]/ page, layout or route using params in queries, fs paths or redirects without validation; route.ts handlers without auth  
  Existing: none. Sources: [28](./sources.md#s28)
- **D02-094** Data access code lives in a server-only module that checks authorization and returns DTOs, and database packages and process.env are not imported outside it.  
  Tech: next,ts. Method: pattern + review. Detect: files importing db client (prisma, drizzle, pg, mongoose) or reading process.env outside a data/ or lib/dal path; DAL files start with import 'server-only'  
  Existing: none. Sources: [28](./sources.md#s28)
- **D02-096** Validation fails closed: invalid payloads are rejected with typed errors instead of continuing with partial data.  
  Tech: ts,web. Method: review. Detect: safeParse result ignored or fallback to the raw value on failure; catch blocks that continue with unvalidated data  
  Existing: none. Sources: [34](./sources.md#s34)
- **D02-097** JSON.parse on untrusted text is wrapped in try/catch and followed by schema validation.  
  Tech: js,ts,node. Method: pattern + flow. Detect: JSON.parse(req.body\|text\|message\|input) outside a try block and with no following zod/ajv/joi parse  
  Existing: none. Sources: [47](./sources.md#s47)
- **D02-099** Data read from web storage is treated as untrusted because XSS can write to it.  
  Tech: js,ts,react. Method: flow. Detect: localStorage.getItem / sessionStorage.getItem / indexedDB read reaching innerHTML, JSON.parse into privileged state, eval, or URL sinks without validation  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-100** Upload handlers accept only a small allowlist of extensions, checked on the decoded final extension and not by a blocklist.  
  Tech: node,ts,express,nest. Method: pattern + review. Detect: multer fileFilter, Nest FileTypeValidator / ParseFilePipe, path.extname(file.originalname) compared against an allowlist; no fileFilter, blocklist arrays, includes  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-102** Uploads are limited by size and count and by an allow-list of extensions and content types verified on the server.  
  Tech: node,express,nest,web. Method: pattern + dynamic. Detect: multer without fileFilter or limits (fileSize, files); busboy and formidable without limits; trust of file.mimetype or originalname extension only; no magic-byte check  
  Existing: none. Sources: [3](./sources.md#s3)
- **D02-103** Uploaded images are decoded and re-encoded with a maintained library with limits and metadata stripped.  
  Tech: node,ts. Method: pattern + review. Detect: sharp(buffer).rotate().toFormat(...) with limitInputPixels; jimp; raw pass-through of user images; ImageMagick via child_process with user files  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-105** XML upload endpoints only accept the expected content and validate it before parsing.  
  Tech: node,express. Method: review. Detect: req.files.products.mimetype == 'text/xml' used as the only check before parsing  
  Existing: none. Sources: [45](./sources.md#s45)
- **D02-111** A session id received from the client is validated before it is used in a store lookup.  
  Tech: node,express. Method: review. Detect: store key built by string concatenation from a cookie value, such as redis.get('sess:' + req.cookies.sid), without format check  
  Existing: none. Sources: [1](./sources.md#s1)
- **D02-113** gRPC method inputs are validated and authorised like REST inputs, including streaming calls and metadata.  
  Tech: node,web. Method: review + dynamic. Detect: proto fields used without validation in handlers; streams that check auth once at open; metadata (x-user-id) trusted as identity  
  Existing: none. Sources: [3](./sources.md#s3)
- **D02-114** Data the user can see but should not change (read-only fields, hidden values, cookies, signed values) is integrity-checked on the server, and system logs cannot be edited by users.  
  Tech: node,web. Method: flow + dynamic. Detect: update handlers accepting read-only fields (createdAt, createdBy, status); unsigned hidden fields; cookie or JWT fields edited and accepted; audit log tables writable via the API  
  Existing: none. Sources: [3](./sources.md#s3)
- **D02-115** Payment amounts, currency, quantity and item prices are computed and verified server side, and the provider result is confirmed server to server.  
  Tech: node,web. Method: flow + dynamic. Detect: order total or price read from the client; payment success decided by a redirect URL or client call rather than a verified webhook or provider API lookup; currency switching  
  Existing: none. Sources: [3](./sources.md#s3)
- **D02-116** Tool inputs generated by a model are validated with a schema and bounds enforced in code, not only stated in the description.  
  Tech: node,ts. Method: pattern. Detect: tool({ inputSchema: z.object({ discount: z.number() }) }) with the maximum stated only in the description text; no .max(10) or server-side clamp  
  Existing: none. Sources: [8](./sources.md#s8)
- **D02-117** Resource locations (script src, iframe src, fetch and XHR URLs, form action, WebSocket URLs) are not built from user input without validation.  
  Tech: web,react,js,ts. Method: flow + lint. Detect: script.src = x, iframe.src, img.src, link href, XMLHttpRequest.open(method, x), fetch(x), new WebSocket(x), form.action, navigator.sendBeacon with x from location, referrer or user input  
  Existing: none. Sources: [3](./sources.md#s3)
- **D02-118** Validation schemas do not contain weak constructs such as unbounded strings or unsafe regex.  
  Tech: node,js,ts. Method: lint + review. Detect: joi or zod string schemas without max length, with vulnerable patterns  
  Existing: none. Sources: [12](./sources.md#s12)
- **D02-120** A regular expression that checks a URL host escapes the dots, otherwise a lookalike host passes the allow-list.  
  Tech: js,ts,node,web. Method: pattern. Detect: /^https?:\/\/www.example.com\//.test(url) or new RegExp("https://api.example.com") with unescaped dots in the host  
  Existing: codeql js/incomplete-hostname-regexp. Sources: [39](./sources.md#s39)
- **D02-121** A deny-list check for the javascript: scheme also covers data: and vbscript: and is case-insensitive.  
  Tech: js,ts,web. Method: pattern. Detect: if (url.startsWith("javascript:")) reject with no data: or vbscript: test, then url used as href or location  
  Existing: codeql js/incomplete-url-scheme-check. Sources: [39](./sources.md#s39)
- **D02-122** Allow-listing a host with includes, indexOf or startsWith on the raw URL string is bypassable; the URL is parsed and the host compared.  
  Tech: js,ts,node,web. Method: pattern. Detect: url.indexOf("example.com") !== -1 or url.includes("https://example.com"); fix: new URL(url).hostname compared against a set  
  Existing: codeql js/incomplete-url-substring-sanitization. Sources: [39](./sources.md#s39)
- **D02-123** An endsWith emulation built on indexOf or lastIndexOf must handle the absent-substring case.  
  Tech: js,ts,node,web. Method: pattern. Detect: s.lastIndexOf(suffix) === s.length - suffix.length without checking the index is not -1; fix: String.prototype.endsWith  
  Existing: codeql js/incorrect-suffix-check. Sources: [39](./sources.md#s39)
- **D02-124** A character class range must not accidentally cover extra characters.  
  Tech: js,ts,node,web. Method: pattern. Detect: /[a-zA-z]/, /[0-9a-Z]/ or /[+-.]/ in a validation regex; [A-z] includes punctuation  
  Existing: codeql js/overly-large-range. Sources: [39](./sources.md#s39)
- **D02-125** A backslash before a character with no escape meaning in a string or regex literal is silently dropped and usually hides a broken sanitiser.  
  Tech: js,ts,node,web. Method: pattern. Detect: "a\.b" in a string literal (the backslash vanishes) or /\-/ with no effect, in an escaping or validation routine  
  Existing: codeql js/useless-regexp-character-escape. Sources: [39](./sources.md#s39)
- **D02-126** Reports how often untrusted request data reaches calls into external libraries, as a map of which APIs deserve a security review.  
  Tech: js,ts,node. Method: pattern. Detect: sources: remote flow; sinks: direct, spread, named parameter and callback sinks; inventory query, not a defect  
  Existing: codeql js/count-untrusted-data-external-api. Sources: [39](./sources.md#s39)
- **D02-127** Untrusted request data passed straight into a function of an external library is flagged for review, since the library may treat it unsafely.  
  Tech: js,ts,node. Method: flow. Detect: sources: remote flow; sinks: direct, spread, named parameter and callback sinks; someLib.parse(req.query...)  
  Existing: codeql js/untrusted-data-to-external-api. Sources: [39](./sources.md#s39)
- **D02-128** A method looked up by a user-controlled name is checked to exist and to be an own, allowed function before it is called.  
  Tech: js,ts,node,express. Method: flow. Detect: this[req.query.action](req) or handlers[msg.type](msg) where the key is user controlled; sources include document url  
  Existing: codeql js/unvalidated-dynamic-method-call. Sources: [39](./sources.md#s39)
- **D02-129** Request parameters are type-checked before string methods are used for validation, since an array or object passes string-style checks.  
  Tech: js,ts,node,express. Method: flow. Detect: if (req.query.path.indexOf("..") !== -1) reject with the parameter possibly an array; string array ambiguous method call, length access, proto string comparison  
  Existing: codeql js/type-confusion-through-parameter-tampering. Sources: [39](./sources.md#s39)
- **D02-130** A comparison between two request fields is a weak logic check the client can satisfy.  
  Tech: node,express,js,ts. Method: pattern. Detect: req.A.B compared with req.C.D using ===, !==, <, >, <=, >=; also bracket and call forms  
  Existing: njsscan node_logic_bypass. Sources: [38](./sources.md#s38)
- **D02-132** DTO properties carry class-validator decorators because TypeScript types vanish at runtime.  
  Tech: nest,ts. Method: pattern. Detect: class *Dto with properties lacking @IsString, @IsEmail, @IsInt, @IsOptional and similar decorators  
  Existing: eslint-plugin-nestjs-security require-class-validator. Sources: [47](./sources.md#s47)
- **D02-133** ValidationPipe must not skip validation of missing properties or unknown values.  
  Tech: nest. Method: pattern. Detect: ValidationPipe({ skipMissingProperties: true }) or skipUndefinedProperties: true or skipNullProperties: true; forbidUnknownValues: false  
  Existing: none. Sources: [31](./sources.md#s31)
- **D02-134** @IsOptional on a DTO property lets null pass all other validators so null can reach the database.  
  Tech: nest. Method: pattern. Detect: @IsOptional() on DTO properties, and PartialType() from @nestjs/mapped-types without skipNullProperties: false; prefer ValidateIf(o => o.x !== undefined)  
  Existing: none. Sources: [31](./sources.md#s31)
- **D02-136** Decorator metadata is enabled so ValidationPipe can see DTO property types.  
  Tech: nest,ts. Method: config. Detect: compilerOptions.emitDecoratorMetadata false or experimentalDecorators false in a Nest project; transpilers such as swc or esbuild that drop metadata  
  Existing: none. Sources: [36](./sources.md#s36)
- **D02-137** Array bodies and query parameters are element-validated by wrapping them in a class or using ParseArrayPipe.  
  Tech: nest. Method: pattern. Detect: @Body() dtos: CreateUserDto[] without ParseArrayPipe({ items: CreateUserDto }) or a wrapper DTO with @ValidateNested({ each: true }) @Type()  
  Existing: none. Sources: [31](./sources.md#s31)
- **D02-138** Parameters from custom decorators are validated by enabling validateCustomDecorators.  
  Tech: nest. Method: pattern. Detect: createParamDecorator() reading headers or cookies without validateCustomDecorators: true on ValidationPipe or StandardSchemaValidationPipe  
  Existing: none. Sources: [31](./sources.md#s31)
- **D02-139** Path and query parameters arrive as strings and are parsed explicitly to the expected type.  
  Tech: nest. Method: pattern. Detect: @Param('id') id: string passed to a repository without ParseIntPipe, ParseUUIDPipe or transform: true; ParseArrayPipe for list params  
  Existing: none. Sources: [31](./sources.md#s31)
- **D02-140** Values from @Cookies() are unsigned client input and are not trusted for identity or authorization decisions.  
  Tech: nest. Method: flow. Detect: @Cookies('role') or @Cookies() object used in an authorization decision; prefer @SignedCookies()  
  Existing: none. Sources: [31](./sources.md#s31)
- **D02-141** A global pipe set with useGlobalPipes() in main.ts is not applied to hybrid microservices by default and misses dependency injection.  
  Tech: nest. Method: review. Detect: connectMicroservice without inheritAppConfig; useGlobalPipes(new ValidationPipe()) with custom validators that need injection  
  Existing: none. Sources: [31](./sources.md#s31)
- **D02-142** ValidationPipe transform with implicit conversion on DTOs with unconstrained fields lets attacker-chosen types coerce onto the model.  
  Tech: nest. Method: pattern + review. Detect: ValidationPipe({ transform: true, enableImplicitConversion: true }) with DTO fields lacking validators  
  Existing: none. Sources: [47](./sources.md#s47)
- **D02-143** ConfigModule.forRoot has a validationSchema or validate function so the app cannot boot with missing or blank secrets.  
  Tech: nest. Method: pattern. Detect: ConfigModule.forRoot({...}) with neither validationSchema (Joi) nor validate function  
  Existing: none. Sources: [47](./sources.md#s47)
- **D02-144** Template literal expressions that are not strings (objects, undefined, any) are flagged before they become part of a message, query or path.  
  Tech: ts. Method: lint (typed). Detect: rule @typescript-eslint/restrict-template-expressions; `SELECT ${id}` with number, any, object, or nullable values; options allowAny, allowNullish, allowNumber  
  Existing: typescript-eslint restrict-template-expressions. Sources: [35](./sources.md#s35)
- **D02-145** Branded types stop mixing values that must not be exchanged, such as sanitized versus raw strings or ids of different entities.  
  Tech: ts. Method: review. Detect: type SafeHtml = string with no brand, so raw strings flow to innerHTML; ids of different entities typed as plain string  
  Existing: none. Sources: [33](./sources.md#s33)
- **D02-146** images.localPatterns entries set search, otherwise arbitrary query strings are allowed.  
  Tech: next. Method: config. Detect: localPatterns entry with pathname but no search  
  Existing: none. Sources: [47](./sources.md#s47)
- **D02-147** Maintained validators are preferred over hand-written regex for email, URL and similar formats.  
  Tech: js,ts. Method: review + pattern. Detect: hand-written regex literal used to validate email or URL formats; custom email regex literal; z.string().email(), validator.isEmail, class-validator @IsEmail are acceptable  
  Existing: none. Sources: [1](./sources.md#s1)
