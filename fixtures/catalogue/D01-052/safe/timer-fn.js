// catalogue D01-052, safe form: timers given functions.
setTimeout(() => console.log('tick'), 0);
const job = () => console.log('job');
setInterval(job, 1000);
