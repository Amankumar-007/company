// Per-service section content for ServicePageTemplate (/services/[slug]).
//
// The redesigned template originally hardcoded these sections, so every
// service page showed the same software-engineering copy (even SEO and
// digital marketing). Each service now gets its own capabilities, working
// model, delivery cycle and process. Keep it factual: no SLAs, guarantees or
// invented metrics. `icon` values are keys of ICONS in ServicePageTemplate.

export const serviceDetails = {
  // ───────────────────────────────────────────────────────────────────────────
  'web-development': {
    whyIntro:
      'Since 2023 we have helped startups and growing businesses in India and abroad turn slow, hard-to-manage websites into fast, search-friendly sites and web apps their teams can actually run.',
    capabilities: {
      badge: 'Web Capabilities',
      heading: 'Everything a modern website needs, built in',
      subtitle: 'From the first page template to the APIs behind your web app, these are the building blocks we deliver on every web development project.',
      items: [
        { title: 'Server-rendered Next.js & React front ends', tag: 'Frontend', icon: 'braces', terminal: 'NEXT.JS // REACT // TYPESCRIPT', badge: 'SEO-READY HTML', chips: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'], desc: 'Pages are rendered on the server so they load quickly and Google can read every word. Components are reusable, so new pages stay consistent with the original design.', points: ['Server-side rendering and static generation', 'Responsive layouts tested on real phones', 'Accessible, semantic HTML', 'Reusable component library'] },
        { title: 'Content management your team can use', tag: 'CMS', icon: 'layers', terminal: 'WORDPRESS // HEADLESS CMS', badge: 'EDIT WITHOUT DEVELOPERS', chips: ['WordPress', 'Headless CMS', 'Sanity', 'Supabase', 'Markdown'], desc: 'WordPress or a headless CMS set up around how your team publishes, with page templates, reusable blocks and roles — so marketing can launch pages without waiting on developers.', points: ['Editable page templates and blocks', 'Blog, case study and landing page types', 'User roles and approval flows', 'Content migration from your old site'] },
        { title: 'Web applications, portals & dashboards', tag: 'Web Apps', icon: 'server', terminal: 'NODE.JS // POSTGRESQL // AUTH', badge: 'LOGINS · ROLES · PAYMENTS', chips: ['Node.js', 'PostgreSQL', 'Supabase', 'Stripe', 'Razorpay'], desc: 'Customer portals, booking systems and internal dashboards with secure logins, user roles, payments and the database behind them.', points: ['Authentication and role-based access', 'Payments and subscriptions', 'Admin dashboards and reporting', 'Secure, documented APIs'] },
        { title: 'Integrations with the tools you already use', tag: 'Integrations', icon: 'workflow', terminal: 'REST // GRAPHQL // WEBHOOKS', badge: 'CRM · ERP · PAYMENTS', chips: ['REST APIs', 'GraphQL', 'Webhooks', 'HubSpot', 'Zapier'], desc: 'Forms that land in your CRM, orders that reach your ERP and bookings that sync with calendars — we connect your website to the rest of your business.', points: ['CRM and marketing tool integrations', 'Payment gateway and invoicing', 'Calendar and booking sync', 'Custom webhooks and automations'] },
        { title: 'Speed, technical SEO & launch quality', tag: 'Performance', icon: 'gauge', terminal: 'CORE WEB VITALS // SCHEMA', badge: 'CHECKED BEFORE LAUNCH', chips: ['Core Web Vitals', 'Structured data', 'XML sitemaps', 'Analytics', 'Search Console'], desc: 'Every site is checked for speed, mobile usability and technical SEO before launch, with analytics and Search Console connected so you can see results from day one.', points: ['Core Web Vitals checked on mobile', 'Metadata, schema and sitemaps', 'Redirects mapped for redesigns', 'Analytics and Search Console setup'] },
      ],
    },
    workingModel: {
      badge: 'HOW WE BUILD WEBSITES',
      heading: 'How we work: milestones you can see and test',
      subtitle: 'Your website is built in short milestones on a private staging link, so you review real pages every week instead of waiting for a big reveal at the end.',
      pillars: [
        { icon: 'compass', badge: 'SCOPE', title: 'Written scope before code', desc: 'Sitemap, page templates and features agreed in writing, with a fixed price per milestone.' },
        { icon: 'fileCode', badge: 'DE-RISKED', title: 'Free first wireframe', desc: 'See the structure of your key page before committing to the full build.' },
        { icon: 'globe', badge: 'TRANSPARENCY', title: 'Weekly staging demos', desc: 'Every week you review working pages on a private staging URL and give feedback directly.' },
        { icon: 'kanban', badge: 'FLEXIBILITY', title: 'Change priorities between milestones', desc: 'Swap or reorder features at the start of a milestone as your plans change.' },
        { icon: 'users', badge: 'COLLABORATION', title: 'Talk to the developers', desc: 'A shared Slack or WhatsApp channel with the people building your site.' },
        { icon: 'shield', badge: 'OWNERSHIP', title: 'You own the code and accounts', desc: 'Repository, hosting, domain and CMS accounts are in your name from the start.' },
      ],
      cycle: {
        label: 'Milestone Loop',
        heading: 'One website milestone',
        meta: 'Staging link · Weekly review · Your feedback built in',
        steps: [
          { when: 'DAYS 01–02', icon: 'kanban', title: 'Plan', desc: 'Pages and features for the milestone confirmed, designs approved.', output: 'Agreed milestone scope' },
          { when: 'DAYS 03–10', icon: 'terminal', title: 'Build', desc: 'Templates, CMS fields and integrations developed on a staging site.', output: 'Working pages on staging' },
          { when: 'DAYS 11–13', icon: 'globe', title: 'Review', desc: 'You review on phone and desktop; feedback is fixed in the same milestone.', output: 'Approved pages' },
          { when: 'DAY 14', icon: 'rocket', title: 'Release', desc: 'Milestone signed off, merged and, when ready, deployed to production.', output: 'Live or launch-ready site' },
        ],
      },
    },
    phases: {
      subtitle: 'From the first discovery call to post-launch improvements, this is how a website project runs with us.',
      items: [
        { phase: 'Discovery & Sitemap', timeframe: 'WEEK 1', icon: 'compass', description: 'We learn your goals, audience and competitors, then agree the sitemap, page templates and features.', activities: ['Goals and audience workshop', 'Competitor and keyword review', 'Sitemap and page templates', 'Content and integration list'], deliverable: 'Written scope & sitemap' },
        { phase: 'Wireframes & Design', timeframe: 'WEEKS 1–2', icon: 'layers', description: 'Wireframes for structure, then visual designs for each template — approved before development starts.', activities: ['Low-fidelity wireframes', 'Visual design in Figma', 'Mobile and desktop layouts', 'Design sign-off'], deliverable: 'Approved Figma designs' },
        { phase: 'Development', timeframe: 'WEEKS 3–5', icon: 'workflow', description: 'Templates, CMS and integrations built in milestones on a staging site you can review every week.', activities: ['Front-end templates', 'CMS setup and content types', 'Forms and integrations', 'Weekly staging demos'], deliverable: 'Complete staging website' },
        { phase: 'Content & SEO setup', timeframe: 'WEEK 5', icon: 'fileCode', description: 'Content is loaded, metadata and structured data added, and redirects mapped if you are replacing an old site.', activities: ['Content entry and migration', 'Titles, descriptions and schema', '301 redirect map', 'XML sitemap and robots.txt'], deliverable: 'SEO-ready content' },
        { phase: 'Testing & Launch', timeframe: 'WEEK 6', icon: 'rocket', description: 'Cross-device testing, speed checks and a monitored go-live with analytics and Search Console connected.', activities: ['Cross-browser and device testing', 'Core Web Vitals checks', 'Domain and hosting go-live', 'Analytics and Search Console'], deliverable: 'Live website' },
        { phase: 'Support & Improvements', timeframe: 'ONGOING', icon: 'activity', description: 'Updates, backups, security patches and new pages or features as your business grows.', activities: ['Security and plugin updates', 'Backups and uptime monitoring', 'New pages and features', 'Performance reviews'], deliverable: 'Maintenance plan' },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  'mobile-app-development': {
    whyIntro:
      'We plan, design and build iOS and Android apps — and the backend and admin tools behind them — for founders and businesses who need a product that works on real phones, not just in demos.',
    capabilities: {
      badge: 'App Capabilities',
      heading: 'Everything your app needs to launch and grow',
      subtitle: 'An app is more than screens. These are the pieces we deliver so your app can launch on the stores and keep improving after release.',
      items: [
        { title: 'Cross-platform apps with Flutter & React Native', tag: 'Cross-Platform', icon: 'smartphone', terminal: 'FLUTTER // REACT NATIVE', badge: 'ONE CODEBASE · TWO STORES', chips: ['Flutter', 'React Native', 'Dart', 'TypeScript', 'Expo'], desc: 'One codebase for iOS and Android with smooth, native-feeling interfaces — the fastest, most cost-effective route for most startups.', points: ['Shared code for iOS and Android', 'Native-feeling navigation and gestures', 'Platform-specific tweaks where needed', 'Faster releases on both stores'] },
        { title: 'Native iOS & Android development', tag: 'Native', icon: 'cpu', terminal: 'SWIFT // KOTLIN', badge: 'FULL DEVICE ACCESS', chips: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'Xcode'], desc: 'When your app relies on heavy device features, complex animation or platform-specific APIs, we build natively in Swift and Kotlin.', points: ['Camera, Bluetooth and sensor access', 'Background tasks and widgets', 'Platform design guidelines', 'Native performance profiling'] },
        { title: 'App backend, APIs & admin panel', tag: 'Backend', icon: 'server', terminal: 'NODE.JS // FIREBASE // SUPABASE', badge: 'MANAGE USERS · ORDERS · CONTENT', chips: ['Node.js', 'Firebase', 'Supabase', 'PostgreSQL', 'GraphQL'], desc: 'The APIs, database and web admin panel you need to manage users, content, orders and payments from day one.', points: ['Secure REST or GraphQL APIs', 'User management and roles', 'Web admin dashboard', 'Analytics and reporting'] },
        { title: 'Payments, maps, chat & notifications', tag: 'Features', icon: 'boxes', terminal: 'PUSH // MAPS // PAYMENTS', badge: 'REAL-TIME FEATURES', chips: ['Razorpay', 'Stripe', 'Google Maps', 'Push notifications', 'WebSockets'], desc: 'In-app payments, live location tracking, chat and push notifications — the features that make on-demand, delivery and booking apps work.', points: ['In-app payments and wallets', 'Live tracking and maps', 'Chat and real-time updates', 'Targeted push notifications'] },
        { title: 'Store release, monitoring & updates', tag: 'Release', icon: 'shield', terminal: 'APP STORE // GOOGLE PLAY', badge: 'CRASH REPORTING BUILT IN', chips: ['App Store Connect', 'Google Play Console', 'Fastlane', 'Sentry', 'Firebase Crashlytics'], desc: 'We prepare store listings and builds, handle review feedback from Apple and Google, and monitor crashes after launch.', points: ['Store listings and screenshots', 'Automated build pipelines', 'Crash and performance monitoring', 'OS updates and new releases'] },
      ],
    },
    workingModel: {
      badge: 'HOW WE BUILD APPS',
      heading: 'How we work: test builds on your phone every sprint',
      subtitle: 'Apps are built in two-week sprints. At the end of each one you install a real test build on your phone, so you feel the product as it takes shape.',
      pillars: [
        { icon: 'compass', badge: 'MVP FIRST', title: 'Start with a focused MVP', desc: 'We scope the smallest version that proves your idea, then grow it with real user data.' },
        { icon: 'smartphone', badge: 'REAL DEVICES', title: 'Test builds you can install', desc: 'TestFlight and Android test builds after every sprint — not just screenshots.' },
        { icon: 'repeat', badge: 'CADENCE', title: 'Two-week sprints', desc: 'Predictable sprints with clear goals, so you always know what is coming next.' },
        { icon: 'kanban', badge: 'FLEXIBILITY', title: 'Reprioritise each sprint', desc: 'Move features up or down the backlog as you learn from testers and investors.' },
        { icon: 'users', badge: 'COLLABORATION', title: 'Direct developer access', desc: 'A shared channel with the engineers building your app.' },
        { icon: 'shield', badge: 'OWNERSHIP', title: 'Your code, your store accounts', desc: 'Source code and App Store / Play Console accounts belong to you.' },
      ],
      cycle: {
        label: 'Sprint Loop',
        heading: 'One app development sprint',
        meta: 'Test build · On-device review · Store-ready code',
        steps: [
          { when: 'DAYS 01–02', icon: 'kanban', title: 'Sprint planning', desc: 'Screens and features for the sprint agreed with clear acceptance criteria.', output: 'Sprint backlog' },
          { when: 'DAYS 03–10', icon: 'terminal', title: 'Build', desc: 'App screens, APIs and admin features developed and tested.', output: 'Feature-complete sprint' },
          { when: 'DAYS 11–13', icon: 'smartphone', title: 'Test on device', desc: 'You install the test build and share feedback; we fix it in the sprint.', output: 'TestFlight / Play test build' },
          { when: 'DAY 14', icon: 'rocket', title: 'Release & plan', desc: 'Sprint signed off; next sprint planned from your feedback.', output: 'Updated roadmap' },
        ],
      },
    },
    phases: {
      subtitle: 'From the first idea call to App Store and Google Play launch — and the updates after it.',
      items: [
        { phase: 'Product Discovery', timeframe: 'WEEK 1', icon: 'compass', description: 'We map your users, their key journeys and the features an MVP really needs.', activities: ['User and market review', 'Core user journeys', 'MVP feature list', 'Platform recommendation'], deliverable: 'MVP scope & roadmap' },
        { phase: 'UX & App Design', timeframe: 'WEEKS 1–3', icon: 'layers', description: 'Wireframes and a clickable prototype tested on real phones before development starts.', activities: ['App flows and wireframes', 'Visual UI design', 'Clickable prototype', 'Design sign-off'], deliverable: 'Approved app prototype' },
        { phase: 'Sprint Development', timeframe: 'WEEKS 3–10', icon: 'workflow', description: 'App, backend and admin panel built in two-week sprints with test builds after each one.', activities: ['App screens and logic', 'APIs and database', 'Admin panel', 'Test builds every sprint'], deliverable: 'Beta app' },
        { phase: 'Testing & Beta', timeframe: 'WEEKS 10–11', icon: 'gauge', description: 'Testing across devices and OS versions, plus a beta with real users to catch issues early.', activities: ['Device and OS testing', 'Beta tester feedback', 'Performance and crash fixes', 'Security review'], deliverable: 'Release candidate' },
        { phase: 'Store Launch', timeframe: 'WEEK 12', icon: 'rocket', description: 'Store listings prepared, builds submitted and review feedback from Apple and Google handled.', activities: ['Store listings and screenshots', 'Privacy disclosures', 'App Store and Play submission', 'Launch monitoring'], deliverable: 'Live on the stores' },
        { phase: 'Grow & Maintain', timeframe: 'ONGOING', icon: 'activity', description: 'Updates for new OS versions, crash monitoring and new features driven by user data.', activities: ['OS and library updates', 'Crash monitoring', 'Analytics review', 'New feature sprints'], deliverable: 'Release roadmap' },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  'ecommerce-development': {
    whyIntro:
      'We build and improve online stores on Shopify, WooCommerce and headless stacks for brands that want faster pages, smoother checkouts and more orders from search.',
    capabilities: {
      badge: 'Ecommerce Capabilities',
      heading: 'Everything an online store needs to sell',
      subtitle: 'From product pages to payments and fulfilment, these are the parts of your store we design, build and connect.',
      items: [
        { title: 'Shopify & WooCommerce store builds', tag: 'Platforms', icon: 'boxes', terminal: 'SHOPIFY // WOOCOMMERCE', badge: 'LAUNCH-READY STORES', chips: ['Shopify', 'Shopify themes', 'WooCommerce', 'WordPress', 'Store apps'], desc: 'Stores set up properly from the start: theme customisation, product structure, collections, apps and settings for your market.', points: ['Custom or customised themes', 'Product, variant and collection setup', 'Store apps selected and configured', 'Tax, shipping and currency settings'] },
        { title: 'Headless storefronts on Next.js', tag: 'Headless', icon: 'braces', terminal: 'NEXT.JS // STOREFRONT API', badge: 'FAST, CUSTOM SHOPPING', chips: ['Next.js', 'Shopify Storefront API', 'React', 'Vercel', 'Algolia'], desc: 'For large catalogues or custom experiences, a Next.js storefront on top of Shopify or a custom backend gives you speed and full design freedom.', points: ['Fast product and collection pages', 'Custom product configurators', 'Advanced search and filtering', 'Keeps Shopify checkout and admin'] },
        { title: 'Payments, checkout & shipping', tag: 'Checkout', icon: 'workflow', terminal: 'RAZORPAY // STRIPE // COD', badge: 'FEWER ABANDONED CARTS', chips: ['Razorpay', 'Stripe', 'PayPal', 'UPI', 'Shiprocket'], desc: 'Payment options your customers trust, a short checkout, and shipping rates and tracking connected to your fulfilment partners.', points: ['Indian and global payment gateways', 'Cash on delivery and UPI', 'Shipping rates and tracking', 'Checkout friction removed'] },
        { title: 'Inventory, orders & ERP sync', tag: 'Operations', icon: 'server', terminal: 'INVENTORY // ORDERS // ERP', badge: 'ONE SOURCE OF STOCK', chips: ['ERP sync', 'Inventory apps', 'Webhooks', 'Google Sheets', 'Zoho'], desc: 'Stock levels, orders and customer data synced with your warehouse, ERP or accounting tools so nothing is updated twice.', points: ['Inventory sync across channels', 'Order routing to fulfilment', 'Accounting and invoice sync', 'Automated stock alerts'] },
        { title: 'Ecommerce SEO & conversion', tag: 'Growth', icon: 'gauge', terminal: 'PRODUCT SCHEMA // CRO', badge: 'MORE ORGANIC ORDERS', chips: ['Shopify SEO', 'Product schema', 'Google Merchant Center', 'GA4', 'Hotjar'], desc: 'Collection and product pages optimised for search, product structured data, and checkout improvements based on real customer behaviour.', points: ['Collection and product page SEO', 'Product structured data', 'Merchant Center feeds', 'Conversion tracking and testing'] },
      ],
    },
    workingModel: {
      badge: 'HOW WE BUILD STORES',
      heading: 'How we work: a store you can test before launch',
      subtitle: 'Your store is built on a preview theme or staging site. You place test orders, review every page and approve it before customers ever see it.',
      pillars: [
        { icon: 'compass', badge: 'PLATFORM FIT', title: 'The right platform first', desc: 'Shopify, WooCommerce or headless — chosen for your catalogue, budget and team.' },
        { icon: 'globe', badge: 'PREVIEW', title: 'Private store preview', desc: 'Review the full store on a preview link and place test orders before launch.' },
        { icon: 'repeat', badge: 'MILESTONES', title: 'Built in clear milestones', desc: 'Design, catalogue, checkout and integrations delivered and approved step by step.' },
        { icon: 'fileCode', badge: 'DATA', title: 'Careful product migration', desc: 'Products, customers and orders moved without losing URLs or search rankings.' },
        { icon: 'users', badge: 'TRAINING', title: 'Your team trained to run it', desc: 'Walkthroughs on managing products, orders and discounts after launch.' },
        { icon: 'shield', badge: 'OWNERSHIP', title: 'Store accounts in your name', desc: 'Platform, payment and app accounts belong to your business.' },
      ],
      cycle: {
        label: 'Store Milestone Loop',
        heading: 'One store milestone',
        meta: 'Preview store · Test orders · Your sign-off',
        steps: [
          { when: 'STEP 01', icon: 'kanban', title: 'Plan', desc: 'Pages, products and integrations for the milestone confirmed.', output: 'Milestone checklist' },
          { when: 'STEP 02', icon: 'terminal', title: 'Build', desc: 'Theme, catalogue and integrations set up on the preview store.', output: 'Preview store' },
          { when: 'STEP 03', icon: 'globe', title: 'Test orders', desc: 'Payments, shipping and emails tested end to end with you.', output: 'Verified checkout' },
          { when: 'STEP 04', icon: 'rocket', title: 'Approve & go live', desc: 'Milestone signed off; store launched when everything is ready.', output: 'Live store' },
        ],
      },
    },
    phases: {
      subtitle: 'How an ecommerce project runs with us — from choosing the platform to growing sales after launch.',
      items: [
        { phase: 'Platform & Catalogue Planning', timeframe: 'WEEK 1', icon: 'compass', description: 'We choose the platform and plan your product structure, collections and integrations.', activities: ['Platform recommendation', 'Catalogue and variant structure', 'Payment and shipping plan', 'Integration list'], deliverable: 'Store blueprint' },
        { phase: 'Store Design', timeframe: 'WEEKS 1–2', icon: 'layers', description: 'Home, collection, product, cart and checkout pages designed for clarity and conversion.', activities: ['Key page designs', 'Mobile shopping flow', 'Brand styling', 'Design sign-off'], deliverable: 'Approved store design' },
        { phase: 'Build & Catalogue Setup', timeframe: 'WEEKS 2–4', icon: 'workflow', description: 'Theme or storefront built, products imported and store settings configured.', activities: ['Theme or storefront development', 'Product import and migration', 'Apps and settings', 'Preview store reviews'], deliverable: 'Complete preview store' },
        { phase: 'Payments, Shipping & Integrations', timeframe: 'WEEK 4', icon: 'boxes', description: 'Payment gateways, shipping partners, inventory and marketing tools connected and tested.', activities: ['Payment gateway setup', 'Shipping and tracking', 'Inventory and ERP sync', 'Email and marketing tools'], deliverable: 'Tested checkout' },
        { phase: 'SEO, Testing & Launch', timeframe: 'WEEK 5', icon: 'rocket', description: 'Product SEO, structured data, redirects and test orders completed before going live.', activities: ['Product and collection SEO', 'Redirects from old store', 'End-to-end test orders', 'Analytics and Merchant Center'], deliverable: 'Live store' },
        { phase: 'Optimise & Grow', timeframe: 'ONGOING', icon: 'activity', description: 'Conversion improvements, SEO and new features based on real sales data.', activities: ['Conversion rate reviews', 'Ongoing ecommerce SEO', 'Seasonal campaigns support', 'New apps and features'], deliverable: 'Growth roadmap' },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  seo: {
    whyIntro:
      'We are developers who do SEO, so we fix the technical problems that hold rankings back directly in your site — then build the content and authority that keep you growing.',
    capabilities: {
      badge: 'SEO Capabilities',
      heading: 'The full SEO stack, from crawl to conversions',
      subtitle: 'Rankings come from fixing technical issues, publishing pages that match search intent and earning trust. These are the parts of SEO we handle.',
      items: [
        { title: 'Technical SEO audits & fixes', tag: 'Technical SEO', icon: 'gauge', terminal: 'CRAWL // INDEX // CORE WEB VITALS', badge: 'FIXED IN CODE, NOT JUST REPORTED', chips: ['Site crawl', 'Indexing', 'Core Web Vitals', 'Redirects', 'Structured data'], desc: 'We crawl your site like Google does, find what blocks rankings — slow pages, duplicates, crawl errors, missing schema — and fix it directly.', points: ['Crawl and indexing issues', 'Page speed and Core Web Vitals', 'Duplicate content and canonicals', 'Schema and structured data'] },
        { title: 'Keyword research & content strategy', tag: 'Strategy', icon: 'compass', terminal: 'KEYWORDS // INTENT // GAP', badge: 'EVERY PAGE HAS A JOB', chips: ['Keyword research', 'Competitor gap', 'Search intent', 'Topic clusters', 'Content calendar'], desc: 'Keywords mapped to search intent and to the page that should rank for them — including the gaps your competitors already rank for.', points: ['Competitor keyword gap analysis', 'Keyword-to-page mapping', 'Topic clusters and internal links', 'Content calendar'] },
        { title: 'On-page SEO & content', tag: 'On-Page', icon: 'fileCode', terminal: 'TITLES // HEADINGS // LINKS', badge: 'PAGES THAT MATCH SEARCHES', chips: ['Title tags', 'Meta descriptions', 'Headings', 'Internal links', 'Copywriting'], desc: 'Service pages, landing pages and articles written or improved to answer what searchers want, with clean titles, headings and internal links.', points: ['Titles and meta descriptions', 'Heading and content structure', 'Internal linking', 'New and refreshed articles'] },
        { title: 'Local SEO & Google Business Profile', tag: 'Local SEO', icon: 'globe', terminal: 'MAP PACK // REVIEWS // CITATIONS', badge: 'FOUND IN YOUR CITY', chips: ['Google Business Profile', 'Location pages', 'Citations', 'Reviews', 'Local schema'], desc: 'Optimised Google Business Profile, location pages and citations so you show up in the map pack when nearby customers search.', points: ['Google Business Profile optimisation', 'City and service location pages', 'Local citations and NAP consistency', 'Review generation process'] },
        { title: 'Ecommerce SEO & link earning', tag: 'Authority', icon: 'boxes', terminal: 'SHOPIFY SEO // DIGITAL PR', badge: 'WHITE-HAT ONLY', chips: ['Shopify SEO', 'Product schema', 'Digital PR', 'Outreach', 'Link audits'], desc: 'Collection and product page SEO for stores, plus relevant links earned through outreach and digital PR — never link farms.', points: ['Collection and product page SEO', 'Product structured data', 'Outreach and digital PR', 'Toxic link audits'] },
      ],
    },
    workingModel: {
      badge: 'HOW WE RUN SEO',
      heading: 'How we work: monthly SEO sprints with clear reporting',
      subtitle: 'SEO is ongoing work. Each month has a plan, a list of deliverables and a report showing what changed in traffic, rankings and enquiries.',
      pillars: [
        { icon: 'gauge', badge: 'AUDIT FIRST', title: 'Start with a full audit', desc: 'Technical, content and competitor audit before any monthly work begins.' },
        { icon: 'repeat', badge: 'CADENCE', title: 'Monthly SEO sprints', desc: 'A fixed list of deliverables every month, agreed in advance.' },
        { icon: 'globe', badge: 'TRANSPARENCY', title: 'Reports you can understand', desc: 'Traffic, rankings and leads explained in plain language every month.' },
        { icon: 'kanban', badge: 'FLEXIBILITY', title: 'Priorities follow the data', desc: 'We shift effort to the pages and keywords that are working.' },
        { icon: 'shield', badge: 'WHITE-HAT', title: 'No risky shortcuts', desc: 'No link farms, PBNs or tactics that could earn a Google penalty.' },
        { icon: 'users', badge: 'OWNERSHIP', title: 'Your data, your accounts', desc: 'Search Console, Analytics and all content stay in your accounts.' },
      ],
      cycle: {
        label: 'Monthly SEO Loop',
        heading: 'One month of SEO',
        meta: 'Plan · Fix · Publish · Report',
        steps: [
          { when: 'WEEK 1', icon: 'kanban', title: 'Plan', desc: 'Review last month\'s data and agree this month\'s pages, fixes and outreach.', output: 'Monthly SEO plan' },
          { when: 'WEEK 2', icon: 'terminal', title: 'Fix & optimise', desc: 'Technical fixes and on-page improvements shipped to your site.', output: 'Changes live on site' },
          { when: 'WEEK 3', icon: 'fileCode', title: 'Publish & outreach', desc: 'New content published and outreach for links and mentions.', output: 'New pages and links' },
          { when: 'WEEK 4', icon: 'activity', title: 'Measure & report', desc: 'Rankings, traffic and leads reported with next steps.', output: 'Monthly SEO report' },
        ],
      },
    },
    phases: {
      subtitle: 'How an SEO engagement runs — from the first audit to compounding organic growth.',
      items: [
        { phase: 'SEO Audit', timeframe: 'WEEKS 1–2', icon: 'gauge', description: 'A full technical crawl, content review and competitor keyword-gap analysis.', activities: ['Technical crawl and indexing check', 'Core Web Vitals review', 'Content and keyword audit', 'Competitor gap analysis'], deliverable: 'Prioritised SEO audit' },
        { phase: 'Strategy & Keyword Map', timeframe: 'WEEK 2', icon: 'compass', description: 'Keywords mapped to pages, and a roadmap of fixes, new pages and content.', activities: ['Keyword-to-page mapping', 'Content gap list', 'Internal linking plan', '90-day roadmap'], deliverable: 'SEO strategy & roadmap' },
        { phase: 'Technical Fixes', timeframe: 'MONTH 1', icon: 'workflow', description: 'Crawl, speed, duplicate content and structured data issues fixed in your site.', activities: ['Crawl and index fixes', 'Speed improvements', 'Canonical and redirect fixes', 'Schema implementation'], deliverable: 'Technically healthy site' },
        { phase: 'On-Page & Content', timeframe: 'MONTHS 1–3', icon: 'fileCode', description: 'Existing pages improved and new pages and articles published for target keywords.', activities: ['Title and heading optimisation', 'Service and location pages', 'Blog articles and guides', 'Internal links'], deliverable: 'Optimised & new pages' },
        { phase: 'Local SEO & Authority', timeframe: 'MONTHS 2–6', icon: 'globe', description: 'Google Business Profile, citations, reviews and relevant links built steadily.', activities: ['Google Business Profile', 'Local citations', 'Review generation', 'Outreach and digital PR'], deliverable: 'Stronger local & domain authority' },
        { phase: 'Measure & Scale', timeframe: 'ONGOING', icon: 'activity', description: 'Monthly reporting on traffic, rankings and leads, and doubling down on what works.', activities: ['Ranking and traffic tracking', 'Lead and revenue attribution', 'Content refreshes', 'New keyword opportunities'], deliverable: 'Monthly SEO reports' },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  'digital-marketing': {
    whyIntro:
      'We combine marketing with in-house design and development, so the campaigns we run land on pages that are fast, clear and built to convert — and every rupee is tracked.',
    capabilities: {
      badge: 'Marketing Capabilities',
      heading: 'Full-funnel digital marketing under one roof',
      subtitle: 'Search, ads, social, email and the landing pages they point to — planned together and measured on leads and revenue.',
      items: [
        { title: 'Google Ads & PPC management', tag: 'Paid Search', icon: 'gauge', terminal: 'SEARCH // SHOPPING // REMARKETING', badge: 'TRACKED TO CONVERSIONS', chips: ['Google Ads', 'Shopping ads', 'Remarketing', 'Keyword planning', 'Conversion tracking'], desc: 'Search, shopping and remarketing campaigns built around profitable keywords, with conversion tracking so budget goes where it earns.', points: ['Keyword and audience research', 'Ad copy and extensions', 'Bid and budget management', 'Conversion tracking setup'] },
        { title: 'Social media & performance marketing', tag: 'Paid Social', icon: 'users', terminal: 'META // INSTAGRAM // LINKEDIN', badge: 'COST PER LEAD REPORTED', chips: ['Meta Ads', 'Instagram', 'LinkedIn Ads', 'Audience targeting', 'Creative testing'], desc: 'Campaigns on Instagram, Facebook and LinkedIn with audience targeting and creative testing, optimised for leads and sales.', points: ['Audience research and targeting', 'Ad creative and copy testing', 'Lead and sales campaigns', 'Cost-per-lead reporting'] },
        { title: 'SEO & content marketing', tag: 'Organic', icon: 'fileCode', terminal: 'SEO // CONTENT // BLOG', badge: 'TRAFFIC YOU DON\'T PAY PER CLICK FOR', chips: ['SEO', 'Blog content', 'Landing pages', 'Keyword research', 'Internal links'], desc: 'Long-term organic traffic from SEO and helpful content that answers your buyers\' questions and supports every other channel.', points: ['Technical and on-page SEO', 'Blog and guide content', 'Landing page copy', 'Content distribution'] },
        { title: 'Email marketing & automation', tag: 'Retention', icon: 'workflow', terminal: 'NEWSLETTERS // AUTOMATIONS', badge: 'REPEAT CUSTOMERS', chips: ['Mailchimp', 'HubSpot', 'Automations', 'Segmentation', 'Newsletters'], desc: 'Newsletters and automated sequences — welcome, abandoned cart, re-engagement — that turn subscribers into repeat customers.', points: ['Welcome and nurture sequences', 'Abandoned cart emails', 'List segmentation', 'Newsletter design'] },
        { title: 'Landing pages, CRO & analytics', tag: 'Conversion', icon: 'braces', terminal: 'GA4 // TAG MANAGER // CRO', badge: 'MORE FROM EXISTING TRAFFIC', chips: ['GA4', 'Google Tag Manager', 'Landing pages', 'A/B testing', 'Hotjar'], desc: 'Analytics and tracking set up properly, plus landing page and form improvements that convert more of the traffic you already have.', points: ['GA4 and Tag Manager setup', 'Conversion-focused landing pages', 'Form and funnel improvements', 'Heatmaps and session insights'] },
      ],
    },
    workingModel: {
      badge: 'HOW WE RUN CAMPAIGNS',
      heading: 'How we work: test, measure, scale what works',
      subtitle: 'Campaigns are planned monthly and optimised weekly. Budget moves towards the channels and ads that bring leads at the right cost.',
      pillars: [
        { icon: 'gauge', badge: 'TRACKING FIRST', title: 'Measurement before spend', desc: 'Conversion tracking set up before campaigns launch, so results are real.' },
        { icon: 'repeat', badge: 'CADENCE', title: 'Weekly optimisation', desc: 'Bids, audiences and creatives adjusted every week from the data.' },
        { icon: 'globe', badge: 'TRANSPARENCY', title: 'Clear monthly reports', desc: 'Spend, leads, cost per lead and revenue reported in plain language.' },
        { icon: 'kanban', badge: 'FLEXIBILITY', title: 'Budget follows results', desc: 'Money moves to whichever channel is performing best that month.' },
        { icon: 'users', badge: 'IN-HOUSE', title: 'Design & dev on hand', desc: 'Landing pages and creatives built by our own team, not outsourced.' },
        { icon: 'shield', badge: 'OWNERSHIP', title: 'Ad accounts in your name', desc: 'Google Ads, Meta and analytics accounts belong to you.' },
      ],
      cycle: {
        label: 'Campaign Loop',
        heading: 'One month of campaigns',
        meta: 'Plan · Launch · Optimise · Report',
        steps: [
          { when: 'WEEK 1', icon: 'kanban', title: 'Plan', desc: 'Channels, budget, audiences and creatives agreed for the month.', output: 'Monthly campaign plan' },
          { when: 'WEEK 2', icon: 'rocket', title: 'Launch', desc: 'Campaigns, landing pages and emails go live with tracking checked.', output: 'Live campaigns' },
          { when: 'WEEK 3', icon: 'gauge', title: 'Optimise', desc: 'Underperforming ads paused, winners scaled, tests started.', output: 'Optimised campaigns' },
          { when: 'WEEK 4', icon: 'activity', title: 'Report', desc: 'Leads, cost per acquisition and next month\'s plan reviewed together.', output: 'Monthly ROI report' },
        ],
      },
    },
    phases: {
      subtitle: 'How a digital marketing engagement runs — from the first audit to scaling profitable channels.',
      items: [
        { phase: 'Marketing Audit', timeframe: 'WEEK 1', icon: 'gauge', description: 'We review your current channels, tracking, website and competitors.', activities: ['Channel performance review', 'Tracking and analytics audit', 'Website conversion review', 'Competitor activity'], deliverable: 'Marketing audit' },
        { phase: 'Strategy & Budget Plan', timeframe: 'WEEK 2', icon: 'compass', description: 'Channel mix, targets and budget agreed in writing around your goals.', activities: ['Goals and KPIs', 'Channel mix', 'Budget allocation', 'Creative direction'], deliverable: 'Written marketing plan' },
        { phase: 'Tracking & Landing Pages', timeframe: 'WEEKS 2–3', icon: 'braces', description: 'Analytics, conversion tracking and landing pages ready before spend starts.', activities: ['GA4 and Tag Manager', 'Conversion events', 'Landing page build', 'CRM connection'], deliverable: 'Measurable funnel' },
        { phase: 'Campaign Launch', timeframe: 'WEEK 3', icon: 'rocket', description: 'Ads, social campaigns and email flows launched with creatives and copy.', activities: ['Google Ads campaigns', 'Meta and LinkedIn campaigns', 'Email automations', 'Launch QA'], deliverable: 'Live campaigns' },
        { phase: 'Optimisation', timeframe: 'MONTHS 1–3', icon: 'workflow', description: 'Weekly testing of audiences, creatives and landing pages to lower cost per lead.', activities: ['A/B tests', 'Audience refinement', 'Bid and budget changes', 'Landing page improvements'], deliverable: 'Lower cost per lead' },
        { phase: 'Scale & Report', timeframe: 'ONGOING', icon: 'activity', description: 'Scale the channels that work and report monthly on leads, sales and ROI.', activities: ['Monthly reporting', 'Budget scaling', 'New channel tests', 'Quarterly strategy review'], deliverable: 'Monthly ROI reports' },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  'ui-ux-design': {
    whyIntro:
      'Our designers and developers work in the same team, so research-led designs come with a working design system and screens that ship exactly as approved.',
    capabilities: {
      badge: 'Design Capabilities',
      heading: 'Research-led UI/UX design, end to end',
      subtitle: 'From understanding your users to handing over a complete design system, these are the parts of product design we deliver.',
      items: [
        { title: 'UX research & usability audits', tag: 'Research', icon: 'compass', terminal: 'INTERVIEWS // ANALYTICS // AUDIT', badge: 'DECISIONS BACKED BY EVIDENCE', chips: ['User interviews', 'Analytics review', 'Heuristic audit', 'Journey mapping', 'Hotjar'], desc: 'We find out where users get stuck through interviews, analytics and a UX audit of your current product before redesigning anything.', points: ['User and stakeholder interviews', 'Analytics and heatmap review', 'Heuristic UX audit', 'Journey and pain-point maps'] },
        { title: 'Information architecture & user flows', tag: 'UX Structure', icon: 'workflow', terminal: 'FLOWS // NAVIGATION // IA', badge: 'CLEAR PATHS TO ACTION', chips: ['Information architecture', 'User flows', 'Sitemaps', 'Card sorting', 'Navigation'], desc: 'Navigation, content structure and task flows designed around how your users think, so key actions take fewer steps.', points: ['Sitemaps and navigation', 'Task and user flows', 'Onboarding journeys', 'Content hierarchy'] },
        { title: 'Wireframes & interactive prototypes', tag: 'Prototyping', icon: 'layers', terminal: 'FIGMA // PROTOTYPES', badge: 'TESTED BEFORE BUILT', chips: ['Figma', 'Wireframes', 'Clickable prototypes', 'Framer', 'Maze'], desc: 'Low-fidelity wireframes and clickable Figma prototypes tested with real users before any development cost.', points: ['Low-fidelity wireframes', 'Clickable Figma prototypes', 'Usability testing with users', 'Iteration from feedback'] },
        { title: 'UI design for web, SaaS & mobile', tag: 'Visual UI', icon: 'smartphone', terminal: 'WEB // SAAS // IOS // ANDROID', badge: 'ON-BRAND, ON EVERY SCREEN', chips: ['Web UI', 'Dashboards', 'iOS', 'Android', 'Accessibility'], desc: 'High-fidelity screens for websites, dashboards and mobile apps that follow platform conventions while staying on-brand.', points: ['Marketing website design', 'SaaS dashboards and data screens', 'iOS and Android app UI', 'Accessible colour and typography'] },
        { title: 'Design systems & developer handoff', tag: 'Systems', icon: 'boxes', terminal: 'TOKENS // COMPONENTS // STORYBOOK', badge: 'CONSISTENT AS YOU GROW', chips: ['Design tokens', 'Component library', 'Storybook', 'Zeplin', 'Documentation'], desc: 'Reusable components, tokens and documentation so new features stay consistent — and developers get exact specs.', points: ['Design tokens and styles', 'Figma component library', 'Storybook documentation', 'Developer-ready specs'] },
      ],
    },
    workingModel: {
      badge: 'HOW WE DESIGN',
      heading: 'How we work: research, prototype, test, refine',
      subtitle: 'Design work runs in short, reviewable rounds. You see prototypes early, real users test them, and changes are made before anything is built.',
      pillars: [
        { icon: 'compass', badge: 'RESEARCH', title: 'Research before pixels', desc: 'We understand your users and current product before designing screens.' },
        { icon: 'layers', badge: 'PROTOTYPES', title: 'Clickable prototypes early', desc: 'You click through real flows within the first weeks, not static images.' },
        { icon: 'users', badge: 'USER TESTING', title: 'Tested with real users', desc: 'Prototypes are tested with users and refined from what we observe.' },
        { icon: 'repeat', badge: 'ROUNDS', title: 'Clear revision rounds', desc: 'Defined review rounds per phase, so feedback is focused and on schedule.' },
        { icon: 'fileCode', badge: 'HANDOFF', title: 'Developer-ready specs', desc: 'Components, tokens and specs your developers — or ours — can build from.' },
        { icon: 'shield', badge: 'OWNERSHIP', title: 'You own the design files', desc: 'Figma files and design system are transferred to your team.' },
      ],
      cycle: {
        label: 'Design Loop',
        heading: 'One design round',
        meta: 'Prototype · Test · Refine · Approve',
        steps: [
          { when: 'DAYS 01–03', icon: 'compass', title: 'Explore', desc: 'Flows and layout options explored for the screens in this round.', output: 'Wireframe options' },
          { when: 'DAYS 04–07', icon: 'layers', title: 'Prototype', desc: 'The chosen direction turned into a clickable Figma prototype.', output: 'Clickable prototype' },
          { when: 'DAYS 08–09', icon: 'users', title: 'Test', desc: 'Prototype tested with users or stakeholders; issues noted.', output: 'Usability findings' },
          { when: 'DAY 10', icon: 'rocket', title: 'Refine & approve', desc: 'Changes made and the round signed off before moving on.', output: 'Approved screens' },
        ],
      },
    },
    phases: {
      subtitle: 'How a UI/UX design project runs — from research to a design system your team can build on.',
      items: [
        { phase: 'Research & Audit', timeframe: 'WEEK 1', icon: 'compass', description: 'Interviews, analytics and a UX audit to understand users and where they struggle.', activities: ['Stakeholder interviews', 'User interviews', 'Analytics and heatmaps', 'Heuristic UX audit'], deliverable: 'Research findings' },
        { phase: 'Define & Structure', timeframe: 'WEEK 2', icon: 'workflow', description: 'Personas, key jobs-to-be-done, information architecture and priority flows.', activities: ['Personas and goals', 'Information architecture', 'Priority user flows', 'Success metrics'], deliverable: 'UX structure' },
        { phase: 'Wireframes & Prototype', timeframe: 'WEEKS 2–3', icon: 'layers', description: 'Wireframes and a clickable prototype for the key flows.', activities: ['Low-fidelity wireframes', 'Clickable Figma prototype', 'Content placement', 'Review round'], deliverable: 'Interactive prototype' },
        { phase: 'Usability Testing', timeframe: 'WEEK 4', icon: 'users', description: 'The prototype tested with real users and refined from what we learn.', activities: ['Test plan and tasks', 'Moderated or remote tests', 'Findings and fixes', 'Updated prototype'], deliverable: 'Validated prototype' },
        { phase: 'Visual UI Design', timeframe: 'WEEKS 4–6', icon: 'smartphone', description: 'High-fidelity screens across devices with your brand applied consistently.', activities: ['High-fidelity screens', 'Responsive and mobile states', 'Micro-interactions', 'Accessibility checks'], deliverable: 'Final UI designs' },
        { phase: 'Design System & Handoff', timeframe: 'WEEKS 6–7', icon: 'boxes', description: 'Components, tokens and documentation handed over — or we build it for you.', activities: ['Component library', 'Design tokens', 'Storybook / specs', 'Developer walkthrough'], deliverable: 'Design system & specs' },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  'custom-software-development': {
    whyIntro:
      'We act as a technical partner for startups and businesses — scoping carefully, shipping in small milestones and building on a mainstream stack your future team can maintain.',
    capabilities: {
      badge: 'Software Capabilities',
      heading: 'Production-grade custom software, from MVP to platform',
      subtitle: 'The building blocks behind the SaaS products, internal tools and platforms we design, build and run.',
      items: [
        { title: 'SaaS platforms & MVPs', tag: 'Product', icon: 'rocket', terminal: 'MULTI-TENANT // SUBSCRIPTIONS', badge: 'MVP IN WEEKS, NOT MONTHS', chips: ['Next.js', 'TypeScript', 'Stripe Billing', 'Multi-tenancy', 'Admin tools'], desc: 'Multi-tenant SaaS products with subscriptions, roles and admin tools — starting from a focused MVP that proves the idea.', points: ['Focused MVP scoping', 'Subscriptions and billing', 'Teams, roles and permissions', 'Admin and support tools'] },
        { title: 'Backend, APIs & databases', tag: 'Backend', icon: 'server', terminal: 'NODE.JS // POSTGRESQL // GRAPHQL', badge: 'DOCUMENTED, TESTED APIS', chips: ['Node.js', 'PostgreSQL', 'Supabase', 'GraphQL', 'Redis'], desc: 'Well-structured data models and documented REST or GraphQL APIs that your web, mobile and partner apps can rely on.', points: ['Data modelling', 'REST and GraphQL APIs', 'Background jobs and queues', 'Automated tests'] },
        { title: 'Internal tools, portals & workflows', tag: 'Operations', icon: 'workflow', terminal: 'DASHBOARDS // PORTALS // AUTOMATION', badge: 'REPLACE THE SPREADSHEETS', chips: ['Dashboards', 'Customer portals', 'Workflows', 'Reports', 'Role-based access'], desc: 'Tools built around how your team works — replacing spreadsheets and manual steps with dashboards, portals and automations.', points: ['Internal dashboards', 'Customer and partner portals', 'Approval workflows', 'Reports and exports'] },
        { title: 'AI features & integrations', tag: 'AI & Integrations', icon: 'cpu', terminal: 'LLM APIS // INTEGRATIONS', badge: 'AI WHERE IT ADDS VALUE', chips: ['OpenAI API', 'LLM integrations', 'Document processing', 'CRM/ERP APIs', 'Webhooks'], desc: 'AI assistants, document processing and smart automation built on modern LLM APIs, plus integrations with your CRM, ERP and payment systems.', points: ['LLM-powered assistants', 'Document and data extraction', 'CRM and ERP integrations', 'Event-driven automations'] },
        { title: 'Cloud, DevOps & security', tag: 'Infrastructure', icon: 'shield', terminal: 'AWS // DOCKER // CI/CD', badge: 'MONITORED IN PRODUCTION', chips: ['AWS', 'Vercel', 'Docker', 'GitHub Actions', 'Sentry'], desc: 'Hosting on AWS or Vercel with CI/CD, backups, monitoring and security practices built in from the first release.', points: ['CI/CD pipelines', 'Backups and disaster recovery', 'Monitoring and alerting', 'Secure authentication and access'] },
      ],
    },
    workingModel: {
      badge: 'HOW WE BUILD SOFTWARE',
      heading: 'How we work: small milestones, working software',
      subtitle: 'Custom software is built in two-week milestones. You use working software early, real usage shapes what comes next, and risk stays low.',
      pillars: [
        { icon: 'compass', badge: 'DISCOVERY', title: 'Workflows before features', desc: 'We map how your business works before deciding what to build.' },
        { icon: 'repeat', badge: 'CADENCE', title: 'Two-week milestones', desc: 'Working software delivered and demoed every two weeks.' },
        { icon: 'globe', badge: 'TRANSPARENCY', title: 'Staging you can use', desc: 'A staging environment where you try every feature before release.' },
        { icon: 'kanban', badge: 'FLEXIBILITY', title: 'Roadmap that adapts', desc: 'Priorities adjusted each milestone based on real usage.' },
        { icon: 'users', badge: 'PARTNERSHIP', title: 'A technical partner', desc: 'Direct access to the engineers, from MVP through growth.' },
        { icon: 'shield', badge: 'OWNERSHIP', title: 'Code, infra & docs are yours', desc: 'Repository, cloud accounts and documentation belong to you.' },
      ],
      cycle: {
        label: 'Milestone Loop',
        heading: 'One software milestone',
        meta: 'Plan · Build · Demo · Release',
        steps: [
          { when: 'DAYS 01–02', icon: 'kanban', title: 'Plan', desc: 'Features and acceptance criteria for the milestone agreed.', output: 'Milestone backlog' },
          { when: 'DAYS 03–10', icon: 'terminal', title: 'Build & test', desc: 'Features developed with automated tests and code review.', output: 'Tested features' },
          { when: 'DAYS 11–13', icon: 'globe', title: 'Demo', desc: 'You use the features on staging; feedback addressed in the milestone.', output: 'Accepted features' },
          { when: 'DAY 14', icon: 'rocket', title: 'Release', desc: 'Milestone released to production and the next one planned.', output: 'Production release' },
        ],
      },
    },
    phases: {
      subtitle: 'How a custom software project runs — from understanding your workflows to evolving the product in production.',
      items: [
        { phase: 'Discovery & Requirements', timeframe: 'WEEKS 1–2', icon: 'compass', description: 'Workflows, users and requirements turned into a written scope and first-milestone plan.', activities: ['Workflow mapping', 'User roles and permissions', 'Requirements and priorities', 'Risk assessment'], deliverable: 'Written scope' },
        { phase: 'Architecture & Design', timeframe: 'WEEK 2', icon: 'layers', description: 'Data model, integrations, hosting and key screens designed before development.', activities: ['Data model and APIs', 'Integration plan', 'Hosting and security plan', 'Key screen designs'], deliverable: 'Technical architecture' },
        { phase: 'MVP Build', timeframe: 'WEEKS 3–8', icon: 'workflow', description: 'The first version built in two-week milestones with working software demoed each time.', activities: ['Core features', 'Admin tools', 'Integrations', 'Milestone demos'], deliverable: 'Working MVP' },
        { phase: 'Testing & Security', timeframe: 'WEEK 9', icon: 'gauge', description: 'Automated and manual testing, security checks and performance review before launch.', activities: ['Automated test suites', 'User acceptance testing', 'Security review', 'Load and performance checks'], deliverable: 'Release candidate' },
        { phase: 'Launch & Migration', timeframe: 'WEEK 10', icon: 'rocket', description: 'Data migrated, users onboarded and the system launched with monitoring in place.', activities: ['Data migration', 'User onboarding', 'Production deployment', 'Monitoring and alerts'], deliverable: 'Live system' },
        { phase: 'Evolve & Support', timeframe: 'ONGOING', icon: 'activity', description: 'Support, improvements and new features as usage grows.', activities: ['Bug fixes and support', 'Feature milestones', 'Performance tuning', 'Infrastructure upkeep'], deliverable: 'Product roadmap' },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  'motion-design-video-editing': {
    whyIntro:
      'We design brands, websites and apps as well as video, so your motion work looks like it belongs to the rest of your business.',
    capabilities: {
      badge: 'Motion Capabilities',
      heading: 'From a logo sting to a finished film',
      subtitle: 'The kinds of motion and video work we take on. The stills come from the sample clips above.',
      items: [
        { title: 'Logo and brand animation', tag: 'Brand', icon: 'activity', terminal: 'INTRO // OUTRO // SPLASH', badge: 'MADE FROM YOUR LOGO', image: '/motion/logo.jpg', chips: ['Logo reveals', 'End cards', 'Lower thirds', 'Motion guidelines'], desc: 'A short, recognisable movement for your logo that you can reuse on every video, app launch and presentation.', points: ['Intro and outro versions', 'Light and dark versions', 'Transparent exports', 'Simple motion rules for your team'] },
        { title: 'Product promos and explainers', tag: 'Product', icon: 'smartphone', terminal: 'SCREENS // STORY // LAUNCH', badge: 'YOUR REAL PRODUCT', image: '/motion/promo.jpg', chips: ['App promos', 'SaaS demos', 'Explainers', 'Launch videos'], desc: 'We turn your actual screens into a short story: the problem, the product and what to do next.', points: ['Script and storyboard', 'Animated product screens', 'Captions and voiceover', 'Landing-page versions'] },
        { title: 'Reels, Shorts and social ads', tag: 'Social', icon: 'repeat', terminal: '9:16 // 1:1 // 16:9', badge: 'WORKS WITH SOUND OFF', image: '/motion/reel.jpg', chips: ['Instagram Reels', 'YouTube Shorts', 'Paid ads', 'Captions'], desc: 'Vertical edits built around a strong first second, readable captions and cuts that keep people watching.', points: ['Hook and caption writing', 'Several clips from one recording', 'Alternative openings for ads', 'Thumbnails and covers'] },
        { title: 'Editing, colour and sound', tag: 'Post', icon: 'layers', terminal: 'CUT // GRADE // MIX', badge: 'RAW FOOTAGE TO FINAL CUT', image: '/motion/cine.jpg', chips: ['Editing', 'Colour grading', 'Titles', 'Sound clean-up'], desc: 'We sort your footage, find the story and finish it with matched colour, clean audio and titles.', points: ['Rough cut and fine cut', 'Colour matched between shots', 'Noise clean-up and music', 'Titles and subtitles'] },
        { title: '3D and looping visuals', tag: '3D', icon: 'boxes', terminal: 'MODEL // LIGHT // LOOP', badge: 'SEAMLESS LOOPS', image: '/motion/form.jpg', chips: ['3D loops', 'Website heroes', 'Event screens', 'Product renders'], desc: 'Abstract or product-based 3D that loops without a visible join, for websites, stages and social posts.', points: ['Seamless loops', 'Brand-coloured lighting', 'Compressed web versions', 'Still renders for print and posts'] },
      ],
    },
    workingModel: {
      badge: 'HOW WE MAKE VIDEO',
      heading: 'How we work: agree the look, then animate',
      subtitle: 'Each step is approved before the next begins, so feedback comes while changes are still quick to make.',
      pillars: [
        { icon: 'compass', badge: 'BRIEF', title: 'Platform first', desc: 'Length, shape and captions are chosen for where the video will run.' },
        { icon: 'fileCode', badge: 'STORYBOARD', title: 'Scenes agreed on paper', desc: 'You know what happens in every scene before production starts.' },
        { icon: 'layers', badge: 'STYLE', title: 'Style frames before motion', desc: 'Still frames settle colour, type and mood early.' },
        { icon: 'users', badge: 'FEEDBACK', title: 'Comments on the exact moment', desc: 'You review cuts by time, so every note points to a specific second.' },
        { icon: 'repeat', badge: 'ROUNDS', title: 'Revision rounds in the quote', desc: 'The number of rounds is agreed up front.' },
        { icon: 'shield', badge: 'LICENCES', title: 'Music and fonts you can use', desc: 'We use licensed or original assets and tell you what each one covers.' },
      ],
      cycle: {
        label: 'Review Loop',
        heading: 'One video, four checkpoints',
        meta: 'Storyboard · Style · First cut · Final',
        steps: [
          { when: 'STEP 01', icon: 'fileCode', title: 'Storyboard', desc: 'Script and scenes written and sketched.', output: 'Approved storyboard' },
          { when: 'STEP 02', icon: 'layers', title: 'Style frames', desc: 'Key scenes designed as finished stills.', output: 'Approved look' },
          { when: 'STEP 03', icon: 'activity', title: 'First cut', desc: 'The full video with timing, music and draft effects.', output: 'Cut for review' },
          { when: 'STEP 04', icon: 'rocket', title: 'Final', desc: 'Your notes applied, then colour, sound and exports finished.', output: 'Files for every platform' },
        ],
      },
    },
    phases: {
      subtitle: 'How a motion or editing project runs, from the first call to the files you publish.',
      items: [
        { phase: 'Brief', timeframe: 'STAGE 1', icon: 'compass', description: 'We agree the goal, the audience and where the video will be shown.', activities: ['Goal and audience', 'Platforms and sizes', 'Reference videos', 'Footage and asset check'], deliverable: 'Written brief and quote' },
        { phase: 'Script & Storyboard', timeframe: 'STAGE 2', icon: 'fileCode', description: 'The message is written and each scene is sketched in order.', activities: ['Script or edit outline', 'Scene sketches', 'Voiceover plan', 'Review round'], deliverable: 'Approved storyboard' },
        { phase: 'Design', timeframe: 'STAGE 3', icon: 'layers', description: 'Style frames show how the finished video will look.', activities: ['Style frames', 'Type and colour', 'Illustrations or 3D models', 'Music options'], deliverable: 'Approved style frames' },
        { phase: 'Animation & Edit', timeframe: 'STAGE 4', icon: 'activity', description: 'Scenes are animated or footage is cut, and you review a full first version.', activities: ['Rough cut', 'Animation', 'Transitions and effects', 'Review round'], deliverable: 'First cut' },
        { phase: 'Colour & Sound', timeframe: 'STAGE 5', icon: 'gauge', description: 'The approved cut gets its final grade, sound mix and captions.', activities: ['Colour grading', 'Sound mix', 'Captions and titles', 'Quality check'], deliverable: 'Final master' },
        { phase: 'Delivery', timeframe: 'STAGE 6', icon: 'rocket', description: 'You receive every size and version, ready to upload.', activities: ['Platform exports', 'Website versions', 'Thumbnails', 'File handover'], deliverable: 'Ready-to-publish files' },
      ],
    },
  },
};

export const getServiceDetails = (slug) => serviceDetails[slug];
