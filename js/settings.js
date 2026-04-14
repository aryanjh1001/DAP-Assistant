// Settings page
document.addEventListener('DOMContentLoaded', () => {
  injectLayout('settings.html');

  let autoTakedown = true, confidenceThreshold = 85, saved = false;

  function renderSettings() {
    const page = document.getElementById('page-content');
    page.innerHTML = `
      <div class="page-header">
        <h2>Settings</h2>
        <button class="btn btn-primary" id="save-btn"><i data-lucide="save"></i> Save Changes</button>
      </div>

      ${saved ? '<div class="toast success"><i data-lucide="check-circle-2"></i> Settings saved successfully!</div>' : ''}

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;max-width:1000px;">
        <!-- Detection Settings -->
        <div class="card animate-fade-in-up" style="animation-delay:0.05s;opacity:0;">
          <div class="card-header"><h3 class="card-title" style="display:flex;align-items:center;gap:8px;"><i data-lucide="sliders" style="width:18px;height:18px;color:var(--primary-400);"></i> Detection Settings</h3></div>
          <div class="form-group">
            <label class="form-label">Confidence Threshold for Auto-Flag</label>
            <div style="display:flex;align-items:center;gap:12px;">
              <input type="range" min="40" max="99" value="${confidenceThreshold}" id="threshold-slider" style="flex:1;accent-color:var(--primary-500);">
              <span style="font-family:var(--font-mono);font-weight:700;color:var(--primary-400);min-width:40px;" id="threshold-val">${confidenceThreshold}%</span>
            </div>
            <p style="font-size:0.72rem;color:var(--text-tertiary);margin-top:4px;">Content above this threshold will be automatically flagged</p>
          </div>
          <div class="form-group">
            <label class="form-label">Scan Frequency</label>
            <select class="form-input form-select"><option value="5">Every 5 minutes (Real-time)</option><option value="15" selected>Every 15 minutes (Standard)</option><option value="30">Every 30 minutes</option><option value="60">Every 1 hour</option></select>
          </div>
          <div class="form-group">
            <label class="form-label">Fingerprinting Methods</label>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${['Perceptual Hash (pHash)','Audio Fingerprint (Chromaprint)','CNN Feature Extraction','Invisible Watermarking','OCR / Logo Detection'].map((m,i) => `
              <label style="display:flex;align-items:center;gap:8px;font-size:0.85rem;color:var(--text-secondary);cursor:pointer;">
                <input type="checkbox" ${i<4?'checked':''} style="accent-color:var(--primary-500);"> ${m}
              </label>`).join('')}
            </div>
          </div>
        </div>

        <!-- Automated Enforcement -->
        <div class="card animate-fade-in-up" style="animation-delay:0.1s;opacity:0;">
          <div class="card-header"><h3 class="card-title" style="display:flex;align-items:center;gap:8px;"><i data-lucide="alert-triangle" style="width:18px;height:18px;color:var(--warning-400);"></i> Automated Enforcement</h3></div>
          <div class="form-group">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <div>
                <label class="form-label" style="margin-bottom:0;">Auto-Takedown</label>
                <p style="font-size:0.72rem;color:var(--text-tertiary);margin-top:2px;">Automatically submit takedowns for high-confidence matches</p>
              </div>
              <button id="auto-toggle" style="width:48px;height:26px;border-radius:var(--radius-full);background:${autoTakedown?'var(--primary-500)':'var(--bg-500)'};border:none;position:relative;cursor:pointer;transition:background 150ms ease;">
                <span style="position:absolute;top:3px;left:${autoTakedown?'24px':'3px'};width:20px;height:20px;border-radius:50%;background:white;transition:left 150ms ease;"></span>
              </button>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Auto-Takedown Threshold</label>
            <select class="form-input form-select"><option value="95">95%+ (Very Conservative)</option><option value="90" selected>90%+ (Recommended)</option><option value="85">85%+ (Moderate)</option><option value="75">75%+ (Aggressive)</option></select>
          </div>
          <div class="form-group">
            <label class="form-label">Platform Priorities</label>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${[{name:'YouTube',key:'youtube',on:true},{name:'Twitter/X',key:'twitter',on:true},{name:'Instagram',key:'instagram',on:true},{name:'TikTok',key:'tiktok',on:true},{name:'Telegram',key:'telegram',on:true},{name:'Torrent Sites',key:'torrent',on:false}].map(p => `
              <label style="display:flex;align-items:center;gap:8px;font-size:0.85rem;cursor:pointer;">
                <input type="checkbox" ${p.on?'checked':''} style="accent-color:var(--primary-500);">
                <span class="platform-dot ${p.key}"></span>
                <span style="color:var(--text-secondary);">${p.name}</span>
              </label>`).join('')}
            </div>
          </div>
        </div>

        <!-- Notifications -->
        <div class="card animate-fade-in-up" style="animation-delay:0.15s;opacity:0;">
          <div class="card-header"><h3 class="card-title" style="display:flex;align-items:center;gap:8px;"><i data-lucide="bell" style="width:18px;height:18px;color:var(--accent-400);"></i> Notifications</h3></div>
          <div class="form-group">
            <label class="form-label">Alert Levels</label>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${[{label:'Critical violations (>95% confidence)',color:'var(--danger-400)',on:true},{label:'High priority violations (>80%)',color:'var(--warning-400)',on:true},{label:'Medium violations (>60%)',color:'var(--primary-400)',on:false}].map(n => `
              <label style="display:flex;align-items:center;gap:8px;font-size:0.85rem;cursor:pointer;">
                <input type="checkbox" ${n.on?'checked':''} style="accent-color:${n.color};">
                <span style="color:var(--text-secondary);">${n.label}</span>
              </label>`).join('')}
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Notification Channels</label>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <label style="display:flex;align-items:center;gap:8px;font-size:0.85rem;cursor:pointer;"><input type="checkbox" checked style="accent-color:var(--primary-500);"><span style="color:var(--text-secondary);">Email notifications</span></label>
              <label style="display:flex;align-items:center;gap:8px;font-size:0.85rem;cursor:pointer;"><input type="checkbox" style="accent-color:var(--primary-500);"><span style="color:var(--text-secondary);">Slack integration</span></label>
            </div>
          </div>
        </div>

        <!-- API Configuration -->
        <div class="card animate-fade-in-up" style="animation-delay:0.2s;opacity:0;">
          <div class="card-header"><h3 class="card-title" style="display:flex;align-items:center;gap:8px;"><i data-lucide="key" style="width:18px;height:18px;color:var(--success-400);"></i> API Configuration</h3></div>
          <div class="form-group">
            <label class="form-label">Gemini API Key</label>
            <input type="password" class="form-input" value="AIzaSy...configured">
            <p style="font-size:0.72rem;color:var(--text-tertiary);margin-top:4px;">Get your key at <a href="https://ai.google.dev" target="_blank">ai.google.dev</a></p>
          </div>
          <div class="form-group">
            <label class="form-label">Firebase Project ID</label>
            <input type="text" class="form-input" value="dap-assistant-prod">
          </div>
          <div class="form-group">
            <label class="form-label">Backend API URL</label>
            <input type="url" class="form-input" value="http://localhost:8000">
          </div>
          <div style="display:flex;gap:8px;">
            <span class="badge success"><i data-lucide="check-circle-2" style="width:11px;height:11px;"></i> Gemini Connected</span>
            <span class="badge success"><i data-lucide="check-circle-2" style="width:11px;height:11px;"></i> Firebase Connected</span>
          </div>
        </div>
      </div>
    `;

    lucide.createIcons();

    // Events
    document.getElementById('save-btn').onclick = () => { saved = true; renderSettings(); setTimeout(() => { saved = false; renderSettings(); }, 3000); };
    document.getElementById('auto-toggle').onclick = () => { autoTakedown = !autoTakedown; renderSettings(); };
    const slider = document.getElementById('threshold-slider');
    if (slider) slider.oninput = (e) => { confidenceThreshold = e.target.value; document.getElementById('threshold-val').textContent = confidenceThreshold + '%'; };
  }

  renderSettings();
});
