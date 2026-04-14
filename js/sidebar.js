// Shared Sidebar + Header injection for all pages
function injectLayout(activePagePath) {
  const navItems = [
    { label: 'Home', path: 'index.html', icon: 'layout-dashboard' },
    { label: 'Overview', path: 'overview.html', icon: 'bar-chart-3' },
    { label: 'Content Library', path: 'library.html', icon: 'library' },
    { label: 'Takedown Manager', path: 'takedowns.html', icon: 'file-text' },
    { label: 'Propagation Map', path: 'propagation.html', icon: 'globe' },
    { label: 'AI Assistant', path: 'assistant.html', icon: 'bot' },
  ];

  const pageTitles = {
    'overview.html': { title: 'Dashboard', subtitle: 'Overview & Monitoring' },
    'library.html': { title: 'Content Library', subtitle: 'Manage Protected Assets' },
    'takedowns.html': { title: 'Takedown Manager', subtitle: 'Enforcement Actions' },
    'propagation.html': { title: 'Propagation Map', subtitle: 'Global Content Tracking' },
    'assistant.html': { title: 'AI Assistant', subtitle: 'Powered by Gemini' },
    'settings.html': { title: 'Settings', subtitle: 'Configuration' },
  };

  const page = pageTitles[activePagePath] || { title: 'DAP Assistant', subtitle: '' };

  // Build sidebar
  const sidebar = document.createElement('aside');
  sidebar.className = 'sidebar';
  sidebar.id = 'sidebar';
  sidebar.innerHTML = `
    <div class="sidebar-logo">
      <img src="logo.png" alt="DAP Assistant Logo" onerror="this.style.display='none'">
      <div class="sidebar-logo-text">
        <h1>DAP Assistant</h1>
        <span>Digital Asset Protection</span>
      </div>
    </div>
    <nav class="sidebar-nav">
      <div class="sidebar-section-label">Main</div>
      ${navItems.map(item => `
        <a href="${item.path}" class="sidebar-link ${item.path === activePagePath ? 'active' : ''}">
          <i data-lucide="${item.icon}"></i>
          <span>${item.label}</span>
        </a>
      `).join('')}
      <div class="sidebar-section-label">System</div>
      <a href="settings.html" class="sidebar-link ${activePagePath === 'settings.html' ? 'active' : ''}">
        <i data-lucide="settings"></i>
        <span>Settings</span>
      </a>
    </nav>
    <div class="sidebar-footer">
      <div class="sidebar-user">
        <div class="sidebar-avatar">AD</div>
        <div class="sidebar-user-info">
          <div class="sidebar-user-name">Admin User</div>
          <div class="sidebar-user-role">Organization Admin</div>
        </div>
      </div>
    </div>
  `;

  // Build header
  const header = document.createElement('header');
  header.className = 'header';
  header.id = 'header';
  header.innerHTML = `
    <div class="header-left">
      <div>
        <h2 class="header-title">${page.title}</h2>
        <p class="header-subtitle">${page.subtitle}</p>
      </div>
    </div>
    <div class="header-right">
      <div class="header-status">
        <span class="status-pulse"></span>
        <i data-lucide="zap"></i>
        Monitoring Active
      </div>
      <div class="header-search">
        <i data-lucide="search"></i>
        <input type="text" placeholder="Search assets, violations..." id="global-search">
      </div>
      <button class="header-icon-btn" id="notifications-btn" title="Notifications">
        <i data-lucide="bell"></i>
        <span class="notification-dot"></span>
      </button>
      <button class="header-icon-btn" id="theme-toggle" title="Toggle theme">
        <i data-lucide="moon"></i>
      </button>
    </div>
  `;

  // Insert into DOM
  const appLayout = document.querySelector('.app-layout');
  if (appLayout) {
    appLayout.prepend(header);
    appLayout.prepend(sidebar);
  }

  // Initialize Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }
}
