/**
 * API Wrapper - Server bilan aloqa qilish uchun yagona nuqta.
 * Tokenlarni avtomatik qo'shadi va xatolarni ushlaydi.
 */
class ApiService {
    constructor() {
        this.baseUrl = window.ENV ? window.ENV.API_URL : '/api';
    }

    // Tokenni localStorage dan olish
    getToken() {
        return localStorage.getItem('token');
    }

    // Asosiy so'rov funksiyasi
    async request(endpoint, method = 'GET', data = null) {
        const url = `${this.baseUrl}${endpoint}`;
        
        const headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        };

        // Agar token bor bo'lsa, headerga qo'shamiz
        const token = this.getToken();
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const config = {
            method,
            headers
        };

        if (data) {
            config.body = JSON.stringify(data);
        }

        try {
            if (window.ENV && window.ENV.DEBUG) {
                console.log(`📡 API Request: ${method} ${url}`, data);
            }

            const response = await fetch(url, config);

            // Agar 401 (Unauthorized) qaytsa, login sahifasiga otamiz
            if (response.status === 401) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                // Agar hozir login sahifasida bo'lmasak
                if (!window.location.pathname.includes('/auth/html/login.html')) {
                    window.location.replace('/auth/html/login.html');
                }
                throw new Error('Sessiya tugadi. Iltimos, qayta kiring.');
            }

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Serverda xatolik yuz berdi');
            }

            return result;

        } catch (error) {
            console.error('❌ API Error:', error);
            throw error; // Xatoni yuqoriga uzatamiz, u yerda UI da ko'rsatiladi
        }
    }

    // Qulay metodlar
    get(endpoint) {
        return this.request(endpoint, 'GET');
    }

    post(endpoint, data) {
        return this.request(endpoint, 'POST', data);
    }

    put(endpoint, data) {
        return this.request(endpoint, 'PUT', data);
    }

    delete(endpoint) {
        return this.request(endpoint, 'DELETE');
    }
}

// Global obyekt sifatida eksport qilamiz
window.api = new ApiService();
