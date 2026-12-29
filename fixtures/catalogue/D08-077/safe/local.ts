// catalogue D08-077, safe form: http to localhost only, rediss for remote.
export const health = () => fetch('http://localhost:3000/health');
export const redisUrl = 'rediss://cache.example.invalid:6380';
