/**
 * Static Site Generator for Project Detail Pages
 * Reads js/projects-data.js and generates static projects/<slug>/index.html
 * ensuring clean URLs, optimal SEO meta tags, and full semantic HTML.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROJECTS, getAdjacentProjects, getProjectImages } from '../js/projects-data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const projectsDir = path.join(rootDir, 'projects');

if (!fs.existsSync(projectsDir)) {
    fs.mkdirSync(projectsDir, { recursive: true });
}

console.log(`Generating static detail pages for ${PROJECTS.length} projects...`);

PROJECTS.forEach(project => {
    const slugDir = path.join(projectsDir, project.slug);
    if (!fs.existsSync(slugDir)) {
        fs.mkdirSync(slugDir, { recursive: true });
    }

    const { prev, next } = getAdjacentProjects(project.slug);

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
        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" aria-label="View Source on GitHub">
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

    // Sidebar Content
    const techTags = project.technologies.map(t => `<span class="tag tag-accent">${t}</span>`).join('');
    const highlights = project.highlights.map(h => `<li class="sidebar-highlight-item">${h}</li>`).join('');
    const tocItems = [
        ...(projectImages.length > 0 ? [{ id: 'preview', num: '00', label: 'Visual Showcase' }] : []),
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
                        </li>`).join('');

    const pageHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">

    <!-- SEO Meta Tags -->
    <title>${project.title} | Hazem Ahmed Salem</title>
    <meta name="title" content="${project.title} | Hazem Ahmed Salem">
    <meta name="description" content="${project.shortDescription}">
    <meta name="author" content="Hazem Ahmed Salem">
    <meta name="robots" content="index, follow">

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="article">
    <meta property="og:url" content="https://hazem-ahmed-salem.github.io/projects/${project.slug}/">
    <meta property="og:title" content="${project.title} | Hazem Ahmed Salem">
    <meta property="og:description" content="${project.shortDescription}">
    <meta property="og:image" content="../../assets/images/linkedin-banner.webp">

    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image">
    <meta property="twitter:title" content="${project.title} | Hazem Ahmed Salem">
    <meta property="twitter:description" content="${project.shortDescription}">
    <meta property="twitter:image" content="../../assets/images/linkedin-banner.webp">

    <!-- Favicon -->
    <link rel="icon" type="image/svg+xml" href="../../favicon.svg">

    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">

    <!-- Stylesheets -->
    <link rel="stylesheet" href="../../css/reset.css">
    <link rel="stylesheet" href="../../css/variables.css">
    <link rel="stylesheet" href="../../css/base.css">
    <link rel="stylesheet" href="../../css/components.css">
    <link rel="stylesheet" href="../../css/sections.css">
    <link rel="stylesheet" href="../../css/projects.css">
    <link rel="stylesheet" href="../../css/responsive.css">
</head>
<body data-project-slug="${project.slug}">
    <div class="bg-grid-overlay" aria-hidden="true"></div>

    <!-- Navigation Header -->
    <header class="header-nav" id="main-header">
        <div class="container nav-container">
            <a href="../../index.html" class="nav-logo" aria-label="Hazem Salem Home">
                <span>HAZEM SALEM</span>
                <span class="nav-logo-tag">BACKEND</span>
            </a>

            <nav class="nav-links" aria-label="Primary Navigation">
                <a href="../../index.html#about" class="nav-link">About</a>
                <a href="../../index.html#stack" class="nav-link">Stack</a>
                <a href="../index.html" class="nav-link active">Projects</a>
                <a href="../../index.html#education" class="nav-link">Education</a>
                <a href="../../index.html#contact" class="nav-link">Contact</a>
            </nav>

            <div class="nav-actions">
                <a href="https://github.com/Hazem-Ahmed-Salem" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" aria-label="GitHub Profile">
                    <span>GitHub</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
                </a>
                <button type="button" class="mobile-nav-toggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobile-nav">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </div>
    </header>

    <!-- Mobile Navigation Drawer -->
    <div class="mobile-nav-backdrop" aria-hidden="true"></div>
    <div class="mobile-nav-menu" id="mobile-nav" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
        <a href="../../index.html#about" class="nav-link">About</a>
        <a href="../../index.html#stack" class="nav-link">Technical Stack</a>
        <a href="../index.html" class="nav-link active">All Projects</a>
        <a href="../../index.html#education" class="nav-link">Education</a>
        <a href="../../index.html#contact" class="nav-link">Contact</a>
        <a href="https://github.com/Hazem-Ahmed-Salem" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="margin-top: 1.5rem;">
            <span>GitHub Profile</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
        </a>
    </div>

    <main id="main-content">
        <div id="project-detail-container">
            <!-- Project Hero -->
            <section class="project-detail-hero">
                <div class="container" id="project-hero-mount">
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
                </div>
            </section>

            <!-- Main Content Layout -->
            <div class="container project-detail-layout">
                <div class="detail-content-column" id="project-content-mount">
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
                </div>

                <!-- Sticky Metadata Sidebar -->
                <aside class="detail-sidebar" id="project-sidebar-mount" aria-label="Project Metadata">
                    <div class="sidebar-card">
                        <div class="sidebar-heading">On This Page</div>
                        <ul class="sidebar-toc-list">${tocHtml}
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
                </aside>
            </div>

            <!-- Adjacent Projects Navigation Footer -->
            <div class="container project-detail-nav-footer" id="project-adjacent-nav-mount">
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
            </div>
        </div>
    </main>

    <!-- Footer -->
    <footer class="footer">
        <div class="container footer-content">
            <div class="footer-left">
                <span class="mono" style="font-size: 0.825rem; color: var(--text-muted);">&copy; <span id="current-year">2026</span> Hazem Ahmed Salem. Built with standard web technologies.</span>
            </div>
            <div class="footer-right">
                <a href="#main-header" class="btn btn-ghost btn-sm">
                    <span>Back to Top &uarr;</span>
                </a>
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script type="module">
        import { initNavigation } from '../../js/navigation.js';
        import { initProjectDetail } from '../../js/project-detail.js';

        document.addEventListener('DOMContentLoaded', () => {
            initNavigation();
            initProjectDetail('${project.slug}');

            const yearEl = document.getElementById('current-year');
            if (yearEl) {
                yearEl.textContent = new Date().getFullYear();
            }
        });
    </script>
</body>
</html>
`;

    const destFile = path.join(slugDir, 'index.html');
    fs.writeFileSync(destFile, pageHtml.trim(), 'utf-8');
    console.log(`Generated: projects/${project.slug}/index.html`);
});

console.log('Static project detail pages generated successfully.');
