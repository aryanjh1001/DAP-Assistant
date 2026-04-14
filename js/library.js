// Content Library page
document.addEventListener('DOMContentLoaded', () => {
  injectLayout('library.html');

  const assets = generateProtectedAssets(24);
  let viewMode = 'grid', searchQuery = '', filterType = 'all';

  function renderLibrary() {
    const filtered = assets.filter(a => {
      const matchSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchType = filterType === 'all' || a.type.toLowerCase().includes(filterType);
      return matchSearch && matchType;
    });

    const gradients = ['#1a1f3a','#1a2f3a','#2a1a3a','#1a3a2a'];
    const protColors = { Maximum: 'success', High: 'primary', Standard: 'warning' };

    const page = document.getElementById('page-content');
    page.innerHTML = `
      <div class="page-header">
        <h2>Content Library</h2>
        <div class="page-header-actions">
          <button class="btn btn-primary" id="upload-content-btn"><i data-lucide="plus"></i> Register New Asset</button>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:12px;">
        <div class="filter-bar" style="margin-bottom:0;">
          ${['all','highlight','full match','interview','graphic','promo'].map(f => `
            <button class="filter-chip ${filterType===f?'active':''}" data-filter="${f}">${f==='all'?'All Assets':f.charAt(0).toUpperCase()+f.slice(1)}</button>
          `).join('')}
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="header-search" style="position:relative;">
            <i data-lucide="search" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);width:16px;height:16px;color:var(--text-tertiary);"></i>
            <input type="text" placeholder="Search assets..." id="search-assets" class="form-input" value="${searchQuery}" style="padding-left:38px;height:36px;width:220px;border-radius:var(--radius-full);font-size:0.8rem;">
          </div>
          <button class="btn btn-ghost btn-icon" id="grid-btn" style="color:${viewMode==='grid'?'var(--primary-400)':'var(--text-tertiary)'}"><i data-lucide="grid-2x2"></i></button>
          <button class="btn btn-ghost btn-icon" id="list-btn" style="color:${viewMode==='list'?'var(--primary-400)':'var(--text-tertiary)'}"><i data-lucide="list"></i></button>
        </div>
      </div>

      <div style="display:flex;gap:16px;margin-bottom:20px;">
        <div class="badge primary" style="padding:6px 14px;"><i data-lucide="shield" style="width:13px;height:13px;"></i> ${assets.length} Total Assets</div>
        <div class="badge success" style="padding:6px 14px;"><i data-lucide="check-circle-2" style="width:13px;height:13px;"></i> ${assets.filter(a=>a.fingerprints.watermark).length} Watermarked</div>
        <div class="badge danger" style="padding:6px 14px;"><i data-lucide="alert-triangle" style="width:13px;height:13px;"></i> ${assets.reduce((s,a)=>s+a.violationsDetected,0)} Violations</div>
      </div>

      ${viewMode === 'grid' ? `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;">
        ${filtered.map((asset,i) => `
        <div class="card animate-fade-in-up" style="animation-delay:${Math.min(i*0.04,0.5)}s;opacity:0;cursor:pointer;">
          <div style="height:140px;border-radius:var(--radius-md);background:linear-gradient(135deg,${gradients[i%4]},var(--bg-700));display:flex;align-items:center;justify-content:center;margin-bottom:14px;position:relative;overflow:hidden;">
            <i data-lucide="video" style="width:40px;height:40px;color:var(--text-tertiary);opacity:0.4;"></i>
            <div style="position:absolute;top:10px;right:10px;"><span class="badge ${protColors[asset.protectionLevel]}"><i data-lucide="shield" style="width:10px;height:10px;"></i> ${asset.protectionLevel}</span></div>
            <div style="position:absolute;bottom:10px;right:10px;background:rgba(0,0,0,0.7);border-radius:var(--radius-sm);padding:2px 8px;font-size:0.72rem;font-family:var(--font-mono);">${asset.duration}</div>
          </div>
          <h4 style="font-size:0.88rem;font-weight:600;margin-bottom:6px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${asset.title}</h4>
          <div style="display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap;">
            <span class="badge neutral">${asset.sport}</span>
            <span class="badge neutral">${asset.type}</span>
            <span class="badge neutral">${asset.resolution}</span>
          </div>
          <div style="display:flex;gap:8px;margin-bottom:10px;">
            <span style="padding:3px 6px;border-radius:var(--radius-sm);font-size:0.65rem;background:rgba(16,185,129,0.15);color:var(--success-400);">pHash ✓</span>
            ${asset.fingerprints.audioFingerprint?'<span style="padding:3px 6px;border-radius:var(--radius-sm);font-size:0.65rem;background:rgba(6,182,212,0.15);color:var(--accent-400);">Audio ✓</span>':''}
            <span style="padding:3px 6px;border-radius:var(--radius-sm);font-size:0.65rem;background:rgba(27,116,245,0.15);color:var(--primary-400);">CNN ✓</span>
            ${asset.fingerprints.watermark?'<span style="padding:3px 6px;border-radius:var(--radius-sm);font-size:0.65rem;background:rgba(139,92,246,0.15);color:#a78bfa;">WM ✓</span>':''}
          </div>
          <div style="display:flex;justify-content:space-between;padding-top:10px;border-top:1px solid var(--border-subtle);font-size:0.75rem;">
            <span style="color:var(--text-tertiary);"><i data-lucide="clock" style="width:12px;height:12px;vertical-align:middle;margin-right:4px;"></i>${formatDate(asset.registeredAt)}</span>
            <span style="color:${asset.violationsDetected>0?'var(--danger-400)':'var(--success-400)'};"><i data-lucide="alert-triangle" style="width:12px;height:12px;vertical-align:middle;margin-right:4px;"></i>${asset.violationsDetected} violations</span>
          </div>
        </div>`).join('')}
      </div>` : `
      <div class="card">
        <div class="table-wrapper">
          <table>
            <thead><tr><th>Asset</th><th>Sport</th><th>Type</th><th>Protection</th><th>Violations</th><th>Registered</th></tr></thead>
            <tbody>
              ${filtered.map(asset => `
              <tr style="cursor:pointer;">
                <td><div style="display:flex;align-items:center;gap:10px;"><div class="content-thumb"><i data-lucide="video"></i></div><div><div style="font-weight:600;font-size:0.85rem;">${asset.title}</div><div style="font-size:0.72rem;color:var(--text-tertiary);">${asset.id} • ${asset.resolution} • ${asset.duration}</div></div></div></td>
                <td><span class="badge neutral">${asset.sport}</span></td>
                <td>${asset.type}</td>
                <td><span class="badge ${protColors[asset.protectionLevel]}"><i data-lucide="shield" style="width:10px;height:10px;"></i> ${asset.protectionLevel}</span></td>
                <td><span style="color:${asset.violationsDetected>10?'var(--danger-400)':'var(--text-secondary)'};font-weight:600;">${asset.violationsDetected}</span></td>
                <td style="color:var(--text-tertiary);">${formatDate(asset.registeredAt)}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`}

      <!-- Upload Modal -->
      <div class="modal-overlay hidden" id="upload-modal">
        <div class="modal" onclick="event.stopPropagation()">
          <div class="modal-header"><h3>Register New Asset</h3><button class="btn btn-ghost btn-icon" id="close-modal">✕</button></div>
          <div class="modal-body">
            <div class="upload-zone"><i data-lucide="video"></i><h3>Drop media files here</h3><p>or click to browse — supports MP4, AVI, MKV, PNG, JPG</p></div>
            <div style="margin-top:20px;">
              <div class="form-group"><label class="form-label">Asset Title</label><input class="form-input" placeholder="e.g., Premier League Match Day 38 Highlights"></div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
                <div class="form-group"><label class="form-label">Sport</label><select class="form-input form-select"><option>Football</option><option>Basketball</option><option>Cricket</option><option>Tennis</option><option>Formula 1</option></select></div>
                <div class="form-group"><label class="form-label">Content Type</label><select class="form-input form-select"><option>Match Highlight</option><option>Full Match</option><option>Interview</option><option>Official Graphic</option></select></div>
              </div>
              <div class="form-group"><label class="form-label">Protection Level</label><select class="form-input form-select"><option>Maximum — All fingerprinting + watermark</option><option>High — pHash + CNN + audio</option><option>Standard — pHash only</option></select></div>
            </div>
          </div>
          <div class="modal-footer"><button class="btn btn-secondary" id="cancel-modal">Cancel</button><button class="btn btn-primary" id="register-btn"><i data-lucide="fingerprint"></i> Register & Fingerprint</button></div>
        </div>
      </div>
    `;

    lucide.createIcons();

    // Events
    document.querySelectorAll('[data-filter]').forEach(btn => {
      btn.onclick = () => { filterType = btn.dataset.filter; renderLibrary(); };
    });
    const searchInput = document.getElementById('search-assets');
    if (searchInput) searchInput.oninput = (e) => { searchQuery = e.target.value; renderLibrary(); };
    document.getElementById('grid-btn').onclick = () => { viewMode = 'grid'; renderLibrary(); };
    document.getElementById('list-btn').onclick = () => { viewMode = 'list'; renderLibrary(); };

    const modal = document.getElementById('upload-modal');
    document.getElementById('upload-content-btn').onclick = () => modal.classList.remove('hidden');
    document.getElementById('close-modal').onclick = () => modal.classList.add('hidden');
    document.getElementById('cancel-modal').onclick = () => modal.classList.add('hidden');
    document.getElementById('register-btn').onclick = () => modal.classList.add('hidden');
    modal.onclick = () => modal.classList.add('hidden');
  }

  renderLibrary();
});
