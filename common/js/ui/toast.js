/**
 * Toast Service - Ekranda xabar ko'rsatish
 */
class ToastService {
    constructor() {
        this.container = document.createElement('div');
        this.container.id = 'toast-container';
        this.container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: var(--z-toast);
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;
        document.body.appendChild(this.container);
    }

    show(message, type = 'info') {
        const toast = document.createElement('div');
        
        // Rangni aniqlash
        let bgColor = 'var(--info-color)';
        if (type === 'success') bgColor = 'var(--success-color)';
        if (type === 'error') bgColor = 'var(--danger-color)';
        if (type === 'warning') bgColor = 'var(--warning-color)';

        toast.style.cssText = `
            min-width: 250px;
            padding: 12px 16px;
            background-color: ${bgColor};
            color: white;
            border-radius: var(--border-radius-md);
            box-shadow: var(--shadow-md);
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
            font-size: 0.875rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
        `;

        toast.innerHTML = `<span>${message}</span>`;

        // Yopish tugmasi
        const closeBtn = document.createElement('span');
        closeBtn.innerHTML = '&times;';
        closeBtn.style.cssText = 'cursor: pointer; font-size: 1.2rem; margin-left: 10px;';
        closeBtn.onclick = () => this.remove(toast);
        toast.appendChild(closeBtn);

        this.container.appendChild(toast);

        // Animatsiya bilan kirish
        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(0)';
        }, 10);

        // 3 sekunddan keyin yo'qolish
        setTimeout(() => {
            this.remove(toast);
        }, 3000);
    }

    remove(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (element.parentElement) element.remove();
        }, 300);
    }

    success(msg) { this.show(msg, 'success'); }
    error(msg) { this.show(msg, 'error'); }
    warning(msg) { this.show(msg, 'warning'); }
    info(msg) { this.show(msg, 'info'); }
}

window.toast = new ToastService();
