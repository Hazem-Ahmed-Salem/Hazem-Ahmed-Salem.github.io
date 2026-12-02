/**
 * Main Application Entry Point
 */
import { initNavigation } from './navigation.js';
import { initStack } from './stack.js';
import { initAnimations } from './animations.js';
import { initProjects } from './projects.js';

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initStack();
    initAnimations();
    initProjects();

    // Dynamic current year in footer
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Console easter egg for curious engineers
    console.log(
        '%c Hazem Salem %c Backend & AI Systems %c',
        'background:#8fbd3f; color:#0b0d0c; font-weight:bold; padding: 4px 8px; border-radius: 3px 0 0 3px;',
        'background:#171c19; color:#f2f0ea; padding: 4px 8px; border-radius: 0 3px 3px 0; border: 1px solid #8fbd3f;',
        'background:transparent'
    );
    console.log('%cInterested in the system architecture? Feel free to reach out!', 'color: #a9b0aa; font-family: monospace;');
});
