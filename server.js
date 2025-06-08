const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

const connectedDevices = new Map();

io.on('connection', (socket) => {
    const deviceInfo = {
        id: socket.id,
        name: `Device-${socket.id.substr(0, 4)}`,
        timestamp: new Date()
    };
    
    connectedDevices.set(socket.id, deviceInfo);
    
    // Broadcast updated device list
    io.emit('devices-update', Array.from(connectedDevices.values()));
    
    socket.on('chat-message', (data) => {
        io.to(data.to).emit('chat-message', {
            from: socket.id,
            message: data.message,
            timestamp: new Date()
        });
    });
    
    socket.on('disconnect', () => {
        connectedDevices.delete(socket.id);
        io.emit('devices-update', Array.from(connectedDevices.values()));
    });
});

const PORT = 3000;
http.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
});