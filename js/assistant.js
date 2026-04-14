// AI Assistant chat page
document.addEventListener('DOMContentLoaded', () => {
  injectLayout('assistant.html');

  const messages = [
    { role: 'assistant', content: '👋 Hello! I\'m your <strong>DAP AI Assistant</strong>, powered by Google\'s Gemini. I can help you with:\n\n• 🔍 <strong>Analyzing content</strong> — Upload or describe content to check for violations\n• 📊 <strong>Insight queries</strong> — "What are our most pirated assets?"\n• 📝 <strong>Draft takedowns</strong> — "Generate a DMCA notice for violation DAP-XK92M4TQ"\n• 💡 <strong>Strategy</strong> — "How can we reduce piracy on Telegram?"\n• 🛡️ <strong>Protection advice</strong> — "What fingerprinting methods should we use for live streams?"\n\nHow can I help you today?', timestamp: new Date().toISOString() }
  ];
  let loading = false;

  const sampleQueries = [
    "What are our most pirated assets this month?",
    "Generate a DMCA takedown for the latest YouTube violation",
    "Show me violation trends for Football content",
    "How effective are our takedowns on Twitter/X?",
    "Suggest better protection strategies for live events",
  ];

  const responses = {
    pirated: '📊 Based on the last 30 days of monitoring, here are your <strong>most pirated assets</strong>:\n\n| Rank | Asset | Violations | Platform |\n|------|-------|-----------|----------|\n| 1 | Champions League Final 2026 | 47 | YouTube, Telegram |\n| 2 | NBA Finals Game 7 | 38 | Twitter/X, TikTok |\n| 3 | IPL 2026 Final — CSK vs MI | 31 | Instagram, Telegram |\n\n⚠️ <strong>Key Insight:</strong> Champions League content saw a <strong>156% increase</strong> in piracy. I recommend enabling <strong>real-time monitoring</strong> before major events.',
    dmca: '📝 Here\'s a generated <strong>DMCA Takedown Notice</strong>:\n\n<strong>DMCA TAKEDOWN NOTICE</strong>\n\nDate: ' + new Date().toLocaleDateString() + '\nTo: YouTube Copyright Team\n\n<strong>Copyright Owner:</strong> [Organization Name]\n<strong>Infringing URL:</strong> https://youtube.com/watch?v=abc123xyz\n<strong>Original Content:</strong> Champions League Final 2026 (ID: DAP-XK92M4TQ)\n<strong>Confidence:</strong> 97.3% perceptual hash match\n\n✅ Ready to submit? Click "Send Takedown" to auto-file this.',
    trend: '📈 <strong>Violation Trends for Football Content</strong> (Last 90 Days):\n\n• <strong>Total Violations:</strong> 456 (↑23%)\n• <strong>Most Affected:</strong> Champions League, Premier League, La Liga\n• <strong>Peak Time:</strong> 1-3 hours after match end\n• <strong>Platforms:</strong> YouTube (38%), Telegram (22%), Twitter/X (18%)\n\n<strong>Recommendation:</strong> Pre-position monitoring alerts 30 minutes before match kickoff.',
    effective: '📊 <strong>Takedown Effectiveness — Twitter/X:</strong>\n\n• <strong>Success Rate:</strong> 87.3%\n• <strong>Avg Response Time:</strong> 8.5 hours\n• <strong>Total Submitted:</strong> 312 takedowns\n• <strong>Accepted:</strong> 272 | <strong>Rejected:</strong> 28 | <strong>Pending:</strong> 12\n\n<strong>Suggestions:</strong>\n- Include side-by-side comparison screenshots\n- Add audio fingerprint data\n- Escalate rejected cases within 48 hours',
    strategy: '🛡️ <strong>Protection Strategies for Live Events:</strong>\n\n<strong>Before:</strong>\n1. ✅ Pre-register all content formats\n2. ✅ Enable invisible watermarking\n3. ✅ Activate priority scanning 1hr before kickoff\n\n<strong>During:</strong>\n1. 🔴 Real-time stream monitoring on YouTube & Twitch\n2. 🔴 Monitor Telegram piracy groups\n3. 🔴 Auto-takedown for streams with >100 viewers\n\n<strong>After (0-4 hours):</strong>\n1. 🟡 Maximum scan frequency\n2. 🟡 Auto-takedown for >90% match confidence\n3. 🟡 Flag highlight reels for human review',
  };

  function simulateResponse(query) {
    const q = query.toLowerCase();
    if (q.includes('pirat')) return responses.pirated;
    if (q.includes('dmca') || (q.includes('takedown') && q.includes('generate'))) return responses.dmca;
    if (q.includes('trend') || q.includes('football')) return responses.trend;
    if (q.includes('effective') || q.includes('twitter')) return responses.effective;
    if (q.includes('strateg') || q.includes('protect') || q.includes('live')) return responses.strategy;
    return 'I\'ve analyzed your query: "' + query + '"\n\nBased on current data:\n• <strong>247 protected assets</strong> across <strong>12 platforms</strong>\n• <strong>23 new violations</strong> in last 24 hours\n• Takedown success rate: <strong>94.2%</strong>\n• Avg detection time: <strong>4.2 minutes</strong>\n\nCould you be more specific? I can help with content analysis, violation reports, takedown drafts, or protection strategies.';
  }

  function renderChat() {
    const page = document.getElementById('page-content');
    page.innerHTML = `
      <div style="display:flex;flex-direction:column;height:calc(100vh - var(--header-height) - 56px);">
        <div class="page-header" style="margin-bottom:12px;">
          <h2 style="display:flex;align-items:center;gap:10px;">AI Assistant <span class="badge accent" style="font-size:0.68rem;"><i data-lucide="sparkles" style="width:11px;height:11px;"></i> Powered by Gemini</span></h2>
        </div>

        <div id="chat-area" style="flex:1;overflow-y:auto;padding:0 0 16px;display:flex;flex-direction:column;gap:16px;">
          ${messages.map((msg, i) => `
          <div class="animate-fade-in-up" style="display:flex;gap:12px;flex-direction:${msg.role==='user'?'row-reverse':'row'};max-width:85%;align-self:${msg.role==='user'?'flex-end':'flex-start'};">
            <div style="width:32px;height:32px;border-radius:var(--radius-full);background:${msg.role==='user'?'var(--gradient-primary)':'var(--gradient-accent)'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <i data-lucide="${msg.role==='user'?'user':'bot'}" style="width:16px;height:16px;color:white;"></i>
            </div>
            <div style="background:${msg.role==='user'?'rgba(27,116,245,0.12)':'var(--bg-700)'};border:1px solid ${msg.role==='user'?'rgba(27,116,245,0.2)':'var(--border-subtle)'};border-radius:var(--radius-lg);padding:14px 18px;font-size:0.88rem;line-height:1.7;">
              ${msg.content.split('\n').map(line => {
                if (line.startsWith('|')) return `<div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-secondary);">${line}</div>`;
                return `<div>${line}</div>`;
              }).join('')}
              ${msg.role==='assistant' && i > 0 ? `
              <div style="display:flex;gap:4px;margin-top:10px;padding-top:8px;border-top:1px solid var(--border-subtle);">
                <button class="btn btn-ghost btn-sm" style="font-size:0.72rem;"><i data-lucide="copy" style="width:12px;height:12px;"></i> Copy</button>
                <button class="btn btn-ghost btn-sm" style="font-size:0.72rem;"><i data-lucide="thumbs-up" style="width:12px;height:12px;"></i> Helpful</button>
              </div>` : ''}
            </div>
          </div>`).join('')}

          ${loading ? `
          <div class="animate-fade-in" style="display:flex;gap:12px;max-width:85%;">
            <div style="width:32px;height:32px;border-radius:var(--radius-full);background:var(--gradient-accent);display:flex;align-items:center;justify-content:center;"><i data-lucide="bot" style="width:16px;height:16px;color:white;"></i></div>
            <div style="background:var(--bg-700);border:1px solid var(--border-subtle);border-radius:var(--radius-lg);padding:14px 18px;">
              <div style="display:flex;gap:6px;align-items:center;">
                <div style="width:6px;height:6px;border-radius:50%;background:var(--accent-400);animation:pulse 1s infinite;"></div>
                <div style="width:6px;height:6px;border-radius:50%;background:var(--accent-400);animation:pulse 1s infinite 0.2s;"></div>
                <div style="width:6px;height:6px;border-radius:50%;background:var(--accent-400);animation:pulse 1s infinite 0.4s;"></div>
                <span style="font-size:0.78rem;color:var(--text-tertiary);margin-left:8px;">Thinking with Gemini...</span>
              </div>
            </div>
          </div>` : ''}
        </div>

        ${messages.length <= 1 ? `
        <div style="display:flex;gap:8px;flex-wrap:wrap;padding:8px 0;">
          ${sampleQueries.map(q => `<button class="filter-chip sample-query" style="font-size:0.75rem;">${q}</button>`).join('')}
        </div>` : ''}

        <div style="display:flex;gap:10px;padding:12px 0 0;border-top:1px solid var(--border-subtle);">
          <div style="flex:1;position:relative;">
            <textarea id="chat-input" class="form-input form-textarea" placeholder="Ask about your digital assets, violations, or request actions..." style="min-height:48px;max-height:120px;padding-right:48px;resize:none;" rows="1"></textarea>
          </div>
          <button class="btn btn-primary" id="send-btn" style="align-self:flex-end;height:48px;"><i data-lucide="send" style="width:16px;height:16px;"></i></button>
        </div>
      </div>
    `;

    lucide.createIcons();

    // Scroll to bottom
    const chatArea = document.getElementById('chat-area');
    chatArea.scrollTop = chatArea.scrollHeight;

    // Events
    const input = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');

    function sendMessage() {
      const text = input.value.trim();
      if (!text || loading) return;
      messages.push({ role: 'user', content: text, timestamp: new Date().toISOString() });
      loading = true;
      renderChat();
      input.value = '';

      setTimeout(() => {
        messages.push({ role: 'assistant', content: simulateResponse(text), timestamp: new Date().toISOString() });
        loading = false;
        renderChat();
      }, 1500 + Math.random() * 1000);
    }

    sendBtn.onclick = sendMessage;
    input.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } };

    document.querySelectorAll('.sample-query').forEach(btn => {
      btn.onclick = () => { input.value = btn.textContent; input.focus(); };
    });
  }

  renderChat();
});
