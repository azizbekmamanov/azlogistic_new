/**
 * Loader - Sahifa yuklanayotganda ko'rinadi
 */
class LoaderService {
    constructor() {
        this.overlay = document.createElement('div');
        this.overlay.className = 'loader-overlay hidden';
        this.overlay.style.cssText = `
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(255, 255, 255, 0.8);
            z-index: var(--z-modal);
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        this.spinner = document.createElement('div');
        this.spinner.style.cssText = `
            width: 40px; height: 40px;
            border: 4px solid #f3f3f3;
            border-top: 4px solid var(--primary-color);
            border-radius: 50%;
            animation: spin 1s linear infinite;
        `;

        // CSS animatsiyani qo'shamiz
        const style = document.createElement('style');
        style.innerHTML = `@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`;
        document.head.appendChild(style);

        this.overlay.appendChild(this.spinner);
        document.body.appendChild(this.overlay);
    }

    show() {
        this.overlay.classList.remove('hidden');
    }

    hide() {
        this.overlay.classList.add('hidden');
    }
}

window.loader = new LoaderService();
