// utils/backupCron.js
// Cron job that periodically backs up Redis chat history to MongoDB


const cron = require('node-cron');


module.exports = function startBackupCron(redisClient, MessageModel) {
const BACKUP_CRON = process.env.BACKUP_CRON || '*/5 * * * *';


if (!redisClient || !MessageModel) {
console.log('[cron] Backup disabled (missing redis or mongodb)');
return;
}


cron.schedule(BACKUP_CRON, async () => {
console.log('[cron] Running backup', new Date().toISOString());
try {
const items = await redisClient.lRange('chat:history', 0, -1);
if (!items || items.length === 0) return console.log('[cron] Nothing to backup');


const docs = items.map(i => {
const p = JSON.parse(i);
return { name: p.name, text: p.text, room: p.room || 'global', ts: p.ts || new Date() };
});


await MessageModel.insertMany(docs);
console.log(`[cron] Backed up ${docs.length} messages to MongoDB`);
} catch (err) {
console.error('[cron] Backup failed',