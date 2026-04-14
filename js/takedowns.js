// Takedown Manager page
document.addEventListener('DOMContentLoaded', () => {
  injectLayout('takedowns.html');

  const takedowns = generateTakedowns(25);
  let filter = 'all';

  function renderTakedowns() {
    const filtered = takedowns.filter(t => filter === 'all' || t.status === filter);
    const statusCounts = { pending:0, submitted:0, accepted:0, rejected:0, escalated:0 };
    takedowns.forEach(t => { if(statusCounts[t.status] !== undefined) statusCounts[t.status]++; });

    const statusIcons = {
      accepted: '<i data-lucide="check-circle-2" style="width:14px;height:14px;color:var(--success-400);"></i>',
      rejected: '<i data-lucide="x-circle" style="width:14px;height:14px;color:var(--danger-400);"></i>',
      pending: '<i data-lucide="clock" style="width:14px;height:14px;color:var(--warning-400);"></i>',
      submitted: '<i data-lucide="send" style="width:14px;height:14px;color:var(--primary-400);"></i>',
      escalated: '<i data-lucide="alert-triangle" style="width:14px;height:14px;color:#a78bfa;"></i>',
    };

    const page = document.getElementById('page-content');
    page.innerHTML = `
      <div class="page-header">
        <h2>Takedown Manager</h2>
        <div class="page-header-actions"><button class="btn btn-primary"><i data-lucide="file-text"></i> New Takedown Request</button></div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-bottom:24px;">
        ${Object.entries(statusCounts).map(([status, count]) => `
        <div class="card" style="cursor:pointer;text-align:center;padding:16px;border-color:${filter===status?'var(--primary-500)':'var(--border-subtle)'};" data-status="${status}">
          <div style="margin-bottom:4px;">${statusIcons[status]}</div>
          <div style="font-size:1.5rem;font-weight:700;font-family:var(--font-display);">${count}</div>
          <div style="font-size:0.72rem;color:var(--text-tertiary);text-transform:capitalize;">${status}</div>
        </div>`).join('')}
      </div>

      <div class="card animate-fade-in-up">
        <div class="card-header">
          <h3 class="card-title">Takedown Requests</h3>
          <button class="filter-chip ${filter==='all'?'active':''}" id="filter-all">All</button>
        </div>
        <div class="table-wrapper">
          <table>
            <thead><tr><th>ID</th><th>Content</th><th>Platform</th><th>Type</th><th>Status</th><th>Submitted</th><th>Response Time</th><th>Actions</th></tr></thead>
            <tbody>
              ${filtered.map(t => `
              <tr>
                <td style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-tertiary);">${t.id}</td>
                <td><div style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:0.85rem;">${t.contentTitle}</div></td>
                <td><span class="platform-icon"><span class="platform-dot ${t.platformKey}"></span>${t.platform}</span></td>
                <td><span class="badge neutral">${t.requestType}</span></td>
                <td><span class="badge ${getStatusColor(t.status)}">${statusIcons[t.status]} ${getStatusLabel(t.status)}</span></td>
                <td style="color:var(--text-tertiary);font-size:0.82rem;">${formatDate(t.submittedAt)}</td>
                <td style="font-family:var(--font-mono);font-size:0.82rem;">${t.responseTime||'—'}</td>
                <td>
                  <div style="display:flex;gap:4px;">
                    <button class="btn btn-ghost btn-icon btn-sm" title="View"><i data-lucide="external-link" style="width:14px;height:14px;"></i></button>
                    ${t.status==='rejected'?'<button class="btn btn-danger btn-sm" style="padding:4px 10px;">Escalate</button>':''}
                  </div>
                </td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    lucide.createIcons();

    document.querySelectorAll('[data-status]').forEach(card => {
      card.onclick = () => { filter = filter === card.dataset.status ? 'all' : card.dataset.status; renderTakedowns(); };
    });
    document.getElementById('filter-all').onclick = () => { filter = 'all'; renderTakedowns(); };
  }

  renderTakedowns();
});
