/* ==========================================
   TAPIFY ADMIN PANEL - Main JavaScript
   ========================================== */

// ===== SIDEBAR TOGGLE =====
function toggleSidebar() {
    const body = document.body;
    const overlay = document.getElementById('sidebarOverlay');

    if (window.innerWidth <= 991) {
        // Mobile: toggle sidebar-open class
        body.classList.toggle('sidebar-open');
        if (overlay) overlay.classList.toggle('show');
    } else {
        // Desktop: toggle sidebar-collapsed class
        body.classList.toggle('sidebar-collapsed');
    }
}

// ===== DROPDOWN TOGGLE =====
function toggleDropdown(id) {
    // Close all other dropdowns first
    document.querySelectorAll('.dropdown-menu').forEach(menu => {
        if (menu.id !== id) menu.classList.remove('show');
    });

    const dropdown = document.getElementById(id);
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

// Close dropdowns when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-dropdown')) {
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            menu.classList.remove('show');
        });
    }
});

// ===== THEME TOGGLE (Dark Mode) =====
function toggleTheme() {
    const body = document.body;
    const themeIcon = document.getElementById('themeIcon');

    body.classList.toggle('dark-theme');

    if (body.classList.contains('dark-theme')) {
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
        localStorage.setItem('tapify_theme', 'dark');
    } else {
        if (themeIcon) {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
        localStorage.setItem('tapify_theme', 'light');
    }

    // Update chart colors if exists
    if (window.analyticsChartInstance) {
        updateChartTheme();
    }
}

// Apply saved theme on load
function applySavedTheme() {
    const savedTheme = localStorage.getItem('tapify_theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        const themeIcon = document.getElementById('themeIcon');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }
}

// ===== ANALYTICS CHART =====
function initAnalyticsChart() {
    const ctx = document.getElementById('analyticsChart');
    if (!ctx) return;

    // Generate dummy data for last 8 days
    const dates = [];
    const today = new Date();
    for (let i = 7; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        dates.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    }

    // Sample visitor data (you can replace with real data later)
    const vCardVisitors = [12, 19, 15, 25, 22, 30, 28, 35];
    const storeVisitors = [5, 8, 6, 10, 12, 9, 15, 18];

    window.analyticsChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: dates,
            datasets: [
                {
                    label: 'vCard Visitors',
                    data: vCardVisitors,
                    borderColor: '#8338ec',
                    backgroundColor: 'rgba(131, 56, 236, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#8338ec',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                },
                {
                    label: 'WhatsApp Store Visitors',
                    data: storeVisitors,
                    borderColor: '#25D366',
                    backgroundColor: 'rgba(37, 211, 102, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#25D366',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(26, 32, 53, 0.95)',
                    titleColor: '#FFD700',
                    bodyColor: '#fff',
                    borderColor: '#8338ec',
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 10,
                    displayColors: true,
                    boxPadding: 5
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#6c757d',
                        font: { size: 11, family: 'Poppins' }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0,0,0,0.05)',
                        borderDash: [5, 5]
                    },
                    ticks: {
                        color: '#6c757d',
                        font: { size: 11, family: 'Poppins' }
                    }
                }
            }
        }
    });
}

function updateChartTheme() {
    if (!window.analyticsChartInstance) return;

    const isDark = document.body.classList.contains('dark-theme');
    const textColor = isDark ? '#a8b3cf' : '#6c757d';
    const gridColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';

    window.analyticsChartInstance.options.scales.x.ticks.color = textColor;
    window.analyticsChartInstance.options.scales.y.ticks.color = textColor;
    window.analyticsChartInstance.options.scales.y.grid.color = gridColor;
    window.analyticsChartInstance.update();
}

// ===== PROFILE ACTIONS =====
function changePassword() {
    alert('Change Password feature will be available in next update.\n\nDemo: This will open a modal in production version.');
}

function changeLanguage() {
    alert('Language feature: Currently set to English.\nFull multi-language support coming soon!');
}

// ===== SIDEBAR SEARCH FILTER =====
function setupSidebarSearch() {
    const searchInput = document.getElementById('sidebarSearch');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const navItems = document.querySelectorAll('.sidebar-nav .nav-item');

        navItems.forEach(item => {
            const text = item.querySelector('span').textContent.toLowerCase();
            if (query === '' || text.includes(query)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    });
}

// ===== AUTHENTICATION CHECK =====
function checkAuth() {
    const userStr = localStorage.getItem('tapify_user') || sessionStorage.getItem('tapify_user');
    const path = window.location.pathname;
    const isLoginPage = path === '/login' || path === '/login.html' || path.endsWith('/login');
    const isAdminPath = path.includes('/admin/');
    const isUserPath = path.includes('/dashboard/');

    if (!userStr) {
        if (!isLoginPage && (isAdminPath || isUserPath)) {
            // Not logged in, redirect to login
            const reviewLink = /^\/dashboard\/google-business(?:\.html)?$/.test(path)
                && new URLSearchParams(window.location.search).get('tab') === 'reviews';
            window.location.href = reviewLink ? '/login?next=google-reviews' : '/login';
        }
        return;
    }

    try {
        const user = JSON.parse(userStr);
        const role = user.role;

        // Admin pages: full admins get everything; "staff" card-editors get ONLY
        // the vCard management pages plus the website builder (staff may create,
        // edit and publish sites); everyone else is bounced.
        if (isAdminPath && role !== 'admin') {
            const seg = path.split('/').pop().replace('.html', '');
            const staffPages = ['vcards', 'vcards-edit', 'vcards-create', 'dynamic-qr', 'review-funnel', 'users', 'website-builder'];
            if (role === 'staff' && staffPages.includes(seg)) {
                applyStaffRestrictions(); // hide admin-only nav + delete controls
            } else {
                window.location.href = (role === 'staff') ? '/admin/vcards' : '/dashboard/dashboard';
                return;
            }
        }

        // User dashboard pages
        if (isUserPath) {
            if (!role) { window.location.href = '/login'; return; }
            // Staff belong in the vCards manager, not the single-card user dashboard
            if (role === 'staff') { window.location.href = '/admin/vcards'; return; }
        }
    } catch (e) {
        console.error('Auth check error', e);
    }
}

// Card-editor "staff" accounts: hide admin-only navigation and all card-delete controls.
function applyStaffRestrictions() {
    if (!document.getElementById('staff-restrict-css')) {
        const style = document.createElement('style');
        style.id = 'staff-restrict-css';
        // Hides delete buttons even on dynamically-rendered rows (vCards + QRs).
        style.textContent = '.btn-delete,.bulk-danger,[title="Delete"],[onclick^="deleteQr"]{display:none !important;}';
        document.head.appendChild(style);
    }
    const hideNav = () => {
        document.querySelectorAll('.sidebar-nav .nav-item').forEach(a => {
            const href = (a.getAttribute('href') || '').toLowerCase();
            // Staff may create, edit and publish websites — api/sites/create.php,
            // save-draft.php and publish.php all accept isStaffOrAdmin(). Deletes
            // stay admin-only and are hidden inside the builder by can_delete from
            // list.php, so exposing this nav item does not widen what they can do.
            const allowed = href.includes('vcards')
                || href.includes('dynamic-qr')
                || href.includes('review-funnel')
                || href.includes('users')
                || href.includes('website-builder');
            if (!allowed) a.style.display = 'none';
        });
        const footer = document.querySelector('.sidebar-footer');
        if (footer) footer.style.display = 'none';
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', hideNav);
    } else {
        hideNav();
    }
}

// ===== FEATURE-GATED NAV =====
function crmRequestTimeout(ms) {
    if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') return AbortSignal.timeout(ms);
    if (typeof AbortController === 'undefined') return undefined;
    const controller = new AbortController();
    setTimeout(() => controller.abort(), ms);
    return controller.signal;
}

// Nav items marked data-feature="x" start hidden (inline style="display:none") and are
// only revealed once /api/sites/features.php confirms the user actually uses that
// feature (e.g. "Feedback" only for users who added a Feedback section to a site).
async function applyFeatureNav() {
    const items = document.querySelectorAll('.sidebar-nav [data-feature]');
    if (!items.length) return;
    const apply = (features) => {
        items.forEach(a => {
            const key = a.getAttribute('data-feature');
            a.style.display = features[key] ? '' : 'none';
        });
    };
    let accountKey = null;
    try {
        const user = JSON.parse(localStorage.getItem('tapify_user') || sessionStorage.getItem('tapify_user') || 'null');
        if (user && user.id != null) accountKey = String(user.id) + ':' + user.role;
        const cached = JSON.parse(sessionStorage.getItem('tapify_features') || 'null');
        if (accountKey && cached && cached.accountKey === accountKey) {
            apply(cached.features);
            // Returning from the builder may follow a publish or draft edit.
            const fromBuilder = document.referrer && new URL(document.referrer).pathname.includes('website-builder');
            if (!fromBuilder && Date.now() - cached.checkedAt < 30000) return;
        }
    } catch (e) {}
    try {
        const res = await fetch('https://app.tapify.co.in/api/sites/features.php', { credentials: 'include', signal: crmRequestTimeout(15000) });
        const json = await res.json();
        if (!res.ok || !json.success || !json.data) return;
        const features = json.data;
        try { if (accountKey) sessionStorage.setItem('tapify_features', JSON.stringify({ accountKey, checkedAt: Date.now(), features })); } catch (e) {}
        apply(features);
    } catch (e) {
        // Leave hidden on failure — safer default than showing a broken link.
    }
}

// ===== HANDLE WINDOW RESIZE =====
window.addEventListener('resize', () => {
    if (window.innerWidth > 991) {
        document.body.classList.remove('sidebar-open');
        const overlay = document.getElementById('sidebarOverlay');
        if (overlay) overlay.classList.remove('show');
    }
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const search = document.getElementById('sidebarSearch');
        if (search) search.focus();
    }

    // Escape to close dropdowns
    if (e.key === 'Escape') {
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            menu.classList.remove('show');
        });
    }
});

// ===== LOGOUT =====
async function logout() {
    try {
        await fetch('https://app.tapify.co.in/api/logout.php', {
            method: 'POST',
            credentials: 'include'
        });
    } catch (err) {
        console.error('Logout error:', err);
    }
    localStorage.removeItem('tapify_user');
    sessionStorage.removeItem('tapify_user');
    sessionStorage.removeItem('tapify_features');
    window.location.href = '/login';
}

// Titanium badge HTML helper
function titaniumBadgeHtml() {
    return `<span class="titanium-badge" title="Titanium Member">
                <i class="fas fa-crown"></i> Titanium
            </span>`;
}

// Apply user + titanium info to all slots on the current page
function applyUserInfo(user) {
    const isTitanium = user.titanium && user.titanium.is_active;
    const badgeHtml  = isTitanium ? titaniumBadgeHtml() : '';
    const name       = user.name || 'User';

    // Header profile button name
    const userNameEl = document.getElementById('userName');
    if (userNameEl) userNameEl.innerHTML = name + (isTitanium ? ' ' + titaniumBadgeHtml() : '');

    // Welcome banner greeting
    const greetEl = document.getElementById('greetUser');
    if (greetEl)   greetEl.innerHTML = name + (isTitanium ? ' ' + titaniumBadgeHtml() : '');

    // Legacy IDs used on other pages
    const headerUserNameEl    = document.getElementById('headerUserName');
    const headerProfileNameEl = document.getElementById('headerProfileName');
    const headerUserEmailEl   = document.getElementById('headerUserEmail');
    const headerProfileImgEl  = document.getElementById('headerProfileImg');

    if (headerUserNameEl)    headerUserNameEl.innerHTML  = name + (isTitanium ? ' ' + titaniumBadgeHtml() : '');
    if (headerProfileNameEl) headerProfileNameEl.innerHTML = name + (isTitanium ? ' ' + titaniumBadgeHtml() : '');
    if (headerUserEmailEl)   headerUserEmailEl.textContent = user.email || '';
    if (headerProfileImgEl && user.avatar) headerProfileImgEl.src = user.avatar;

    // Profile avatar image in the profile-btn (dashboard header)
    if (user.avatar) {
        const profileAvatar = document.querySelector('.profile-avatar');
        if (profileAvatar) profileAvatar.src = user.avatar;
    }

    // Show/hide titanium sidebar badge
    const sidebarTiBadge = document.getElementById('sidebarTitaniumBadge');
    if (sidebarTiBadge) sidebarTiBadge.style.display = isTitanium ? 'flex' : 'none';
}

let currentUserRequest;

function fetchCurrentUser() {
    if (!currentUserRequest) {
        currentUserRequest = fetch('https://app.tapify.co.in/api/me.php', {
            credentials: 'include',
            signal: crmRequestTimeout(15000)
        }).then(res => {
            if (!res.ok) throw new Error('Could not load account (' + res.status + ')');
            return res.json();
        }).finally(() => { currentUserRequest = null; });
    }
    return currentUserRequest;
}

async function loadUserInfo() {
    // 1. Apply whatever we have in localStorage immediately (instant render)
    const cached = localStorage.getItem('tapify_user') || sessionStorage.getItem('tapify_user');
    if (cached) {
        try { applyUserInfo(JSON.parse(cached)); } catch(e) {}
    }

    // 2. Fetch fresh data from me.php so titanium status is always current
    try {
        const json = await fetchCurrentUser();
        if (!json.success || !json.data) return;

        const user = json.data.user;

        // Persist freshly fetched data back to storage
        const storage = localStorage.getItem('tapify_user') ? localStorage : sessionStorage;
        storage.setItem('tapify_user', JSON.stringify(user));

        // Re-apply with fresh titanium status
        applyUserInfo(user);
    } catch (e) {
        console.warn('Could not refresh user info from server:', e.message);
    }
}

// ===== ANIMATE STATS COUNTERS =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-value');

    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        if (isNaN(target) || target === 0) return;

        let current = 0;
        const increment = target / 30;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target;
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current);
            }
        }, 30);
    });
}

/* ==========================================================================
   SIDEBAR NAVIGATION — which item is green, and how fast it feels
   ==========================================================================

   The dashboard is 23 separate HTML pages, not a single-page app. Two things
   followed from that, and both were visible to the customer:

   1. The green highlight was a hand-written class="nav-item active" in each
      page. vcards-edit highlighted Dashboard, and six pages highlighted
      nothing at all — so "clicking a sidebar item does not turn green" was
      often literally true. It is derived from the URL below instead, which
      fixes every page at once and cannot drift as pages are added.

   2. A click starts a full page load, and the browser keeps showing the OLD
      page until the new one paints. Nothing moved for the best part of a
      second, so the click felt ignored. We now move the highlight and show a
      progress bar immediately, and warm the next page before the click lands.
   ========================================================================== */

/* --------------------------------------------------------------------------
   SIDEBAR SCROLL — survive the page load
   --------------------------------------------------------------------------
   .admin-sidebar is position:fixed and .sidebar-nav scrolls inside it. Because
   every dashboard page is a separate document, that inner scroll started at 0
   every single time: click Appointments or Payment Gateway near the bottom of
   the list, and the next page opened with the sidebar scrolled back to the top
   and the item you had just chosen pushed off-screen.

   The position is kept in sessionStorage and restored below, which runs while
   admin.js is parsed at the end of <body> — before first paint, so there is no
   visible jump.
   -------------------------------------------------------------------------- */
const SIDEBAR_SCROLL_KEY = 'tapify_sidebar_scroll';

function setupSidebarScroll() {
    const nav = document.querySelector('.sidebar-nav');
    if (!nav) return false;

    let y = 0;
    try { y = parseInt(sessionStorage.getItem(SIDEBAR_SCROLL_KEY) || '0', 10) || 0; } catch (e) {}
    if (y > 0) nav.scrollTop = y;

    const save = () => {
        try { sessionStorage.setItem(SIDEBAR_SCROLL_KEY, String(nav.scrollTop)); } catch (e) {}
    };
    nav.addEventListener('scroll', save, { passive: true });
    // pagehide rather than unload: it fires for bfcache navigations too, which
    // unload does not.
    window.addEventListener('pagehide', save);
    return true;
}

/**
 * Keep the highlighted item on screen.
 *
 * The restored scroll is where the customer left the list, which is usually
 * right — but a page reached from somewhere other than the sidebar (a button,
 * a bookmark) can land with its own item outside the visible strip. Only the
 * nav's own scrollTop is touched, never the page's.
 */
function ensureActiveVisible() {
    const nav = document.querySelector('.sidebar-nav');
    const a = nav && nav.querySelector('.nav-item.active');
    if (!nav || !a) return;
    const top = a.offsetTop;
    const bottom = top + a.offsetHeight;
    if (top < nav.scrollTop) nav.scrollTop = Math.max(0, top - 10);
    else if (bottom > nav.scrollTop + nav.clientHeight) nav.scrollTop = bottom - nav.clientHeight + 10;
}

// As early as possible: admin.js sits at the end of <body>, so the sidebar is
// already parsed and this lands before the first paint.
if (!setupSidebarScroll()) document.addEventListener('DOMContentLoaded', setupSidebarScroll);

/** Pages with no sidebar entry of their own, mapped to the one they belong under. */
const NAV_ALIASES = {
    'whatsapp-stores': 'whatsapp',
    'whatsapp-stores-edit': 'whatsapp',
    'whatsapp-orders': 'whatsapp',
    'appointments': 'site-appointments',
    'inquiries': 'site-inquiries',
    // The vCard editor is opened from the Dashboard's card list and has no
    // sidebar entry of its own.
    'vcards-edit': 'dashboard',
    // The review funnel moved into Google Business as a tab, next to the
    // listing the reviews are about. reviews.html still works for anyone with
    // a bookmark, so point its highlight at where the feature now lives.
    'reviews': 'google-business',
    'indiamart': 'lead-sources',
    // The B2B Market Place page was renamed Lead Sources — it only ever held the
    // IndiaMART and JustDial lead feeds. The old URL still redirects, so keep
    // its highlight pointing at the page that replaced it.
    'b2b-marketplace': 'lead-sources',
};
// settings.html and ai-growth.html are deliberately absent: nothing links to
// either any more, so there is no sidebar item they could honestly light up.

/** Resolve a link to {path, search}, with .html stripped so both link styles match. */
function navTarget(href) {
    try {
        const u = new URL(href, window.location.href);
        return { path: u.pathname.replace(/\.html$/, ''), search: u.search };
    } catch (e) {
        return { path: '', search: '' };
    }
}

function markActiveNav() {
    const nav = document.querySelector('.sidebar-nav');
    if (!nav) return;

    const herePath = window.location.pathname.replace(/\.html$/, '');
    const hereSearch = window.location.search;
    const page = herePath.split('/').pop() || 'dashboard';
    const aliasPath = NAV_ALIASES[page]
        ? herePath.replace(/[^/]*$/, NAV_ALIASES[page])
        : null;

    const links = [];
    nav.querySelectorAll('.nav-item[href]').forEach(a => {
        a.classList.remove('active');
        links.push({ el: a, ...navTarget(a.getAttribute('href')) });
    });

    // Exact match first. "Payment Gateway" points at manage-subscription?tab=gateway,
    // so without the query check it would also claim the bare Manage Subscription
    // page — two different destinations sharing one path.
    let hit = links.find(l => l.path === herePath && l.search === hereSearch)
        || links.find(l => l.path === herePath && !l.search)
        || (aliasPath && links.find(l => l.path === aliasPath && !l.search));

    if (hit) hit.el.classList.add('active');

    // Manage Subscription lives in the footer, not the nav, so light that
    // instead rather than leaving the sidebar with nothing selected.
    const sub = document.querySelector('.sidebar-footer .subscription-btn');
    if (sub) sub.classList.toggle('active', !hit && page === 'manage-subscription');
}

/** Move the highlight and start the progress bar the instant a link is clicked. */
function setupInstantNav() {
    let bar = null;
    const startBar = () => {
        if (bar) return;
        bar = document.createElement('div');
        bar.className = 'nav-progress';
        document.body.appendChild(bar);
        requestAnimationFrame(() => bar.classList.add('go'));
    };

    document.addEventListener('click', (e) => {
        const a = e.target.closest('.sidebar-nav .nav-item[href], .sidebar-footer .subscription-btn[href]');
        if (!a) return;
        // Leave modified clicks alone — they open a new tab, so this page stays.
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (a.target === '_blank' || (a.getAttribute('href') || '').startsWith('#')) return;

        document.querySelectorAll('.sidebar-nav .nav-item.active, .sidebar-footer .subscription-btn.active')
            .forEach(x => x.classList.remove('active'));
        a.classList.add('active');
        startBar();
    }, true);

    // A back/forward navigation restored from bfcache must not keep the old
    // page's half-finished progress bar on screen.
    window.addEventListener('pageshow', () => {
        document.querySelectorAll('.nav-progress').forEach(b => b.remove());
        bar = null;
        markActiveNav();
    });
}

/**
 * Warm the next page before it is asked for.
 *
 * prefetch on hover costs one idle request and takes the HTML fetch off the
 * click entirely. It downloads the document and nothing else — no scripts run,
 * so it cannot have side effects.
 *
 * NOT prerender. The Speculation Rules API would go further and render the
 * next page off-screen, which would make these navigations essentially
 * instant. It also EXECUTES that page's JavaScript on hover, and these pages
 * carry ~48 POST calls between them. Until every one is confirmed to be behind
 * a user action rather than page load, hovering a link must not be able to
 * mark records read or spend an AI credit. Worth revisiting after that audit.
 */
function setupNavPrefetch() {
    const warmed = new Set();
    const warm = (a) => {
        const href = a && a.getAttribute('href');
        if (!href || href.startsWith('#') || warmed.has(href)) return;
        // Same-origin only: prefetching a third-party URL would leak the visit
        // and cannot help the navigation anyway.
        try {
            if (new URL(href, location.href).origin !== location.origin) return;
        } catch (e) { return; }
        warmed.add(href);
        const l = document.createElement('link');
        l.rel = 'prefetch';
        l.as = 'document';
        l.href = href;
        document.head.appendChild(l);
    };
    const onHover = (e) => {
        const a = e.target.closest && e.target.closest('.sidebar-nav .nav-item[href]');
        if (a) warm(a);
    };
    document.addEventListener('mouseover', onHover, { passive: true });
    document.addEventListener('touchstart', onHover, { passive: true });
}

// ===== INITIALIZE ON LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    applySavedTheme();
    markActiveNav();
    ensureActiveVisible();
    setupInstantNav();
    setupNavPrefetch();
    initAnalyticsChart();
    setupSidebarSearch();
    checkAuth();
    loadUserInfo();
    applyFeatureNav();

    // Animate counters after a small delay
    setTimeout(animateCounters, 300);

    console.log('%c🚀 Tapify Admin Panel Loaded', 'color: #8338ec; font-size: 14px; font-weight: bold;');
});

