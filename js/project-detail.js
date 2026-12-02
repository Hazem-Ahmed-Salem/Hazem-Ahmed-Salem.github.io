/**
 * Project Detail Page Renderer & Interactivity
 * Renders full project case studies from centralized projects-data.js
 */
import { getProjectBySlug, getAdjacentProjects, getProjectImages } from './projects-data.js';

export function initProjectDetail(explicitSlug) {
    // 1. Resolve slug from explicit argument, body attribute, URL param, or path
    let slug = explicitSlug || document.body.dataset.projectSlug;
    
    if (!slug) {
        const urlParams = new URLSearchParams(window.location.search);
        slug = urlParams.get('slug') || urlParams.get('id');
    }

    if (!slug) {
        const pathSegments = window.location.pathname.replace(/\/+$/, '').split('/');
        const lastSegment = pathSegments[pathSegments.length - 1];
        if (lastSegment && lastSegment !== 'projects' && lastSegment !== 'index.html' && lastSegment !== 'detail.html') {
            slug = lastSegment;
        }
    }

    const project = getProjectBySlug(slug);
    if (!project) {
        console.warn(`[ProjectDetail] No project found for slug: "${slug}"`);
        renderNotFoundState();
        return;
    }

    // 2. Set dynamic SEO Title & Meta if not already set statically
    updateMetadata(project);

    // 3. Render or hydrate project sections
    renderHero(project);
    renderContent(project);
    renderSidebar(project);
    renderAdjacentNavigation(project);
    initGalleryInteractivity();
}

function initGalleryInteractivity() {
    const thumbBtns = document.querySelectorAll('.detail-thumb-btn');
    const mainImg = document.getElementById('detail-main-img');
    const captionEl = document.getElementById('detail-image-caption');

    thumbBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            thumbBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const newSrc = btn.dataset.src;
            const newAlt = btn.dataset.alt;
            const newCaption = btn.dataset.caption;

            if (mainImg && newSrc) {
                mainImg.src = newSrc;
                if (newAlt) mainImg.alt = newAlt;
            }
            if (captionEl) {
                captionEl.textContent = newCaption || '';
                captionEl.style.display = newCaption ? 'block' : 'none';
            }
        });
    });
}

function updateMetadata(project) {
    const pageTitle = `${project.title} | Hazem Ahmed Salem`;
    document.title = pageTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
    }
    metaDesc.content = project.shortDescription;

    // OpenGraph
    setMetaTag('og:title', pageTitle);
    setMetaTag('og:description', project.shortDescription);
    setMetaTag('og:type', 'article');
}

function setMetaTag(property, content) {
    let tag = document.querySelector(`meta[property="${property}"]`);
    if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
    }
    tag.content = content;
}

function renderNotFoundState() {
    const container = document.getElementById('project-detail-container');
    if (container) {
        container.innerHTML = `
            <div class="empty-filter-state" style="margin: 6rem 0;">
                <div class="empty-filter-icon">⚠️</div>
                <h2 class="empty-filter-text">Project Not Found</h2>
                <p class="empty-filter-sub">The project you are looking for does not exist in the catalogue or has moved.</p>
                <a href="../projects/" class="btn btn-primary">
                    <span>&larr; View All Projects</span>
                </a>
            </div>
        `;
    }
}

function renderHero(project) {
    const heroContainer = document.getElementById('project-hero-mount');
    if (!heroContainer) return;

    const statusBadge = project.status ? `
        <span class="card-status ${project.statusType ? `status-${project.statusType}` : ''}">
            ${project.status}
        </span>
    ` : '';

    const domainBadge = `
        <span class="tag tag-accent" style="font-weight: 600;">
            ${project.categoryLabel}
        </span>
    `;

    const liveBadge = project.is_live ? `
        <span class="detail-badge-live" title="Active on production">
            <span class="live-dot" aria-hidden="true"></span>
            <span>Live in Production</span>
        </span>
    ` : '';

    const repoBtn = project.github ? `
        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
            <span>View Source Code</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
        </a>
    ` : (project.githubNote ? `
        <span class="tag tag-red" style="font-weight: 600;">${project.githubNote}</span>
    ` : '');

    const demoBtn = project.demo ? `
        <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" aria-label="Open Live Demo">
            <span>Live Demo</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
    ` : '';

    heroContainer.innerHTML = `
        <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="../../index.html">Home</a>
            <span class="breadcrumbs-sep">/</span>
            <a href="../index.html">Projects</a>
            <span class="breadcrumbs-sep">/</span>
            <span class="breadcrumbs-current">${project.shortTitle}</span>
        </nav>

        <div class="detail-badge-group">
            ${domainBadge}
            ${statusBadge}
            ${liveBadge}
        </div>

        <h1 class="detail-title">${project.title}</h1>
        <p class="detail-subtitle">${project.subtitle}</p>

        <div class="detail-hero-actions">
            ${demoBtn}
            ${repoBtn}
            <a href="../index.html" class="btn btn-ghost btn-sm">
                <span>&larr; All Projects</span>
            </a>
        </div>
    `;
}

function renderContent(project) {
    const contentContainer = document.getElementById('project-content-mount');
    if (!contentContainer) return;

    // Architecture HTML
    let archHtml = '';
    if (project.architecture && project.architecture.steps) {
        const stepsHtml = project.architecture.steps.map(step => `
            <div class="arch-node">
                <div class="arch-node-idx">${step.idx}</div>
                <div class="arch-node-info">
                    <div class="arch-node-title">${step.name}</div>
                    <div class="arch-node-desc">${step.desc}</div>
                </div>
            </div>
        `).join('');

        archHtml = `
            <section class="detail-block" id="architecture">
                <div class="detail-block-header">
                    <span class="block-num">04</span>
                    <h2>System Architecture &amp; Data Flow</h2>
                </div>
                <div class="detail-arch-box">
                    <div class="arch-header">
                        <span>${project.architecture.title.toUpperCase()}</span>
                        <div class="code-dots"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span></div>
                    </div>
                    <div class="arch-flow-diagram">
                        ${stepsHtml}
                    </div>
                </div>
            </section>
        `;
    }

    // Features HTML
    const featuresHtml = project.features ? `
        <section class="detail-block" id="features">
            <div class="detail-block-header">
                <span class="block-num">05</span>
                <h2>Key Technical Features</h2>
            </div>
            <ul class="features-checklist">
                ${project.features.map(f => `
                    <li class="feature-check-item">
                        <svg class="feature-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                        <span>${f}</span>
                    </li>
                `).join('')}
            </ul>
        </section>
    ` : '';

    // Challenges HTML
    const challengesHtml = (project.challenges && project.challenges.length > 0) ? `
        <section class="detail-block" id="challenges">
            <div class="detail-block-header">
                <span class="block-num">06</span>
                <h2>Engineering Challenges</h2>
            </div>
            <div class="challenges-grid">
                ${project.challenges.map(c => `
                    <div class="challenge-card">
                        <h3 class="challenge-title">
                            <span style="color: var(--accent-green);">⚡</span>
                            ${c.title}
                        </h3>
                        <div class="challenge-part part-problem">
                            <span class="challenge-part-label">The Challenge</span>
                            <p>${c.description}</p>
                        </div>
                        <div class="challenge-part part-solution">
                            <span class="challenge-part-label">Engineering Resolution</span>
                            <p>${c.solution}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    ` : '';

    // Learnings HTML
    const learningsHtml = project.learnings ? `
        <section class="detail-block" id="learnings">
            <div class="detail-block-header">
                <span class="block-num">07</span>
                <h2>What I Learned</h2>
            </div>
            <div class="learnings-callout">
                <div class="learnings-callout-header">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                    <span>Key Takeaways</span>
                </div>
                <p>${project.learnings}</p>
            </div>
        </section>
    ` : '';

    // Media Showcase HTML
    const resolveMediaUrl = (url) => (/^(https?:|\/|\.\.)/i.test(url) ? url : `../../${url}`);
    const projectImages = getProjectImages(project).map(img => ({
        ...img,
        url: resolveMediaUrl(img.url),
    }));
    let mediaShowcaseHtml = '';
    if (projectImages.length > 0) {
        const firstImg = projectImages[0];
        const captionHtml = firstImg.caption 
            ? `<div class="detail-media-caption" id="detail-image-caption">${firstImg.caption}</div>` 
            : `<div class="detail-media-caption" id="detail-image-caption" style="display: none;"></div>`;
        const thumbsHtml = projectImages.length > 1 ? `
            <div class="detail-gallery-thumbnails" role="tablist" aria-label="Project screenshot thumbnails">
                ${projectImages.map((img, idx) => `
                    <button type="button" class="detail-thumb-btn ${idx === 0 ? 'active' : ''}" data-src="${img.url}" data-alt="${img.alt}" data-caption="${img.caption || ''}" aria-label="Select preview ${idx + 1}">
                        <img src="${img.url}" alt="${img.alt}" loading="lazy" />
                    </button>
                `).join('')}
            </div>
        ` : '';

        mediaShowcaseHtml = `
            <!-- Media Showcase -->
            <section class="detail-block" id="preview">
                <div class="detail-block-header">
                    <span class="block-num">PREVIEW</span>
                    <h2>Visual Interface &amp; Showcase</h2>
                </div>
                <div class="detail-media-showcase" id="detail-media-showcase">
                    <div class="detail-media-header">
                        <span>INTERFACE PREVIEW // ${(project.shortTitle || project.title).toUpperCase()}</span>
                        <div class="code-dots"><span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span></div>
                    </div>
                    <div class="detail-media-frame">
                        <img src="${firstImg.url}" alt="${firstImg.alt}" class="detail-media-main-img" id="detail-main-img" loading="lazy" onerror="document.getElementById('preview')?.remove();" />
                    </div>
                    ${captionHtml}
                    ${thumbsHtml}
                </div>
            </section>
        `;
    }

    contentContainer.innerHTML = `
        <!-- Media Preview if available -->
        ${mediaShowcaseHtml}

        <!-- 01. Overview -->
        <section class="detail-block" id="overview">
            <div class="detail-block-header">
                <span class="block-num">01</span>
                <h2>Project Overview</h2>
            </div>
            <div class="detail-prose">
                <p>${project.overview}</p>
            </div>
        </section>

        <!-- 02 & 03. Problem & Solution Comparison -->
        <div class="detail-problem-solution-grid" id="problem-solution">
            <section class="detail-comparison-card card-problem" id="problem">
                <div class="detail-block-header">
                    <span class="block-num">02</span>
                    <h2>The Problem</h2>
                </div>
                <div class="detail-prose">
                    <p>${project.problem}</p>
                </div>
            </section>

            <section class="detail-comparison-card card-solution" id="solution">
                <div class="detail-block-header">
                    <span class="block-num">03</span>
                    <h2>Engineering Solution</h2>
                </div>
                <div class="detail-prose">
                    <p>${project.solution}</p>
                </div>
            </section>
        </div>

        <!-- 04. Architecture -->
        ${archHtml}

        <!-- 05. Key Features -->
        ${featuresHtml}

        <!-- 06. Challenges -->
        ${challengesHtml}

        <!-- 07. Learnings -->
        ${learningsHtml}
    `;
}

function renderSidebar(project) {
    const sidebarContainer = document.getElementById('project-sidebar-mount');
    if (!sidebarContainer) return;

    const techTags = project.technologies.map(t => `<span class="tag tag-accent">${t}</span>`).join('');
    const highlights = project.highlights.map(h => `<li class="sidebar-highlight-item">${h}</li>`).join('');
    const hasImages = getProjectImages(project).length > 0;
    const tocItems = [
        ...(hasImages ? [{ id: 'preview', num: '00', label: 'Visual Showcase' }] : []),
        { id: 'overview', num: '01', label: 'Project Overview' },
        { id: 'problem-solution', num: '02', label: 'Problem & Solution' },
        ...(project.architecture?.steps ? [{ id: 'architecture', num: '04', label: 'System Architecture' }] : []),
        ...(project.features ? [{ id: 'features', num: '05', label: 'Key Features' }] : []),
        ...(project.challenges?.length ? [{ id: 'challenges', num: '06', label: 'Engineering Challenges' }] : []),
        ...(project.learnings ? [{ id: 'learnings', num: '07', label: 'What I Learned' }] : []),
    ];
    const tocHtml = tocItems.map(item => `
        <li>
            <a href="#${item.id}" class="sidebar-toc-link">
                <span class="sidebar-toc-num">${item.num}</span>
                <span>${item.label}</span>
            </a>
        </li>
    `).join('');

    sidebarContainer.innerHTML = `
        <div class="sidebar-card">
            <div class="sidebar-heading">On This Page</div>
            <ul class="sidebar-toc-list">
                ${tocHtml}
            </ul>
        </div>

        <div class="sidebar-card">
            <div class="sidebar-heading">Project Metadata</div>
            <div class="sidebar-meta-list">
                <div class="sidebar-meta-row">
                    <span class="sidebar-meta-label">Domain</span>
                    <span class="sidebar-meta-value">${project.categoryLabel}</span>
                </div>
                <div class="sidebar-meta-row">
                    <span class="sidebar-meta-label">Status</span>
                    <span class="sidebar-meta-value">${project.status || 'Completed'}</span>
                </div>
                ${project.is_live ? `
                <div class="sidebar-meta-row">
                    <span class="sidebar-meta-label">Deployment</span>
                    <span class="sidebar-meta-value status-live-text">
                        <span class="live-dot-sm" aria-hidden="true"></span>
                        <span>Live in Production</span>
                    </span>
                </div>
                ` : ''}
                ${project.demo ? `
                <div class="sidebar-meta-row">
                    <span class="sidebar-meta-label">Live Demo</span>
                    <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="sidebar-meta-value" style="color: var(--accent-green); text-decoration: underline;">
                        Open Live Demo &rarr;
                    </a>
                </div>
                ` : ''}
                ${project.docs ? `
                <div class="sidebar-meta-row">
                    <span class="sidebar-meta-label">Documentation</span>
                    <a href="${project.docs}" target="_blank" rel="noopener noreferrer" class="sidebar-meta-value" style="color: var(--accent-green); text-decoration: underline;">
                        View Docs &rarr;
                    </a>
                </div>
                ` : ''}
                ${project.github ? `
                <div class="sidebar-meta-row">
                    <span class="sidebar-meta-label">Repository</span>
                    <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="sidebar-meta-value" style="color: var(--accent-green); text-decoration: underline;">
                        GitHub Repository &rarr;
                    </a>
                </div>
                ` : (project.githubNote ? `
                <div class="sidebar-meta-row">
                    <span class="sidebar-meta-label">Availability</span>
                    <span class="sidebar-meta-value" style="font-size: 0.8rem; color: var(--text-muted);">${project.githubNote}</span>
                </div>
                ` : '')}
            </div>
        </div>

        <div class="sidebar-card">
            <div class="sidebar-heading">Technologies Used</div>
            <div class="card-tech-list" style="margin-top: 0;">
                ${techTags}
            </div>
        </div>

        <div class="sidebar-card">
            <div class="sidebar-heading">Technical Highlights</div>
            <ul class="sidebar-highlights-list">
                ${highlights}
            </ul>
        </div>
    `;
}

function renderAdjacentNavigation(project) {
    const navFooter = document.getElementById('project-adjacent-nav-mount');
    if (!navFooter) return;

    const { prev, next } = getAdjacentProjects(project.slug);
    if (!prev || !next) return;

    navFooter.innerHTML = `
        <div class="adjacent-nav-grid">
            <a href="../${prev.slug}/" class="adjacent-nav-card adjacent-prev">
                <span class="adjacent-label">&larr; Previous Case Study</span>
                <span class="adjacent-title">${prev.shortTitle}</span>
            </a>
            <a href="../${next.slug}/" class="adjacent-nav-card adjacent-next">
                <span class="adjacent-label">Next Case Study &rarr;</span>
                <span class="adjacent-title">${next.shortTitle}</span>
            </a>
        </div>
    `;
}
