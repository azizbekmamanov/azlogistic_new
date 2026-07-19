/**
 * AzLogistik - Courier Support (Bitta chat)
 * courier/js/support.js
 */

document.addEventListener('DOMContentLoaded', () => {
    
    const messagesArea = document.getElementById('messages-area');
    const input = document.getElementById('msg-input');
    const chatName = document.getElementById('chat-name');
    const chatStatus = document.getElementById('chat-status');
    const chatAvatar = document.getElementById('chat-avatar');
    const headerTitle = document.getElementById('header-title');
    const headerStatus = document.getElementById('header-status');
    const headerAvatar = document.getElementById('header-avatar');

    // Kuryer ma'lumotlari
    let courierId = localStorage.getItem('current_courier_id') || 'courier_' + Date.now();
    let courierName = localStorage.getItem('current_courier_name') || 'Kuryer';
    
    // User ma'lumotlarini olish
    const user = JSON.parse(localStorage.getItem('user')) || {};
    courierName = user.fullName || user.name || courierName;

    // Layout yuklash
    if (typeof loadSidebar === 'function') loadSidebar('courier');
    if (typeof loadTopbar === 'function') loadTopbar();

    // Bitta chat ID si
    const CHAT_ID = 'admin_courier_chat';

    // Header ma'lumotlarini o'rnatish
    headerTitle.textContent = 'Adminlar bilan chat';
    headerStatus.textContent = 'Online';
    headerAvatar.textContent = '👥';
    
    chatName.textContent = 'Adminlar';
    chatStatus.textContent = '5 admin';
    chatAvatar.textContent = '👥';

    // Xabarlarni yuklash
    loadMessages();
    setInterval(loadMessages, 2000);

    function loadMessages() {
        const allChats = JSON.parse(localStorage.getItem('support_chats')) || {};
        const chat = allChats[CHAT_ID] || { messages: [] };
        const messages = chat.messages || [];
        
        if (messages.length === 0) {
            messagesArea.innerHTML = `
                <div class="empty-state">
                    <div>
                        <div style="font-size: 3rem; margin-bottom: 10px;">💬</div>
                        <p>Xabarlar yo'q. Birinchi xabarni yozing!</p>
                    </div>
                </div>
            `;
            return;
        }

        const newHTML = messages.map(msg => {
            const messageClass = msg.sender === 'courier' ? 'courier' : 'admin';
            
            return `
                <div class="message ${messageClass}">
                    ${msg.sender !== 'courier' ? `
                        <div class="message-header">
                            <span class="message-sender">${msg.senderName || 'Admin'}</span>
                        </div>
                    ` : ''}
                    ${msg.text}
                    <span class="msg-time">${msg.time}</span>
                </div>
            `;
        }).join('');

        messagesArea.innerHTML = newHTML;
        messagesArea.scrollTop = messagesArea.scrollHeight;
        
        // O'qilmagan xabarlarni tozalash
        if (chat.hasUnread) {
            chat.hasUnread = false;
            chat.unreadCount = 0;
            localStorage.setItem('support_chats', JSON.stringify(allChats));
        }
    }

    // Xabar yuborish
    window.sendMessage = function() {
        const text = input.value.trim();
        if (!text) return;

        const now = new Date();
        const timeString = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');

        let allChats = JSON.parse(localStorage.getItem('support_chats')) || {};
        
        if (!allChats[CHAT_ID]) {
            allChats[CHAT_ID] = { messages: [], lastMessage: '', lastTime: '' };
        }
        
        allChats[CHAT_ID].messages.push({
            sender: 'courier',
            senderName: courierName,
            text: text,
            time: timeString
        });
        
        allChats[CHAT_ID].lastMessage = text;
        allChats[CHAT_ID].lastTime = timeString;
        allChats[CHAT_ID].hasUnread = true;

        localStorage.setItem('support_chats', JSON.stringify(allChats));

        input.value = '';
        loadMessages();
    };

    // Chat profilini ko'rsatish
    window.showChatProfile = function() {
        const modal = document.createElement('div');
        modal.className = 'profile-modal';
        
        modal.innerHTML = `
            <div class="profile-content">
                <button class="close-btn" onclick="this.closest('.profile-modal').remove()">✕</button>
                
                <div class="profile-avatar-large" style="background: #3b82f6;">👥</div>
                <h3 class="profile-name">Adminlar</h3>
                <p class="profile-role">5 ta admin</p>
                <p class="profile-role" style="margin-top: 5px; color: #22c55e;">🟢 Online</p>
            </div>
        `;

        document.body.appendChild(modal);
    };

    // Chatni yangilash
    window.refreshChat = function() {
        loadMessages();
        if (typeof showToast === 'function') {
            showToast('Xabarlar yangilandi', 'success');
        }
    };

    // Enter bosilganda
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
});
