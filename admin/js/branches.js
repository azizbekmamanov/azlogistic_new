document.addEventListener("DOMContentLoaded", () => {
  renderBranches();
});

function renderBranches() {
  const branches = window.BranchService.getBranches();
  const list = document.getElementById("branches-list");

  if (!list) {
    console.error("branches-list elementi topilmadi");
    return;
  }

  list.innerHTML = "";

  branches.forEach((branch) => {
    const statusClass =
      branch.status === "active"
        ? "badge badge-online"
        : "badge badge-offline";

    list.innerHTML += `
      <tr>
        <td><strong>${branch.name}</strong></td>
        <td>${branch.address}</td>
        <td>${branch.phone}</td>
        <td>${branch.couriers} ta</td>
        <td><span class="${statusClass}">${branch.status}</span></td>
        <td class="actions-cell">
          <button onclick="editBranch(${branch.id})" class="btn-icon" title="Tahrirlash">✏️</button>
          <button onclick="deleteBranch(${branch.id})" class="btn-icon" title="O‘chirish">🗑️</button>
        </td>
      </tr>
    `;
  });
}

// Keyin yozamiz, hozir skeleton
function openBranchModal() {
  alert("Yangi filial qo‘shish formasi tez kunda!");
}

// Skeletonlar (xato chiqmasligi uchun)
function editBranch(id) {
  alert("Filialni tahrirlash: " + id);
}

function deleteBranch(id) {
  if (!confirm("Rostdan ham bu filialni o‘chirmoqchimisiz?")) return;

  const branches = BranchService.getBranches().filter((b) => b.id !== id);
  localStorage.setItem("branches", JSON.stringify(branches));
  renderBranches();
}
