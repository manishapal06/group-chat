// routes/userRoutes.js
const express = require('express');
const router = express.Router();


// This demo stores online users in server memory. We'll provide a simple endpoint
// that returns the list from the global server variable if present.


router.get('/', (req, res) => {
try {
const online = global.onlineUsers || {};
const list = Object.values(online).map(u => ({ name: u.name, room: u.room }));
res.json({ ok: true, users: list });
} catch (err) {
res.status(500).json({ ok: false, error: 'server error' });
}
});


module.exports = router;