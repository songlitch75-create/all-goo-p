import type {
  ActivityLogRecord,
  AutomationConfig,
  ClientRecord,
  ExpenseRecord,
  InquiryRecord,
  InvoiceRecord,
  MessageRecord,
  NotificationRecord,
  PaymentRecord,
  PortfolioItem,
  PricingPlan,
  ProjectRecord,
  RoleDefinition,
  ServiceOffering,
  SharedFileRecord,
  SiteContent,
  TaskRecord,
} from '@/types/agency';

export const BUSINESS_EMAIL = 'aqua.studio.business@gmail.com';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  id: 'main',
  heroTitle: 'From Design to Digital Business.',
  heroSubtitle:
    'We design and build fast, modern websites, online stores, and client platforms that turn visitors into customers.',
  studioIntro:
    'AQUA STUDIO is an independent digital design and web engineering studio helping startups, founders, and growing companies launch trustworthy, high-converting digital products. We pair sharp UI/UX craft with clean TypeScript architecture and transparent portal delivery.',
  mission:
    'Build clear, fast, and reliable websites that elevate your brand and drive measurable business growth without template bloat.',
  vision:
    'A modern web defined by thoughtful design, dependable code, and transparent long-term partnerships with ambitious teams worldwide.',
  businessEmail: BUSINESS_EMAIL,
  faqs: [
    {
      category: 'Services',
      question: 'What types of websites does AQUA STUDIO build?',
      answer:
        'We specialize in five core tracks: Landing Page Development, Business Website Development, E-commerce Website Design, Website Redesign, and ongoing Website Maintenance.',
    },
    {
      category: 'Pricing',
      question: 'How are the LAUNCH, GROW, and SIGNATURE packages structured?',
      answer:
        'LAUNCH covers focused single-page or early-stage startup launches. GROW supports multi-page business websites with CMS and lead capture. SIGNATURE is tailored for custom e-commerce, client portals, and bespoke web platforms.',
    },
    {
      category: 'Delivery',
      question: 'How long does a typical project take from kickoff to launch?',
      answer:
        'LAUNCH projects typically deliver in 2–3 weeks, GROW websites in 4–6 weeks, and SIGNATURE platforms in 6–10 weeks depending on integrations and scope.',
    },
    {
      category: 'Communication',
      question: 'How do clients track progress during development?',
      answer:
        'Every active client receives secure access to the AQUA STUDIO Client Portal to monitor project milestones, review tasks, exchange messages with the studio, inspect shared files, and view invoices.',
    },
    {
      category: 'Maintenance',
      question: 'Do you provide ongoing support and updates after launch?',
      answer:
        'Yes. Our Website Maintenance service covers uptime monitoring, dependency and security updates, performance audits, content updates, and iterative feature enhancements.',
    },
  ],
};

export const DEFAULT_SERVICES: ServiceOffering[] = [
  {
    id: 'landing-page-development',
    slug: 'landing-page-development',
    title: 'Landing Page Development',
    shortDescription:
      'Focused, conversion-ready launch pages engineered for clarity, speed, and measurable lead capture.',
    description:
      'Purpose-built landing pages for product launches, startup validation, and campaign conversion. Designed with disciplined visual hierarchy, crisp responsive layouts, and validated lead-capture workflows.',
    features: [
      'Custom responsive UI/UX architecture',
      'Validated inquiry or waitlist capture forms',
      'Core Web Vitals & SEO metadata optimization',
      'Analytics and webhook integration readiness',
    ],
    benefits: [
      'Clear articulation of your value proposition in seconds',
      'Fast turnaround from concept to live URL',
      'Zero bloated third-party page builders',
    ],
    suitableFor: 'Startups, product launches, founders, and focused marketing campaigns.',
    deliveryEstimate: '2–3 weeks',
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 'business-website-development',
    slug: 'business-website-development',
    title: 'Business Website Development',
    shortDescription:
      'Multi-page company platforms with structured content management, service architecture, and client credibility.',
    description:
      'Complete multi-page digital presence for growing companies. Engineered with modular React and TypeScript components, structured content collections, and accessible navigation across desktop and mobile.',
    features: [
      'Multi-page information architecture & editorial typography',
      'Editable content models via Admin Dashboard',
      'Interactive portfolio, pricing, and FAQ modules',
      'Accessible forms and CRM/n8n webhook hooks',
    ],
    benefits: [
      'Consistent brand authority across every touchpoint',
      'Maintainable codebase ready for future portal expansion',
      'Streamlined inbound inquiry qualification',
    ],
    suitableFor: 'Small businesses, B2B consultancies, service firms, and established teams.',
    deliveryEstimate: '4–6 weeks',
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 'ecommerce-website-design',
    slug: 'ecommerce-website-design',
    title: 'E-commerce Website Design',
    shortDescription:
      'Editorial online storefronts combining tactile product presentation with friction-free cart and checkout flows.',
    description:
      'Modern digital retail experiences built around clean product merchandising, intuitive filtering, fast mobile browsing, and dependable order workflows.',
    features: [
      'Custom product catalog & variant architecture',
      'Category filtering, search, and lookbook layouts',
      'Mobile-optimized cart drawer and checkout integration',
      'Inventory-ready data structure and order tracking',
    ],
    benefits: [
      'Elevated brand perception for physical and digital goods',
      'Lower cart abandonment through streamlined checkout UX',
      'Scalable catalog structure as collections grow',
    ],
    suitableFor: 'Independent fashion labels, lifestyle brands, and direct-to-consumer retailers.',
    deliveryEstimate: '6–8 weeks',
    sortOrder: 3,
    isActive: true,
  },
  {
    id: 'website-redesign',
    slug: 'website-redesign',
    title: 'Website Redesign',
    shortDescription:
      'Strategic modernization of outdated websites into crisp, accessible, high-performing digital products.',
    description:
      'Comprehensive audit and rebuild of existing websites suffering from dated visuals, slow load times, or fragmented mobile layouts—preserving SEO equity while upgrading architecture.',
    features: [
      'UX heuristic and accessibility audit',
      'Modernized design system and typographic hierarchy',
      'Clean URL mapping and technical SEO preservation',
      'Performance optimization and mobile responsiveness overhaul',
    ],
    benefits: [
      'Immediate improvement in visitor trust and readability',
      'Elimination of legacy CSS/template debt',
      'Better engagement across mobile and tablet devices',
    ],
    suitableFor: 'Businesses outgrowing legacy templates or rebranding for new markets.',
    deliveryEstimate: '3–6 weeks',
    sortOrder: 4,
    isActive: true,
  },
  {
    id: 'website-maintenance',
    slug: 'website-maintenance',
    title: 'Website Maintenance',
    shortDescription:
      'Proactive care, security patching, performance tuning, and ongoing feature iterations.',
    description:
      'Reliable technical stewardship after launch. We handle dependency updates, database/CMS health checks, UI refinements, and continuous monitoring so your team stays focused on operations.',
    features: [
      'Scheduled dependency, security, and rule audits',
      'Uptime and performance regression checks',
      'Content, pricing, and landing page iterations',
      'Priority studio support via Client Portal',
    ],
    benefits: [
      'Predictable monthly technical reliability',
      'Protection against broken integrations or stale dependencies',
      'Direct access to engineers who understand your architecture',
    ],
    suitableFor: 'Active businesses requiring dependable ongoing technical stewardship.',
    deliveryEstimate: 'Ongoing monthly retainer',
    sortOrder: 5,
    isActive: true,
  },
];

export const DEFAULT_PRICING_PLANS: PricingPlan[] = [
  {
    id: 'launch',
    code: 'LAUNCH',
    name: 'LAUNCH',
    audience: 'For individuals and startups',
    price: 1800,
    currency: 'USD',
    billingType: 'One-time project',
    deliveryEstimate: '2–3 Weeks',
    features: [
      'Up to 3 custom responsive pages or focused landing experience',
      'Minimalist visual identity & typography system',
      'Validated project inquiry & lead capture form',
      'Technical SEO & OpenGraph setup',
      'Mobile-first responsiveness & accessibility pass',
      'Deployment & 14 days post-launch support',
    ],
    highlighted: false,
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 'grow',
    code: 'GROW',
    name: 'GROW',
    audience: 'For growing businesses',
    price: 3800,
    currency: 'USD',
    billingType: 'One-time project',
    deliveryEstimate: '4–6 Weeks',
    features: [
      'Up to 8 structured pages with dynamic portfolio & pricing',
      'Admin-managed services, pricing, and website content',
      'Database persistence & inquiry workflow integration',
      'n8n automation webhook readiness',
      'Interactive FAQ & AI visitor guide architecture',
      'Deployment & 30 days priority support',
    ],
    highlighted: true,
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 'signature',
    code: 'SIGNATURE',
    name: 'SIGNATURE',
    audience: 'For custom premium projects',
    price: 7500,
    currency: 'USD',
    billingType: 'Custom scope',
    deliveryEstimate: '6–10 Weeks',
    features: [
      'Bespoke multi-page platform, e-commerce, or web application',
      'Dedicated Client Portal & Role-Based Admin Dashboard',
      'Custom database schema, security rules & authentication',
      'Server-side AI assistant & automated n8n workflows',
      'Invoicing, task milestones & file-sharing modules',
      'Dedicated architecture documentation & 60 days support',
    ],
    highlighted: false,
    sortOrder: 3,
    isActive: true,
  },
];

export const DEFAULT_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'aqua-studio-agency',
    slug: 'aqua-studio',
    name: 'AQUA STUDIO – Digital Agency Website',
    category: 'Digital Agency Platform',
    description:
      'AQUA STUDIO’s flagship web architecture combining an editorial public showcase, configurable service and pricing catalog, secure Client Portal, and 17-module Agency Management Console.',
    previewImage: '/images/project_aqua_agency_1795429204489.jpg',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Firestore', 'Gemini AI'],
    status: 'Studio Flagship',
    isConcept: false,
    livePreviewUrl: '/',
    caseStudyChallenge:
      'Unify public lead generation, transparent project scoping, client collaboration, and internal agency operations within a single cohesive system.',
    caseStudySolution:
      'Designed an architectural white-and-navy interface accented with aqua cyan, backed by role-based Firestore rules, live catalog controls, and server-side AI assistance.',
    caseStudyOutcome:
      'Eliminates fragmented agency spreadsheets by connecting public inquiries directly to client onboarding, tasks, and invoicing.',
    sortOrder: 1,
  },
  {
    id: 'north-fashion-ecommerce',
    slug: 'north-fashion',
    name: 'NØRTH – Fashion E-commerce Website',
    category: 'E-commerce Storefront',
    description:
      'Scandinavian outerwear and minimalist apparel storefront concept focused on tactile material photography, crisp variant selection, and friction-free mobile checkout.',
    previewImage: '/images/project_north_fashion_1795429206515.jpg',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive Grid', 'Headless Catalog'],
    status: 'Concept Showcase',
    isConcept: true,
    livePreviewUrl: '#preview-north',
    caseStudyChallenge:
      'Present technical cold-weather garments with editorial restraint while keeping sizing, fabric specifications, and bag actions effortless on mobile.',
    caseStudySolution:
      'Crafted a neutral stone-and-slate merchandising grid with sticky garment detail panels, size matrices, and rapid filter tabs.',
    caseStudyOutcome:
      'Concept reference demonstrating AQUA STUDIO’s e-commerce visual system and merchandising layout craft.',
    sortOrder: 2,
  },
  {
    id: 'aquaria-resort-website',
    slug: 'aquaria-resort',
    name: 'AQUARIA – Resort Website',
    category: 'Hospitality & Booking',
    description:
      'Coastal architectural sanctuary website concept featuring serene full-bleed suite previews, seasonal availability inquiry flows, and calm Mediterranean visual pacing.',
    previewImage: '/images/project_aquaria_resort_1795429205286.jpg',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Booking Inquiry Flow'],
    status: 'Concept Showcase',
    isConcept: true,
    livePreviewUrl: '#preview-aquaria',
    caseStudyChallenge:
      'Translate an architectural coastal resort atmosphere into an unhurried digital experience without cluttered booking widgets.',
    caseStudySolution:
      'Structured wide-aspect architectural photography alongside an inline suite date selector and concierge inquiry module.',
    caseStudyOutcome:
      'Concept reference showcasing hospitality storytelling, scannable room specifications, and calm conversion ergonomics.',
    sortOrder: 3,
  },
];

export const DEFAULT_AUTOMATIONS: AutomationConfig[] = [
  {
    id: 'new_inquiry',
    key: 'new_inquiry',
    name: 'New Inquiry Pipeline',
    description:
      'Receives new contact inquiries, records them in the database, notifies the administrator, dispatches client confirmation email, and logs activity.',
    triggerEvent: 'inquiry.created',
    configured: false,
    enabled: false,
    webhookPath: 'ENV: N8N_INQUIRY_WEBHOOK_URL',
    lastStatus: 'Awaiting n8n webhook URL configuration',
  },
  {
    id: 'project_updates',
    key: 'project_updates',
    name: 'Project Status Updates',
    description:
      'Detects project milestone status changes in Admin Dashboard, notifies the assigned client, and records an audit entry.',
    triggerEvent: 'project.status_changed',
    configured: false,
    enabled: false,
    webhookPath: 'ENV: N8N_PROJECT_WEBHOOK_URL',
    lastStatus: 'Awaiting n8n webhook URL configuration',
  },
  {
    id: 'task_reminders',
    key: 'task_reminders',
    name: 'Task Deadline Reminders',
    description:
      'Evaluates upcoming and overdue tasks and dispatches reminder payloads to n8n for administrator alerts.',
    triggerEvent: 'task.deadline_check',
    configured: false,
    enabled: false,
    webhookPath: 'ENV: N8N_TASK_WEBHOOK_URL',
    lastStatus: 'Awaiting n8n webhook URL configuration',
  },
];

export const DEFAULT_ROLES: RoleDefinition[] = [
  {
    id: 'admin',
    name: 'Administrator',
    description: 'Full studio governance across clients, projects, pricing, finances, users, and automations.',
    permissions: ['clients:manage', 'projects:manage', 'finance:manage', 'content:manage', 'users:manage', 'ai:admin'],
  },
  {
    id: 'staff',
    name: 'Studio Staff',
    description: 'Project delivery, task tracking, client messaging, and inquiry review.',
    permissions: ['clients:read', 'projects:manage', 'tasks:manage', 'messages:send', 'ai:admin'],
  },
  {
    id: 'client',
    name: 'Client Portal User',
    description: 'Scoped access exclusively to own projects, tasks, shared files, messages, and invoices.',
    permissions: ['own_projects:read', 'own_tasks:read', 'own_messages:send', 'own_files:read', 'own_invoices:read'],
  },
];

// Clearly marked Demo Data for previewing Admin & Client Portal workflows
export const DEMO_CLIENTS: ClientRecord[] = [
  {
    id: 'demo-client-1',
    name: 'Clara Lindqvist',
    email: 'clara@northapparel.demo',
    company: 'NØRTH Apparel Studio (Demo)',
    phone: '+46 8 501 234 00',
    country: 'Sweden',
    status: 'active',
    notes: 'Demo client record for previewing E-commerce workflow.',
    isDemo: true,
  },
  {
    id: 'demo-client-2',
    name: 'Nikos Petrakis',
    email: 'nikos@aquariaresort.demo',
    company: 'Aquaria Hospitality (Demo)',
    phone: '+30 210 555 0148',
    country: 'Greece',
    status: 'onboarding',
    notes: 'Demo client record for Hospitality showcase.',
    isDemo: true,
  },
];

export const DEMO_PROJECTS: ProjectRecord[] = [
  {
    id: 'demo-project-1',
    title: 'NØRTH Winter Storefront v2 (Demo)',
    clientId: 'demo-client-1',
    clientName: 'NØRTH Apparel Studio (Demo)',
    serviceType: 'E-commerce Website Design',
    status: 'development',
    progress: 68,
    budget: 7500,
    deadline: '2026-12-18',
    summary: 'Demo project illustrating storefront architecture, variant grid, and checkout milestone tracking.',
    isDemo: true,
  },
  {
    id: 'demo-project-2',
    title: 'Aquaria Coastal Booking Hub (Demo)',
    clientId: 'demo-client-2',
    clientName: 'Aquaria Hospitality (Demo)',
    serviceType: 'Business Website Development',
    status: 'design',
    progress: 35,
    budget: 3800,
    deadline: '2027-01-15',
    summary: 'Demo project illustrating architectural hospitality showcase and room inquiry flow.',
    isDemo: true,
  },
];

export const DEMO_TASKS: TaskRecord[] = [
  {
    id: 'demo-task-1',
    projectId: 'demo-project-1',
    title: 'Finalize product detail typography & size matrix (Demo)',
    description: 'Verify responsive spacing across mobile and 1440px desktop viewports.',
    status: 'in_progress',
    priority: 'high',
    dueDate: '2026-11-20',
    assignee: 'Design Lead',
    isDemo: true,
  },
  {
    id: 'demo-task-2',
    projectId: 'demo-project-1',
    title: 'Connect catalog filtering and bag persistence (Demo)',
    description: 'Ensure smooth client-side filtering with zero layout shift.',
    status: 'review',
    priority: 'medium',
    dueDate: '2026-12-05',
    assignee: 'Frontend Engineer',
    isDemo: true,
  },
  {
    id: 'demo-task-3',
    projectId: 'demo-project-2',
    title: 'Wireframe suite availability inquiry flow (Demo)',
    description: 'Draft interactive date and guest selector for coastal villas.',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-12-12',
    assignee: 'UX Architect',
    isDemo: true,
  },
];

export const DEMO_INQUIRIES: InquiryRecord[] = [
  {
    id: 'demo-inquiry-1',
    fullName: 'Marcus Holloway (Demo)',
    email: 'marcus@harborlabs.demo',
    companyName: 'Harbor Fintech Labs',
    serviceRequired: 'Business Website Development',
    budget: '$3,500 – $5,000',
    projectDescription:
      'Demo inquiry: Seeking a modern B2B marketing website and documentation hub ahead of our Q1 product release.',
    expectedDeadline: '2027-01-20',
    status: 'new',
  },
];

export const DEMO_INVOICES: InvoiceRecord[] = [
  {
    id: 'demo-inv-1',
    invoiceNumber: 'AQS-2026-001',
    clientId: 'demo-client-1',
    clientName: 'NØRTH Apparel Studio (Demo)',
    projectId: 'demo-project-1',
    amount: 3750,
    currency: 'USD',
    status: 'paid',
    dueDate: '2026-11-10',
    items: [
      { description: 'SIGNATURE E-commerce Deposit (50%) — Demo', quantity: 1, unitPrice: 3750 },
    ],
    isDemo: true,
  },
  {
    id: 'demo-inv-2',
    invoiceNumber: 'AQS-2026-002',
    clientId: 'demo-client-2',
    clientName: 'Aquaria Hospitality (Demo)',
    projectId: 'demo-project-2',
    amount: 1900,
    currency: 'USD',
    status: 'sent',
    dueDate: '2026-12-01',
    items: [
      { description: 'GROW Discovery & Design Milestone (50%) — Demo', quantity: 1, unitPrice: 1900 },
    ],
    isDemo: true,
  },
];

export const DEMO_PAYMENTS: PaymentRecord[] = [
  {
    id: 'demo-pay-1',
    invoiceId: 'demo-inv-1',
    amount: 3750,
    method: 'Bank Transfer (Demo)',
    paidAt: '2026-11-08',
    reference: 'WIRE-DEMO-8841',
  },
];

export const DEMO_EXPENSES: ExpenseRecord[] = [
  {
    id: 'demo-exp-1',
    title: 'Cloud Infrastructure & Hosting (Demo)',
    category: 'Infrastructure',
    amount: 240,
    currency: 'USD',
    date: '2026-11-01',
    notes: 'Demo expense entry for financial reporting preview.',
  },
];

export const DEMO_MESSAGES: MessageRecord[] = [
  {
    id: 'demo-msg-1',
    projectId: 'demo-project-1',
    senderUid: 'studio-admin',
    senderName: 'AQUA STUDIO Team',
    senderRole: 'admin',
    body: 'Welcome to your project workspace. The responsive product grid milestone is ready for your review in the Files section.',
  },
];

export const DEMO_FILES: SharedFileRecord[] = [
  {
    id: 'demo-file-1',
    projectId: 'demo-project-1',
    name: 'AQUA-Brand-Grid-Spec-v2.pdf (Demo)',
    category: 'Design Spec',
    fileUrl: '#demo-file-spec',
    sizeLabel: '2.4 MB',
  },
];

export const DEMO_NOTIFICATIONS: NotificationRecord[] = [
  {
    id: 'demo-notif-1',
    audience: 'admin',
    title: 'Demo Inquiry Received',
    body: 'Marcus Holloway (Demo) submitted a Business Website Development request.',
    category: 'inquiry',
    read: false,
  },
];

export const DEMO_ACTIVITY_LOGS: ActivityLogRecord[] = [
  {
    id: 'demo-log-1',
    actorEmail: BUSINESS_EMAIL,
    action: 'Initialized AQUA STUDIO 2.0 demo preview workspace',
    entityType: 'system',
    details: 'Catalog and demo preview records loaded.',
  },
];
