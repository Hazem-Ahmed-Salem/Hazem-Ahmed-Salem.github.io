/**
 * Technical Stack Module
 * Centralized data structure and dynamic rendering for the Engineering Stack section.
 *
 * To add a new skill:
 *   Add a string to the `skills` array of the appropriate category below (e.g. "Celery").
 *
 * To add a new category:
 *   Add a new object to `skillGroups` with `title` and `skills` (e.g. { title: "Frontend", skills: ["React", "CSS"] }).
 */

export const skillGroups = [
    {
        title: "Languages",
        skills: [
            "Python",
            "Go",
            "SQL",
            "JavaScript",
            "C"
        ]
    },
    {
        title: "Backend",
        isPrimary: true,
        badge: "Core Focus",
        skills: [
            "FastAPI",
            "Django",
            "Django REST Framework",
            "REST APIs",
            "Authentication & Authorization",
            "Async Programming",
            "Concurrency",
            "Pydantic",
            "SQLAlchemy"
        ]
    },
    {
        title: "Databases",
        skills: [
            "PostgreSQL",
            "Redis"
        ]
    },
    {
        title: "Systems & Infra",
        skills: [
            "Linux",
            "Arch Linux",
            "Docker",
            "Docker Compose",
            "Nginx",
            "Git & GitHub",
            "Bash",
            "System Design",
            "systemd"
        ]
    },
    {
        title: "AI",
        skills: [
            "Ollama",
            "Local LLMs",
            "AI Agents",
            "Hermes Agent",
            "NumPy",
            "Pandas",
            "AI Model Integration",
        ]
    }
];

/**
 * Core competencies that receive distinguished emphasis
 */
const CORE_SKILLS = new Set([
    "Python",
    "Go",
    "FastAPI",
    "Django",
    "Django REST Framework",
    "REST APIs",
    "PostgreSQL",
    "SQL",
    "Linux",
    "Git & GitHub",
    "Bash",
    "Arch Linux",
    "Docker",
    "Docker Compose",
    "Nginx",
    "System Design",
    "Authentication & Authorization",
    "Async Programming",
    "Concurrency"
]);

/**
 * Category icons map matching the dark, technical design system
 */
const CATEGORY_ICONS = {
    languages: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    backend: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>`,
    databases: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>`,
    systems: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>`,
    ai: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>`,
    ml: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>`,
    frontend: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/></svg>`,
    default: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`
};

/**
 * Resolve icon for a category group
 */
function getCategoryIcon(group) {
    if (group.icon) {
        return group.icon;
    }
    const titleLower = (group.title || '').toLowerCase().trim();
    const tokens = titleLower.split(/[\s/&,-]+/);

    // Exact word/token matching first
    for (const [key, iconSvg] of Object.entries(CATEGORY_ICONS)) {
        if (key !== 'default' && (tokens.includes(key) || titleLower === key)) {
            return iconSvg;
        }
    }

    // Substring matching for longer descriptive keys
    for (const [key, iconSvg] of Object.entries(CATEGORY_ICONS)) {
        if (key !== 'default' && key.length > 2 && titleLower.includes(key)) {
            return iconSvg;
        }
    }

    return CATEGORY_ICONS.default;
}

/**
 * Safe HTML string escape
 */
function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

/**
 * Render individual skill chip
 * Supports both string ("FastAPI") and object ({ name: "FastAPI", description: "..." })
 */
function renderSkillChip(skill) {
    const isObject = typeof skill === 'object' && skill !== null;
    const name = isObject ? skill.name : skill;
    const isCore = (isObject && skill.core === true) || CORE_SKILLS.has(name);
    const metaDescription = isObject && skill.description ? escapeHtml(skill.description) : '';
    const titleAttr = metaDescription ? ` title="${metaDescription}"` : '';
    const coreClass = isCore ? ' skill-chip--core' : '';

    return `
        <li class="skill-chip${coreClass}"${titleAttr}>
            <span class="skill-chip-name">${escapeHtml(name)}</span>
        </li>
    `.trim();
}

/**
 * Render a complete category card
 */
function renderCategoryCard(group) {
    const iconSvg = getCategoryIcon(group);
    const isPrimary = Boolean(group.isPrimary);
    const primaryClass = isPrimary ? ' stack-category-card--primary' : '';
    const badgeHtml = group.badge
        ? `<span class="tag tag-accent">${escapeHtml(group.badge)}</span>`
        : '';
    const chipsHtml = (group.skills || []).map(renderSkillChip).join('');

    return `
        <div class="card stack-category-card${primaryClass}">
            <div class="category-header">
                <h3 class="category-title">
                    <span class="category-icon" aria-hidden="true">${iconSvg}</span>
                    ${escapeHtml(group.title)}
                </h3>
                ${badgeHtml}
            </div>
            <ul class="skill-chips-list" aria-label="${escapeHtml(group.title)} skills">
                ${chipsHtml}
            </ul>
        </div>
    `.trim();
}

/**
 * Initialize and render the Technical Stack section
 */
export function initStack() {
    const container = document.getElementById('stack-categories-grid');
    if (!container) return;

    const cardsHtml = skillGroups.map(renderCategoryCard).join('\n');
    container.innerHTML = cardsHtml;
}
