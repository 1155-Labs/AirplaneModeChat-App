const socket = io();
let currentChat = null;

const devicesList = document.getElementById('devicesList');
const messageArea = document.getElementById('messageArea');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const chatHeader = document.getElementById('chatHeader');
const emojiButton = document.getElementById('emojiButton');
const emojiPicker = document.getElementById('emojiPicker');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const darkModeToggle = document.getElementById('darkModeToggle');

// Dark mode handling
function setTheme(isDark) {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem('darkMode', isDark);
}

// Load saved theme preference
const savedTheme = localStorage.getItem('darkMode');
if (savedTheme !== null) {
    const isDark = savedTheme === 'true';
    darkModeToggle.checked = isDark;
    setTheme(isDark);
}

darkModeToggle.addEventListener('change', (e) => {
    setTheme(e.target.checked);
});

// Sidebar handling
menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Close sidebar when clicking outside
document.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && 
        !menuToggle.contains(e.target) && 
        sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
    }
});

// Socket events
socket.on('devices-update', (devices) => {
    devicesList.innerHTML = '';
    devices.forEach(device => {
        if (device.id !== socket.id) {  // Only show other devices
            const deviceElement = document.createElement('div');
            deviceElement.className = 'device-item';
            deviceElement.textContent = device.name;
            deviceElement.onclick = () => {
                startChat(device);
                sidebar.classList.remove('active'); // Close sidebar after selection
            };
            devicesList.appendChild(deviceElement);
        }
    });
});

socket.on('chat-message', (data) => {
    if (currentChat && data.from === currentChat.id) {
        appendMessage(data.message, false);
    }
});

function startChat(device) {
    currentChat = device;
    chatHeader.textContent = `Chatting with ${device.name}`;
    messageArea.innerHTML = '';
    messageInput.focus();
}

function appendMessage(message, sent) {
    const messageElement = document.createElement('div');
    messageElement.className = `message ${sent ? 'sent' : 'received'}`;
    messageElement.textContent = message;
    messageArea.appendChild(messageElement);
    messageArea.scrollTop = messageArea.scrollHeight;
}

function sendMessage() {
    if (!currentChat || !messageInput.value.trim()) return;
    
    const message = messageInput.value.trim();
    socket.emit('chat-message', {
        to: currentChat.id,
        message: message
    });
    
    appendMessage(message, true);
    messageInput.value = '';
    messageInput.focus();
}

sendButton.onclick = sendMessage;
messageInput.onkeypress = (e) => {
    if (e.key === 'Enter') sendMessage();
};

emojiButton.onclick = (e) => {
    e.stopPropagation();
    emojiPicker.style.display = emojiPicker.style.display === 'none' ? 'block' : 'none';
};

document.querySelector('emoji-picker')
    .addEventListener('emoji-click', event => {
        messageInput.value += event.detail.unicode;
        emojiPicker.style.display = 'none';
        messageInput.focus();
    });

// Close emoji picker when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.emoji-picker-container') && 
        !e.target.matches('#emojiButton')) {
        emojiPicker.style.display = 'none';
    }
});

// Prevent zoom on mobile devices
document.addEventListener('touchmove', function(event) {
    if (event.scale !== 1) {
        event.preventDefault();
    }
}, { passive: false });