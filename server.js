const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

const connectedDevices = new Map();
const INACTIVE_TIMEOUT = 120000; // 2 minutes in milliseconds

function cleanInactiveDevices() {
    const now = Date.now();
    for (const [id, device] of connectedDevices.entries()) {
        if (now - device.lastActive > INACTIVE_TIMEOUT) {
            connectedDevices.delete(id);
            io.emit('devices-update', Array.from(connectedDevices.values()));
        }
    }
}

// Run cleanup every 30 seconds
setInterval(cleanInactiveDevices, 30000);

io.on('connection', (socket) => {
    socket.on('register-device', (deviceInfo) => {
        const device = {
            id: socket.id,
            name: deviceInfo.name || 'Unknown Device',
            deviceType: deviceInfo.deviceType || 'Browser',
            lastActive: Date.now()
        };
        
        connectedDevices.set(socket.id, device);
        io.emit('devices-update', Array.from(connectedDevices.values()));
    });
    
    socket.on('heartbeat', () => {
        const device = connectedDevices.get(socket.id);
        if (device) {
            device.lastActive = Date.now();
            connectedDevices.set(socket.id, device);
        }
    });
    
    socket.on('chat-message', (data) => {
        const device = connectedDevices.get(socket.id);
        if (device) {
            device.lastActive = Date.now();
            connectedDevices.set(socket.id, device);
        }
        
        io.to(data.to).emit('chat-message', {
            from: socket.id,
            message: data.message,
            timestamp: Date.now()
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