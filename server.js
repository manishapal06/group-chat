// server.js
const text = String(payload.text || '').trim();
if (!text) return ack && ack({ ok: false, error: 'Empty' });


const msg = { name: ADMIN_NAME, text, room: 'global', ts: new Date().toISOString(), admin: true };
await pushMessage(msg);
io.emit('adminMessage', msg);
ack && ack({ ok: true });
} catch (err) {
console.error('adminBroadcast error', err);
ack && ack({ ok: false, error: 'server error' });
}
});


socket.on('joinRoom', async (payload, ack) => {
try {
const user = onlineUsers[socket.id];
if (!user) return ack && ack({ ok: false, error: 'Not registered' });
const room = String(payload.room || 'global');
socket.leave(user.room || 'global');
socket.join(room);
onlineUsers[socket.id].room = room;
const allOnline = Object.values(onlineUsers).map(u => ({ name: u.name, room: u.room }));
io.emit('onlineUsers', allOnline);


const joinMsg = { name: 'System', text: `${user.name} moved to ${room}`, room, ts: new Date().toISOString() };
await pushMessage(joinMsg);
io.to(room).emit('message', joinMsg);


const history = await getRecentHistory(100, room);
socket.emit('chatHistory', history);


ack && ack({ ok: true, room });
} catch (err) {
console.error('joinRoom error', err);
ack && ack({ ok: false, error: 'server error' });
}
});


socket.on('manualDisconnect', (payload, ack) => {
try {
socket.disconnect(true);
ack && ack({ ok: true });
} catch (err) {
ack && ack({ ok: false });
}
});


socket.on('disconnect', async (reason) => {
try {
const user = onlineUsers[socket.id];
if (user) {
delete onlineUsers[socket.id];
const allOnline = Object.values(onlineUsers).map(u => ({ name: u.name, room: u.room }));
io.emit('onlineUsers', allOnline);


const leaveMsg = { name: 'System', text: `${user.name} left`, room: user.room || 'global', ts: new Date().toISOString() };
await pushMessage(leaveMsg);
io.to(user.room || 'global').emit('message', leaveMsg);
}
console.log('disconnect', socket.id, reason);
} catch (err) {
console.error('disconnect handler error', err);
}
});
});


app.get('/health', (req, res) => res.json({ ok: true }));


server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));