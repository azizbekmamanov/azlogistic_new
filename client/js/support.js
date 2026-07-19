/**
 * AzLogistic - Client Support
 * client/js/support.js
 */

document.addEventListener('DOMContentLoaded', () => {
    // FAQ larni yuklash
    loadFAQs();

    // Live chat elementlari
    const liveChat = document.getElementById('live-chat');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    // Agar localStorage da ochiq chat bo'lsa, ko'rsatish
    if (localStorage.getItem('chat_open') === 'true') {
        openLiveChat();
    }

    // Enter bosilganda xabar yuborish
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
});

// FAQ ma'lumotlari
const faqs = [
    {
        question: "Buyurtma qanday yaratiladi?",
        answer: "Bosh sahifadagi 'Yangi buyurtma' tugmasini bosib, kerakli ma'lumotlarni to'ldiring. Manzillar, yuk turi va og'irligini kiriting. Narx avtomatik hisoblanadi."
    },
    {
        question: "Buyurtmani qanday kuzatish mumkin?",
        answer: "Buyurtmalar sahifasida faol buyurtmani bosish orqali yoki 'Kuzatish' bo'limida ID raqamini kiritib, buyurtma holatini kuzatishingiz mumkin."
    },
    {
        question: "To'lov qanday amalga oshiriladi?",
        answer: "Naqd, Click yoki Payme orqali to'lashingiz mumkin. Buyurtma yaratishda to'lov turini tanlaysiz."
    },
    {
        question: "Yetkazish muddati qancha?",
        answer: "Toshkent shahri ichida 30-60 daqiqa. Tumanlarga 1-2 soat. Uzoq masofalar uchun muddat alohida kelishiladi."
    },
    {
        question: "Agar muammo yuz bersa?",
        answer: "Yordam bo'limidagi telefon, telegram yoki live chat orqali biz bilan bog'lanishingiz mumkin. 24/7 xizmat ko'rsatamiz."
    }
];

function loadFAQs() {
    const faqList = document.getElementById('faq-list');
    if (!faqList) return;

    let html = '';
    faqs.forEach((faq, index) => {
        html += `
      <div class="client-faq-item" data-index="${index}">
        <div class="client-faq-question" onclick="toggleFAQ(${index})">
          <span>${faq.question}</span>
          <span class="client-faq-arrow">▼</span>
        </div>
        <div class="client-faq-answer">
          ${faq.answer}
        </div>
      </div>
    `;
    });

    faqList.innerHTML = html;
}

function toggleFAQ(index) {
    const faqItem = document.querySelector(`.client-faq-item[data-index="${index}"]`);
    if (faqItem) {
        faqItem.classList.toggle('active');
    }
}

function openLiveChat() {
    const liveChat = document.getElementById('live-chat');
    const chatMessages = document.getElementById('chat-messages');

    if (liveChat) {
        liveChat.style.display = 'flex';
        localStorage.setItem('chat_open', 'true');

        // Xabarlarni yuklash
        loadChatMessages();

        // Salomlashish xabari (agar birinchi marta bo'lsa)
        const messages = JSON.parse(localStorage.getItem('chat_messages')) || [];
        if (messages.length === 0) {
            setTimeout(() => {
                addSupportMessage("Assalomu alaykum! Qanday yordam kerak?");
            }, 500);
        }
    }
}

function closeLiveChat() {
    const liveChat = document.getElementById('live-chat');
    if (liveChat) {
        liveChat.style.display = 'none';
        localStorage.setItem('chat_open', 'false');
    }
}

function loadChatMessages() {
    const chatMessages = document.getElementById('chat-messages');
    const messages = JSON.parse(localStorage.getItem('chat_messages')) || [];

    if (messages.length === 0) {
        chatMessages.innerHTML = `
      <div style="text-align: center; color: var(--client-text-light); padding: 2rem;">
        <p>Xabarlar yo'q. Suhbatni boshlang!</p>
      </div>
    `;
        return;
    }

    let html = '';
    messages.forEach(msg => {
        const messageClass = msg.sender === 'client' ? 'client' : 'support';
        html += `
      <div class="client-chat-message ${messageClass}">
        ${msg.text}
        <span class="client-chat-time">${msg.time}</span>
      </div>
    `;
    });

    chatMessages.innerHTML = html;
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();

    if (!text) return;

    // Vaqtni olish
    const now = new Date();
    const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    // Xabarni saqlash
    const messages = JSON.parse(localStorage.getItem('chat_messages')) || [];
    messages.push({
        sender: 'client',
        text: text,
        time: timeString
    });
    localStorage.setItem('chat_messages', JSON.stringify(messages));

    // Xabarni ko'rsatish
    loadChatMessages();

    // Inputni tozalash
    input.value = '';

    // Avtomatik javob (mock)
    setTimeout(() => {
        autoReply();
    }, 1000);
}

function autoReply() {
    const replies = [
        "Rahmat! Tez orada operator javob beradi.",
        "Xabaringiz qabul qilindi. Operator ulanishi bilan javob beradi.",
        "Kuting, iltimos. Operator tez orada javob beradi.",
        "Savolingizni tushundik. Birozdan so'ng javob beramiz."
    ];

    const randomReply = replies[Math.floor(Math.random() * replies.length)];
    addSupportMessage(randomReply);
}

function addSupportMessage(text) {
    const now = new Date();
    const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    const messages = JSON.parse(localStorage.getItem('chat_messages')) || [];
    messages.push({
        sender: 'support',
        text: text,
        time: timeString
    });
    localStorage.setItem('chat_messages', JSON.stringify(messages));

    loadChatMessages();
}

function clearChat() {
    if (confirm("Suhbatni tozalashni tasdiqlaysizmi?")) {
        localStorage.removeItem('chat_messages');
        loadChatMessages();
        showToast("Suhbat tozalandi", "success");
    }
}

function showToast(message, type = 'info') {
    if (typeof window.showToast === 'function') {
        window.showToast(message, type);
    } else {
        alert(message);
    }
}

// Global funksiyalar
window.toggleFAQ = toggleFAQ;
window.openLiveChat = openLiveChat;
window.closeLiveChat = closeLiveChat;
window.sendMessage = sendMessage;
window.clearChat = clearChat;