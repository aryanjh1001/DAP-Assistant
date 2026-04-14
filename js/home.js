// Home page — Typewriter + Input Bar + Inline Scan
(function() {
  const root = document.getElementById('home-root');
  const fullText = 'DAP Assistant';
  let displayed = '', typingDone = false, showCursor = true;
  let inputVal = '', attachedFile = null;
  let scanning = false, scanStage = 0, scanProgress = 0, scanDone = false;

  const SCAN_STAGES = [
    'Extracting keyframes...','Generating perceptual hash...','Running CNN feature extraction...',
    'Audio fingerprint analysis...','Comparing against database...','Gemini AI content analysis...',
    'Computing similarity score...','Generating report...',
  ];

  function render() {
    const canSubmit = (inputVal.trim().length > 0 || attachedFile) && !scanning;
    root.innerHTML = `
      <div id="home-container" style="min-height:100vh;background:#0a0a0a;display:flex;flex-direction:column;align-items:center;justify-content:${scanDone?'flex-start':'center'};padding-top:${scanDone?'60px':'0'};font-family:'Inter',-apple-system,BlinkMacSystemFont,sans-serif;position:relative;transition:all 0.5s ease;">
        
        <h1 style="font-size:${scanDone?'1.8rem':'clamp(2.5rem, 6vw, 3.8rem)'};font-weight:700;color:#e5e5e5;letter-spacing:-0.03em;margin-bottom:${scanDone?'6px':'10px'};font-family:'Space Grotesk','Inter',sans-serif;text-align:center;transition:all 0.5s ease;min-height:1.2em;">
          ${displayed}${!scanDone ? `<span style="display:inline-block;width:3px;height:0.85em;background:#e5e5e5;margin-left:4px;vertical-align:text-bottom;opacity:${showCursor?1:0};transition:opacity 0.1s;"></span>` : ''}
        </h1>

        ${!scanDone ? `<p style="font-size:1rem;color:#6b7280;margin-bottom:48px;font-weight:400;opacity:${typingDone?1:0};transform:translateY(${typingDone?'0':'8px'});transition:all 0.6s ease;">Digital Asset Protection</p>` : ''}

        ${!scanning && !scanDone ? `
        <form id="scan-form" style="width:100%;max-width:620px;padding:0 20px;opacity:${typingDone?1:0};transform:translateY(${typingDone?'0':'16px'});transition:all 0.7s ease 0.15s;">
          ${attachedFile ? `
          <div style="display:flex;align-items:center;gap:10px;background:#1a1a1a;border:1px solid #2a2a2a;border-radius:14px;padding:10px 14px;margin-bottom:10px;">
            <div style="width:36px;height:36px;border-radius:10px;background:#242424;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
            </div>
            <div style="flex:1;min-width:0;">
              <p style="font-size:0.85rem;color:#e5e5e5;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${attachedFile.name}</p>
              <p style="font-size:0.72rem;color:#6b7280;">${(attachedFile.size/1024/1024).toFixed(2)} MB</p>
            </div>
            <button type="button" id="remove-file-btn" style="width:28px;height:28px;border-radius:8px;background:transparent;border:none;color:#6b7280;cursor:pointer;display:flex;align-items:center;justify-content:center;">✕</button>
          </div>` : ''}
          <div style="display:flex;align-items:center;gap:8px;background:#1a1a1a;border:1px solid #2a2a2a;border-radius:28px;padding:6px 6px 6px 8px;transition:border-color 0.2s;">
            <button type="button" id="attach-btn" title="Upload from PC" style="width:36px;height:36px;border-radius:50%;background:transparent;border:none;color:#6b7280;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
            </button>
            <input type="file" id="file-input" accept="video/*,image/*" style="display:none">
            <input type="text" id="url-input" placeholder="Paste a URL or describe the content..." value="${inputVal}" style="flex:1;background:transparent;border:none;color:#e5e5e5;font-size:0.95rem;outline:none;font-family:inherit;padding:10px 4px;">
            <button type="submit" id="submit-btn" ${!canSubmit?'disabled':''} style="width:40px;height:40px;border-radius:50%;background:${canSubmit?'#e5e5e5':'#2a2a2a'};border:none;display:flex;align-items:center;justify-content:center;color:${canSubmit?'#0a0a0a':'#6b7280'};cursor:${canSubmit?'pointer':'default'};transition:all 0.2s;flex-shrink:0;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
            </button>
          </div>
          <p style="text-align:center;margin-top:14px;font-size:0.75rem;color:#3f3f3f;">Drag & drop a file, attach from your PC, or paste a video URL to start scanning</p>
        </form>` : ''}

        ${scanning ? `
        <div style="width:100%;max-width:520px;padding:0 20px;text-align:center;">
          <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:20px;">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" style="animation:spin 1s linear infinite;"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
            <span style="font-size:0.95rem;font-weight:600;color:#e5e5e5;">Analyzing content...</span>
          </div>
          <p style="font-size:0.85rem;color:#6b7280;margin-bottom:16px;">${SCAN_STAGES[scanStage]}</p>
          <div style="height:4px;border-radius:4px;background:#1a1a1a;overflow:hidden;margin-bottom:8px;">
            <div style="height:100%;border-radius:4px;background:linear-gradient(90deg,#3b82f6,#06b6d4);width:${Math.min(scanProgress,100)}%;transition:width 0.3s ease;box-shadow:0 0 12px rgba(59,130,246,0.4);"></div>
          </div>
          <p style="font-size:0.75rem;color:#4b5563;font-family:monospace;">${Math.min(Math.round(scanProgress),100)}%</p>
          <div style="margin-top:20px;background:#111;border-radius:12px;padding:14px 16px;border:1px solid #1a1a1a;text-align:left;">
            <p style="font-size:0.78rem;color:#6b7280;margin-bottom:4px;">Scanning:</p>
            <p style="font-size:0.88rem;color:#e5e5e5;font-weight:500;word-break:break-all;">${inputVal || (attachedFile ? attachedFile.name : 'Content')}</p>
          </div>
        </div>` : ''}

        ${scanDone ? `
        <div id="results" style="width:100%;max-width:620px;padding:0 20px 60px;margin-top:24px;">
          <div style="background:#111;border-radius:16px;border:1px solid #1f1f1f;padding:32px;text-align:center;margin-bottom:16px;">
            <div style="position:relative;width:120px;height:120px;margin:0 auto 16px;">
              <svg width="120" height="120" viewBox="0 0 120 120" style="transform:rotate(-90deg);">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#1a1a1a" stroke-width="8"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="#ef4444" stroke-width="8" stroke-linecap="round" stroke-dasharray="${94.7*3.14} 314" style="transition:stroke-dasharray 1.5s ease;"/>
              </svg>
              <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;">
                <span style="font-size:2rem;font-weight:700;color:#ef4444;font-family:'Space Grotesk',sans-serif;">94.7%</span>
                <span style="font-size:0.65rem;color:#6b7280;text-transform:uppercase;letter-spacing:0.05em;">Match</span>
              </div>
            </div>
            <div style="display:inline-flex;align-items:center;gap:8px;padding:8px 18px;border-radius:999px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.15);">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
              <span style="font-size:0.9rem;font-weight:700;color:#ef4444;">Unauthorized Content Detected</span>
            </div>
          </div>

          <div style="background:#111;border-radius:16px;border:1px solid #1f1f1f;padding:20px;margin-bottom:16px;">
            <h3 style="font-size:0.9rem;font-weight:600;color:#e5e5e5;margin-bottom:10px;display:flex;align-items:center;gap:8px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>
              Gemini AI Analysis
            </h3>
            <p style="font-size:0.85rem;color:#9ca3af;line-height:1.7;">
              This content is a <strong style="color:#e5e5e5;">modified version</strong> of registered sports media. The official watermarks have been removed, aspect ratio changed from 16:9 to 4:3, and re-encoded at lower quality. Despite modifications, <strong style="color:#e5e5e5;">94.7% visual similarity</strong> confirmed via perceptual hashing, CNN features, and audio fingerprinting.
            </p>
          </div>

          <div style="background:#111;border-radius:16px;border:1px solid #1f1f1f;padding:20px;margin-bottom:16px;">
            <h3 style="font-size:0.9rem;font-weight:600;color:#e5e5e5;margin-bottom:12px;">Detected Modifications</h3>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              ${['Cropped','Filtered','Watermark Removed','Re-encoded','Re-edited'].map(m => `
              <div style="display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:10px;background:#1a1a1a;">
                <span style="width:6px;height:6px;border-radius:50%;background:#f59e0b;flex-shrink:0;"></span>
                <span style="font-size:0.82rem;color:#d1d5db;">${m}</span>
              </div>`).join('')}
            </div>
          </div>

          <div style="background:#111;border-radius:16px;border:1px solid #1f1f1f;padding:20px;margin-bottom:20px;">
            <h3 style="font-size:0.9rem;font-weight:600;color:#e5e5e5;margin-bottom:12px;">Detection Confidence</h3>
            ${[{name:'Perceptual Hash',score:97},{name:'CNN Features',score:93},{name:'Audio Fingerprint',score:91},{name:'Logo Detection',score:88}].map((m,i) => `
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
              <span style="font-size:0.78rem;color:#9ca3af;width:120px;flex-shrink:0;">${m.name}</span>
              <div style="flex:1;height:4px;border-radius:4px;background:#1a1a1a;overflow:hidden;">
                <div style="height:100%;border-radius:4px;background:linear-gradient(90deg,#10b981,#06b6d4);width:${m.score}%;transition:width 1s ease ${i*0.15}s;"></div>
              </div>
              <span style="font-size:0.78rem;font-weight:700;color:#34d399;font-family:monospace;width:32px;text-align:right;">${m.score}%</span>
            </div>`).join('')}
          </div>

          <div style="display:flex;gap:10px;justify-content:center;">
            <a href="takedowns.html" style="padding:12px 24px;border-radius:12px;background:linear-gradient(135deg,#dc2626,#f59e0b);color:white;border:none;font-size:0.9rem;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:8px;text-decoration:none;">
              ⚠ Initiate Takedown
            </a>
            <a href="overview.html" style="padding:12px 24px;border-radius:12px;background:#1a1a1a;color:#9ca3af;border:1px solid #2a2a2a;font-size:0.9rem;font-weight:500;cursor:pointer;display:flex;align-items:center;gap:8px;text-decoration:none;">
              ↗ Go to Dashboard
            </a>
          </div>
          <p id="scan-again" style="text-align:center;margin-top:20px;font-size:0.8rem;color:#3b82f6;cursor:pointer;font-weight:500;">← Scan another content</p>
        </div>` : ''}

        ${!scanning && !scanDone ? `<p style="position:fixed;bottom:24px;font-size:0.75rem;color:#3f3f3f;text-align:center;opacity:${typingDone?1:0};transition:opacity 0.8s ease 0.3s;">Powered by Google Gemini AI</p>` : ''}
      </div>
    `;
    bindEvents();
  }

  function bindEvents() {
    const form = document.getElementById('scan-form');
    if (form) form.onsubmit = (e) => { e.preventDefault(); startScan(); };
    
    const urlInput = document.getElementById('url-input');
    if (urlInput) { urlInput.oninput = (e) => { inputVal = e.target.value; render(); }; if(typingDone) urlInput.focus(); }
    
    const attachBtn = document.getElementById('attach-btn');
    const fileInput = document.getElementById('file-input');
    if (attachBtn) attachBtn.onclick = () => fileInput.click();
    if (fileInput) fileInput.onchange = (e) => { attachedFile = e.target.files[0]; render(); };
    
    const removeBtn = document.getElementById('remove-file-btn');
    if (removeBtn) removeBtn.onclick = () => { attachedFile = null; render(); };
    
    const scanAgain = document.getElementById('scan-again');
    if (scanAgain) scanAgain.onclick = () => { scanDone = false; inputVal = ''; attachedFile = null; render(); };

    // Drag & drop
    const container = document.getElementById('home-container');
    if (container) {
      container.ondragover = (e) => { e.preventDefault(); };
      container.ondrop = (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if(f) { attachedFile = f; render(); } };
    }
  }

  function startScan() {
    if (!inputVal.trim() && !attachedFile) return;
    scanning = true; scanStage = 0; scanProgress = 0; scanDone = false;
    render();
    const iv = setInterval(() => {
      scanProgress += Math.random() * 4 + 1.5;
      scanStage = Math.min(Math.floor((scanProgress/100)*SCAN_STAGES.length), SCAN_STAGES.length-1);
      if (scanProgress >= 100) { scanProgress = 100; clearInterval(iv); setTimeout(() => { scanning = false; scanDone = true; render(); }, 600); }
      render();
    }, 250);
  }

  // Typewriter animation
  let i = 0;
  const typeInterval = setInterval(() => {
    i++; displayed = fullText.slice(0, i); render();
    if (i >= fullText.length) { clearInterval(typeInterval); setTimeout(() => { typingDone = true; render(); }, 400); }
  }, 100);

  // Cursor blink
  setInterval(() => { showCursor = !showCursor; if (!scanning && !scanDone) render(); }, 530);

  render();
})();
