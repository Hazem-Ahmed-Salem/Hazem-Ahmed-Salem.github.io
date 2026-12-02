/**
 * Navigation Module
 * Handles sticky nav, mobile menu drawer, accessibility, and active link tracking
 */
export function initNavigation() {
    const header = document.querySelector('.header-nav');
    const toggleBtn = document.querySelector('.mobile-nav-toggle');
    const mobileMenu = document.querySelector('.mobile-nav-menu');
    const backdrop = document.querySelector('.mobile-nav-backdrop');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Sticky Nav background transition
    function handleScroll() {
        if (!header) return;
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Mobile Menu Toggle
    function toggleMobileMenu(forceState) {
        if (!mobileMenu || !toggleBtn) return;
        const isOpen = typeof forceState === 'boolean' 
            ? forceState 
            : !mobileMenu.classList.contains('open');

        toggleBtn.classList.toggle('open', isOpen);
        toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        mobileMenu.classList.toggle('open', isOpen);
        if (backdrop) backdrop.classList.toggle('open', isOpen);

        if (isOpen) {
            document.body.style.overflow = 'hidden';
            const firstFocusable = mobileMenu.querySelector('a, button');
            if (firstFocusable) firstFocusable.focus();
        } else {
            document.body.style.overflow = '';
        }
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => toggleMobileMenu());
    }

    if (backdrop) {
        backdrop.addEventListener('click', () => toggleMobileMenu(false));
    }

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu?.classList.contains('open')) {
            toggleMobileMenu(false);
            toggleBtn?.focus();
        }
    });

    // Close mobile menu on link click & smooth scroll
    const allScrollLinks = document.querySelectorAll('.nav-link, .nav-logo');
    allScrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (!targetId) return;

            const isDetailPage = Boolean(
                document.body.dataset.projectSlug || 
                document.getElementById('project-detail-container')
            );

            // If on a project detail page and clicking the Projects link
            if (isDetailPage && (targetId === '../index.html' || targetId.includes('projects/index.html') || targetId === './index.html')) {
                toggleMobileMenu(false);
                const match = window.location.pathname.match(/(.*\/projects)(\/|$)/);
                if (match) {
                    const cataloguePath = match[1] + '/index.html';
                    if (window.location.pathname !== cataloguePath) {
                        e.preventDefault();
                        window.location.href = cataloguePath;
                        return;
                    }
                }
                return;
            }

            // If clicking current page on projects catalogue (e.g. ./index.html or aria-current="page")
            const isProjectsCatalogue = !isDetailPage && window.location.pathname.includes('/projects');
            if (isProjectsCatalogue && (link.getAttribute('aria-current') === 'page' || targetId === './index.html')) {
                e.preventDefault();
                toggleMobileMenu(false);
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }

            if (targetId.startsWith('#')) {
                const targetEl = document.querySelector(targetId);
                if (targetEl) {
                    e.preventDefault();
                    toggleMobileMenu(false);
                    const navHeight = header ? header.offsetHeight : 72;
                    const elementPosition = targetEl.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - navHeight;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });

                    // Update URL without page jump
                    history.pushState(null, '', targetId);
                }
            } else {
                // External or cross-page link (e.g. from /projects/ to ../index.html#about)
                toggleMobileMenu(false);
            }
        });
    });

    // Handle initial page load with hash (e.g. navigating from /projects/ back to /index.html#about)
    if (window.location.hash) {
        const hashTarget = document.querySelector(window.location.hash);
        if (hashTarget) {
            setTimeout(() => {
                const navHeight = header ? header.offsetHeight : 72;
                const elementPosition = hashTarget.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navHeight;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }, 80);
        }
    }

    // Active link highlighting via IntersectionObserver (only on pages with hash-based section navigation like index.html)
    const hasHashNav = Array.from(navLinks).some(link => link.getAttribute('href')?.startsWith('#'));
    if ('IntersectionObserver' in window && sections.length > 0 && hasHashNav) {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -60% 0px',
            threshold: 0
        };

        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const activeId = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        const href = link.getAttribute('href');
                        const isMatch = href === `#${activeId}` || 
                            (activeId === 'projects' && (href === '#projects' || href === 'projects/index.html' || href === 'projects/'));
                        if (isMatch) {
                            link.classList.add('active');
                        } else if (!link.getAttribute('aria-current')) {
                            link.classList.remove('active');
                        }
                    });
                }
            });
        }, observerOptions);

        sections.forEach(section => sectionObserver.observe(section));
    }
}
