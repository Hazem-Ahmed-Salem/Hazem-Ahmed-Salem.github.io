/**
 * Projects Catalogue & Interactivity Module
 * Dynamically renders and manages filtering, searching, and architecture previews
 */
import { PROJECTS, CATEGORIES } from './projects-data.js';

export function initProjects() {
    initArchitectureToggles();
    initCatalogueSystem();
    initFeaturedProjectCards();
}

/**
 * Collapsible Architecture Diagrams
 */
function initArchitectureToggles() {
    const toggleArchBtns = document.querySelectorAll('.btn-toggle-arch');
    toggleArchBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = btn.getAttribute('data-target');
            const targetVisual = document.getElementById(targetId);
            if (targetVisual) {
                const isHidden = targetVisual.classList.contains('collapsed');
                targetVisual.classList.toggle('collapsed');
                btn.textContent = isHidden ? 'Hide Architecture' : 'View Architecture';
            }
        });
    });
}

/**
 * Catalogue Dynamic Rendering & Filtering
 */
function initCatalogueSystem() {
    const gridContainer = document.getElementById('projects-catalogue-grid');
    const filterContainer = document.getElementById('projects-filter-bar');
    const searchInput = document.getElementById('projects-search-input');
    const searchClearBtn = document.getElementById('projects-search-clear');
    const resultsCountEl = document.getElementById('catalogue-results-count');

    // Update dynamic stats summary strip if present
    updateCatalogueStats();

    // If on homepage without full catalogue elements, just return
    if (!gridContainer) return;

    let currentCategory = 'all';
    let searchQuery = '';

    // Check URL query param or hash for initial category (e.g. ?category=backend or #backend)
    const urlParams = new URLSearchParams(window.location.search);
    const paramCategory = urlParams.get('category');
    const hashCategory = window.location.hash.replace('#', '');
    if (paramCategory && CATEGORIES.some(c => c.id === paramCategory)) {
        currentCategory = paramCategory;
    } else if (hashCategory && CATEGORIES.some(c => c.id === hashCategory)) {
        currentCategory = hashCategory;
    }

    // Determine relative path to project details (works whether on /projects/ or /projects.html)
    const isInsideProjectsDir = window.location.pathname.endsWith('/projects/') || window.location.pathname.includes('/projects/index');
    const detailBaseUrl = isInsideProjectsDir ? './' : 'projects/';

    // Render Filter Buttons with counts
    function renderFilters() {
        if (!filterContainer) return;

        filterContainer.innerHTML = '';
        CATEGORIES.forEach(cat => {
            const count = cat.id === 'all'
                ? PROJECTS.length
                : PROJECTS.filter(p => p.category === cat.id).length;

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `filter-btn ${cat.id === currentCategory ? 'active' : ''}`;
            btn.dataset.category = cat.id;
            btn.innerHTML = `
                <span>${cat.label}</span>
                <span class="filter-count">${count}</span>
            `;

            btn.addEventListener('click', () => {
                currentCategory = cat.id;
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Update URL hash smoothly without jump
                if (cat.id !== 'all') {
                    history.replaceState(null, '', `#${cat.id}`);
                } else {
                    history.replaceState(null, '', window.location.pathname);
                }
                
                filterAndRender();
            });

            filterContainer.appendChild(btn);
        });
    }

    // Filter and Render Projects
    function filterAndRender() {
        const query = searchQuery.toLowerCase().trim();

        const filtered = PROJECTS.filter(project => {
            const matchesCategory = currentCategory === 'all' || project.category === currentCategory;
            if (!matchesCategory) return false;

            if (!query) return true;

            const inTitle = project.title.toLowerCase().includes(query);
            const inDesc = project.shortDescription.toLowerCase().includes(query);
            const inTech = project.technologies.some(t => t.toLowerCase().includes(query));
            const inHighlights = project.highlights.some(h => h.toLowerCase().includes(query));
            const inLive = project.is_live && 'live'.includes(query);

            return inTitle || inDesc || inTech || inHighlights || inLive;
        });

        // Update count text
        if (resultsCountEl) {
            resultsCountEl.textContent = `Showing ${filtered.length} of ${PROJECTS.length} projects`;
        }

        // Render Cards
        if (filtered.length === 0) {
            gridContainer.innerHTML = `
                <div class="empty-filter-state">
                    <div class="empty-filter-icon">🔍</div>
                    <h3 class="empty-filter-text">No projects match the current filter</h3>
                    <p class="empty-filter-sub">Try selecting another domain category or clearing your search query.</p>
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-reset-filters">
                        <span>Reset All Filters</span>
                    </button>
                </div>
            `;
            const resetBtn = document.getElementById('btn-reset-filters');
            if (resetBtn) {
                resetBtn.addEventListener('click', () => {
                    currentCategory = 'all';
                    searchQuery = '';
                    if (searchInput) searchInput.value = '';
                    if (searchClearBtn) searchClearBtn.classList.remove('visible');
                    renderFilters();
                    filterAndRender();
                });
            }
            return;
        }

        gridContainer.innerHTML = filtered.map(p => {
            const detailUrl = `${detailBaseUrl}${p.slug}/`;
            const statusClass = p.statusType ? `status-${p.statusType}` : '';
            const statusBadge = p.status ? `<span class="card-status ${statusClass}">${p.status}</span>` : '';
            const liveBadge = p.is_live ? `
                <span class="live-indicator-badge" title="Live on production">
                    <span class="live-dot" aria-hidden="true"></span>
                    <span>LIVE</span>
                </span>
            ` : '';
            
            const repoLink = p.github ? `
                <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="card-link-repo" title="View Source on GitHub">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                    <span>Source</span>
                </a>
            ` : (p.githubNote ? `<span class="mono" style="font-size: 0.72rem; color: var(--text-muted);">${p.githubNote}</span>` : '');

            const demoLink = p.demo ? `
                <a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="card-link-repo card-link-demo" title="Open Live Demo">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    <span>Demo</span>
                </a>
            ` : '';

            const techTags = p.technologies.slice(0, 5).map(t => `<span class="tag">${t}</span>`).join('');
            const moreTechCount = p.technologies.length > 5 ? `<span class="tag">+${p.technologies.length - 5}</span>` : '';

            // Thumbnail with safe fallback
            const rawThumbnail = p.image || (Array.isArray(p.images) && p.images.length > 0 ? (typeof p.images[0] === 'string' ? p.images[0] : p.images[0].url) : null);
            const thumbnail = rawThumbnail && !/^(https?:|\/|\.\.)/i.test(rawThumbnail) && isInsideProjectsDir
                ? `../${rawThumbnail}`
                : rawThumbnail;
            const mediaHtml = thumbnail ? `
                <div class="card-media-wrapper">
                    <img src="${thumbnail}" alt="${p.title}" class="card-media-img" loading="lazy" onerror="this.closest('.card-media-wrapper').classList.add('media-failed');" />
                    <div class="card-media-overlay"></div>
                </div>
            ` : `
                <div class="card-media-wrapper card-media-fallback">
                    <div class="fallback-pattern" aria-hidden="true"></div>
                    <div class="fallback-icon-box">
                        ${getDomainIconSvg(p.category)}
                        <span class="fallback-domain-name">${p.categoryLabel}</span>
                    </div>
                </div>
            `;

            return `
                <article class="catalogue-card" data-category="${p.category}" id="project-${p.slug}" data-href="${detailUrl}" role="link" tabindex="0" aria-label="View ${p.title} case study">
                    ${mediaHtml}
                    <div class="card-top">
                        <div class="card-meta">
                            <span class="card-domain">${p.categoryLabel}</span>
                            <div class="card-badges-wrap">
                                ${liveBadge}
                                ${statusBadge}
                            </div>
                        </div>
                        <h3 class="card-title">
                            <a href="${detailUrl}">${p.title}</a>
                        </h3>
                        <p class="card-desc">${p.shortDescription}</p>
                        <div class="card-tech-list">
                            ${techTags}
                            ${moreTechCount}
                        </div>
                    </div>
                    <div class="card-footer">
                        <a href="${detailUrl}" class="card-link-detail">
                            <span>Case Study</span>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                        </a>
                        <div class="card-links-secondary">
                            ${demoLink}
                            ${repoLink}
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    }

    // Whole card click delegation on catalogue grid
    gridContainer.addEventListener('click', (e) => {
        // If clicking external link or source code button, preserve native behavior
        const externalLink = e.target.closest('a.card-link-repo, a[target="_blank"]');
        if (externalLink) {
            return;
        }

        // If clicking directly on an internal link, allow natural browser navigation
        const internalLink = e.target.closest('a');
        if (internalLink) {
            return;
        }

        // User clicked anywhere else on the card (thumbnail, padding, tags, description)
        const card = e.target.closest('.catalogue-card[data-href]');
        if (card && card.dataset.href) {
            if (e.ctrlKey || e.metaKey || e.button === 1) {
                window.open(card.dataset.href, '_blank', 'noopener,noreferrer');
            } else {
                window.location.href = card.dataset.href;
            }
        }
    });

    // Keyboard navigation (Enter or Space when focused on card)
    gridContainer.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            const card = e.target.closest('.catalogue-card');
            if (card && e.target === card && card.dataset.href) {
                e.preventDefault();
                window.location.href = card.dataset.href;
            }
        }
    });

    // Search Input Events
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            if (searchClearBtn) {
                if (searchQuery.length > 0) {
                    searchClearBtn.classList.add('visible');
                } else {
                    searchClearBtn.classList.remove('visible');
                }
            }
            filterAndRender();
        });
    }

    if (searchClearBtn) {
        searchClearBtn.addEventListener('click', () => {
            searchQuery = '';
            if (searchInput) {
                searchInput.value = '';
                searchInput.focus();
            }
            searchClearBtn.classList.remove('visible');
            filterAndRender();
        });
    }

    // Initial render
    renderFilters();
    filterAndRender();
}

/**
 * Initializes whole-card clickability on homepage featured project cards
 */
function initFeaturedProjectCards() {
    const featuredCards = document.querySelectorAll('.project-card[data-href]');
    featuredCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // External link or source button clicked - allow standard behavior
            const externalLink = e.target.closest('a[target="_blank"], a[href^="http"]');
            if (externalLink) {
                return;
            }

            // Internal link clicked (e.g. Case Study button) - allow natural navigation
            const internalLink = e.target.closest('a');
            if (internalLink) {
                return;
            }

            // Whole card clicked
            if (e.ctrlKey || e.metaKey || e.button === 1) {
                window.open(card.dataset.href, '_blank', 'noopener,noreferrer');
            } else {
                window.location.href = card.dataset.href;
            }
        });

        // Keyboard accessibility
        card.addEventListener('keydown', (e) => {
            if ((e.key === 'Enter' || e.key === ' ') && e.target === card) {
                e.preventDefault();
                window.location.href = card.dataset.href;
            }
        });
    });
}

/**
 * Dynamically keeps the stats summary strip synchronized with PROJECTS data
 */
function updateCatalogueStats() {
    const statTotal = document.getElementById('stat-count-total');
    const statBackend = document.getElementById('stat-count-backend');
    const statAiml = document.getElementById('stat-count-aiml');
    const statSystems = document.getElementById('stat-count-systems');

    if (statTotal) statTotal.textContent = PROJECTS.length;
    if (statBackend) statBackend.textContent = PROJECTS.filter(p => p.category === 'backend').length;
    if (statAiml) statAiml.textContent = PROJECTS.filter(p => p.category === 'ai-ml').length;
    if (statSystems) statSystems.textContent = PROJECTS.filter(p => p.category === 'systems').length;
}

/**
 * Returns a technical SVG icon matching the domain category for safe card fallbacks
 */
function getDomainIconSvg(category) {
    switch (category) {
        case 'backend':
            return `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`;
        case 'ai-ml':
            return `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/><path d="m4.93 4.93 2.83 2.83m8.48 8.48 2.83 2.83M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83"/></svg>`;
        case 'systems':
            return `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`;
        case 'fullstack':
        default:
            return `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`;
    }
}
