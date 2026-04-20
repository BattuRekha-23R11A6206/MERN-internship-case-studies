// Express Case Study 9: WebSockets and Real-time Communication
// This case study demonstrates WebSocket integration with Express

const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

const port = 3008;

// In-memory data stores
let onlineUsers = new Map();
let chatMessages = [];
let activeRooms = new Set(['general', 'random', 'tech']);

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// API Routes
app.get('/api/stats', (req, res) => {
    res.json({
        onlineUsers: onlineUsers.size,
        totalMessages: chatMessages.length,
        activeRooms: Array.from(activeRooms),
        serverTime: new Date().toISOString()
    });
});

app.get('/api/messages/:room', (req, res) => {
    const { room } = req.params;
    const roomMessages = chatMessages.filter(msg => msg.room === room);

    res.json({
        room,
        messages: roomMessages.slice(-50), // Last 50 messages
        count: roomMessages.length
    });
});

app.get('/api/rooms', (req, res) => {
    res.json({
        rooms: Array.from(activeRooms),
        defaultRoom: 'general'
    });
});

// WebSocket connection handling
io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    // User joins
    socket.on('join', (data) => {
        const { username, room = 'general' } = data;

        if (!username || typeof username !== 'string' || username.trim().length === 0) {
            socket.emit('error', { message: 'Valid username required' });
            return;
        }

        // Leave previous room if any
        if (socket.currentRoom) {
            socket.leave(socket.currentRoom);
            onlineUsers.delete(socket.id);
            io.to(socket.currentRoom).emit('userLeft', {
                username: socket.username,
                userId: socket.id
            });
        }

        // Join new room
        socket.join(room);
        socket.username = username.trim();
        socket.currentRoom = room;

        onlineUsers.set(socket.id, {
            username: socket.username,
            room: socket.currentRoom,
            connectedAt: new Date()
        });

        // Notify room about new user
        io.to(room).emit('userJoined', {
            username: socket.username,
            userId: socket.id,
            room,
            onlineCount: getRoomUsers(room).length
        });

        // Send welcome message
        socket.emit('welcome', {
            message: `Welcome to ${room}, ${socket.username}!`,
            room,
            onlineUsers: getRoomUsers(room)
        });

        console.log(`${socket.username} joined room: ${room}`);
    });

    // Handle chat messages
    socket.on('message', (data) => {
        const { message, type = 'text' } = data;

        if (!socket.username || !socket.currentRoom) {
            socket.emit('error', { message: 'You must join a room first' });
            return;
        }

        if (!message || typeof message !== 'string' || message.trim().length === 0) {
            socket.emit('error', { message: 'Message cannot be empty' });
            return;
        }

        const chatMessage = {
            id: Date.now() + Math.random(),
            userId: socket.id,
            username: socket.username,
            message: message.trim(),
            room: socket.currentRoom,
            type,
            timestamp: new Date().toISOString()
        };

        // Store message
        chatMessages.push(chatMessage);

        // Keep only last 1000 messages to prevent memory issues
        if (chatMessages.length > 1000) {
            chatMessages = chatMessages.slice(-500);
        }

        // Broadcast to room
        io.to(socket.currentRoom).emit('message', chatMessage);

        console.log(`Message from ${socket.username} in ${socket.currentRoom}: ${message}`);
    });

    // Handle typing indicators
    socket.on('typing', (isTyping) => {
        if (socket.username && socket.currentRoom) {
            socket.to(socket.currentRoom).emit('userTyping', {
                username: socket.username,
                userId: socket.id,
                isTyping
            });
        }
    });

    // Handle private messages
    socket.on('privateMessage', (data) => {
        const { targetUserId, message } = data;

        if (!socket.username) {
            socket.emit('error', { message: 'You must be logged in' });
            return;
        }

        const targetSocket = io.sockets.sockets.get(targetUserId);
        if (!targetSocket) {
            socket.emit('error', { message: 'User not found or offline' });
            return;
        }

        const privateMessage = {
            id: Date.now() + Math.random(),
            from: {
                userId: socket.id,
                username: socket.username
            },
            to: {
                userId: targetUserId,
                username: targetSocket.username
            },
            message: message.trim(),
            timestamp: new Date().toISOString()
        };

        // Send to both users
        socket.emit('privateMessage', privateMessage);
        targetSocket.emit('privateMessage', privateMessage);
    });

    // Handle room changes
    socket.on('changeRoom', (newRoom) => {
        if (!socket.username) {
            socket.emit('error', { message: 'You must join first' });
            return;
        }

        if (!activeRooms.has(newRoom)) {
            socket.emit('error', { message: 'Room does not exist' });
            return;
        }

        const oldRoom = socket.currentRoom;

        // Leave old room
        if (oldRoom) {
            socket.leave(oldRoom);
            io.to(oldRoom).emit('userLeft', {
                username: socket.username,
                userId: socket.id
            });
        }

        // Join new room
        socket.join(newRoom);
        socket.currentRoom = newRoom;

        // Update user info
        onlineUsers.set(socket.id, {
            ...onlineUsers.get(socket.id),
            room: newRoom
        });

        // Notify new room
        io.to(newRoom).emit('userJoined', {
            username: socket.username,
            userId: socket.id,
            room: newRoom,
            onlineCount: getRoomUsers(newRoom).length
        });

        socket.emit('roomChanged', {
            oldRoom,
            newRoom,
            onlineUsers: getRoomUsers(newRoom)
        });
    });

    // Handle disconnection
    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`);

        if (socket.username && socket.currentRoom) {
            onlineUsers.delete(socket.id);
            io.to(socket.currentRoom).emit('userLeft', {
                username: socket.username,
                userId: socket.id,
                room: socket.currentRoom
            });
        }
    });
});

// Helper function to get users in a room
function getRoomUsers(room) {
    const roomUsers = [];
    for (const [socketId, userData] of onlineUsers) {
        if (userData.room === room) {
            roomUsers.push({
                userId: socketId,
                username: userData.username,
                connectedAt: userData.connectedAt
            });
        }
    }
    return roomUsers;
}

// Periodic cleanup (remove old messages)
setInterval(() => {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    chatMessages = chatMessages.filter(msg =>
        new Date(msg.timestamp) > oneHourAgo
    );
}, 30 * 60 * 1000); // Every 30 minutes

// Serve the chat interface
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Create public directory and index.html if they don't exist
const fs = require('fs');
const publicDir = path.join(__dirname, 'public');

if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
}

const indexHtml = `<!DOCTYPE html>
<html>
<head>
    <title>Real-time Chat</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
        #chat { height: 400px; border: 1px solid #ccc; padding: 10px; overflow-y: auto; margin-bottom: 10px; }
        #messages { margin-bottom: 10px; }
        .message { margin: 5px 0; padding: 5px; border-radius: 5px; }
        .message.own { background: #e3f2fd; margin-left: 100px; }
        .message.other { background: #f5f5f5; margin-right: 100px; }
        .message.system { background: #fff3e0; font-style: italic; text-align: center; }
        #users { position: fixed; right: 20px; top: 20px; width: 200px; border: 1px solid #ccc; padding: 10px; }
        .user { padding: 2px 0; }
        .typing { font-style: italic; color: #666; }
    </style>
</head>
<body>
    <h1>Real-time Chat Demo</h1>
    <div id="users">
        <h3>Online Users</h3>
        <div id="userList"></div>
    </div>

    <div id="chat">
        <div id="messages"></div>
        <div id="typing"></div>
    </div>

    <input type="text" id="username" placeholder="Enter username" />
    <button onclick="joinChat()">Join Chat</button><br><br>

    <input type="text" id="message" placeholder="Type a message..." onkeypress="handleKeyPress(event)" />
    <select id="room">
        <option value="general">General</option>
        <option value="random">Random</option>
        <option value="tech">Tech</option>
    </select>
    <button onclick="sendMessage()">Send</button>

    <script src="/socket.io/socket.io.js"></script>
    <script>
        let socket;
        let currentRoom = 'general';

        function joinChat() {
            const username = document.getElementById('username').value.trim();
            if (!username) return;

            socket = io();

            socket.on('welcome', (data) => {
                addMessage('System', \`Welcome \${data.message}\`, 'system');
                updateUserList(data.onlineUsers);
            });

            socket.on('message', (msg) => {
                addMessage(msg.username, msg.message, msg.userId === socket.id ? 'own' : 'other');
            });

            socket.on('userJoined', (data) => {
                addMessage('System', \`\${data.username} joined \${data.room}\`, 'system');
                updateUserList(data.onlineUsers);
            });

            socket.on('userLeft', (data) => {
                addMessage('System', \`\${data.username} left the room\`, 'system');
            });

            socket.on('userTyping', (data) => {
                showTyping(data);
            });

            socket.emit('join', { username, room: currentRoom });
        }

        function sendMessage() {
            const message = document.getElementById('message').value.trim();
            const room = document.getElementById('room').value;

            if (!message || !socket) return;

            socket.emit('message', { message, room });
            document.getElementById('message').value = '';
            socket.emit('typing', false);
        }

        function handleKeyPress(event) {
            if (event.key === 'Enter') {
                sendMessage();
            } else if (socket) {
                socket.emit('typing', true);
                setTimeout(() => socket.emit('typing', false), 1000);
            }
        }

        function addMessage(username, message, type) {
            const messages = document.getElementById('messages');
            const messageDiv = document.createElement('div');
            messageDiv.className = \`message \${type}\`;
            messageDiv.innerHTML = \`<strong>\${username}:</strong> \${message}\`;
            messages.appendChild(messageDiv);
            messages.scrollTop = messages.scrollHeight;
        }

        function updateUserList(users) {
            const userList = document.getElementById('userList');
            userList.innerHTML = users.map(user =>
                \`<div class="user">\${user.username}</div>\`
            ).join('');
        }

        function showTyping(data) {
            const typingDiv = document.getElementById('typing');
            if (data.isTyping) {
                typingDiv.textContent = \`\${data.username} is typing...\`;
            } else {
                typingDiv.textContent = '';
            }
        }
    </script>
</body>
</html>`;

fs.writeFileSync(path.join(publicDir, 'index.html'), indexHtml);

server.listen(port, () => {
    console.log(`WebSocket chat server running at http://localhost:${port}`);
    console.log('Open http://localhost:3008 in your browser');
    console.log('Features:');
    console.log('- Real-time messaging');
    console.log('- Multiple chat rooms');
    console.log('- User presence tracking');
    console.log('- Typing indicators');
});

// Export for testing
module.exports = { app, server, io };