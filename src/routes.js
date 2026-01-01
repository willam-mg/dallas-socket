module.exports = function (app) {
  app.post('/emit', (req, res) => {
    const { app: targetApp, event, data } = req.body;

    if (!global.io) {
      return res.status(500).send('Socket not ready');
    }

    global.io.emitToApp(targetApp, event, data);

    res.json({ status: 'ok' });
  });
};
