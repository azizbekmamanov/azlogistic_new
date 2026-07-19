/**
 * Login sahifasi mantiqi
 * AuthService va Guard tizimi bilan integratsiya qilingan
 */
window.handleLogin = function (event) {
  event.preventDefault();

  // 1) Inputlarni olish
  const loginInput = document.getElementById("login-phone");
  const passwordInput = document.getElementById("login-password");

  if (!loginInput || !passwordInput) {
    console.error("Xato: HTML elementlar topilmadi (ID xato bo'lishi mumkin)!");
    return;
  }

  const loginValue = loginInput.value.trim();
  const passwordValue = passwordInput.value.trim();

  // 2) AuthService orqali login qilish
  const success = window.auth?.login(loginValue, passwordValue);

  if (!success) {
    alert("Login yoki parol noto'g'ri!");
    passwordInput.value = "";
    return;
  }

  // 3) Rolni olish (auth.js bor bo‘lsa)
  const role = window.auth.getUserRole ? window.auth.getUserRole() : localStorage.getItem("role");

  console.log("Muvaffaqiyatli kirish. Rol:", role);

  // 4) Redirect — YANGI TREE (ABSOLUTE PATH)
  if (role === "sa") {
    window.location.replace("/sa/html/index.html");
  } else if (role === "admin") {
    window.location.replace("/admin/html/index.html");
  } else if (role === "courier") {
    window.location.replace("/courier/html/index.html");
  } else if (role === "client") {
    window.location.replace("/client/html/index.html");
  } else {
    window.location.replace("/public/html/landing.html");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  console.log("Login sahifasi tayyor.");
});
