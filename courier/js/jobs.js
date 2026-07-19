// Global o'zgaruvchilar
let currentTab = 'new';

// Mock Data (Ma'lumotlar)
const jobsData = {
    new: [
        { id: 'ORD-8891', price: '30 000', from: 'Oloy Bozori', to: 'Qoratosh', dist: '5.2 km' },
        { id: 'ORD-8892', price: '18 000', from: 'Samarqand Darvoza', to: 'Chorsu', dist: '2.1 km' },
        { id: 'ORD-8893', price: '45 000', from: 'Sergeli', to: 'Yunusobod', dist: '12 km' }
    ],
    history: [
        { id: 'ORD-7701', price: '22 000', from: 'Chilonzor', to: 'Oybek', status: 'Yakunlangan' },
        { id: 'ORD-7700', price: '15 000', from: 'Maksim Gorkiy', to: 'Buyuk Ipak Yo\'li', status: 'Yakunlangan' }
    ]
};

// 1. Tabni o'zgartirish funksiyasi (Global qilib ochdik)
window.switchTab = function(tabName) {
    currentTab = tabName;
    
    // CSS klasslarni o'zgartirish
    document.getElementById('tab-new').className = tabName === 'new' ? 'c-tab active' : 'c-tab';
    document.getElementById('tab-history').className = tabName === 'history' ? 'c-tab active' : 'c-tab';

    // Ro'yxatni yangilash
    renderJobs();
};

// 2. Ro'yxatni chizish
function renderJobs() {
    const container = document.getElementById('jobs-container');
    const list = jobsData[currentTab];

    if (!list || list.length === 0) {
        container.innerHTML = `<div style="text-align: center; padding: 3rem; color: #cbd5e1;">Hozircha bo'sh</div>`;
        return;
    }

    container.innerHTML = list.map(job => {
        if (currentTab === 'new') {
            return `
            <div class="job-card">
                <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
                    <span style="font-weight:600; color:#64748b;">#${job.id}</span>
                    <span class="job-price">${job.price} so'm</span>
                </div>
                
                <div style="margin-bottom: 5px;"><span class="dot dot-green"></span> ${job.from}</div>
                <div style="margin-bottom: 15px;"><span class="dot dot-red"></span> ${job.to}</div>

                <div style="background:#f8fafc; padding:8px; border-radius:8px; font-size:0.8rem; color:#64748b; margin-bottom:15px;">
                    Masofa: <b>${job.dist}</b>
                </div>

                <div style="display:flex; gap:10px;">
                    <button class="btn btn-primary w-full" onclick="window.location.href='job-detail.html'">Qabul qilish</button>
                </div>
            </div>`;
        } else {
            return `
            <div class="job-card" style="opacity: 0.8;">
                <div style="display:flex; justify-content:space-between;">
                    <span style="font-weight:600;">#${job.id}</span>
                    <span style="font-weight:700; color:#166534;">+${job.price}</span>
                </div>
                <div style="font-size:0.8rem; color:#64748b; margin-top:5px;">
                    ${job.from} ➝ ${job.to} • ${job.status}
                </div>
            </div>`;
        }
    }).join('');
}

// 3. Sahifa yuklanganda ishga tushirish
document.addEventListener('DOMContentLoaded', () => {
    renderJobs();
});