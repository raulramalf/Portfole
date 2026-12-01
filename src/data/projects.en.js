// Traducciones al inglés de los textos de projects.js (por nombre de proyecto).
// Los textos de `media` y `details` van en el mismo orden que en projects.js.
export const projectsEn = {
  BrowseMe: {
    tag: "Personal project · Open source",
    description:
      "Analyses a business's public URL, runs deterministic SEO checks and uses local AI (Ollama) only to explain and prioritise what was found. Score from 0 to 10 with a public formula.",
    hrefLabel: "Visit the site",
    media: [
      "BrowseMe home page with a sample report",
      "Form to analyse a website address",
      "Report with the 0–10 score and a breakdown by area",
      "Plan to win more customers, ordered by impact on the score",
    ],
  },
  Lily: {
    tag: "Personal project · In development",
    description:
      "Lightweight operating system with its own design, in Spanish, built on Arch Linux. A single version that adapts itself to each machine: about 650 MB of RAM at idle, never above 4 GB, and installable in 15 GB of disk. In development; the code is private for now.",
    media: [
      "Lily desktop with the Desktop folder files and the taskbar",
      "Notification centre opened from the bell in the bar",
      "Lily settings: the machine, the version and the chosen level",
      "Automatic tuning to the machine: light, balanced and maximum levels",
      "Appearance: light or dark mode, accent colour and themes",
      "App store with categories and tags",
    ],
    notes:
      "Code is private while in development. Screenshots come from the desktop's test mode; memory and disk figures are measured on a 2 GB RAM QEMU virtual machine for each release.",
    details: [
      { title: "What it's based on", text: "Arch Linux as the base (pacman packages and updates) and KWin as the Wayland compositor. On top of that, everything visible is custom: the desktop, the settings app, the installer, the store, the themes and the cursors." },
      { title: "Lily Shell", text: "Desktop written in Qt Quick (QML and C++) with LayerShellQt, instead of plasmashell: taskbar with six layouts, 2D or 3D dock, Launchpad, control centre, notification centre and desktop files with selection and drag and drop." },
      { title: "Lily Settings", text: "Settings app in Qt 6/QML: network, sound, displays, appearance, security, devices, store, updates and graphical installer." },
      { title: "C tools", text: "TOML configuration validated against a schema; rros-theme generates colours, title bars, wallpapers and KDE themes; rros-apply applies the system side (zram, sysctl, nftables firewall, AppArmor, security policies)." },
      { title: "Adapts to each machine", text: "A single ISO: at every boot it checks RAM, CPU and GPU and picks the level (light, balanced or maximum), which decides effects, animations, compressed memory and services. It can also be set manually." },
      { title: "Resources", text: "Requirements: 2 GB of RAM, 2 64-bit cores and 15 GB of disk. Measured: 620–680 MB of RAM at idle and about 4 GB of installed disk. 4 GB RAM cap via systemd cgroups (apps 2.5 GB and system 1.5 GB) and systemd-oomd so it doesn't freeze." },
      { title: "Installer", text: "Installs alongside Windows or on the whole disk, with BIOS or UEFI, optional LUKS2 encryption and, on machines with more memory, Btrfs with snapshots before every update; lets you choose which apps to install." },
      { title: "Store", text: "Own catalogue of 200+ apps by category and tag, plus the Arch and Flathub repositories, with icons stored in the image and installation with a progress bar." },
      { title: "Automated tests", text: "GitHub Actions builds the ISO with archiso and boots it in QEMU: about 150 checks on the live system and after installing with BIOS, UEFI and encryption, with RAM and disk limits that fail the build if exceeded. The C tools are tested with ASan and UBSan." },
    ],
  },
  "Selecto Asesores": {
    tag: "Professional project · In development",
    description:
      "Web platform for a tax, accounting and labour advisory firm: public site with services and appointment booking, private client area and management panel for advisors. In development: calculators for clients and content automation with n8n.",
    hrefLabel: "Visit the site",
    media: [
      "Selecto Asesores home page",
      "Service catalogue and rates",
      "Public appointment booking form",
      "Private client area with appointments and documents",
      "Advisor panel with clients, appointments and documents",
      "Analytics panel with charts and KPIs",
      "Queue of tax news received from n8n awaiting approval",
    ],
    notes: "Screenshots use demo data, not real client data.",
    details: [
      { title: "Architecture", text: "Laravel 12 monolith with Inertia and Vue 3: controllers return Vue pages with no intermediate REST API." },
      { title: "Three role-based areas", text: "Public site, client area and advisor panel, separated by role middleware." },
      { title: "Secure access", text: "Authentication with two-step verification (TOTP with QR code) and password recovery." },
      { title: "Data", text: "PostgreSQL with versioned migrations: users, companies, appointments, documents, news, notifications and reports." },
      { title: "Analytics panel", text: "KPIs and charts with Chart.js: new clients per month, completed vs cancelled appointments, most requested services and retention." },
      { title: "Automation with n8n", text: "A workflow sends tax news through a webhook to a queue; the advisor approves them before they are published." },
      { title: "Environment", text: "Docker Compose with Nginx, PHP, PostgreSQL, Redis and Node; authentication tests with Pest." },
    ],
  },
  "Makeup by Yona": {
    tag: "Team project",
    description:
      "Professional website for a make-up artist in Ibiza: services, appointment requests, reviews, contact and online course sales with Stripe payments. Built as a team together with my classmates.",
    hrefLabel: "Visit the site",
    media: [
      "Makeup by Yona services page",
      "Specialities: bridal, guests, editorial and film",
      "Service catalogue with what each one includes",
      "Gallery of work",
      "About me page",
    ],
    details: [
      { title: "Architecture", text: "Two independent applications talking over HTTP: a Laravel 13 REST API and an Angular 21 SPA with standalone components." },
      { title: "Accounts and access", text: "Token authentication (Sanctum), password recovery by email and rate limits on login and public forms." },
      { title: "Appointments and contact", text: "Appointment requests and a contact form that send email notifications, with a submission limit to prevent abuse." },
      { title: "Paid courses with Stripe", text: "Purchase with Stripe Checkout, also as a guest: the account and access are created once payment is confirmed, through a signed, idempotent webhook." },
      { title: "Offers and expiry", text: "Prices with a date window and countdown, and access with expiry that sends an email 30 days beforehand." },
      { title: "Protected content", text: "Course videos are only shown to people with valid access; the check is done on the server." },
      { title: "Testing and deployment", text: "Automated backend tests (authentication, orders, Stripe webhooks, offers and expiry) and deployment on its own server with Nginx and systemd." },
    ],
  },
};
