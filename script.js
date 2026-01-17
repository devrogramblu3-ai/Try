// 1. Connect to the Live Bridge
const socket = io(); 

// 2. Listen for messages from the server
socket.on('receive_global_notif', (msg) => {
    let bar = document.getElementById('sys-alert');
    bar.innerText = "📢 OWNER: " + msg;
    bar.classList.add('active');
    
    // Stays for 10 seconds as requested
    setTimeout(() => bar.classList.remove('active'), 10000); 
});

// 3. Update your broadcast function to send to the server
function sendBroadcast() {
    let m = document.getElementById('msg-input').value;
    if(!m || !isAdmin) return; // Only owner can send
    
    // This sends the message to server.js
    socket.emit('owner_broadcast', m); 
    document.getElementById('msg-input').value = "";
}