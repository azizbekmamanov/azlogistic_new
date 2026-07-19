/**
 * AzLogistik - Admin Dispatch (Jonli kuzatuv)
 * admin/js/dispatch.js
 */

// Kuryerlar ma'lumotlari
const couriers = [
    {
        id: 1,
        name: 'Azizbek',
        car: 'Nexia 3',
        phone: '+998 90 123 45 67',
        status: 'active',
        location: { top: '30%', left: '40%' },
        order: 'ORD-1245',
        destination: 'Chilonzor 5',
        speed: '40 km/soat',
        lastUpdate: '2 daqiqa oldin'
    },
    {
        id: 2,
        name: 'Sardor',
        car: 'Spark',
        phone: '+998 91 234 56 78',
        status: 'active',
        location: { top: '50%', left: '60%' },
        order: 'ORD-1246',
        destination: 'Yunusobod 19',
        speed: '35 km/soat',
        lastUpdate: '1 daqiqa oldin'
    },
    {
        id: 3,
        name: 'Jasur',
        car: 'Cobalt',
        phone: '+998 93 345 67 89',
        status: 'busy',
        location: { top: '20%', left: '70%' },
        order: 'ORD-1244',
        destination: 'Qibray',
        speed: '0 km/soat',
        lastUpdate: '5 daqiqa oldin'
    },
    {
        id: 4,
        name: 'Akmal',
        car: 'Matiz',
        phone: '+998 94 456 78 90',
        status: 'offline',
        location: { top: '65%', left: '30%' },
        order: null,
        destination: null,
        speed: '0 km/soat',
        lastUpdate: '15 daqiqa oldin'
    }
];

document.addEventListener('DOMContentLoaded', function() {
    // Layout yuklash
    if (typeof loadSidebar === 'function') loadSidebar('admin');
    if (typeof loadTopbar === 'function') loadTopbar();
    
    // Xaritani yuklash
    initMap();
    
    // Filtr tugmasiga event
    const filterBtn = document.querySelector('.btn-outline');
    if (filterBtn) {
        filterBtn.addEventListener('click', toggleFilter);
    }
});

/**
 * Xaritani yaratish
 */
function initMap() {
    const container = document.querySelector('.dispatch-container');
    if (!container) return;
    
    // Mavjud markerlarni tozalash
    const existingMarkers = container.querySelectorAll('.courier-marker');
    existingMarkers.forEach(m => m.remove());
    
    // Kuryerlarni xaritaga joylash
    couriers.forEach(courier => {
        const marker = createMarker(courier);
        container.appendChild(marker);
    });
    
    // Placeholder matnini o'zgartirish
    const placeholder = container.querySelector('.map-placeholder-text');
    if (placeholder) {
        placeholder.innerHTML = `
            <h1 style="font-size: 4rem; opacity: 0.3;">🗺️</h1>
            <p style="color: #64748b; font-weight: 500;">${couriers.length} ta kuryer xaritada</p>
        `;
    }
}

/**
 * Kuryer markerini yaratish
 */
function createMarker(courier) {
    const marker = document.createElement('div');
    marker.className = 'courier-marker';
    marker.style.top = courier.location.top;
    marker.style.left = courier.location.left;
    marker.setAttribute('data-id', courier.id);
    
    // Statusga qarab rang
    let statusColor = '#22c55e'; // active - yashil
    let bgColor = 'white';
    
    if (courier.status === 'busy') {
        statusColor = '#ef4444'; // busy - qizil
        bgColor = '#fee2e2';
    } else if (courier.status === 'offline') {
        statusColor = '#94a3b8'; // offline - kulrang
        bgColor = '#f1f5f9';
    }
    
    marker.style.background = bgColor;
    
    marker.innerHTML = `
        <div class="status-dot" style="background: ${statusColor};"></div>
        ${courier.name} (${courier.car})
    `;
    
    // Klik event
    marker.addEventListener('click', (e) => {
        e.stopPropagation();
        showCourierInfo(courier);
    });
    
    return marker;
}

/**
 * Kuryer ma'lumotlarini ko'rsatish
 */
function showCourierInfo(courier) {
    // Eski modalni o'chirish
    const oldModal = document.getElementById('courier-modal');
    if (oldModal) oldModal.remove();
    
    // Modal yaratish
    const modal = document.createElement('div');
    modal.id = 'courier-modal';
    modal.className = 'courier-modal';
    
    // Statusga qarab badge
    let statusBadge = '';
    if (courier.status === 'active') {
        statusBadge = '<span style="background: #22c55e; color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem;">✅ Faol</span>';
    } else if (courier.status === 'busy') {
        statusBadge = '<span style="background: #ef4444; color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem;">⏳ Band</span>';
    } else {
        statusBadge = '<span style="background: #94a3b8; color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem;">⚫ Offline</span>';
    }
    
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeCourierModal()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>👤 Kuryer ma'lumotlari</h2>
                <button class="close-btn" onclick="closeCourierModal()">✕</button>
            </div>
            <div class="modal-body">
                <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 25px;">
                    <div style="width: 70px; height: 70px; background: #3b82f6; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 30px; font-weight: 700;">
                        ${courier.name.charAt(0)}
                    </div>
                    <div>
                        <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 5px;">${courier.name}</h3>
                        ${statusBadge}
                    </div>
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                    <div style="background: #f8fafc; padding: 12px; border-radius: 12px;">
                        <div style="color: #64748b; font-size: 0.8rem;">Mashina</div>
                        <div style="font-weight: 600; margin-top: 5px;">${courier.car}</div>
                    </div>
                    <div style="background: #f8fafc; padding: 12px; border-radius: 12px;">
                        <div style="color: #64748b; font-size: 0.8rem;">Telefon</div>
                        <div style="font-weight: 600; margin-top: 5px;">${courier.phone}</div>
                    </div>
                </div>
                
                ${courier.order ? `
                <div style="background: #eff6ff; border: 1px solid #dbeafe; border-radius: 16px; padding: 20px; margin-bottom: 20px;">
                    <h4 style="font-weight: 600; margin-bottom: 15px;">📦 Joriy buyurtma</h4>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <span style="color: #64748b;">Buyurtma:</span>
                        <span style="font-weight: 600;">#${courier.order}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <span style="color: #64748b;">Manzil:</span>
                        <span>${courier.destination}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between;">
                        <span style="color: #64748b;">Tezlik:</span>
                        <span>${courier.speed}</span>
                    </div>
                </div>
                ` : ''}
                
                <div style="display: flex; justify-content: space-between; background: #f1f5f9; padding: 15px; border-radius: 12px;">
                    <span style="color: #64748b;">Oxirgi yangilanish:</span>
                    <span>${courier.lastUpdate}</span>
                </div>
                
                <div style="display: flex; gap: 10px; margin-top: 25px;">
                    <button class="btn-primary" style="flex: 1;" onclick="callCourier('${courier.phone}')">
                        📞 Qo'ng'iroq qilish
                    </button>
                    <button class="btn-secondary" style="flex: 1;" onclick="showCourierRoute(${courier.id})">
                        🗺️ Marshrut
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animatsiya uchun
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

/**
 * Kuryer modalini yopish
 */
function closeCourierModal() {
    const modal = document.getElementById('courier-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

/**
 * Kuryerga qo'ng'iroq qilish
 */
function callCourier(phone) {
    // Telefon raqamini tozalash
    const cleanPhone = phone.replace(/\s/g, '');
    
    // Tel: link orqali qo'ng'iroq
    window.location.href = `tel:${cleanPhone}`;
    
    // Agar qo'ng'iroq qilish imkoni bo'lmasa
    setTimeout(() => {
        if (typeof showToast === 'function') {
            showToast(`📞 ${phone} raqamiga qo'ng'iroq qilinmoqda...`, 'info');
        } else {
            alert(`Qo'ng'iroq: ${phone}`);
        }
    }, 500);
}

/**
 * Kuryer marshrutini ko'rsatish
 */
function showCourierRoute(courierId) {
    const courier = couriers.find(c => c.id === courierId);
    if (!courier) return;
    
    if (courier.order) {
        alert(`${courier.name} ning marshruti: Hozirgi joy → ${courier.destination}`);
        // TODO: Xaritada marshrutni ko'rsatish
    } else {
        alert('Bu kuryerda hozir faol buyurtma yo\'q');
    }
    
    closeCourierModal();
}

/**
 * Filtrlash panelini ochish/yopish
 */
function toggleFilter() {
    // Eski filter panelni o'chirish
    const oldFilter = document.getElementById('filter-panel');
    if (oldFilter) {
        oldFilter.remove();
        return;
    }
    
    // Filter panel yaratish
    const filterPanel = document.createElement('div');
    filterPanel.id = 'filter-panel';
    filterPanel.style.cssText = `
        position: absolute;
        top: 80px;
        right: 30px;
        background: white;
        border-radius: 16px;
        padding: 20px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        z-index: 100;
        min-width: 250px;
        border: 1px solid #e2e8f0;
    `;
    
    filterPanel.innerHTML = `
        <h4 style="font-weight: 600; margin-bottom: 15px;">🔍 Filtr</h4>
        <div style="margin-bottom: 15px;">
            <label style="display: block; margin-bottom: 8px; color: #64748b;">Status</label>
            <select id="filter-status" class="filter-select" style="width: 100%; padding: 8px; border: 1px solid #e2e8f0; border-radius: 8px;">
                <option value="all">Barchasi</option>
                <option value="active">Faol</option>
                <option value="busy">Band</option>
                <option value="offline">Offline</option>
            </select>
        </div>
        <div style="margin-bottom: 20px;">
            <label style="display: block; margin-bottom: 8px; color: #64748b;">Qidirish</label>
            <input type="text" id="filter-search" placeholder="Ism yoki mashina..." style="width: 100%; padding: 8px; border: 1px solid #e2e8f0; border-radius: 8px;">
        </div>
        <div style="display: flex; gap: 10px;">
            <button class="btn-primary" style="flex: 1;" onclick="applyFilter()">Qo'llash</button>
            <button class="btn-secondary" style="flex: 1;" onclick="resetFilter()">Tozalash</button>
        </div>
    `;
    
    document.querySelector('.dispatch-container').appendChild(filterPanel);
}

/**
 * Filtrni qo'llash
 */
function applyFilter() {
    const status = document.getElementById('filter-status')?.value || 'all';
    const search = document.getElementById('filter-search')?.value.toLowerCase() || '';
    
    // Kuryerlarni filtrlash
    const filtered = couriers.filter(c => {
        if (status !== 'all' && c.status !== status) return false;
        if (search && !c.name.toLowerCase().includes(search) && !c.car.toLowerCase().includes(search)) return false;
        return true;
    });
    
    // Xaritani yangilash
    const container = document.querySelector('.dispatch-container');
    const existingMarkers = container.querySelectorAll('.courier-marker');
    existingMarkers.forEach(m => m.remove());
    
    filtered.forEach(courier => {
        const marker = createMarker(courier);
        container.appendChild(marker);
    });
    
    // Placeholder matnini yangilash
    const placeholder = container.querySelector('.map-placeholder-text');
    if (placeholder) {
        placeholder.innerHTML = `
            <h1 style="font-size: 4rem; opacity: 0.3;">🗺️</h1>
            <p style="color: #64748b; font-weight: 500;">${filtered.length} ta kuryer ko'rsatilmoqda</p>
        `;
    }
    
    // Filter panelni yopish
    document.getElementById('filter-panel')?.remove();
}

/**
 * Filtrni tozalash
 */
function resetFilter() {
    document.getElementById('filter-status').value = 'all';
    document.getElementById('filter-search').value = '';
    applyFilter();
}

/**
 * Xaritada boshqa joyga bosilganda modalni yopish
 */
document.addEventListener('click', function(e) {
    if (!e.target.closest('.courier-marker') && !e.target.closest('.modal-content')) {
        closeCourierModal();
    }
});

// Global funksiyalar
window.closeCourierModal = closeCourierModal;
window.showCourierInfo = showCourierInfo;
window.callCourier = callCourier;
window.showCourierRoute = showCourierRoute;
window.applyFilter = applyFilter;
window.resetFilter = resetFilter;
window.toggleFilter = toggleFilter;