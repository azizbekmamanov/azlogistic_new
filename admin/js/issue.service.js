const IssueService = {
  getIssues() {
    let issues = JSON.parse(localStorage.getItem("system_issues"));

    if (!issues || issues.length === 0) {
      issues = [
        {
          id: 101,
          sender: "Ali Vali",
          type: "Kechikish",
          date: "2026-02-15",
          status: "pending",
          desc: "Manzil topilmadi"
        },
        {
          id: 102,
          sender: "Olimov J.",
          type: "To'lov xatosi",
          date: "2026-02-16",
          status: "resolved",
          desc: "Karta ishlamadi"
        },

        // 🆕 QO‘SHILGAN EXAMPLELAR
        {
          id: 103,
          sender: "Karimov Bekzod",
          type: "Buyurtma bekor qilindi",
          date: "2026-02-16",
          status: "pending",
          desc: "Mijoz yetkazish vaqtini kutmadi"
        },
        {
          id: 104,
          sender: "Courier #21 (Aziz)",
          type: "Ilova xatosi",
          date: "2026-02-17",
          status: "pending",
          desc: "Mobil ilova xaritani ochmadi"
        },
        {
          id: 105,
          sender: "Ismoilova Dilnoza",
          type: "Noto‘g‘ri manzil",
          date: "2026-02-17",
          status: "resolved",
          desc: "Mijoz noto‘g‘ri lokatsiya yuborgan"
        }
      ];

      localStorage.setItem("system_issues", JSON.stringify(issues));
    }

    return issues;
  },

  updateStatus(id, newStatus) {
    const issues = this.getIssues();
    const index = issues.findIndex(i => i.id === id);

    if (index !== -1) {
      issues[index].status = newStatus;
      localStorage.setItem("system_issues", JSON.stringify(issues));
      return true;
    }
    return false;
  }
};
