# Local Network Chat App

A lightweight, real-time chat application designed for seamless communication over a local network. No internet connection required — just connect to the same Wi-Fi or mobile hotspot.

## 🚀 Features

Works end-to-end today! 
- **Connected Devices**: Real-time detection of other devices on the same network.
- **Instant Messaging**: Smooth, low-latency chat using Socket.io.
- **Emoji Support**: Express yourself with full emoji integration.
- **Dark Mode**: Sleek, modern interface with theme toggling.
- **Mobile Responsive**: Optimized for use on phones and tablets.

## 🛠️ How to Setup

1. **Install Prerequisites**:
   ```bash
   npm install -g qrcode-terminal
   ```

2. **Run the App**:
   - Use Node 18 or newer.
   ```bash
   npm install
   node server.js
   ```

3. **Access the Service**:
   The service runs at `http://localhost:3000`. To access it on other devices (like your phone):
   
   - **Find your Local IP**:
     - **Mac/Linux**: Run `ifconfig` and look for the `inet` address under `en0` (e.g., `192.168.1.20`).
     - **Windows**: Run `ipconfig` and look for the IPv4 Address.
   
   - **Generate QR Code**:
     ```bash
     qrcode-terminal http://<your-local-ip>:3000/
     ```
     Scan the QR code with your phone to start chatting!

---

## 🎯 Next Goal: Mobile App (Android/iOS)

To make the app easier to dispatch and remove the need for a laptop, we are exploring mobile conversion.

### **Research Findings & Strategy**
- **Framework**: **Capacitor** is the top candidate. It allows us to wrap our existing web frontend into native Android/iOS shells with minimal code changes.
- **Architecture Challenge**: The current app requires a Node.js server. For a truly portable mobile experience, we need to:
  - Migrate server logic to a cloud instance (requires internet).
  - OR implement a "Host mode" where one mobile device runs a local server (most complex).
  - OR use a PWA (Progressive Web App) approach for "Add to Home Screen" functionality.

---

## 📝 TODO: Upcoming Improvements

- [ ] **Typing Indicators**: Show when someone is currently typing a message.
- [ ] **Persistent Chat**: Save message history locally so it survives page refreshes.
- [ ] **Auto-QR Generation**: Automatically detect local IP and print the QR code in the terminal when `server.js` starts.
- [ ] **File Sharing**: Support for sending images or small files over the local network.

---

*Use a mobile hotspot (with mobile data off) to test this app in a completely isolated local environment.*