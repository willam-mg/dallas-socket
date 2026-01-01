const express = require('express');
const http = require('http');
const cors = require('cors');
const { PORT } = require('./config');
const initSocket = require('./socket');
const routes = require('./routes');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// sockets
initSocket(server);

// routes http
routes(app);

server.listen(PORT, () => {
  console.log('Socket server running on port', PORT);
});
