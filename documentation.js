/* ============================
   DOCUMENTATION PAGE JS
   ============================ */

// ---- Sidebar active link on scroll ----
function initScrollSpy() {
    const sections = document.querySelectorAll('.doc-section[id]');
    const links = document.querySelectorAll('.sidebar-link');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(l => l.classList.remove('active'));
                const active = document.querySelector(`.sidebar-link[href="#${entry.target.id}"]`);
                if (active) active.classList.add('active');
            }
        });
    }, { rootMargin: '-20% 0px -70% 0px' });

    sections.forEach(s => observer.observe(s));
}

// ---- Smooth scroll for sidebar links ----
function initSmoothScroll() {
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.addEventListener('click', e => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offset = 100;
                    const y = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                }
            }
        });
    });
}

// ---- Scroll-reveal for doc sections ----
function initReveal() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    document.querySelectorAll('.doc-section').forEach(s => observer.observe(s));
}

// ---- Animate accuracy bars ----
function initBars() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.accuracy-bar-fill[data-width]').forEach(bar => {
                    setTimeout(() => {
                        bar.style.width = bar.dataset.width;
                    }, 200);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.doc-section').forEach(s => observer.observe(s));
}

// ---- Copy code buttons ----
function initCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const code = btn.closest('.code-block').querySelector('pre').textContent;
            navigator.clipboard.writeText(code).then(() => {
                btn.textContent = '✓ Copied';
                btn.classList.add('copied');
                setTimeout(() => {
                    btn.textContent = 'Copy';
                    btn.classList.remove('copied');
                }, 2000);
            });
        });
    });
}

// ---- Scroll-to-top button ----
function initScrollTop() {
    const btn = document.getElementById('scrollTopBtn');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 400);
    });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ---- Feather-like tab switching within sections (if any) ----
function initTabs() {
    document.querySelectorAll('.doc-tabs').forEach(tabs => {
        const buttons = tabs.querySelectorAll('.tab-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabId = btn.dataset.tab;
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                tabs.querySelectorAll('.tab-panel').forEach(p => {
                    p.style.display = p.dataset.tab === tabId ? '' : 'none';
                });
            });
        });
        // Init first active
        if (buttons.length) buttons[0].click();
    });
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
    initScrollSpy();
    initSmoothScroll();
    initReveal();
    initBars();
    initCopyButtons();
    initScrollTop();
    initTabs();
});
