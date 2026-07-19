class AuthService {
  login(id, password) {
    if (id === "admin" && password === "123") {
      return this.setSession("admin_token", "admin", { name: "Admin", role: "admin" });
    }
    if (id === "su" && password === "1234") {
      return this.setSession("sa_token", "sa", { name: "SuperAdmin", role: "sa" });
    }
    if (id === "curi" && password === "12345") {
      return this.setSession("courier_test_token", "courier", { name: "Courier", role: "courier" });
    }
    if (id === "client" && password === "123456") {
      return this.setSession("client_test_token", "client", { name: "Client", role: "client" });
    }
    return false;
  }

  setSession(token, role, userObj) {
    localStorage.setItem("token", token);
    localStorage.setItem("role", role);
    localStorage.setItem("user", JSON.stringify(userObj || { name: "Foydalanuvchi", role }));
    return true;
  }

  isAuthenticated() {
    return !!localStorage.getItem("token");
  }

  getUserRole() {
    return localStorage.getItem("role");
  }

  logout() {
    localStorage.clear();
    window.location.replace("/auth/html/login.html");
  }
}

window.auth = new AuthService();
