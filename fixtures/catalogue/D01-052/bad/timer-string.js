// catalogue D01-052, bad form. INTENTIONAL (CWE-95): timers given strings.
setTimeout("console.log('tick')", 0);
const code = process.env.JOB;
setInterval(code, 1000);
