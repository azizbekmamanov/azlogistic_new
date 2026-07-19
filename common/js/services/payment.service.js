/**
 * PaymentService
 * To‘lovlar va tushum bilan bog‘liq barcha hisob-kitoblar shu yerda bo‘ladi
 * Hozircha LocalStorage bilan ishlaydi, keyin API bilan oson almashtiriladi
 */

const PaymentService = {

    /**
     * Barcha buyurtmalardan jami tushumni hisoblaydi
     * Faqat yetkazilgan (delivered) buyurtmalar olinadi
     */
    getTotalRevenue() {
        const orders = JSON.parse(localStorage.getItem('orders')) || [];

        const total = orders.reduce((sum, order) => {
            if (order.status === 'delivered') {
                return sum + Number(order.price || 0);
            }
            return sum;
        }, 0);

        return total;
    },

    /**
     * To‘lovlarni status bo‘yicha ajratish (dashboard uchun foydali)
     */
    getPaymentStats() {
        const orders = JSON.parse(localStorage.getItem('orders')) || [];

        let paid = 0;
        let unpaid = 0;

        orders.forEach(order => {
            if (order.paymentStatus === 'paid') paid++;
            else unpaid++;
        });

        return { paid, unpaid };
    },

    /**
     * Summani chiroyli formatda chiqarish
     * Masalan: 45000000 -> 45 000 000 so'm
     */
    formatCurrency(amount) {
        return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
    },

    /**
     * TEST uchun vaqtincha order qo‘shish (xohlasang o‘chirasan)
     */
    seedTestOrders() {
        const orders = [
            { id: 1, price: 120000, status: 'delivered', paymentStatus: 'paid' },
            { id: 2, price: 80000, status: 'pending', paymentStatus: 'unpaid' },
            { id: 3, price: 250000, status: 'delivered', paymentStatus: 'paid' }
        ];
        localStorage.setItem('orders', JSON.stringify(orders));
    }
};

// Global qilib qo‘yamiz
window.PaymentService = PaymentService;
