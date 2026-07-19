/**
 * BranchService
 * Filiallar bilan ishlash (hozircha localStorage, keyin API bo‘ladi)
 */
const BranchService = {
  // Test uchun bir nechta filial
  getBranches() {
    const branches = localStorage.getItem("branches");

    if (!branches) {
      const initialBranches = [
        {
          id: 1,
          name: "Toshkent Bosh Ofis",
          address: "Chilonzor 1-kvartal",
          phone: "+998901234567",
          couriers: 12,
          status: "active",
        },
        {
          id: 2,
          name: "Samarqand Filiali",
          address: "Registon ko'chasi",
          phone: "+998931112233",
          couriers: 5,
          status: "active",
        },
      ];

      localStorage.setItem("branches", JSON.stringify(initialBranches));
      return initialBranches;
    }

    return JSON.parse(branches);
  },

  addBranch(branchData) {
    const branches = this.getBranches();
    branchData.id = Date.now();
    branches.push(branchData);
    localStorage.setItem("branches", JSON.stringify(branches));
  },
};

// 🔥 MUHIM: global qilib qo‘yamiz (HTML’dan ishlatish uchun)
window.BranchService = BranchService;
