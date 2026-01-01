const { Server } = require('socket.io');
const { ALLOWED_APPS, EVENTS } = require('./config');

module.exports = function (server) {
  const io = new Server(server, {
    cors: { origin: '*' },
    pingTimeout: 20000,
    pingInterval: 25000,
  });

  io.on('connection', (socket) => {
    console.log('Connected:', socket.id);

    socket.on('join', ({ app }) => {
      if (!ALLOWED_APPS.includes(app)) return;
      socket.join(app);
      console.log(`Socket ${socket.id} joined ${app}`);
    });

    socket.on('disconnect', () => {
      socket.removeAllListeners();
      console.log('Disconnected:', socket.id);
    });
  });

  io.emitToApp = (app, event, payload) => {
    if (!ALLOWED_APPS.includes(app)) return;
    if (!EVENTS.includes(event)) return;

    io.to(app).emit(event, payload);
  };

  global.io = io;
};
