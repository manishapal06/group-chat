// config/redis.js
const redis = require('redis');


module.exports = async function createRedisClient() {
const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
try {
const client = redis.createClient({ url: REDIS_URL });
client.on('error', (err) => console.error('Redis error', err));
await client.connect();
console.log('Redis connected');
return client;
} catch (err) {
console.warn('Redis connection failed, using memory fallback', err);
return null;
}
};