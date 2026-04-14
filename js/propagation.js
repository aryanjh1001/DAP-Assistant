// Propagation Map page
document.addEventListener('DOMContentLoaded', () => {
  injectLayout('propagation.html');

  const data = getPropagationData();
  const page = document.getElementById('page-content');

  page.innerHTML = `
    <div class="page-header">
      <h2>Propagation Map</h2>
      <div class="page-header-actions">
        <span class="badge primary" style="padding:6px 14px;"><i data-lucide="globe" style="width:13px;height:13px;"></i> ${data.length} Countries</span>
      </div>
    </div>

    <div class="card animate-fade-in-up" style="margin-bottom:20px;">
      <div class="card-header">
        <h3 class="card-title">Global Content Propagation</h3>
        <p class="card-subtitle">Real-time geographic distribution of unauthorized content</p>
      </div>
      <div class="globe-container" style="height:400px;position:relative;">
        <svg viewBox="0 0 800 400" style="width:100%;height:100%;position:absolute;">
          ${[...Array(9)].map((_,i) => `<line x1="0" y1="${i*50}" x2="800" y2="${i*50}" stroke="rgba(148,163,184,0.05)"/>`).join('')}
          ${[...Array(17)].map((_,i) => `<line x1="${i*50}" y1="0" x2="${i*50}" y2="400" stroke="rgba(148,163,184,0.05)"/>`).join('')}
          ${data.slice(0,5).map(d => {
            const x = ((d.lng+180)/360)*800, y = ((90-d.lat)/180)*400;
            return `<line x1="400" y1="200" x2="${x}" y2="${y}" stroke="rgba(27,116,245,0.15)" stroke-width="1" stroke-dasharray="4 4"><animate attributeName="stroke-dashoffset" from="8" to="0" dur="2s" repeatCount="indefinite"/></line>`;
          }).join('')}
          ${data.map((d,i) => {
            const x = ((d.lng+180)/360)*800, y = ((90-d.lat)/180)*400, r = Math.max(6,(d.violations/345)*20);
            return `<g>
              <circle cx="${x}" cy="${y}" r="${r+8}" fill="none" stroke="rgba(27,116,245,0.3)" stroke-width="1"><animate attributeName="r" from="${r}" to="${r+15}" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite"/></circle>
              <circle cx="${x}" cy="${y}" r="${r}" fill="rgba(27,116,245,0.6)" stroke="rgba(27,116,245,0.8)" stroke-width="1.5"/>
              <circle cx="${x}" cy="${y}" r="${r-2}" fill="rgba(51,148,255,0.3)"><animate attributeName="opacity" from="0.3" to="0.8" dur="1.5s" repeatCount="indefinite" begin="${i*0.2}s"/></circle>
              ${i<5?`<text x="${x+r+6}" y="${y+4}" fill="#94a3b8" font-size="10" font-family="Inter">${d.country}</text>`:''}
            </g>`;
          }).join('')}
          <circle cx="400" cy="200" r="4" fill="#34d399" stroke="#34d399" stroke-width="2"/>
          <circle cx="400" cy="200" r="10" fill="none" stroke="rgba(52,211,153,0.3)" stroke-width="1"><animate attributeName="r" from="10" to="25" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" from="0.5" to="0" dur="3s" repeatCount="indefinite"/></circle>
        </svg>
        <div style="position:absolute;bottom:16px;left:16px;background:rgba(15,20,37,0.9);border-radius:var(--radius-md);padding:10px 14px;font-size:0.72rem;border:1px solid var(--border-subtle);">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;"><span style="width:8px;height:8px;border-radius:50%;background:#3394ff;"></span> Violation hotspot</div>
          <div style="display:flex;align-items:center;gap:8px;"><span style="width:8px;height:8px;border-radius:50%;background:#34d399;"></span> Content origin</div>
        </div>
      </div>
    </div>

    <div class="dashboard-grid">
      <div class="card animate-fade-in-up" style="animation-delay:0.15s;opacity:0;">
        <div class="card-header"><h3 class="card-title">Top Countries</h3><p class="card-subtitle">By violation count</p></div>
        ${data.map((d,i) => `
        <div style="display:flex;align-items:center;gap:12px;padding:10px 0;${i<data.length-1?'border-bottom:1px solid var(--border-subtle);':''}">
          <span style="width:24px;height:24px;border-radius:var(--radius-sm);background:${i<3?'var(--gradient-primary)':'var(--bg-500)'};display:flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:700;flex-shrink:0;">${i+1}</span>
          <div style="flex:1;">
            <div style="font-size:0.85rem;font-weight:600;">${d.country}</div>
            <div style="height:4px;background:var(--bg-600);border-radius:var(--radius-full);margin-top:4px;overflow:hidden;"><div style="width:${d.percentage*5}%;height:100%;background:var(--gradient-primary);border-radius:var(--radius-full);"></div></div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.88rem;font-weight:700;font-family:var(--font-display);">${d.violations}</div>
            <div style="font-size:0.68rem;color:var(--text-tertiary);">${d.percentage}%</div>
          </div>
        </div>`).join('')}
      </div>

      <div class="card animate-fade-in-up" style="animation-delay:0.2s;opacity:0;">
        <div class="card-header"><h3 class="card-title">Geographic Distribution</h3></div>
        <div class="chart-container"><canvas id="geoChart" height="400"></canvas></div>
      </div>
    </div>
  `;

  lucide.createIcons();

  const ctx = document.getElementById('geoChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map(d => d.country),
      datasets: [{ label: 'Violations', data: data.map(d => d.violations), backgroundColor: data.map((_,i) => `hsl(${210+i*8}, 80%, ${55-i*3}%)`), borderRadius: 6 }]
    },
    options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#64748b', font: { size: 10 }, maxRotation: 45 }, grid: { color: 'rgba(148,163,184,0.06)' } }, y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(148,163,184,0.06)' } } } }
  });
});
