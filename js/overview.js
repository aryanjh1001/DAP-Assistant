// Overview / Dashboard page
document.addEventListener('DOMContentLoaded', () => {
  injectLayout('overview.html');

  const stats = getDashboardStats();
  const trendData = getViolationsTrend();
  const platformData = getViolationsByPlatform();
  const detectionData = getDetectionByType();
  const violations = generateViolations(5);
  const activity = getRecentActivity();

  const page = document.getElementById('page-content');
  page.innerHTML = `
    <!-- Stats Row -->
    <div class="stats-grid">
      ${[
        { icon:'shield', label:'Protected Assets', value:stats.totalAssets, change:stats.assetsChange, variant:'primary', delay:1 },
        { icon:'alert-triangle', label:'Violations Detected', value:stats.totalViolations.toLocaleString(), change:stats.violationsChange, variant:'danger', delay:2 },
        { icon:'eye', label:'Active Monitoring', value:stats.activeMonitoring, change:stats.monitoringChange, variant:'accent', delay:3 },
        { icon:'target', label:'Takedown Success', value:stats.takedownSuccess+'%', change:stats.takedownChange, variant:'success', delay:4 },
        { icon:'activity', label:'Platforms Covered', value:stats.platformsCovered, change:stats.platformsChange, variant:'purple', delay:5 },
        { icon:'zap', label:'Avg Detection Time', value:stats.avgDetectionTime, change:stats.detectionChange, variant:'warning', delay:6, dir:'down' },
      ].map(s => `
        <div class="stat-card ${s.variant} animate-fade-in-up stagger-${s.delay}">
          <div class="stat-icon ${s.variant}"><i data-lucide="${s.icon}"></i></div>
          <div class="stat-value">${s.value}</div>
          <div class="stat-label">${s.label}</div>
          <span class="stat-change ${s.dir||'up'}">${s.dir==='down'?'↓':'↑'} ${s.change}</span>
        </div>
      `).join('')}
    </div>

    <!-- Charts Row -->
    <div class="dashboard-grid">
      <div class="card animate-fade-in-up" style="animation-delay:0.2s;opacity:0;">
        <div class="card-header">
          <div><h3 class="card-title">Violations Trend</h3><p class="card-subtitle">Last 30 days</p></div>
        </div>
        <div class="chart-container"><canvas id="trendChart" height="250"></canvas></div>
      </div>

      <div class="card animate-fade-in-up" style="animation-delay:0.3s;opacity:0;">
        <div class="card-header">
          <div><h3 class="card-title">Violations by Platform</h3><p class="card-subtitle">All time distribution</p></div>
        </div>
        <div class="chart-container"><canvas id="platformChart" height="250"></canvas></div>
      </div>

      <div class="card animate-fade-in-up" style="animation-delay:0.35s;opacity:0;">
        <div class="card-header">
          <div><h3 class="card-title">Detection Methods</h3><p class="card-subtitle">Match type distribution</p></div>
        </div>
        <div style="display:flex;align-items:center;gap:20px;">
          <div style="width:50%;"><canvas id="detectionChart" height="200"></canvas></div>
          <div style="flex:1;">
            ${detectionData.map(item => `
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;font-size:0.78rem;">
              <span style="width:10px;height:10px;border-radius:3px;background:${item.color};flex-shrink:0;"></span>
              <span style="flex:1;color:var(--text-secondary);">${item.name}</span>
              <span style="font-weight:700;font-family:var(--font-mono);color:var(--text-primary);">${item.value}%</span>
            </div>`).join('')}
          </div>
        </div>
      </div>

      <div class="card animate-fade-in-up" style="animation-delay:0.4s;opacity:0;">
        <div class="card-header">
          <div><h3 class="card-title">Recent Activity</h3><p class="card-subtitle">Latest system events</p></div>
        </div>
        <div class="timeline">
          ${activity.slice(0,6).map(item => `
          <div class="timeline-item ${item.severity==='critical'||item.severity==='danger'?'danger':item.severity==='success'?'success':item.severity==='warning'?'warning':''}">
            <div class="timeline-time">${item.time}</div>
            <div class="timeline-text">${item.message}</div>
          </div>`).join('')}
        </div>
      </div>

      <div class="card full-width animate-fade-in-up" style="animation-delay:0.45s;opacity:0;">
        <div class="card-header">
          <div><h3 class="card-title">Latest Violations</h3><p class="card-subtitle">Most recent detections</p></div>
        </div>
        ${violations.map(v => {
          const level = getConfidenceLevel(v.confidence);
          return `
          <div class="violation-card">
            <div class="violation-severity ${v.severity}"></div>
            <div class="violation-content">
              <div class="violation-title">
                <span>${v.title}</span>
                <span class="badge ${getStatusColor(v.status)}">${getStatusLabel(v.status)}</span>
              </div>
              <div class="violation-meta">
                <span><span class="platform-dot ${v.platformKey}"></span>${v.platform}</span>
                <span>${timeAgo(v.detectedAt)}</span>
                <span>${formatNumber(v.viewCount)} views</span>
              </div>
            </div>
            <div class="violation-actions">
              <div class="confidence-bar">
                <div class="confidence-track"><div class="confidence-fill ${level}" style="width:${v.confidence}%"></div></div>
                <span class="confidence-value ${level}">${v.confidence}%</span>
              </div>
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>
  `;

  lucide.createIcons();

  // Trend Chart
  const trendCtx = document.getElementById('trendChart').getContext('2d');
  new Chart(trendCtx, {
    type: 'line',
    data: {
      labels: trendData.map(d => d.date),
      datasets: [
        { label: 'Violations', data: trendData.map(d => d.violations), borderColor: '#3394ff', backgroundColor: 'rgba(51,148,255,0.1)', fill: true, tension: 0.4 },
        { label: 'Resolved', data: trendData.map(d => d.resolved), borderColor: '#34d399', backgroundColor: 'rgba(52,211,153,0.1)', fill: true, tension: 0.4 },
      ]
    },
    options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: 'rgba(148,163,184,0.06)' } }, y: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: 'rgba(148,163,184,0.06)' } } } }
  });

  // Platform Chart
  const platCtx = document.getElementById('platformChart').getContext('2d');
  new Chart(platCtx, {
    type: 'bar',
    data: {
      labels: platformData.map(d => d.name),
      datasets: [{ label: 'Violations', data: platformData.map(d => d.violations), backgroundColor: platformData.map(d => d.color + 'cc'), borderRadius: 6 }]
    },
    options: { indexAxis: 'y', responsive: true, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: 'rgba(148,163,184,0.06)' } }, y: { ticks: { color: '#94a3b8', font: { size: 11 } }, grid: { display: false } } } }
  });

  // Detection Pie
  const detCtx = document.getElementById('detectionChart').getContext('2d');
  new Chart(detCtx, {
    type: 'doughnut',
    data: {
      labels: detectionData.map(d => d.name),
      datasets: [{ data: detectionData.map(d => d.value), backgroundColor: detectionData.map(d => d.color), borderWidth: 0 }]
    },
    options: { responsive: true, cutout: '60%', plugins: { legend: { display: false } } }
  });
});
