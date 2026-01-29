function renderSidebar(activePage) {
  const sidebarContainer = document.getElementById('sidebar-container');
  if (!sidebarContainer) return;

  const sidebarHTML = `
    <div id="sidebar" class="w-64 bg-custom-gradient dark:bg-slate-900/95 backdrop-blur-lg text-white min-h-screen p-6 fixed top-0 left-0 transform -translate-x-full lg:translate-x-0 transition-all duration-300 z-50 shadow-2xl border-r border-white/10">
      <div class="flex items-center gap-3 mb-8 animate-slide-right">
        <a href="index.html" class="block"><img src="oCTUPI lOGOS.png" class="w-40 hover:scale-105 transition-transform duration-300" alt="Logo"></a>
      </div>
      <nav>
        <ul class="space-y-3">
          <li>
            <a href="index.html" class="flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-300 hover:shadow-md ${activePage === 'dashboard' ? 'bg-white/10 border border-white/10 shadow-lg backdrop-blur-sm transform translate-x-2' : 'hover:bg-white/10 hover:translate-x-1'}">
              <span>📊</span> <span class="font-medium">Dashboard</span>
            </a>
          </li>
          <li>
            <a href="tasks.html" class="flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-300 hover:shadow-md ${activePage === 'tasks' ? 'bg-white/10 border border-white/10 shadow-lg backdrop-blur-sm transform translate-x-2' : 'hover:bg-white/10 hover:translate-x-1'}">
              <span>📋</span> <span class="font-medium">Assignments</span>
            </a>
          </li>
          <li>
            <a href="employees.html" class="flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-300 hover:shadow-md ${activePage === 'employees' ? 'bg-white/10 border border-white/10 shadow-lg backdrop-blur-sm transform translate-x-2' : 'hover:bg-white/10 hover:translate-x-1'}">
              <span>👥</span> <span class="font-medium">Employees</span>
            </a>
          </li>
          <li>
            <a href="snapshot.html" class="flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-300 hover:shadow-md ${activePage === 'snapshot' ? 'bg-white/10 border border-white/10 shadow-lg backdrop-blur-sm transform translate-x-2' : 'hover:bg-white/10 hover:translate-x-1'}">
              <span>📸</span> <span class="font-medium">Snapshots</span>
            </a>
          </li>
          <li>
            <a href="report.html" class="flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-300 hover:shadow-md ${activePage === 'reports' ? 'bg-white/10 border border-white/10 shadow-lg backdrop-blur-sm transform translate-x-2' : 'hover:bg-white/10 hover:translate-x-1'}">
              <span>📑</span> <span class="font-medium">Reports</span>
            </a>
          </li>
          <li>
            <a href="profile.html" class="flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-300 hover:shadow-md ${activePage === 'profile' ? 'bg-white/10 border border-white/10 shadow-lg backdrop-blur-sm transform translate-x-2' : 'hover:bg-white/10 hover:translate-x-1'}">
              <span>👤</span> <span class="font-medium">Profile</span>
            </a>
          </li>
        </ul>
      </nav>
      
      <!-- Bottom helper -->
      <div class="absolute bottom-6 left-6 right-6">
          <div class="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl p-4 border border-white/10 backdrop-blur-sm text-center">
             <p class="text-xs text-blue-100">Need help?</p>
             <p class="text-xs text-white/70 mt-1">Contact Support</p>
          </div>
      </div>
    </div>
  `;

  sidebarContainer.innerHTML = sidebarHTML;

  // Re-attach sidebar logic if needed (though the toggle button is usually outside)
  // We might need to expose the sidebar element for the toggle button to find it
}

// Helper to initialize mobile menu toggle since the sidebar is now dynamic
function initMobileMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const sidebar = document.getElementById('sidebar');

  // Safety check if elements exist
  if (menuBtn && sidebar) {
    // Remove old listeners to avoid duplicates if re-run
    const newMenuBtn = menuBtn.cloneNode(true);
    menuBtn.parentNode.replaceChild(newMenuBtn, menuBtn);

    newMenuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('-translate-x-full');
    });

    document.addEventListener('click', (e) => {
      if (!sidebar.contains(e.target) && !newMenuBtn.contains(e.target)) {
        sidebar.classList.add('-translate-x-full');
      }
    });
  }
}
