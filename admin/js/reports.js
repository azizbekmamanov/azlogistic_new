let ordersChartInstance = null;
let deliveryChartInstance = null;

document.addEventListener("DOMContentLoaded", () => {
  initMainCharts();
});

function initMainCharts() {
  // 0) Chart.js tekshiruv
  if (typeof Chart === "undefined") {
    console.error("Chart.js topilmadi. chart.umd.js pathini tekshiring!");
    return;
  }

  // 1) Canvaslar borligini tekshirish
  const ordersEl = document.getElementById("ordersChart");
  const typesEl = document.getElementById("deliveryTypeChart");

  if (!ordersEl) {
    console.warn("ordersChart canvas topilmadi (id: ordersChart)");
  }
  if (!typesEl) {
    console.warn("deliveryTypeChart canvas topilmadi (id: deliveryTypeChart)");
  }
  if (!ordersEl || !typesEl) return;

  // 2) Oldingi chart bo‘lsa destroy (reload bo‘lsa ustma-ust chizmasin)
  if (ordersChartInstance) ordersChartInstance.destroy();
  if (deliveryChartInstance) deliveryChartInstance.destroy();

  // 3) Buyurtmalar dinamikasi (Line Chart)
  const ctxOrders = ordersEl.getContext("2d");
  ordersChartInstance = new Chart(ctxOrders, {
    type: "line",
    data: {
      labels: ["Dush", "Sesh", "Chor", "Pay", "Jum", "Shan", "Yak"],
      datasets: [
        {
          label: "Haftalik buyurtmalar",
          data: [120, 190, 150, 210, 180, 250, 140], // test data
          borderColor: "#2563eb",
          backgroundColor: "rgba(37, 99, 235, 0.1)",
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointBackgroundColor: "#2563eb",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
      },
      scales: {
        y: { beginAtZero: true, grid: { display: false } },
        x: { grid: { display: false } },
      },
    },
  });

  // 4) Yetkazib berish turlari (Doughnut Chart)
  const ctxTypes = typesEl.getContext("2d");
  deliveryChartInstance = new Chart(ctxTypes, {
    type: "doughnut",
    data: {
      labels: ["Oddiy", "Tezkor", "Viloyat"],
      datasets: [
        {
          data: [65, 20, 15], // foiz
          backgroundColor: ["#2563eb", "#10b981", "#f59e0b"],
          hoverOffset: 10,
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: { padding: 20, usePointStyle: true },
        },
      },
      cutout: "70%",
    },
  });
}

function exportReport() {
  alert("Hisobot Excel (XLSX) formatida tayyorlanmoqda...");
  // keyin: ReportService.exportXlsx(...)
}
