/**
 * Automated Verification Script
 * Validates links, files, projects data, and DOM structure
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROJECTS, CATEGORIES } from '../js/projects-data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('--- Starting System Verification ---');

// 1. Verify PROJECTS data
console.log(`[1] Verifying PROJECTS data store (${PROJECTS.length} projects)...`);
if (PROJECTS.length !== 10) {
    throw new Error(`Expected 10 projects, found ${PROJECTS.length}`);
}

PROJECTS.forEach(p => {
    if (!p.id || !p.slug || !p.title || !p.category || !p.shortDescription) {
        throw new Error(`Project ${p.id || 'unknown'} is missing required core fields`);
    }
    if (!p.overview || !p.problem || !p.solution || !p.learnings) {
        throw new Error(`Project ${p.slug} is missing case study detail fields`);
    }
    if (typeof p.is_live !== 'boolean') {
        throw new Error(`Project ${p.slug} is missing boolean field is_live`);
    }
    if (!CATEGORIES.some(c => c.id === p.category)) {
        throw new Error(`Project ${p.slug} has invalid category: ${p.category}`);
    }
});
console.log('    ✓ All projects validated.');

// 2. Verify static pages exist
console.log('[2] Verifying static HTML files exist for all projects...');
PROJECTS.forEach(p => {
    const pagePath = path.join(rootDir, 'projects', p.slug, 'index.html');
    if (!fs.existsSync(pagePath)) {
        throw new Error(`Missing detail page for ${p.slug} at ${pagePath}`);
    }
    const content = fs.readFileSync(pagePath, 'utf-8');
    if (!content.includes(p.title)) {
        throw new Error(`Detail page for ${p.slug} missing project title in HTML`);
    }
    if (!content.includes('System Architecture &amp; Data Flow') && p.architecture) {
        throw new Error(`Detail page for ${p.slug} missing architecture section`);
    }
});
console.log(`    ✓ All ${PROJECTS.length} static project detail pages exist and contain valid content.`);

// 3. Verify projects/index.html
console.log('[3] Verifying projects/index.html...');
const cataloguePath = path.join(rootDir, 'projects', 'index.html');
if (!fs.existsSync(cataloguePath)) {
    throw new Error('projects/index.html does not exist');
}
const catalogueContent = fs.readFileSync(cataloguePath, 'utf-8');
if (!catalogueContent.includes('id="projects-catalogue-grid"')) {
    throw new Error('Missing #projects-catalogue-grid in projects/index.html');
}
if (!catalogueContent.includes('id="projects-filter-bar"')) {
    throw new Error('Missing #projects-filter-bar in projects/index.html');
}
console.log('    ✓ projects/index.html verified.');

// 4. Verify index.html navigation and no inline projects section
console.log('[4] Verifying index.html...');
const indexPath = path.join(rootDir, 'index.html');
const indexContent = fs.readFileSync(indexPath, 'utf-8');
if (!indexContent.includes('projects/index.html')) {
    throw new Error('index.html does not link to projects/index.html');
}
if (indexContent.includes('id="projects"') || indexContent.includes('href="#projects"')) {
    throw new Error('index.html should not contain #projects section or #projects links');
}
console.log('    ✓ index.html verified.');

// 5. Verify sitemap.xml
console.log('[5] Verifying sitemap.xml...');
const sitemapPath = path.join(rootDir, 'sitemap.xml');
const sitemapContent = fs.readFileSync(sitemapPath, 'utf-8');
PROJECTS.forEach(p => {
    if (!sitemapContent.includes(`/projects/${p.slug}/`)) {
        throw new Error(`sitemap.xml missing URL for ${p.slug}`);
    }
});
console.log('    ✓ sitemap.xml contains all project URLs.');

console.log('--- All Verification Checks Passed Successfully! ---');
