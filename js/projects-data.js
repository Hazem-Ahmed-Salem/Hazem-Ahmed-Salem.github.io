/**
 * Centralized Projects Data Store
 * Source of truth for all portfolio projects, categories, and detail metadata.
 *
 * Adding a new project:
 * 1. Add a new object to PROJECTS array with unique `id` and `slug`.
 * 2. Assign the appropriate category ('backend' | 'ai-ml' | 'systems' | 'fullstack').
 * 3. Set `featured: true` if it should appear in the featured showcase.
 * 4. Provide complete detail fields (overview, problem, solution, architecture, challenges, etc.).
 */

export const CATEGORIES = [
  {
    id: "all",
    label: "All Projects",
    description: "Complete catalogue across all domains",
  },
  {
    id: "backend",
    label: "Backend & APIs",
    description: "REST APIs, asynchronous services, and database architecture",
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    description:
      "Computer vision, gesture detection, and ML inference pipelines",
  },
  {
    id: "systems",
    label: "Systems & Linux",
    description:
      "Linux system automation, D-Bus daemons, and self-hosted AI compute",
  },
  {
    id: "fullstack",
    label: "Full-Stack Applications",
    description: "End-to-end web apps, e-commerce, and publishing systems",
  },
];

export const PROJECTS = [
  {
    id: "easypark",
    slug: "easypark",
    title: "EasyPark: Smart Parking Discovery System",
    shortTitle: "EasyPark",
    subtitle:
      "High-throughput geospatial parking discovery backend built with FastAPI and PostgreSQL.",
    category: "backend",
    categoryLabel: "Backend & APIs",
    featured: true,
    displayOrder: 1,
    status: "Graduation Project",
    statusType: "warning",
    badge: "GRADUATION PROJECT",
    is_live: false,
    shortDescription:
      "A parking discovery backend designed to locate available parking spaces through map interfaces, geospatial coordinate calculations, and optimized backend-to-mobile communication.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Geospatial Data",
      "REST API",
      "Mobile Integration",
      "System Design",
    ],
    highlights: [
      "Asynchronous REST API architecture using FastAPI and ASGI",
      "Geospatial coordinate calculations and radius-based bounding queries",
      "Optimized JSON payloads tailored for real-time mobile map rendering",
      "Relational database indexing separating static lot metadata from dynamic occupancy",
    ],
    overview:
      "EasyPark is an end-to-end smart parking discovery platform developed as a university graduation project. The system addresses urban traffic congestion caused by drivers searching for open parking spots. The backend services were engineered using FastAPI and PostgreSQL, providing low-latency geospatial query endpoints that mobile clients query as drivers navigate city streets.",
    problem:
      "In dense metropolitan areas, cruising for parking contributes up to 30% of urban traffic and causes significant fuel waste and driver frustration. Existing map solutions often display parking lot locations but fail to provide real-time availability, spatial proximity filtering, and lightweight mobile communication suitable for unstable cellular connections.",
    solution:
      "Engineered a dedicated asynchronous backend service using FastAPI connected to PostgreSQL. The service accepts dynamic geographic coordinates and search radiuses from mobile applications, runs spatial bounding calculations, filters parking zones by current vacancy, and streams back lightweight, serialized JSON payloads within sub-100ms response times.",
    architecture: {
      title: "Spatial Query & Availability Pipeline",
      steps: [
        {
          idx: "01",
          name: "Mobile Client Location Broadcast",
          desc: "Mobile client transmits GPS coordinates (lat/long) and viewport bounding box.",
        },
        {
          idx: "02",
          name: "FastAPI Geospatial Ingestion",
          desc: "Asynchronous route handler validates spatial bounds and executes radius math.",
        },
        {
          idx: "03",
          name: "PostgreSQL Proximity & State Filter",
          desc: "Spatial query filters candidate zones, checks live occupancy, and sorts by distance.",
        },
        {
          idx: "04",
          name: "Serialized Map Viewport Response",
          desc: "Compact JSON payload serialized and returned for zero-lag map pin rendering.",
        },
      ],
    },
    features: [
      "Asynchronous endpoint handlers built on FastAPI for concurrent request throughput",
      "Geographic distance calculation and radius bounding box filtering",
      "Relational schema indexing parking facilities, rate tariffs, and real-time bay statuses",
      "Token-based authentication and role-based permissions for parking lot operators",
      "Optimized data serialization minimizing mobile cellular bandwidth consumption",
    ],
    challenges: [
      {
        title: "High-Frequency Spatial Proximity Queries",
        description:
          "Handling frequent mobile client viewport movements required optimizing distance calculations to avoid expensive table scans on PostgreSQL.",
        solution:
          "Implemented bounding-box pre-filtering on latitude and longitude before computing exact Euclidean distances, drastically reducing query latency under load.",
      },
      {
        title: "Separating Static Metadata from Volatile Occupancy",
        description:
          "Parking facility properties (names, addresses, operating hours) are static, while bay occupancy fluctuates every second.",
        solution:
          "Decoupled relational schema into static lot definitions and a normalized live occupancy state table, enabling efficient caching and fast updates.",
      },
    ],
    learnings:
      "Deepened practical expertise in asynchronous Python programming (FastAPI / ASGI event loops), spatial indexing strategies in relational databases, and designing robust API contracts between mobile clients and backend microservices.",
    github: null,
    githubNote: "Internal Academic Repository (Graduation Project)",
    demo: null,
    docs: null,
    image: null,
  },
  {
    id: "aibak-ecommerce",
    slug: "aibak-ecommerce",
    title: "AiBAK: Custom Printing & Packaging E-Commerce",
    shortTitle: "AiBAK E-Commerce",
    subtitle:
      "Bilingual Arabic-first RTL & English e-commerce platform for custom printing and packaging with configurable pricing and artwork workflows.",
    category: "fullstack",
    categoryLabel: "Full-Stack Applications",
    featured: true,
    displayOrder: 2,
    status: "Production",
    statusType: "success",
    badge: "AI-ASSISTED PRODUCTION",
    is_live: true,
    shortDescription:
      "A bilingual e-commerce platform for a printing and packaging business featuring configurable products, resumable artwork uploads, order management, Paymob payments, and a Filament admin panel.",
    technologies: [
      "PHP 8.4",
      "Laravel 12",
      "React 18",
      "TypeScript",
      "Inertia.js",
      "Tailwind CSS",
      "Filament v3",
      "MySQL / MariaDB",
      "Vite",
      "Resumable.js",
      "Paymob",
      "Pest PHP",
      "Vitest",
      "Playwright",
      "Larastan",
      "Sentry",
    ],
    highlights: [
      "AI-assisted full-stack Laravel 12 & PHP 8.4 application built end-to-end",
      "React 18 & TypeScript SPA-like storefront bridged via Inertia.js",
      "Configurable printing products with quantity tiers, modifiers, and server-side pricing",
      "Resumable chunked artwork uploads with PDF page-count and DPI preflight checks",
      "Paymob online checkout alongside manual receipt verification workflows",
      "Filament v3 administrative panel for orders, quotes, retention holds, and staff roles",
      "Arabic-first RTL and English localization across storefront and admin",
    ],
    overview:
      "AiBAK is a bilingual e-commerce platform designed for a custom printing and packaging business. Unlike a conventional online store, products feature configurable specifications such as dimensions, materials, quantities, and custom print artwork. The application unifies customer shopping workflows, server-side pricing, order processing, payment handling, and business administration.",
    problem:
      "Standard off-the-shelf e-commerce platforms struggle with custom printing requirements: customers must configure multi-dimensional product specs, upload large print-ready artwork files reliably, and receive accurate tiered pricing, while staff need dedicated tools to inspect artwork, verify payments, and manage custom quote requests.",
    solution:
      "Built an AI-assisted Laravel 12 and React/TypeScript application using Inertia.js. The platform implements server-side pricing engines for configurable products, Resumable.js chunked artwork uploads with PDF preflight validation, Paymob and manual receipt payment workflows, and a Filament v3 back-office for operations.",
    architecture: {
      title: "Laravel + Inertia.js + React Monolith",
      steps: [
        {
          idx: "01",
          name: "Bilingual React & TypeScript Storefront",
          desc: "Arabic-first RTL and English UI built with React 18, Tailwind CSS, and Inertia.js.",
        },
        {
          idx: "02",
          name: "Laravel Pricing & Configurator Engine",
          desc: "Server-side validation of product variations, quantity tiers, modifiers, and custom quotes.",
        },
        {
          idx: "03",
          name: "Resumable Artwork Ingestion & Preflight",
          desc: "Chunked uploads via Resumable.js with server-side PDF page-count and DPI inspection.",
        },
        {
          idx: "04",
          name: "Checkout, Paymob & MySQL Persistence",
          desc: "Persistent carts, order snapshots, Paymob online payments, and manual receipt verification.",
        },
        {
          idx: "05",
          name: "Filament v3 Operations Panel",
          desc: "Role-based admin dashboard for managing orders, quotes, artwork retention, and customers.",
        },
      ],
    },
    features: [
      "Bilingual Interface: Arabic-first and English interfaces with full right-to-left (RTL) layout support",
      "Configurable Products: Product variations, custom modifiers, and quantity-based pricing tiers",
      "Pricing & Custom Quotes: Server-side pricing workflows and custom quote requests for bespoke print jobs",
      "Resumable Artwork Uploads: Chunked uploads via Resumable.js with server-side validation and storage",
      "Artwork Preflight Inspection: Automated PDF page-count and DPI checks for submitted print files",
      "Order Management: Persistent shopping carts, checkout, order history, and immutable order snapshots",
      "Payment Workflows: Paymob online payment integration plus manual payment receipt verification",
      "Customer Dashboard: Saved addresses, business profiles, order tracking, and one-click reorders",
      "Filament v3 Admin Panel: Centralized management for products, orders, quotes, coupons, shipping, and staff",
      "Artwork Retention Policies: Configurable expiration notifications, audit records, and manual retention holds",
      "Role-Based Access Control: Granular authentication and authorization policies for staff and administrators",
    ],
    challenges: [
      {
        title: "Ramping Up on an Unfamiliar PHP/Laravel Stack",
        description:
          "Delivering a production-grade PHP 8.4 and Laravel 12 application with no prior PHP experience while maintaining strict code quality.",
        solution:
          "Combined AI-assisted development with rigorous code review, Larastan static analysis, and automated Pest PHP, Vitest, and Playwright test suites.",
      },
      {
        title: "Full-Stack Type Safety Across Laravel & React",
        description:
          "Keeping data contracts consistent between Laravel backend controllers and React/TypeScript views across Inertia.js.",
        solution:
          "Structured explicit Inertia prop payloads and TypeScript interfaces for product configurators, carts, and checkout states.",
      },
      {
        title: "Custom Product Configuration & Tiered Pricing",
        description:
          "Supporting products with dynamic combinations of sizes, finishes, modifiers, and quantity-based pricing without client-side tampering.",
        solution:
          "Centralized all price calculation and modifier validation in server-side Laravel services with immutable order snapshots at checkout.",
      },
      {
        title: "Reliable Large Print Artwork Uploads",
        description:
          "Standard single-request uploads fail frequently on large print PDFs over unstable connections.",
        solution:
          "Integrated Resumable.js chunked uploads paired with server-side assembly, PDF DPI/page-count preflight checks, and retention policies.",
      },
      {
        title: "Unified Order, Quote & Payment Verification",
        description:
          "Coordinating custom quote approvals, Paymob callbacks, and manual bank-transfer receipt verification in one workflow.",
        solution:
          "Modeled clear order/payment state transitions in Laravel and exposed streamlined review actions inside the Filament v3 admin panel.",
      },
    ],
    learnings:
      "Gained hands-on production experience with PHP 8.4, Laravel 12, Inertia.js, and Filament v3 alongside React and TypeScript. Learned how to architect configurable pricing engines, reliable chunked file-upload pipelines, and bilingual RTL interfaces while using AI-assisted workflows responsibly through static analysis (Larastan) and end-to-end testing (Pest, Vitest, Playwright).",
    github: null,
    githubNote: "Private Client Repository (Production)",
    demo: "https://aibak.online",
    docs: null,
    image: "assets/images/aibak/ar-home.png",
    images: [
      {
        url: "assets/images/aibak/ar-home.png",
        caption: "الصفحة الرئيسية (Homepage RTL) — https://aibak.online/",
        alt: "AiBAK Printing Arabic RTL homepage showing hero section, search bar, and featured products",
      },
      {
        url: "assets/images/aibak/ar-exclusive-showcase.jpg",
        caption:
          "المنتجات الحصرية الأكثر طلباً (Exclusive Products Showcase) — https://aibak.online/",
        alt: "AiBAK Printing Arabic RTL exclusive featured products interactive showcase",
      },
      {
        url: "assets/images/aibak/ar-shop.png",
        caption:
          "متجر أيبك (Shop Catalog & Filters) — https://aibak.online/shop",
        alt: "AiBAK Printing Arabic RTL shop catalog with category filters and 4-column product grid",
      },
      {
        url: "assets/images/aibak/ar-shop-products.png",
        caption:
          "تصفح المنتجات (Product Grid & Pricing) — https://aibak.online/shop",
        alt: "AiBAK Printing Arabic RTL shop product grid showing 8 products with discounts and pricing",
      },
      {
        url: "assets/images/aibak/ar-product-detail.png",
        caption:
          "صفحة المنتج والخصومات (Product Detail & Bulk Tiers) — https://aibak.online/products/",
        alt: "AiBAK Printing Arabic RTL product detail page for Traxx Medium Stamp with bulk discount tiers",
      },
      {
        url: "assets/images/aibak/ar-about-us.png",
        caption: "من نحن (About Us) — https://aibak.online/about-us",
        alt: "AiBAK Printing Arabic RTL About Us page",
      },
    ],
  },
  {
    id: "omarchy-power-display",
    slug: "omarchy-power-display",
    title: "Omarchy Power & Display Profiles",
    shortTitle: "Omarchy Power & Display",
    subtitle:
      "All-in-one power, battery health, and multi-monitor display management for Omarchy.",
    category: "systems",
    categoryLabel: "Systems & Linux",
    featured: true,
    displayOrder: 4,
    status: "Active Open Source",
    statusType: "success",
    badge: "OMARCHY PLUGIN",
    is_live: true,

    shortDescription:
      "An all-in-one Omarchy plugin combining battery health monitoring, power profiles, watt history, CPU usage, multi-monitor refresh-rate automation, power-saving controls, and low-battery alerts.",

    technologies: [
      "Arch Linux",
      "Omarchy",
      "Hyprland",
      "Quickshell",
      "Qt 6 QML",
      "JavaScript",
      "UPower",
      "D-Bus",
      "Hyprland IPC",
      "Power Profiles",
      "NetworkManager",
      "sysfs",
    ],

    highlights: [
      "Real-time battery health, capacity, cycle count, and remaining-time information",
      "Persistent 15-minute power-consumption graph",
      "AC and battery power-profile preferences",
      "Automatic multi-monitor refresh-rate switching with resolution preservation",
      "Integrated power-saving controls for brightness, Wi-Fi, animations, GPU DPM, and AMD panel power",
      "Configurable low-battery alert service",
      "Native Omarchy status-bar widget and interactive control panel",
    ],

    overview:
      "Omarchy Power & Display Profiles is an all-in-one power and display management plugin for the Omarchy shell. It combines the battery monitoring, watt graphing, CPU profiling, and power-profile functionality of austraz.power with the multi-monitor, resolution-preserving refresh-rate automation from battery-display-profiles.",

    problem:
      "Omarchy users need multiple tools to monitor battery health, manage power profiles, control display refresh rates, and configure power-saving behavior. High-refresh-rate displays can also consume unnecessary battery power when running unplugged.",

    solution:
      "Built a unified Quickshell plugin that brings battery telemetry, power profiles, display refresh automation, power-saving options, and low-battery alerts into one status-bar widget and interactive control panel.",

    architecture: {
      title: "Omarchy Power Management Architecture",
      steps: [
        {
          idx: "01",
          name: "Power & Battery Data",
          desc: "UPower, D-Bus, sysfs, and Linux utilities provide battery and power information.",
        },
        {
          idx: "02",
          name: "Service Supervisor",
          desc: "Service.qml coordinates the power, display, and battery-alert services.",
        },
        {
          idx: "03",
          name: "Power Profiles",
          desc: "PowerProfileService manages Power Saver, Balanced, and Performance profiles independently for AC and battery.",
        },
        {
          idx: "04",
          name: "Display Automation",
          desc: "DisplayRefreshService detects monitors and switches their AC/battery refresh-rate profiles.",
        },
        {
          idx: "05",
          name: "Hyprland Control",
          desc: "DisplayController safely applies and verifies monitor refresh-rate changes through Hyprland IPC.",
        },
        {
          idx: "06",
          name: "Omarchy UI",
          desc: "Panel.qml and PowerChart.qml expose battery, power, display, and power-saving controls through the shell.",
        },
      ],
    },

    features: [
      "Battery health, capacity, cycle count, and remaining-time tracking",
      "15-minute persisted watt-history graph",
      "Top CPU usage visualization while the panel is open",
      "Power Saver, Balanced, and Performance profiles",
      "Independent AC and battery profile preferences",
      "Automatic multi-monitor detection and hotplug support",
      "Per-monitor AC and battery refresh-rate profiles",
      "Resolution-preserving refresh-rate switching",
      "Manual refresh-rate overrides",
      "Brightness and Wi-Fi power-saving controls",
      "Hyprland animation and GPU DPM power-saving controls",
      "AMD panel-power controls",
      "Configurable 5–40% low-battery threshold",
      "Headless low-battery alert service",
      "Native Omarchy status-bar widget and flyout panel",
      "Automated validation and unit tests",
    ],

    challenges: [
      {
        title: "Unifying Power and Display Management",
        description:
          "Battery monitoring, power profiles, display automation, and alerts involve different system interfaces.",
        solution:
          "Separated responsibilities into dedicated Quickshell services coordinated by a central supervisor.",
      },
      {
        title: "Safe Multi-Monitor Refresh Switching",
        description:
          "Displays have different supported resolutions and refresh rates and can be hotplugged at runtime.",
        solution:
          "Implemented per-monitor profiles, strict resolution preservation, mode validation, and post-switch verification through Hyprland IPC.",
      },
      {
        title: "Power Monitoring Without Excessive Overhead",
        description:
          "Power graphs require sampling while the plugin itself should remain lightweight.",
        solution:
          "Used 10-second background sampling and 5-second sampling while the panel is open, with history persisted across restarts.",
      },
      {
        title: "Reliable Low-Battery Alerts",
        description:
          "Battery warnings must work even when the interactive panel is closed.",
        solution:
          "Added a dedicated headless alert service with a configurable 5–40% threshold.",
      },
    ],

    learnings:
      "Deepened my experience with Omarchy, Quickshell, QML, UPower, D-Bus, sysfs, Hyprland IPC, multi-monitor management, Linux power profiles, desktop power optimization, persistent state, and system-level plugin architecture.",

    github: "https://github.com/Hazem-Ahmed-Salem/omarchy-power-display",
    demo: "https://plugins.omarchy.org/plugin.html?id=hazem.power",
    docs: "https://github.com/Hazem-Ahmed-Salem/omarchy-power-display#readme",

    images: [
      {
        url: "https://raw.githubusercontent.com/Hazem-Ahmed-Salem/omarchy-power-display/master/assets/panel_flyout.png",
        caption: "Omarchy Power & Display — interactive control panel",
        alt: "Omarchy Power and Display Profiles interactive control panel showing battery statistics, watt history, power profiles, display refresh controls, and power-saving options",
      },
      {
        url: "https://raw.githubusercontent.com/Hazem-Ahmed-Salem/omarchy-power-display/master/assets/bar_widget.png",
        caption: "Omarchy Power & Display — status bar widget",
        alt: "Omarchy Power and Display Profiles status bar widget showing real-time battery status and power information",
      },
    ],
  },
  {
    id: "battery-display-profiles",
    slug: "battery-display-profiles",
    title: "Battery Display Profiles",
    shortTitle: "Battery Display Profiles",
    subtitle:
      "Native Omarchy 4 plugin that automatically switches display refresh rates based on AC or battery power across multiple monitors.",
    category: "systems",
    categoryLabel: "Systems & Linux",
    featured: true,
    displayOrder: 5,
    status: "Active Open Source",
    statusType: "success",
    badge: "OMARCHY PLUGIN",
    is_live: true,

    shortDescription:
      "A native Omarchy 4 and Quickshell plugin that automatically manages monitor refresh rates based on power state. It detects connected displays, preserves their resolution, applies independent AC and battery profiles, and provides an interactive Quattro bar widget for manual control.",

    technologies: [
      "Arch Linux",
      "Omarchy 4",
      "Hyprland",
      "Quickshell",
      "QML",
      "UPower",
      "D-Bus",
      "Hyprland IPC",
      "Lua Runtime Evaluation",
      "JSON Configuration",
    ],

    highlights: [
      "Zero-polling reactive power-state tracking through Quickshell.Services.UPower",
      "Automatic multi-monitor discovery and independent per-display profiles",
      "Strict resolution preservation while changing only the refresh rate",
      "Automatic AC and battery refresh-rate selection based on available hardware modes",
      "Interactive Omarchy Quattro bar widget with monitor tabs and quick refresh controls",
      "Self-healing configuration that validates saved display modes before applying them",
      "Hotplug-aware monitor management with disconnected-display safety",
      "MIT licensed open-source Omarchy plugin",
    ],

    overview:
      "Battery Display Profiles is a native Omarchy 4 plugin designed to make high-refresh-rate displays more power-efficient without sacrificing the user experience when connected to AC power. The plugin reacts to power-state changes and automatically applies separate refresh-rate profiles for AC and battery operation. It also manages multiple monitors independently, preserves the active display resolution, and exposes a native Quattro bar interface for configuring and overriding profiles.",

    problem:
      "High-refresh-rate laptop displays can consume unnecessary battery power when running at their maximum refresh rate while unplugged. Manually changing display refresh rates is inconvenient, and external monitors introduce additional complexity because each display may have different resolutions and supported refresh-rate modes.",

    solution:
      "Built a reactive Omarchy and Quickshell plugin that automatically discovers connected displays and associates each monitor with an AC profile and a battery profile. Power-state changes are handled through Quickshell UPower signals, while monitor hotplugging is handled through reactive Quickshell screen signals. The plugin validates available modes, preserves the current resolution, and uses Hyprland IPC to apply only the required display mode change.",

    architecture: {
      title: "Reactive Power-Aware Display Control",
      steps: [
        {
          idx: "01",
          name: "Power State Detection",
          desc: "Quickshell.Services.UPower exposes the current AC/battery state through reactive signals without polling.",
        },
        {
          idx: "02",
          name: "Monitor Discovery",
          desc: "Quickshell.screens reacts to connected and disconnected displays and keeps the configured monitor profiles synchronized with the current hardware.",
        },
        {
          idx: "03",
          name: "Profile Reconciliation",
          desc: "Service.qml evaluates each active monitor, selects or validates its AC/battery mode, and maintains the per-monitor application queue.",
        },
        {
          idx: "04",
          name: "Mode Validation",
          desc: "DisplayController.qml filters available modes to the active resolution and normalizes refresh rates with floating-point tolerance before applying changes.",
        },
        {
          idx: "05",
          name: "Hyprland IPC Dispatch",
          desc: "The plugin uses Hyprland Lua runtime evaluation through hyprctl to update only the target monitor output and mode.",
        },
        {
          idx: "06",
          name: "Hardware Verification",
          desc: "After switching modes, the controller queries Hyprland monitor information to verify that the requested display mode was actually applied.",
        },
      ],
    },

    features: [
      "Zero-touch display auto-detection for internal, HDMI, DisplayPort, and USB-C monitors",
      "Independent AC and battery profiles for every configured monitor",
      "Strict resolution preservation when changing refresh rates",
      "Support for rotated and portrait displays",
      "Smart AC mode selection using the highest available refresh rate at the current resolution",
      "Smart battery mode selection using the lowest smooth refresh rate while avoiding unsuitable 24/30 Hz modes",
      "Persistent user-selected refresh-rate profiles stored in Omarchy shell configuration",
      "Multi-layered self-healing for invalid, missing, or outdated display profiles",
      "Strict multi-monitor isolation without modifying window layout, scaling, transforms, VRR, or workspace bindings",
      "Reactive monitor hotplug handling",
      "Live configuration watching for immediate profile updates",
      "Native Quattro status bar widget",
      "Monitor tabs with connection and enabled-state indicators",
      "Quick manual refresh-rate controls",
      "Interactive AC and battery profile selectors",
      "Disconnected-monitor safety",
      "Automated testing support through the repository test suite",
    ],

    challenges: [
      {
        title: "Power-Aware Display Switching Without Polling",
        description:
          "A continuously running polling loop would unnecessarily consume resources and undermine the goal of saving battery power.",
        solution:
          "Used Quickshell.Services.UPower.onBattery as a reactive signal so the plugin responds directly to power-state changes without timer loops, sleep-based polling, or a separate daemon.",
      },
      {
        title: "Supporting Multiple Monitors Independently",
        description:
          "Laptop users may connect external HDMI, DisplayPort, or USB-C monitors with completely different resolutions and refresh-rate capabilities.",
        solution:
          "Implemented per-monitor profiles and reconciliation logic that discovers displays dynamically, keeps their settings independent, and applies modes through targeted Hyprland monitor commands.",
      },
      {
        title: "Changing Refresh Rate Without Changing Resolution",
        description:
          "A display may support many refresh rates across multiple resolutions, so blindly selecting a refresh rate can accidentally switch the display resolution.",
        solution:
          "DisplayController.qml filters available modes against the display’s current resolution before selecting or applying a refresh rate.",
      },
      {
        title: "Invalid or Outdated Saved Profiles",
        description:
          "Hardware configurations can change when monitors are replaced, resolutions change, or previously saved refresh modes are no longer available.",
        solution:
          "The plugin validates configured modes against the currently available hardware modes and falls back to verified automatically detected defaults instead of applying an invalid configuration.",
      },
      {
        title: "Safe Hotplug Handling",
        description:
          "External displays can disappear or reconnect while the plugin is running, requiring configuration state to remain consistent without repeatedly failing display commands.",
        solution:
          "Reactive Quickshell screen tracking reconciles connected monitors while preserving disconnected monitor configurations and skipping unavailable displays safely.",
      },
    ],

    learnings:
      "This project provided hands-on experience with Linux desktop internals, the Omarchy plugin architecture, Quickshell and QML, reactive programming, UPower-based power-state events, Hyprland IPC, multi-monitor management, hardware capability validation, persistent configuration, and defensive system-level UI automation.",

    github: "https://github.com/Hazem-Ahmed-Salem/battery-display-profiles",
    demo: "https://plugins.omarchy.org/plugin.html?id=hazem.battery.display",
    docs: "https://github.com/Hazem-Ahmed-Salem/battery-display-profiles#readme",
    image:
      "https://raw.githubusercontent.com/Hazem-Ahmed-Salem/battery-display-profiles/master/preview.png",
  },
  {
    id: "market-website",
    slug: "market-website",
    title: "Market Website — Full-Stack E-Commerce Platform",
    shortTitle: "Market Website",
    subtitle:
      "Full-stack Django & DRF e-commerce platform with product management, shopping cart, order workflows, and role-based admin tools.",
    category: "fullstack",
    categoryLabel: "Full-Stack Applications",
    featured: true,
    displayOrder: 6,
    status: "In Development",
    statusType: "info",
    badge: "TEAM PROJECT",
    is_live: false,
    shortDescription:
      "A Django and Django REST Framework e-commerce platform supporting customer shopping workflows, checkout, order tracking, and role-based administrative operations.",
    technologies: [
      "Python",
      "Django 5.2",
      "Django REST Framework",
      "SQLite",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Pandas",
      "NumPy",
      "Scikit-learn",
    ],
    highlights: [
      "Full-stack frontend and backend development with Django 5.2 and DRF",
      "Core e-commerce workflows: catalog search, cart, checkout, and order tracking",
      "Role-based administrative interfaces for managers, inventory staff, and drivers",
      "Team collaboration integrating ML product recommendations and price prediction",
    ],
    overview:
      "Market Website is a full-stack e-commerce application developed as a team project. It provides customers with a complete online shopping experience while equipping staff with administrative tools for managing products, users, inventory, and orders.",
    problem:
      "The project needed an integrated e-commerce platform where customers could browse products, manage shopping carts, and track orders, while multiple staff roles could concurrently manage store inventory, deliveries, and operations.",
    solution:
      "Developed frontend and backend functionality using Django 5.2 and Django REST Framework, connecting responsive HTML/CSS/JS templates and REST endpoints to a relational SQLite schema with role-based access control.",
    architecture: {
      title: "Django & DRF E-Commerce Architecture",
      steps: [
        {
          idx: "01",
          name: "Storefront & Admin Templates",
          desc: "Responsive HTML5, CSS3, and JavaScript interfaces for shoppers and store staff.",
        },
        {
          idx: "02",
          name: "Django Views & DRF API Layer",
          desc: "Handles product catalog filtering, cart mutations, checkout, and REST endpoints.",
        },
        {
          idx: "03",
          name: "Role-Based Auth & Order Workflows",
          desc: "Enforces permissions across customers, managers, inventory staff, and delivery drivers.",
        },
        {
          idx: "04",
          name: "SQLite Persistence & ML Insights",
          desc: "Stores catalog, inventory, and order records alongside teammate-built ML recommendations.",
        },
      ],
    },
    features: [
      "User Authentication: Registration, login, and customer profile management",
      "Product Catalog: Category browsing, keyword search, and product recommendations",
      "Shopping Cart: Add/remove items, adjust quantities, and persist cart state",
      "Order Management: End-to-end checkout, order history, and delivery status tracking",
      "Administrative Panel: Product CRUD operations, user management, inventory, and sales analytics",
      "Role-Based Access Control: Dedicated views for managers, inventory managers, employees, drivers, and customers",
      "Machine Learning Integration: Product recommendation and price prediction modules contributed by a teammate",
    ],
    challenges: [
      {
        title: "Connecting Frontend Interfaces with Backend APIs",
        description:
          "Coordinating dynamic cart and catalog interactions between vanilla JavaScript/HTML templates and Django/DRF endpoints.",
        solution:
          "Standardized JSON response payloads in Django REST Framework views and wired clean fetch handlers for seamless UI updates.",
      },
      {
        title: "Coupled E-Commerce State & Inventory Workflows",
        description:
          "Keeping product stock, active shopping carts, checkout validation, and order histories synchronized.",
        solution:
          "Structured normalized Django ORM models linking cart items, order line items, and inventory counts with server-side validation at checkout.",
      },
      {
        title: "Multi-Role Operational Access",
        description:
          "Supporting distinct operational permissions for managers, inventory staff, delivery drivers, and customers.",
        solution:
          "Implemented role-based decorators and permission checks across Django views and administrative dashboards.",
      },
    ],
    learnings:
      "Strengthened practical skills in Django 5.2, Django REST Framework, relational data modeling for e-commerce, and full-stack team collaboration—integrating backend workflows with frontend interfaces and teammate-built machine learning modules.",
    github: "https://github.com/Hazem-Ahmed-Salem/Market-Website",
    githubNote: null,
    demo: null,
    docs: null,
    image: "assets/images/market-website/01-home.png",
    images: [
      {
        url: "assets/images/market-website/01-home.png",
        caption: "Storefront Home — Hero Banner & Shop by Category",
        alt: "ShopEasy storefront homepage with hero banner and category cards",
      },
      {
        url: "assets/images/market-website/02-all-products.png",
        caption: "All Products Catalog — 4-Column Product Grid",
        alt: "ShopEasy all products catalog grid with pricing and Add to Cart actions",
      },
      {
        url: "assets/images/market-website/03-category-electronics.png",
        caption: "Category Filter — Electronics Listing",
        alt: "ShopEasy filtered Electronics category listing",
      },
      {
        url: "assets/images/market-website/04-product-detail.png",
        caption: "Product Detail — Specifications, Stock & Add to Cart",
        alt: "ShopEasy product detail page for Samsung 49-Inch Curved Gaming Monitor",
      },
      {
        url: "assets/images/market-website/05-wishlist.png",
        caption: "My Wishlist — Saved Items & Quick Cart Actions",
        alt: "ShopEasy user wishlist page showing saved products",
      },
      {
        url: "assets/images/market-website/06-cart.png",
        caption: "Shopping Cart — Line Items, Quantities & Checkout CTA",
        alt: "ShopEasy shopping cart page with line items and total",
      },
      {
        url: "assets/images/market-website/07-checkout.png",
        caption: "Checkout — Order Summary, VAT & Delivery Payment",
        alt: "ShopEasy split-card checkout page with order summary and delivery form",
      },
      {
        url: "assets/images/market-website/08-order-tracking.png",
        caption: "Order Tracking — Purchased Items & Status",
        alt: "ShopEasy order tracking and details page",
      },
      {
        url: "assets/images/market-website/09-user-profile.png",
        caption: "User Profile Dashboard — Account Metrics & Recent Orders",
        alt: "ShopEasy user profile dashboard with metrics and recent orders table",
      },
      {
        url: "assets/images/market-website/10-manager-dashboard.png",
        caption:
          "Manager Analytics Dashboard — Sales KPIs, Charts & Transactions",
        alt: "ShopEasy manager analytics dashboard with sales KPIs, charts, and transactions table",
      },
      {
        url: "assets/images/market-website/11-manager-monitor-prices.png",
        caption: "Manager Portal — Monitor Prices & ML Price Prediction",
        alt: "ShopEasy manager portal Product Price List with Predict Price action",
      },
      {
        url: "assets/images/market-website/12-inventory-manager-stock.png",
        caption: "Inventory Manager Portal — Track Stock Levels",
        alt: "ShopEasy inventory manager dashboard showing product stock levels",
      },
      {
        url: "assets/images/market-website/13-inventory-manager-pending-orders.png",
        caption: "Inventory Manager Portal — Pending Orders Queue",
        alt: "ShopEasy inventory manager pending orders list with Accept Order actions",
      },
      {
        url: "assets/images/market-website/14-employee-dashboard.png",
        caption: "Employee Portal — Newly Added Products & Management",
        alt: "ShopEasy employee dashboard showing newly added products",
      },
      {
        url: "assets/images/market-website/15-driver-dashboard.png",
        caption: "Driver Portal — Active Delivery Orders",
        alt: "ShopEasy driver dashboard showing active delivery order and status actions",
      },
    ],
  },
  {
    id: "personal-blog",
    slug: "personal-blog",
    title: "Personal Blog Engine",
    shortTitle: "Blog Engine",
    subtitle:
      "Full-stack publishing application built with Django, PostgreSQL, and responsive templates.",
    category: "fullstack",
    categoryLabel: "Full-Stack Applications",
    featured: false,
    displayOrder: 9,
    status: "In Development",
    statusType: "info",
    badge: null,
    is_live: false,
    shortDescription:
      "Full-stack publishing application built with Django. Includes relational database schema for posts, categorizations, user authentication, and responsive frontend templates.",
    technologies: [
      "Python",
      "Django",
      "PostgreSQL",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Relational Modeling",
    ],
    highlights: [
      "Relational schema modeling authors, articles, categories, and tags",
      "Django admin custom workflows for article drafting and publication",
      "Markdown rendering and code syntax highlighting integration",
      "Clean semantic frontend templates built with responsive CSS",
    ],
    overview:
      "A full-stack content publishing web platform engineered with Django and PostgreSQL. Provides authors with drafting, categorized publishing, and tagging capabilities while serving readers fast, semantic, and responsive blog articles.",
    problem:
      "Content management systems often suffer from bloated codebases, slow page generation, and complex dependency graphs when all that is needed is a fast, reliable publishing engine.",
    solution:
      "Developed a streamlined Django application leveraging native class-based views, clean URL slug routing, relational categorization, and server-rendered HTML templates.",
    architecture: {
      title: "Content Delivery Flow",
      steps: [
        {
          idx: "01",
          name: "URL Slug Routing",
          desc: "Clean URL paths routed through Django path converters.",
        },
        {
          idx: "02",
          name: "Published Article Filter",
          desc: "View queries PostgreSQL for published posts and category associations.",
        },
        {
          idx: "03",
          name: "Template Rendering",
          desc: "Django template engine renders semantic HTML with syntax highlighting.",
        },
      ],
    },
    features: [
      "Slug-based clean URLs optimized for search engines and readability",
      "Hierarchical categories and multi-tag filtering",
      "Django Admin customization with status filters and rich text previews",
      "User comment threads with moderation controls",
    ],
    challenges: [
      {
        title: "Clean Slug Generation & Uniqueness",
        description:
          "Post titles containing special characters or duplicate names required collision-free URL slugs.",
        solution:
          "Implemented model save override utilizing slugify with collision detection against existing database records.",
      },
    ],
    learnings:
      "Gained hands-on experience with Django class-based views, template inheritance hierarchies, model signals, and ORM relationship mappings.",
    github: "https://github.com/Hazem-Ahmed-Salem",
    demo: null,
    docs: null,
    image: null,
  },
];

/**
 * Helper to fetch a project by its unique slug or id
 */
export function getProjectBySlug(slug) {
  if (!slug) return null;
  const cleanSlug = slug.toLowerCase().trim();
  return (
    PROJECTS.find(
      (p) =>
        p.slug.toLowerCase() === cleanSlug || p.id.toLowerCase() === cleanSlug,
    ) || null
  );
}

/**
 * Helper to get adjacent projects for next/prev navigation
 */
export function getAdjacentProjects(slug) {
  const currentIndex = PROJECTS.findIndex(
    (p) => p.slug === slug || p.id === slug,
  );
  if (currentIndex === -1) return { prev: null, next: null };

  const prev =
    currentIndex > 0
      ? PROJECTS[currentIndex - 1]
      : PROJECTS[PROJECTS.length - 1];
  const next =
    currentIndex < PROJECTS.length - 1
      ? PROJECTS[currentIndex + 1]
      : PROJECTS[0];
  return { prev, next };
}

/**
 * Helper to get normalized array of images for a project
 * Supports both `image: "url"` and `images: ["url1", "url2"]` or `images: [{ url, caption, alt }]`
 */
export function getProjectImages(project) {
  if (!project) return [];
  const list = [];

  if (Array.isArray(project.images) && project.images.length > 0) {
    project.images.forEach((img, idx) => {
      if (typeof img === "string" && img.trim()) {
        list.push({
          url: img.trim(),
          caption: "",
          alt: `${project.shortTitle || project.title} preview ${idx + 1}`,
        });
      } else if (img && typeof img === "object" && img.url) {
        list.push({
          url: img.url.trim(),
          caption: img.caption || "",
          alt:
            img.alt ||
            `${project.shortTitle || project.title} preview ${idx + 1}`,
        });
      }
    });
  } else if (
    project.image &&
    typeof project.image === "string" &&
    project.image.trim()
  ) {
    list.push({
      url: project.image.trim(),
      caption: "",
      alt: `${project.shortTitle || project.title} preview`,
    });
  }

  return list;
}

/**
 * Helper to get the primary thumbnail image for a project, or null if none provided
 */
export function getProjectThumbnail(project) {
  const images = getProjectImages(project);
  return images.length > 0 ? images[0].url : null;
}
