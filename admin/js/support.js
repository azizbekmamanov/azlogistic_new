/**
 * AzLogistik - Admin Support (Guruhli chat)
 * admin/js/support.js
 */

document.addEventListener('DOMContentLoaded', () => {
    
    const chatsList = document.getElementById('chats-list');
    const messagesArea = document.getElementById('messages-area');
    const chatHeader = document.getElementById('chat-header');
    const chatInputArea = document.getElementById('chat-input-area');
    const currentChatName = document.getElementById('current-chat-name');
    const currentChatAvatar = document.getElementById('current-chat-avatar');
    const currentChatStatus = document.getElementById('current-chat-status');
    const chatMembers = document.getElementById('chat-members');
    const input = document.getElementById('msg-input');

    let currentChatId = null;
    let currentChatType = null;
    let currentUserRole = localStorage.getItem('role') || 'admin';
    let currentUserName = localStorage.getItem('username') || 'Admin';
    
    // User ma'lumotlarini olish
    const user = JSON.parse(localStorage.getItem('user')) || {};
    const adminSettings = JSON.parse(localStorage.getItem('admin_settings_admin_1')) || {};
    currentUserName = user.fullName || user.name || adminSettings.fullName || currentUserName;

    // Layout yuklash
    if (typeof loadSidebar === 'function') loadSidebar(currentUserRole);
    if (typeof loadTopbar === 'function') loadTopbar();

    // Chat turlari
    const chatTypes = {
        SUPER_ADMIN: 'super_admin',
        ADMIN: 'admin',
        GROUP_ALL: 'group_all',
        GROUP_ADMINS: 'group_admins',
        GROUP_COURIERS: 'group_couriers',
        GROUP_CLIENTS: 'group_clients'
    };

    // Guruhlar
    const groups = [
        {
            id: 'group_all',
            name: '📢 Barcha foydalanuvchilar',
            type: chatTypes.GROUP_ALL,
            avatar: '🌐',
            color: '#8b5cf6',
            members: 45,
            online: 12,
            lastMessage: 'Xush kelibsiz!',
            lastTime: '10:30'
        },
        {
            id: 'group_admins',
            name: '👨‍💼 Adminlar guruhi',
            type: chatTypes.GROUP_ADMINS,
            avatar: '👥',
            color: '#3b82f6',
            members: 8,
            online: 4,
            lastMessage: 'Yangi buyurtmalar haqida',
            lastTime: '09:45'
        },
        {
            id: 'group_couriers',
            name: '🛵 Kuryerlar guruhi',
            type: chatTypes.GROUP_COURIERS,
            avatar: '🚚',
            color: '#10b981',
            members: 24,
            online: 15,
            lastMessage: 'Bugun qancha buyurtma?',
            lastTime: '11:20'
        },
        {
            id: 'group_clients',
            name: '👤 Mijozlar guruhi',
            type: chatTypes.GROUP_CLIENTS,
            avatar: '👥',
            color: '#f59e0b',
            members: 120,
            online: 8,
            lastMessage: 'Yangi aksiya haqida',
            lastTime: '08:15'
        }
    ];

    // Adminlar ro'yxati (to'liq ma'lumot)
    const admins = [
        { 
            id: 'admin_1', 
            name: 'Admin Aziz', 
            fullName: 'Aziz Rahimov',
            role: 'admin', 
            online: true,
            avatar: '👨‍💼',
            phone: '+998 90 123 45 67',
            email: 'aziz@azlogistik.uz',
            position: 'Bosh admin'
        },
        { 
            id: 'admin_2', 
            name: 'Admin Sarvar', 
            fullName: 'Sarvar Karimov',
            role: 'admin', 
            online: false,
            avatar: '👨‍💼',
            phone: '+998 91 234 56 78',
            email: 'sarvar@azlogistik.uz',
            position: 'Dispetcher'
        },
        { 
            id: 'admin_3', 
            name: 'Admin Jamshid', 
            fullName: 'Jamshid Aliyev',
            role: 'admin', 
            online: true,
            avatar: '👨‍💼',
            phone: '+998 93 345 67 89',
            email: 'jamshid@azlogistik.uz',
            position: 'Logist'
        },
        { 
            id: 'super_1', 
            name: 'Super Admin', 
            fullName: 'Bobur Tursunov',
            role: 'super', 
            online: true,
            avatar: '👑',
            phone: '+998 94 456 78 90',
            email: 'super@azlogistik.uz',
            position: 'Egasi'
        }
    ];

    // Kuryerlar ro'yxati (cheklangan ma'lumot)
    const couriers = [
        { id: 'courier_1', name: 'Azizbek', fullName: 'Azizbek Rahimov', online: true, avatar: '🛵' },
        { id: 'courier_2', name: 'Sardor', fullName: 'Sardor Kamilov', online: false, avatar: '🛵' },
        { id: 'courier_3', name: 'Jasur', fullName: 'Jasur Bek', online: true, avatar: '🛵' },
        { id: 'courier_4', name: 'Botir', fullName: 'Botir Zokirov', online: true, avatar: '🛵' }
    ];

    // Mijozlar ro'yxati (cheklangan ma'lumot)
    const clients = [
        { id: 'client_1', name: 'Akmal', fullName: 'Akmal Karimov', online: false, avatar: '👤' },
        { id: 'client_2', name: 'Dilnoza', fullName: 'Dilnoza Rahimova', online: true, avatar: '👤' },
        { id: 'client_3', name: 'Shoxrux', fullName: 'Shoxrux Ergashev', online: false, avatar: '👤' }
    ];

    // Xabarlar (localStorage dan olish)
    let groupMessages = JSON.parse(localStorage.getItem('group_messages')) || {};

    // 1. Chatlarni yuklash
    loadChats();
    setInterval(loadChats, 3000);

    function loadChats() {
        const allChats = JSON.parse(localStorage.getItem('support_chats')) || {};
        
        let html = '';

        // GURUHLAR BO'LIMI
        html += '<div class="chat-group-header">📢 GURUHLAR</div>';
        
        groups.forEach(group => {
            const unreadCount = getGroupUnreadCount(group.id);
            const unreadBadge = unreadCount > 0 ? 
                `<span class="unread-badge">${unreadCount > 9 ? '9+' : unreadCount}</span>` : '';
            
            html += `
                <div class="chat-item group-chat ${currentChatId === group.id ? 'active' : ''}" 
                     onclick="selectChat('${group.id}', 'group')">
                    <div class="chat-avatar group" style="background: ${group.color};">${group.avatar}</div>
                    <div class="chat-info">
                        <div class="chat-name">
                            <span>${group.name}</span>
                            ${unreadBadge}
                        </div>
                        <div class="chat-last-msg">${group.lastMessage}</div>
                        <div class="chat-time">${group.lastTime} • ${group.online} online</div>
                    </div>
                </div>
            `;
        });

        // SUPER ADMINLAR BO'LIMI
        if (currentUserRole === 'sa' || currentUserRole === 'admin') {
            html += '<div class="chat-group-header">👑 SUPER ADMIN</div>';
            
            admins.filter(a => a.role === 'super').forEach(superAdmin => {
                const chatId = `super_${superAdmin.id}`;
                const chat = allChats[chatId] || { messages: [], lastMessage: '', lastTime: '' };
                const unreadCount = chat.hasUnread ? (chat.unreadCount || 1) : 0;
                const unreadBadge = unreadCount > 0 ? 
                    `<span class="unread-badge">${unreadCount > 9 ? '9+' : unreadCount}</span>` : '';
                
                html += `
                    <div class="chat-item ${currentChatId === chatId ? 'active' : ''}" 
                         onclick="selectChat('${chatId}', 'super')">
                        <div class="chat-avatar super">${superAdmin.avatar}</div>
                        <div class="chat-info">
                            <div class="chat-name">
                                <span>${superAdmin.name}</span>
                                ${unreadBadge}
                            </div>
                            <div class="chat-last-msg">${chat.lastMessage || 'Salom!'}</div>
                            <div class="chat-time">${chat.lastTime || ''}</div>
                        </div>
                    </div>
                `;
            });
        }

        // ADMINLAR BO'LIMI
        html += '<div class="chat-group-header">👨‍💼 ADMINLAR</div>';
        
        admins.filter(a => a.role === 'admin').forEach(admin => {
            const chatId = `admin_${admin.id}`;
            const chat = allChats[chatId] || { messages: [], lastMessage: '', lastTime: '' };
            const unreadCount = chat.hasUnread ? (chat.unreadCount || 1) : 0;
            const unreadBadge = unreadCount > 0 ? 
                `<span class="unread-badge">${unreadCount > 9 ? '9+' : unreadCount}</span>` : '';
            
            html += `
                <div class="chat-item ${currentChatId === chatId ? 'active' : ''}" 
                     onclick="selectChat('${chatId}', 'admin')">
                    <div class="chat-avatar" style="background: #3b82f6;">${admin.avatar}</div>
                    <div class="chat-info">
                        <div class="chat-name">
                            <span>${admin.name}</span>
                            ${unreadBadge}
                        </div>
                        <div class="chat-last-msg">${chat.lastMessage || 'Xabar yo\'q'}</div>
                        <div class="chat-time">${chat.lastTime || ''}</div>
                    </div>
                </div>
            `;
        });

        // KURYERLAR BO'LIMI
        html += '<div class="chat-group-header">🛵 KURYERLAR</div>';
        
        couriers.forEach(courier => {
            const chatId = `courier_${courier.id}`;
            const chat = allChats[chatId] || { messages: [], lastMessage: '', lastTime: '' };
            const unreadCount = chat.hasUnread ? (chat.unreadCount || 1) : 0;
            const unreadBadge = unreadCount > 0 ? 
                `<span class="unread-badge">${unreadCount > 9 ? '9+' : unreadCount}</span>` : '';
            
            html += `
                <div class="chat-item ${currentChatId === chatId ? 'active' : ''}" 
                     onclick="selectChat('${chatId}', 'courier')">
                    <div class="chat-avatar" style="background: #10b981;">${courier.avatar}</div>
                    <div class="chat-info">
                        <div class="chat-name">
                            <span>${courier.name}</span>
                            ${unreadBadge}
                        </div>
                        <div class="chat-last-msg">${chat.lastMessage || 'Xabar yo\'q'}</div>
                        <div class="chat-time">${chat.lastTime || ''}</div>
                    </div>
                </div>
            `;
        });

        // MIJOZLAR BO'LIMI
        html += '<div class="chat-group-header">👤 MIJOZLAR</div>';
        
        clients.forEach(client => {
            const chatId = `client_${client.id}`;
            const chat = allChats[chatId] || { messages: [], lastMessage: '', lastTime: '' };
            const unreadCount = chat.hasUnread ? (chat.unreadCount || 1) : 0;
            const unreadBadge = unreadCount > 0 ? 
                `<span class="unread-badge">${unreadCount > 9 ? '9+' : unreadCount}</span>` : '';
            
            html += `
                <div class="chat-item ${currentChatId === chatId ? 'active' : ''}" 
                     onclick="selectChat('${chatId}', 'client')">
                    <div class="chat-avatar" style="background: #f59e0b;">${client.avatar}</div>
                    <div class="chat-info">
                        <div class="chat-name">
                            <span>${client.name}</span>
                            ${unreadBadge}
                        </div>
                        <div class="chat-last-msg">${chat.lastMessage || 'Xabar yo\'q'}</div>
                        <div class="chat-time">${chat.lastTime || ''}</div>
                    </div>
                </div>
            `;
        });

        chatsList.innerHTML = html;
        updateTopbarNotification();
    }

    // Guruhdagi o'qilmagan xabarlarni hisoblash
    function getGroupUnreadCount(groupId) {
        const groupChat = groupMessages[groupId] || { messages: [], lastRead: {} };
        const lastRead = groupChat.lastRead[currentUserRole + '_' + currentUserName] || 0;
        return groupChat.messages.filter((msg, index) => index >= lastRead).length;
    }

    // 2. Chat tanlash
    window.selectChat = function(chatId, chatType) {
        currentChatId = chatId;
        currentChatType = chatType;
        
        chatHeader.style.display = 'flex';
        chatInputArea.style.display = 'flex';
        
        // Chat ma'lumotlarini ko'rsatish
        if (chatType === 'group') {
            const group = groups.find(g => g.id === chatId);
            if (group) {
                currentChatName.textContent = group.name;
                currentChatAvatar.textContent = group.avatar;
                currentChatAvatar.style.background = group.color;
                currentChatStatus.textContent = `${group.online} online`;
                chatMembers.innerHTML = `<span>👥 ${group.members} a'zo</span>`;
                
                // Guruh avatariga click event qo'shish
                currentChatAvatar.onclick = () => showGroupInfo(group);
            }
        } else {
            let userData = null;
            
            if (chatType === 'super') {
                userData = admins.find(a => a.id === chatId.split('_')[1]);
            } else if (chatType === 'admin') {
                userData = admins.find(a => a.id === chatId.split('_')[1]);
            } else if (chatType === 'courier') {
                userData = couriers.find(c => c.id === chatId.split('_')[1]);
            } else if (chatType === 'client') {
                userData = clients.find(c => c.id === chatId.split('_')[1]);
            }
            
            if (userData) {
                currentChatName.textContent = userData.fullName || userData.name;
                currentChatAvatar.textContent = userData.avatar || userData.name.charAt(0);
                
                // Rolga qarab avatar rangi
                if (chatType === 'super') {
                    currentChatAvatar.style.background = '#dc2626';
                } else if (chatType === 'admin') {
                    currentChatAvatar.style.background = '#3b82f6';
                } else if (chatType === 'courier') {
                    currentChatAvatar.style.background = '#10b981';
                } else if (chatType === 'client') {
                    currentChatAvatar.style.background = '#f59e0b';
                }
                
                currentChatStatus.textContent = userData.online ? '🟢 Online' : '⚪ Offline';
                chatMembers.innerHTML = '';
                
                // Avatar ustiga bosilganda profil ma'lumotlarini ko'rsatish
                currentChatAvatar.onclick = () => showUserProfile(userData, chatType);
            }
            
            // Unread ni tozalash
            const allChats = JSON.parse(localStorage.getItem('support_chats')) || {};
            const chat = allChats[chatId];
            if (chat && chat.hasUnread) {
                chat.hasUnread = false;
                chat.unreadCount = 0;
                localStorage.setItem('support_chats', JSON.stringify(allChats));
            }
        }
        
        loadMessages(chatId, chatType);
        loadChats();
    };

    // 3. Foydalanuvchi profilini ko'rsatish
    function showUserProfile(user, type) {
        const modal = document.createElement('div');
        modal.className = 'user-profile-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: center;
        `;

        // Rolga qarab ma'lumotlar
        let profileHtml = '';
        
        if (currentUserRole === 'sa') {
            // SUPER ADMIN - hamma ma'lumotlarni ko'radi
            profileHtml = `
                <div style="background: #f8fafc; padding: 10px; border-radius: 8px; margin: 10px 0;">
                    <div style="display: flex; justify-content: space-between; padding: 5px 0;">
                        <span style="color: #64748b;">📞 Telefon:</span>
                        <span style="font-weight: 500;">${user.phone || '+998 00 000 00 00'}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 5px 0;">
                        <span style="color: #64748b;">📧 Email:</span>
                        <span style="font-weight: 500;">${user.email || 'info@azlogistik.uz'}</span>
                    </div>
                    ${user.position ? `
                    <div style="display: flex; justify-content: space-between; padding: 5px 0;">
                        <span style="color: #64748b;">👔 Lavozim:</span>
                        <span style="font-weight: 500;">${user.position}</span>
                    </div>
                    ` : ''}
                </div>
            `;
        } else {
            // ODDIY ADMIN - faqat ism va rasm
            profileHtml = `
                <div style="background: #f8fafc; padding: 10px; border-radius: 8px; margin: 10px 0; text-align: center;">
                    <p style="color: #64748b;">Faqat asosiy ma'lumotlar</p>
                </div>
            `;
        }

        modal.innerHTML = `
            <div style="background: white; border-radius: 20px; max-width: 400px; width: 90%; padding: 30px; position: relative;">
                <button onclick="this.closest('.user-profile-modal').remove()" 
                        style="position: absolute; top: 15px; right: 15px; background: none; border: none; font-size: 1.2rem; cursor: pointer;">✕</button>
                
                <div style="text-align: center; margin-bottom: 20px;">
                    <div style="width: 100px; height: 100px; border-radius: 50%; margin: 0 auto 15px; 
                                background: ${type === 'super' ? '#dc2626' : 
                                          type === 'admin' ? '#3b82f6' : 
                                          type === 'courier' ? '#10b981' : '#f59e0b'}; 
                                display: flex; align-items: center; justify-content: center; font-size: 2.5rem; color: white;">
                        ${user.avatar || user.name.charAt(0)}
                    </div>
                    <h3 style="font-size: 1.4rem; font-weight: 700; margin-bottom: 5px;">${user.fullName || user.name}</h3>
                    <p style="color: #64748b; font-size: 0.9rem;">
                        ${type === 'super' ? '👑 Super Admin' : 
                          type === 'admin' ? '👨‍💼 Admin' : 
                          type === 'courier' ? '🛵 Kuryer' : '👤 Mijoz'}
                    </p>
                </div>

                ${profileHtml}

                <div style="display: flex; gap: 10px; margin-top: 20px;">
                    <button onclick="startCall('${user.phone || ''}')" class="btn-primary" style="flex: 1; padding: 12px;">
                        📞 Qo'ng'iroq
                    </button>
                    <button onclick="sendQuickMessage('${user.name}')" class="btn-secondary" style="flex: 1; padding: 12px;">
                        💬 Xabar
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
    }

    // Guruh ma'lumotlarini ko'rsatish
    function showGroupInfo(group) {
        const modal = document.createElement('div');
        modal.className = 'user-profile-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: center;
        `;

        modal.innerHTML = `
            <div style="background: white; border-radius: 20px; max-width: 400px; width: 90%; padding: 30px; position: relative;">
                <button onclick="this.closest('.user-profile-modal').remove()" 
                        style="position: absolute; top: 15px; right: 15px; background: none; border: none; font-size: 1.2rem; cursor: pointer;">✕</button>
                
                <div style="text-align: center; margin-bottom: 20px;">
                    <div style="width: 100px; height: 100px; border-radius: 50%; margin: 0 auto 15px; 
                                background: ${group.color}; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; color: white;">
                        ${group.avatar}
                    </div>
                    <h3 style="font-size: 1.4rem; font-weight: 700; margin-bottom: 5px;">${group.name}</h3>
                    <p style="color: #64748b; font-size: 0.9rem;">Guruh chat</p>
                </div>

                <div style="background: #f8fafc; padding: 15px; border-radius: 12px; margin: 15px 0;">
                    <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #e2e8f0;">
                        <span style="color: #64748b;">👥 A'zolar soni:</span>
                        <span style="font-weight: 600;">${group.members}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #e2e8f0;">
                        <span style="color: #64748b;">🟢 Online:</span>
                        <span style="font-weight: 600; color: #22c55e;">${group.online}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 8px 0;">
                        <span style="color: #64748b;">📊 Faollik:</span>
                        <span style="font-weight: 600;">Yuqori</span>
                    </div>
                </div>

                <div style="display: flex; gap: 10px;">
                    <button onclick="sendGroupNotification('${group.id}')" class="btn-primary" style="flex: 1; padding: 12px;">
                        📢 Bildirishnoma yuborish
                    </button>
                    <button onclick="viewGroupMembers('${group.id}')" class="btn-secondary" style="flex: 1; padding: 12px;">
                        👥 A'zolar
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
    }

    // 4. Qo'ng'iroq qilish
    window.startCall = function(phone) {
        if (phone && phone !== '+998 00 000 00 00') {
            window.location.href = `tel:${phone.replace(/\s/g, '')}`;
        } else {
            alert('Telefon raqam mavjud emas');
        }
    };

    // 5. Tez xabar yuborish
    window.sendQuickMessage = function(name) {
        input.value = `Salom ${name}, qanday yordam kerak?`;
        input.focus();
    };

    // 6. Guruhga bildirishnoma yuborish
    window.sendGroupNotification = function(groupId) {
        input.value = '@all Diqqat! Muhim xabar...';
        input.focus();
    };

    // 7. Guruh a'zolarini ko'rish
    window.viewGroupMembers = function(groupId) {
        alert('Guruh a\'zolari ro\'yxati');
    };

    // 8. Xabarlarni yuklash
    function loadMessages(chatId, chatType) {
        if (!chatId) return;

        let messages = [];
        
        if (chatType === 'group') {
            const groupChat = groupMessages[chatId] || { messages: [] };
            messages = groupChat.messages || [];
        } else {
            const allChats = JSON.parse(localStorage.getItem('support_chats')) || {};
            messages = allChats[chatId]?.messages || [];
        }
        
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

        const newHTML = messages.map((msg, index) => {
            let messageClass = 'admin';
            let senderClass = '';
            
            if (msg.sender === 'courier') {
                messageClass = 'courier';
            } else if (msg.sender === 'super') {
                messageClass = 'super';
                senderClass = 'super';
            } else if (msg.sender === 'client') {
                messageClass = 'admin';
            }
            
            return `
                <div class="message ${messageClass}">
                    ${chatType === 'group' ? `
                        <div class="message-header">
                            <span class="message-sender ${senderClass}">${msg.senderName || msg.sender}</span>
                        </div>
                    ` : ''}
                    ${msg.text}
                    <span class="msg-time">${msg.time}</span>
                </div>
            `;
        }).join('');

        messagesArea.innerHTML = newHTML;
        messagesArea.scrollTop = messagesArea.scrollHeight;
    }

    // 9. Xabar yuborish
    window.sendMessage = function() {
        if (!currentChatId) {
            alert('Avval chatni tanlang');
            return;
        }

        const text = input.value.trim();
        if (!text) return;

        const now = new Date();
        const timeString = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');

        if (currentChatType === 'group') {
            if (!groupMessages[currentChatId]) {
                groupMessages[currentChatId] = { messages: [], lastRead: {} };
            }
            
            groupMessages[currentChatId].messages.push({
                sender: currentUserRole === 'sa' ? 'super' : 'admin',
                senderName: currentUserName,
                text: text,
                time: timeString
            });
            
            localStorage.setItem('group_messages', JSON.stringify(groupMessages));
        } else {
            let allChats = JSON.parse(localStorage.getItem('support_chats')) || {};
            
            if (!allChats[currentChatId]) {
                allChats[currentChatId] = { messages: [], lastMessage: '', lastTime: '' };
            }
            
            allChats[currentChatId].messages.push({
                sender: currentUserRole === 'sa' ? 'super' : 'admin',
                text: text,
                time: timeString
            });
            
            allChats[currentChatId].lastMessage = text;
            allChats[currentChatId].lastTime = timeString;
            allChats[currentChatId].hasUnread = true;

            localStorage.setItem('support_chats', JSON.stringify(allChats));
        }

        input.value = '';
        loadMessages(currentChatId, currentChatType);
        loadChats();
    };

    // Topbardagi bildirishnomalarni yangilash
    function updateTopbarNotification() {
        let totalUnread = 0;
        
        const allChats = JSON.parse(localStorage.getItem('support_chats')) || {};
        Object.values(allChats).forEach(chat => {
            if (chat.hasUnread) totalUnread++;
        });
        
        if (window.layout) {
            window.layout.updateNotificationBadge(totalUnread);
        }
    }

    // 10. Chatlarni yangilash
    window.refreshChats = function() {
        loadChats();
        if (currentChatId) {
            loadMessages(currentChatId, currentChatType);
        }
        if (typeof showToast === 'function') {
            showToast('Chatlar yangilandi', 'success');
        }
    };

    // 11. Enter bosilganda
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // 12. Yangi xabarlarni tekshirish
    setInterval(() => {
        if (currentChatId) {
            loadMessages(currentChatId, currentChatType);
        }
        loadChats();
    }, 2000);
});
