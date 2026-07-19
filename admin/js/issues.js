document.addEventListener("DOMContentLoaded", () => {
  renderIssues();
});

function renderIssues() {
  const issues = IssueService.getIssues();
  const tbody = document.getElementById("issues-list");
  const pendingEl = document.getElementById("pending-issues-count");

  if (!tbody) {
    console.error("issues-list topilmadi");
    return;
  }

  tbody.innerHTML = "";

  let pendingCount = 0;

  issues.forEach((issue) => {
    if (issue.status === "pending") pendingCount++;

    tbody.innerHTML += `
      <tr>
        <td>#${issue.id}</td>
        <td>${issue.sender}</td>
        <td>${issue.type}</td>
        <td>${issue.date}</td>
        <td>${renderStatus(issue.status)}</td>
        <td class="actions-cell">
          ${
            issue.status === "pending"
              ? `<button class="btn-icon" onclick="resolveIssue(${issue.id})" title="Hal qilish">✅</button>`
              : `<span class="text-muted">—</span>`
          }
        </td>
      </tr>
    `;
  });

  if (pendingEl) pendingEl.textContent = `${pendingCount} ta yangi`;

  if (issues.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="text-muted text-center">Muammolar mavjud emas</td>
      </tr>
    `;
  }
}

function renderStatus(status) {
  if (status === "pending") return `<span class="badge badge-active">Yangi</span>`;
  if (status === "resolved") return `<span class="badge badge-completed">Hal qilindi</span>`;
  return `<span class="badge">${status}</span>`;
}

function resolveIssue(id) {
  if (!confirm("Muammo hal qilindi deb belgilaysizmi?")) return;

  IssueService.updateStatus(id, "resolved");
  renderIssues();
}
