/**
 * AzLogistik - Admin Couriers
 * admin/js/couriers.js
 */

document.addEventListener('DOMContentLoaded', async () => {
    
    const tableBody = document.getElementById('couriers-list');
    const searchInput = document.getElementById('search-input');
    const statusFilter = document.getElementById('status-filter');

    let allCouriers = [];

    // 1. Ma'lumotlarni yuklash (Mock Data)
    async function loadCouriers() {
        try {
            // Soxta yuklash vaqti (0.6 sekund)
            await new Promise(r => setTimeout(r, 600));

            allCouriers = [
                { id: 1, name: 'Azizbek Rahimov', phone: '+998 90 123 45 67', car: 'Nexia 3 (01 A 777 AA)', rating: 4.9, balance: 150000, status: 'online' },
                { id: 2, name: 'Sardor Kamilov', phone: '+998 93 555 11 22', car: 'Spark (01 B 123 BB)', rating: 4.5, balance: -20000, status: 'busy' },
                { id: 3, name: 'Jasur Bek', phone: '+998 99 888 99 00', car: 'Cobalt (01 C 333 CC)', rating: 5.0, balance: 540000, status: 'offline' },
                { id: 4, name: 'Botir Zokirov', phone: '+998 97 111 22 33', car: 'Damas (01 D 444 DD)', rating: 3.8, balance: 0, status: 'online' },
            ];

            // LocalStorage dan so'rovlarni olish
            const requests = JSON.parse(localStorage.getItem('courier_requests')) || [];
            
            // So'rovlarni ham ro'yxatga qo'shish (pending status bilan)
            requests.forEach((req, index) => {
                allCouriers.push({
                    id: 100 + index,
                    name: req.fullName || req.firstName + ' ' + req.lastName,
                    phone: req.phone,
                    car: req.car?.model + ' (' + req.car?.plate + ')' || 'Kutilmoqda',
                    rating: 0,
                    balance: 0,
                    status: 'pending',
                    requestStatus: 'pending',
                    isRequest: true
                });
            });

            renderCouriers(allCouriers);

        } catch (error) {
            console.error(error);
            tableBody.innerHTML = `<tr><td colspan="7" class="text-center p-4">Xatolik yuz berdi</td></tr>`;
        }
    }

    // 2. Jadvalni chizish (YANGILANGAN VA TOZALANGAN)
    function renderCouriers(list) {
        // Agar ro'yxat bo'sh bo'lsa
        if (list.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="7" class="text-center" style="padding: 3rem; color: #94a3b8;">Hech narsa topilmadi</td></tr>`;
            return;
        }

        tableBody.innerHTML = list.map(courier => {
            // Agar so'rov bo'lsa, maxsus ko'rinish
            if (courier.isRequest) {
                return `
                    <tr style="background: #fef3c7;">
                        <td>
                            <div class="courier-info">
                                <div class="table-avatar" style="background: #f59e0b;">⏳</div>
                                <div>
                                    <span class="courier-name">${courier.name}</span>
                                    <span class="courier-id" style="color: #92400e;">So'rov yuborilgan</span>
                                </div>
                            </div>
                        </td>
                        <td><span class="td-text">${courier.phone}</span></td>
                        <td><span style="color: #92400e;">${courier.car}</span></td>
                        <td>
                            <div class="rating-badge" style="background: #fef3c7;">
                                <span style="color: #f59e0b;">⏳</span> Kutilmoqda
                            </div>
                        </td>
                        <td>
                            <span class="balance-text" style="color: #92400e;">
                                Tekshirilmoqda
                            </span>
                        </td>
                        <td>${getStatusBadge(courier.status, true)}</td>
                        <td>
                            <div class="actions-cell">
                                <button class="btn-icon" onclick="viewRequestDetails(${courier.id})" title="So'rovni ko'rish">👁️</button>
                            </div>
                        </td>
                    </tr>
                `;
            }
            
            // Oddiy kuryer ko'rinishi
            return `
                <tr>
                    <td>
                        <div class="courier-info">
                            <div class="table-avatar">${courier.name.charAt(0)}</div>
                            <div>
                                <span class="courier-name">${courier.name}</span>
                                <span class="courier-id">ID: #${courier.id}</span>
                            </div>
                        </div>
                    </td>
                    <td><span class="td-text">${courier.phone}</span></td>
                    <td><span style="color: #475569;">${courier.car}</span></td>
                    <td>
                        <div class="rating-badge">
                            <span style="color: #eab308;">★</span> ${courier.rating}
                        </div>
                    </td>
                    <td>
                        <span class="balance-text" style="${courier.balance < 0 ? 'color: #dc2626;' : 'color: #16a34a;'}">
                            ${formatMoney(courier.balance)} so'm
                        </span>
                    </td>
                    <td>${getStatusBadge(courier.status)}</td>
                    <td>
                        <div class="actions-cell">
                            <button class="btn-icon" onclick="editCourier(${courier.id})" title="Tahrirlash">✏️</button>
                            <button class="btn-icon" onclick="blockCourier(${courier.id})" title="Bloklash" style="color: #dc2626;">🚫</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    // Yordamchi: Status Badges
    function getStatusBadge(status, isRequest = false) {
        if (isRequest) {
            return `<span class="badge" style="background: #fef3c7; color: #92400e; border: 1px solid #f59e0b;">⏳ Kutilmoqda</span>`;
        }
        
        const styles = {
            'online': 'badge-online',
            'offline': 'badge-offline',
            'busy': 'badge-busy',
            'pending': 'badge-pending'
        };
        const labels = {
            'online': '🟢 Online',
            'offline': '⚪ Offline',
            'busy': '🔴 Band',
            'pending': '⏳ Kutilmoqda'
        };
        
        const styleClass = styles[status] || styles['offline'];
        const labelText = labels[status] || status;

        return `<span class="badge ${styleClass}">${labelText}</span>`;
    }

    // Yordamchi: Pul formati (so'm qo'shildi)
    function formatMoney(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    }

    // 3. Filtr va Qidiruv logikasi
    function filterData() {
        const term = searchInput.value.toLowerCase();
        const status = statusFilter.value;

        const filtered = allCouriers.filter(item => {
            // Ismi yoki telefoni bo'yicha qidirish
            const matchSearch = item.name.toLowerCase().includes(term) || item.phone.includes(term);
            
            // Status bo'yicha filtrlash
            let matchStatus = status === 'all' || item.status === status;
            
            // Agar "pending" statusi tanlangan bo'lsa, so'rovlarni ham ko'rsatish
            if (status === 'pending') {
                matchStatus = item.status === 'pending' || item.isRequest === true;
            }

            return matchSearch && matchStatus;
        });

        renderCouriers(filtered);
    }

    // 4. Kuryer qo'shish modalini ochish
    window.openAddCourierModal = function() {
        // Modal yaratish
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.id = 'add-courier-modal';
        modal.style.cssText = `
            display: flex;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            z-index: 1000;
            align-items: center;
            justify-content: center;
        `;

        modal.innerHTML = `
            <div style="background: white; border-radius: 20px; max-width: 600px; width: 90%; max-height: 90vh; overflow-y: auto; padding: 30px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px;">
                    <h3 style="font-size: 1.4rem; font-weight: 700;">➕ Yangi kuryer qo'shish</h3>
                    <button onclick="closeAddCourierModal()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">✕</button>
                </div>

                <form id="add-courier-form" onsubmit="submitCourierRequest(event)">
                    <h4 style="font-weight: 600; margin-bottom: 15px;">👤 Shaxsiy ma'lumotlar</h4>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
                        <div>
                            <label style="display: block; margin-bottom: 5px;">Ism</label>
                            <input type="text" id="courier-firstname" class="form-control" required>
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 5px;">Familiya</label>
                            <input type="text" id="courier-lastname" class="form-control" required>
                        </div>
                    </div>

                    <div style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px;">Telefon raqam</label>
                        <input type="tel" id="courier-phone" class="form-control" placeholder="+998 90 123 45 67" required>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 15px; margin-bottom: 15px;">
                        <div>
                            <label style="display: block; margin-bottom: 5px;">Pasport seriya</label>
                            <input type="text" id="passport-series" class="form-control" placeholder="AA" maxlength="2" required>
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 5px;">Pasport raqam</label>
                            <input type="text" id="passport-number" class="form-control" placeholder="1234567" maxlength="7" required>
                        </div>
                    </div>

                    <h4 style="font-weight: 600; margin: 25px 0 15px;">🚗 Mashina ma'lumotlari</h4>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
                        <div>
                            <label style="display: block; margin-bottom: 5px;">Mashina modeli</label>
                            <input type="text" id="car-model" class="form-control" placeholder="Nexia 3" required>
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 5px;">Rangi</label>
                            <input type="text" id="car-color" class="form-control" placeholder="Oq" required>
                        </div>
                    </div>

                    <div style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px;">Davlat raqami</label>
                        <input type="text" id="car-plate" class="form-control" placeholder="01 A 123 BB" required>
                    </div>

                    <div style="background: #fef3c7; border: 1px solid #f59e0b; border-radius: 12px; padding: 15px; margin: 20px 0;">
                        <strong>📋 Eslatma:</strong> So'rovingiz Super Adminga yuboriladi. Tasdiqlangandan so'ng kuryerga avtomatik login va parol yuboriladi.
                    </div>

                    <div style="display: flex; gap: 10px;">
                        <button type="submit" class="btn btn-primary" style="flex: 2; padding: 12px;">
                            📤 So'rovni yuborish
                        </button>
                        <button type="button" class="btn btn-secondary" style="flex: 1; padding: 12px;" onclick="closeAddCourierModal()">
                            Bekor qilish
                        </button>
                    </div>
                </form>
            </div>
        `;

        document.body.appendChild(modal);
    };

    // Modalni yopish
    window.closeAddCourierModal = function() {
        const modal = document.getElementById('add-courier-modal');
        if (modal) modal.remove();
    };

    // So'rovni yuborish
    window.submitCourierRequest = function(event) {
        event.preventDefault();
        
        const firstName = document.getElementById('courier-firstname').value;
        const lastName = document.getElementById('courier-lastname').value;
        const phone = document.getElementById('courier-phone').value;
        const passportSeries = document.getElementById('passport-series').value.toUpperCase();
        const passportNumber = document.getElementById('passport-number').value;
        const carModel = document.getElementById('car-model').value;
        const carColor = document.getElementById('car-color').value;
        const carPlate = document.getElementById('car-plate').value.toUpperCase();

        // Yangi so'rov
        const newRequest = {
            id: Date.now(),
            firstName: firstName,
            lastName: lastName,
            fullName: firstName + ' ' + lastName,
            phone: phone,
            passport: passportSeries + passportNumber,
            car: {
                model: carModel,
                color: carColor,
                plate: carPlate
            },
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        // LocalStorage ga saqlash
        const requests = JSON.parse(localStorage.getItem('courier_requests')) || [];
        requests.push(newRequest);
        localStorage.setItem('courier_requests', JSON.stringify(requests));

        // Modalni yopish
        closeAddCourierModal();

        // Ma'lumotlarni qayta yuklash
        loadCouriers();

        // Toast xabar
        if (typeof showToast === 'function') {
            showToast('✅ So\'rov yuborildi. Super Admin tekshirgandan so\'ng kuryer tizimga qo\'shiladi.', 'success');
        } else {
            alert('✅ So\'rov yuborildi. Super Admin tekshirgandan so\'ng kuryer tizimga qo\'shiladi.');
        }
    };

    // Kuryerni tahrirlash
    window.editCourier = function(id) {
        alert('Kuryer tahrirlash: #' + id);
    };

    // Kuryerni bloklash
    window.blockCourier = function(id) {
        if (confirm('Bu kuryerni bloklashni tasdiqlaysizmi?')) {
            alert('Kuryer bloklandi: #' + id);
        }
    };

    // So'rov tafsilotlarini ko'rish
    window.viewRequestDetails = function(id) {
        alert('So\'rov tafsilotlari: #' + id);
    };

    // Hodisalarni tinglash (Event Listeners)
    searchInput.addEventListener('input', filterData);
    statusFilter.addEventListener('change', filterData);

    // "Kuryer qo'shish" tugmasini ulash
    const addButton = document.querySelector('.btn-primary');
    if (addButton) {
        addButton.onclick = openAddCourierModal;
        addButton.innerHTML = '+ Kuryer qo\'shish';
    }

    // Dasturni ishga tushirish
    await loadCouriers();
});

// Yordamchi funksiyalar
function formatMoney(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}