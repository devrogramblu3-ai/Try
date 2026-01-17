const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.use(express.static('public')); 

io.on('connection', (socket) => {
    socket.on('owner_broadcast', (msg) => {
        io.emit('receive_global_notif', msg);
    });
});

const PORT = 5000;
server.listen(PORT, '0.0.0.0', () => console.log(`Game Server is Live on Port ${PORT}`));