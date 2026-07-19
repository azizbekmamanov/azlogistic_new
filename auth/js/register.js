function handleRegister(e) {
    e.preventDefault();

    const name = document.getElementById('reg-name').value;
    const phone = document.getElementById('reg-phone').value;
    const passport = document.getElementById('reg-passport').value.toUpperCase();
    const birthdate = document.getElementById('reg-birthdate').value; // YYYY-MM-DD
    const password = document.getElementById('reg-password').value;
    const photoFile = document.getElementById('reg-photo').files[0];
    const ageError = document.getElementById('age-error');

    // --- YOSHNI TEKSHIRISH ---
    const birthYear = new Date(birthdate).getFullYear();
    const currentYear = new Date().getFullYear();
    const age = currentYear - birthYear;

    if (age < 18) {
        ageError.style.display = 'block';
        alert("Uzr, bizda faqat 18 yoshdan oshgan kuryerlar ishlashi mumkin.");
        return;
    } else {
        ageError.style.display = 'none';
    }
    // -------------------------

    if (photoFile) {
        const reader = new FileReader();
        reader.readAsDataURL(photoFile);
        
        reader.onload = function () {
            const newUser = {
                name: name,
                phone: phone,
                passport: passport,
                birthdate: birthdate, // Sanani ham saqlaymiz
                age: age,
                password: password,
                photo: reader.result,
                role: 'courier'
            };

            localStorage.setItem('registered_user', JSON.stringify(newUser));
            alert("Muvaffaqiyatli ro'yxatdan o'tdingiz!");
            window.location.href = 'login.html';
        };
    }
}