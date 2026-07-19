document.addEventListener('DOMContentLoaded', () => {
    
    // Elementlar
    const podInput = document.getElementById('pod-input');
    const previewImage = document.getElementById('preview-image');
    const uploadPlaceholder = document.getElementById('upload-placeholder');
    const finishBtn = document.getElementById('finish-btn');
    const podBox = document.querySelector('.pod-upload-box');

    // 1. Rasm tanlanganda (Kameradan rasm olinganda)
    podInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        
        if (file) {
            // Rasmni o'qish va ko'rsatish (FileReader)
            const reader = new FileReader();
            
            reader.onload = function(event) {
                // Rasmni joylash
                previewImage.src = event.target.result;
                previewImage.style.display = 'block';
                
                // Yozuvni yashirish
                uploadPlaceholder.style.display = 'none';
                
                // Qutini dizaynini o'zgartirish
                podBox.style.border = '2px solid var(--success-color)';

                // TUGMANI YOQISH!
                finishBtn.classList.add('active');
                finishBtn.textContent = "✅ Topshirdim (Yakunlash)";
            }
            
            reader.readAsDataURL(file);
        }
    });

    // 2. Yakunlash tugmasi bosilganda
    window.finishOrder = function() {
        // Faqat rasm yuklangan bo'lsa ishlaydi
        if (!finishBtn.classList.contains('active')) {
            alert("Iltimos, avval rasm yuklang!");
            return;
        }

        if (confirm("Buyurtmani haqiqatdan ham topshirdingizmi?")) {
            
            // Serverga so'rov (Mock)
            // Bu yerda status 'completed' ga o'zgaradi va rasm serverga ketadi
            
            alert("Buyurtma muvaffaqiyatli yakunlandi! \nHisobingizga 25 000 so'm qo'shildi.");
            
            // Asosiy sahifaga qaytish
            window.location.href = 'index.html';
        }
    };

});