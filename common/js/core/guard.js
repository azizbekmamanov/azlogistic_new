(function () {
  const path = window.location.pathname;
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  // Auth/Public sahifalarda guard ishlamasin
  if (path.includes("/auth/") || path.includes("/public/")) return;

  // Login bo‘lmagan bo‘lsa -> login (ABSOLUTE)
  if (!token || !role) {
    window.location.replace("/auth/html/login.html");
    return;
  }

  const isAdminArea = path.includes("/admin/");
  const isSaArea = path.includes("/sa/");
  const isCourierArea = path.includes("/courier/");
  const isClientArea = path.includes("/client/");

  if (isAdminArea && role !== "admin" && role !== "sa") return redirectToHome(role);
  if (isSaArea && role !== "sa") return redirectToHome(role);
  if (isCourierArea && role !== "courier") return redirectToHome(role);
  if (isClientArea && role !== "client") return redirectToHome(role);

  function redirectToHome(userRole) {
    let target = "/auth/html/login.html";
    if (userRole === "admin") target = "/admin/html/index.html";
    else if (userRole === "sa") target = "/sa/html/index.html";
    else if (userRole === "courier") target = "/courier/html/index.html";
    else if (userRole === "client") target = "/client/html/index.html";
    window.location.replace(target);
  }
})();
