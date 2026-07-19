const ReportService = {
  getStats() {
    // keyinchalik orders + payments dan hisoblanadi
    return {
      totalOrders: 1240,
      successRate: 98,
      revenue: 45000000,
      activeCouriers: 42
    };
  },

  getWeeklyOrders() {
    return {
      labels: ["Dush", "Sesh", "Chor", "Pay", "Jum", "Shan", "Yak"],
      data: [65, 59, 80, 81, 56, 95, 40]
    };
  },

  getDeliveryTypes() {
    return {
      labels: ["Oddiy", "Tezkor", "Viloyat"],
      data: [300, 50, 100]
    };
  }
};

window.ReportService = ReportService;
