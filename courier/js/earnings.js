document.addEventListener('DOMContentLoaded', () => {
    
    const list = document.getElementById('transactions-list');
    const balanceEl = document.querySelector('.balance-amount');
    
    // Modal elementlari
    const modal = document.getElementById('withdraw-modal');
    const overlay = document.getElementById('modal-overlay');
    const amountInput = document.getElementById('withdraw-amount');

    // Hozirgi balans (Xotirada)
    let currentBalance = 450000;

    // Tarix (Mock Data)
    let transactions = [
        { id: 1, type: 'order', title: 'Buyurtma #ORD-8891', date: 'Bugun, 14:30', amount: 25000 },
        { id: 2, type: 'order', title: 'Buyurtma #ORD-8885', date: 'Bugun, 11:15', amount: 18000 },
        { id: 3, type: 'bonus', title: 'Haftalik Bonus', date: 'Kecha, 18:00', amount: 50000 },
    ];

    // Dastlabki yuklash
    renderTransactions();
    updateBalanceDisplay();

    // --- FUNKSIYALAR ---

    // 1. Modolni ochish (HTML dagi tugma onclick="openModal()" bo'lishi kerak)
    // 1. Modolni ochish
    window.openWithdrawModal = function() {
        overlay.classList.add('active');
        modal.classList.add('active');
        
        // --- YANGI QO'SHILGAN QISM: KARTANI TEKSHIRISH ---
        const savedCard = localStorage.getItem('courier_card');
        const cardInputDisplay = document.querySelector('#withdraw-modal input[readonly]');
        
        if (savedCard) {
            // Agar profilda karta saqlangan bo'lsa, o'shani ko'rsatamiz
            cardInputDisplay.value = savedCard; 
        } else {
            // Agar karta yo'q bo'lsa
            cardInputDisplay.value = "Karta ulanmagan";
            if(confirm("Sizda karta ulanmagan. Profilga o'tib ulaymizmi?")) {
                window.location.href = 'profile.html';
                return;
            }
        }
        // --------------------------------------------------

        amountInput.value = ''; 
        amountInput.focus();
    };

    // 2. Modolni yopish
    window.closeModal = function() {
        overlay.classList.remove('active');
        modal.classList.remove('active');
    };

    // 3. Hammasini yechish tugmasi
    window.setMaxAmount = function() {
        amountInput.value = currentBalance;
    };

    // 4. Pulni yechish jarayoni
    window.processWithdraw = function() {
        const amount = parseInt(amountInput.value.replace(/\s/g, ''));

        // Validatsiya
        if (!amount || amount < 1000) {
            alert("Minimal summa: 1 000 so'm");
            return;
        }
        if (amount > currentBalance) {
            alert("Hisobingizda yetarli mablag' mavjud emas!");
            return;
        }

        if (confirm(`${formatMoney(amount)} so'm yechib olinsinmi?`)) {
            // Balansdan ayirish
            currentBalance -= amount;
            
            // Tarixga qo'shish
            transactions.unshift({
                id: Date.now(),
                type: 'withdraw',
                title: 'Kartaga chiqim',
                date: 'Hozirgina',
                amount: -amount
            });

            // UI ni yangilash
            updateBalanceDisplay();
            renderTransactions();
            closeModal();

            // Muvaffaqiyat xabari
            alert("So'rov qabul qilindi! Pullar tez orada kartangizga tushadi.");
        }
    };

    // Yordamchi: Balansni ekranga chiqarish
    function updateBalanceDisplay() {
        balanceEl.textContent = formatMoney(currentBalance) + " so'm";
    }

    // Yordamchi: Tarixni chizish
    function renderTransactions() {
        if (transactions.length === 0) {
            list.innerHTML = `<div style="text-align: center; color: #cbd5e1; padding: 2rem;">Tarix bo'sh</div>`;
            return;
        }

        list.innerHTML = transactions.map(item => {
            const isPositive = item.amount > 0;
            const amountClass = isPositive ? 'amount-plus' : 'amount-minus';
            const sign = isPositive ? '+' : '';
            
            let icon = '📦';
            if (item.type === 'bonus') icon = '🎁';
            if (item.type === 'withdraw') icon = '💳';

            return `
            <div class="history-item">
                <div style="display: flex; align-items: center;">
                    <div class="history-icon">${icon}</div>
                    <div>
                        <div style="font-weight: 600; color: #1e293b;">${item.title}</div>
                        <div style="font-size: 0.8rem; color: #94a3b8;">${item.date}</div>
                    </div>
                </div>
                <div class="${amountClass}">
                    ${sign}${formatMoney(item.amount)}
                </div>
            </div>`;
        }).join('');
    }

    function formatMoney(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    }
});