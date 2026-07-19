document.addEventListener("DOMContentLoaded", () => {
  const totalEl = document.getElementById("rev-total");
  const deliveredCountEl = document.getElementById("rev-delivered-count");
  const pendingCountEl = document.getElementById("rev-pending-count");
  const tableEl = document.getElementById("rev-table");

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  const delivered = orders.filter(o => o.status === "delivered");
  const pending = orders.filter(o => o.status !== "delivered");

  const deliveredSum = delivered.reduce((s, o) => s + Number(o.price || 0), 0);

  if (totalEl) totalEl.textContent = PaymentService.formatCurrency(deliveredSum);
  if (deliveredCountEl) deliveredCountEl.textContent = `${delivered.length} ta`;
  if (pendingCountEl) pendingCountEl.textContent = `${pending.length} ta`;

  if (tableEl) {
    if (delivered.length === 0) {
      tableEl.innerHTML = `<tr><td colspan="4" style="padding:18px 24px;">Hozircha delivered buyurtmalar yo‘q.</td></tr>`;
      return;
    }

    tableEl.innerHTML = delivered.map(o => `
      <tr>
        <td class="td-text">#${o.id ?? "-"}</td>
        <td class="balance-text">${PaymentService.formatCurrency(Number(o.price || 0))}</td>
        <td><span class="badge badge-completed">delivered</span></td>
        <td>${o.paymentStatus || "-"}</td>
      </tr>
    `).join("");
  }
});
