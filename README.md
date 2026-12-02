# Hazem Salem — Developer Portfolio

A fast, modern, static developer portfolio for **Hazem Salem**, Computer Science graduate specializing in:
> **Backend Engineering + AI-Integrated Systems + Software Infrastructure**

Built with semantic HTML5, modern Vanilla CSS, and modular ES JavaScript. Designed to run completely static on **GitHub Pages** with zero runtime dependencies.

---

## 🚀 Live Demo & Deployment

- **Hosted URL**: `https://hazem-ahmed-salem.github.io/`
- **Deployment**: Automatic via GitHub Actions workflow (`.github/workflows/deploy.yml`) on every push to `main` or `master`.

### Local Development

Since this portfolio is built with pure static web standards, no compilation or build step is required! You can open `index.html` directly in any browser, or use a local static server:

```bash
# Using Python 3 built-in server:
python3 -m http.server 8000

# Or using Node npx:
npx serve .
```
Then visit `http://localhost:8000` in your browser.

---

## 🛠️ Project Structure

```text
/
├── index.html                  # Main semantic portfolio single-page application
├── 404.html                    # Custom 404 error page matching dark terminal theme
├── favicon.svg                 # SVG terminal icon
├── robots.txt                  # Search engine crawl rules
├── sitemap.xml                 # XML sitemap for SEO
├── README.md                   # Documentation & maintenance guide
│
├── assets/
│   ├── images/
│   │   ├── hazem-ahmed.jpg     # Web-optimized portrait (JPEG, 1200px width)
│   │   ├── hazem-ahmed.webp    # Modern WebP high-compression format
│   │   ├── linkedin-banner.png # Optional header/social banner
│   │   └── linkedin-banner.webp
│   └── imgs/                   # Original source assets
│
├── css/
│   ├── reset.css               # Modern CSS reset & accessibility defaults
│   ├── variables.css           # Color system, fonts, and design tokens
│   ├── base.css                # Global typography, layout, scrollbars
│   ├── components.css          # Buttons, badges, cards, navigation drawer
│   ├── sections.css            # Section layouts (Hero, Philosophy, Stack, Projects, Systems, Go)
│   └── responsive.css          # Mobile-first breakpoints and touch interaction rules
│
├── js/
│   ├── main.js                 # App entry point
│   ├── navigation.js           # Sticky header, mobile drawer, IntersectionObserver active links
│   ├── animations.js           # Scroll reveals with prefers-reduced-motion compliance
│   └── projects.js             # Project interactivity & architecture visuals
│
└── .github/workflows/
    └── deploy.yml              # GitHub Actions static deployment pipeline
```

---

## 🎨 Design System & Colors

Inspired by backend terminal aesthetics combined with natural tones from Hazem's portrait:

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#0b0d0c` | Primary dark background |
| `--bg-secondary`| `#111513` | Elevated card & section background |
| `--accent-green`| `#8fbd3f` | Primary technical accent |
| `--accent-blue` | `#9caed1` | Secondary data/system accent |
| `--accent-warm` | `#d6c8bd` | Subtle highlights |
| `--accent-red`  | `#a85d50` | Small muted secondary accents (e.g. tie inspiration) |
| `--font-sans`   | `'Inter'` | Primary editorial UI typography |
| `--font-mono`   | `'JetBrains Mono'` | Technical labels, code, status badges |

---

## ✏️ Updating Your Portfolio & Projects

### 1. Adding or Editing Projects (Centralized Architecture)
All project data is stored in a single source of truth at `js/projects-data.js`.
To add or modify any project:
1. Open `js/projects-data.js`.
2. Add or edit a project entry in the `PROJECTS` array with its title, category, technologies, highlights, problem, solution, architecture, challenges, and links.
3. Save the file. The Projects page (`projects/index.html`) automatically reflects all updates, filters, and searches.
4. Run the static detail page generator to update static URLs:
   ```bash
   node scripts/build-projects.js
   ```
   This generates static `/projects/<slug>/index.html` pages with full semantic HTML, pre-rendered Open Graph tags, and clean SEO metadata.
   *(Note: `projects/detail.html?slug=<slug>` also works dynamically for any project without regenerating).*

### 2. Updating Contact / Social Links
Search for contact links in `index.html` to update with your exact URLs:
- GitHub: `https://github.com/Hazem-Ahmed-Salem`
- LinkedIn: `https://www.linkedin.com/in/hazem-salem-746520264/`
- Email: `mailto:hazem.salem.work@gmail.com`

### 3. Replacing or Updating the Portrait
Place any new image at `assets/images/hazem-ahmed.jpg` and `assets/images/hazem-ahmed.webp`. The responsive `<picture>` tag in `index.html` will automatically load it.

---

## ♿ Accessibility & Performance
- **Reduced Motion**: Full support for users with `prefers-reduced-motion: reduce`.
- **Keyboard Navigation**: Focus rings, skip links, and full Escape key support for mobile drawer.
- **Fluid Layout**: Tested across viewports from 320px mobile to ultrawide displays without horizontal overflow.
- **Fast Load Time**: Lightweight static payload with optimized WebP/JPEG assets and deferred animations.
