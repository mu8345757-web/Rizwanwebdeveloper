export interface PortfolioProject {
  id: string;
  name: string;
  category: 'Web App' | 'Business' | 'Restaurant' | 'Salon' | 'E-Commerce' | 'Hotel' | 'Game';
  tagline: string;
  description: string;
  image: string;
  technologies: string[];
  features: string[];
  liveUrl: string;
  githubUrl?: string;
  clientName: string;
  completionTime: string;
  overview: string;
  featured?: boolean;
}

export interface PortfolioSkill {
  name: string;
  iconName: string;
  category:
    | 'Frontend & Code'
    | 'Tools & AI'
    | 'CMS & Platforms'
    | 'Presentation Design'
    | 'Cloud & Hosting'
    | 'Design & Creative';
  level: number;
  experience: string;
  description: string;
  subSkills: string[];
  highlight: boolean;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientRole: string;
  clientCompany: string;
  country: string;
  flag: string;
  avatar?: string;
  rating: number;
  quote: string;
  projectType: string;
}

export interface ContentWritingSample {
  id: string;
  title: string;
  subtitle: string;
  category: 'Blog Writing' | 'Website Content' | 'Social Media Copywriting' | 'SEO Content';
  description: string;
  wordCount: string;
  readingTime: string;
  disclaimer: string;
  previewSnippet: string;
  deliverables: string[];
  sections?: Array<{
    heading: string;
    body: string[];
    listItems?: string[];
  }>;
  webSections?: Array<{
    sectionName: string;
    headline: string;
    subheadline?: string;
    content: string;
    cta?: string;
    bulletPoints?: string[];
  }>;
  socialPosts?: Array<{
    postNumber: number;
    platform: string;
    hook: string;
    caption: string;
    cta: string;
    hashtags: string[];
    visualConcept: string;
  }>;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Rizwan Ahmad',
    role: 'Web Designer & Developer',
    tagline:
      'Crafting pixel-perfect, high-converting websites and intelligent AI web applications.',
    aboutDetailed:
      "I'm a creative web designer, developer, and AI specialist passionate about building modern websites and intelligent web applications for businesses and personal brands. I focus on clean UI, responsive layouts, smooth user experiences, and high-impact digital products.",
    avatar: '/assets/aistudio/image_3f3bfc86.png',
    posterImage: '/assets/aistudio/image_6cbcd7d7.png',
    location: 'Faisalabad, Pakistan (Available Worldwide)',
    availabilityStatus: 'Available for new projects',
    experienceYears: '2+ Years Experience',
  },
  contact: {
    email: 'ra2826572@gmail.com',
    phone: '03081509520',
    altPhone: '03095793662',
    whatsappNumber: '923081509520',
    whatsappMessage:
      'Hi Rizwan, I visited your portfolio and would like to discuss a web design/development project with you!',
    location: 'Faisalabad, Pakistan',
    socials: {
      whatsapp:
        'https://wa.me/923081509520?text=Hi%20Rizwan%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project!',
      email: 'mailto:ra2826572@gmail.com',
      linkedin: 'https://www.linkedin.com/in/rizwan-ahmad-358079456/',
      instagram: 'https://www.instagram.com/rizwanwebdeveloper5911/',
      github: 'https://github.com/rizwanahmad',
    },
  },
  whyChooseMe: [
    {
      title: 'Modern Design',
      description:
        'Pixel-perfect, contemporary aesthetics that position your brand ahead of the competition.',
      icon: 'Sparkles',
      highlightStat: 'Contemporary UI',
    },
    {
      title: 'Mobile Responsive',
      description:
        'Flawless viewing experience across smartphones, iPads, laptops, and 4K desktop screens.',
      icon: 'Smartphone',
      highlightStat: '100% Fluid',
    },
    {
      title: 'Fast Performance',
      description:
        'Optimized code, compressed assets, and fast page load speeds for better user retention.',
      icon: 'Zap',
      highlightStat: '< 1s Load Target',
    },
    {
      title: 'User-Friendly Interface',
      description:
        'Intuitive navigation and clear visual hierarchy engineered to convert visitors into clients.',
      icon: 'Users',
      highlightStat: 'Conversion First',
    },
    {
      title: 'SEO-Friendly Structure',
      description:
        'Semantic HTML markup, meta optimization, and fast speed designed for Google search engines.',
      icon: 'Search',
      highlightStat: 'Search Ready',
    },
    {
      title: 'Professional Support',
      description:
        'Dedicated communication, on-time project delivery, and dependable post-launch assistance.',
      icon: 'ShieldCheck',
      highlightStat: '100% Reliable',
    },
  ],
  skills: [
    {
      name: 'Professional Web Design',
      iconName: 'Layout',
      category: 'Design & Creative',
      level: 98,
      experience: 'UI/UX & Modern Aesthetics',
      description:
        'Designing visually stunning, user-centric web interfaces with obsessive attention to typography, color theory, visual hierarchy, and glassmorphism.',
      subSkills: ['UI/UX Design', 'Visual Hierarchy', 'Typography & Spacing', 'Glassmorphic UI', 'Wireframing'],
      highlight: true,
    },
    {
      name: 'Professional Web Development',
      iconName: 'Code',
      category: 'Frontend & Code',
      level: 99,
      experience: 'Full-Stack Architecture & Performance',
      description:
        'Building lightning-fast, high-performance web applications, responsive single-page apps, and robust backend integrations with clean TypeScript code.',
      subSkills: ['Full-Stack Architecture', 'React & TypeScript', 'Performance Optimization', 'REST APIs', 'Clean Code'],
      highlight: true,
    },
    {
      name: 'HTML5',
      iconName: 'FileCode',
      category: 'Frontend & Code',
      level: 95,
      experience: 'Advanced Semantic Structure',
      description:
        'Writing clean, accessible, and semantic HTML markup optimized for modern web browsers, SEO crawlers, and screen readers.',
      subSkills: ['Semantic Markup', 'Web Accessibility (a11y)', 'SEO Meta Tags', 'SVG Integration', 'Forms & Validation'],
      highlight: true,
    },
    {
      name: 'CSS3',
      iconName: 'Palette',
      category: 'Frontend & Code',
      level: 94,
      experience: 'Modern Layouts & Keyframe Animations',
      description:
        'Crafting responsive grid systems, glassmorphic surfaces, fluid typography, and smooth keyframe transitions.',
      subSkills: ['CSS Grid & Flexbox', 'Keyframe Animations', 'Custom Properties', 'Glassmorphism', 'Media Queries'],
      highlight: true,
    },
    {
      name: 'JavaScript',
      iconName: 'Code2',
      category: 'Frontend & Code',
      level: 90,
      experience: 'ES6+ & Dynamic Logic',
      description:
        'Building dynamic interactive interfaces, async REST API pipelines, and resilient browser state flows.',
      subSkills: ['ES6+ Modules', 'Async / Await', 'DOM Manipulation', 'Fetch & APIs', 'TypeScript'],
      highlight: true,
    },
    {
      name: 'React',
      iconName: 'Atom',
      category: 'Frontend & Code',
      level: 90,
      experience: 'Modern SPA & Component Architecture',
      description:
        'Designing modular, high-performance single-page applications and custom component ecosystems with React and TypeScript.',
      subSkills: ['React Hooks', 'Context & State', 'React Router', 'Reusable UI Systems', 'Performance Tuning'],
      highlight: true,
    },
    {
      name: 'Responsive Web Design',
      iconName: 'Smartphone',
      category: 'Frontend & Code',
      level: 98,
      experience: 'Mobile-First Perfection',
      description:
        'Testing and engineering fluid layouts that look razor-sharp from 320px mobile viewports up to 4K monitors.',
      subSkills: ['Mobile-First Grid', 'Touch Targets', 'Fluid Spacing', 'Cross-Browser QA', 'Viewport Testing'],
      highlight: true,
    },
    {
      name: 'Tailwind CSS',
      iconName: 'Layers',
      category: 'Frontend & Code',
      level: 94,
      experience: 'Rapid Utility Styling',
      description:
        'Building custom responsive designs at lightning speed using Tailwind CSS utility classes, custom themes, and dark-mode precision.',
      subSkills: ['Utility-First CSS', 'Responsive Modifiers', 'Custom Config', 'Dark Mode Styling', 'Component States'],
      highlight: false,
    },
    {
      name: 'Python',
      iconName: 'Terminal',
      category: 'Tools & AI',
      level: 88,
      experience: 'Scripting, Automation & AI Workflows',
      description:
        'Writing clean Python scripts for automation, data processing, backend APIs, and AI-powered web workflows.',
      subSkills: ['Automation Scripts', 'REST APIs', 'Data Handling', 'AI Integration', 'Problem Solving'],
      highlight: true,
    },
    {
      name: 'App Development',
      iconName: 'TabletSmartphone',
      category: 'Frontend & Code',
      level: 89,
      experience: 'Mobile Apps, PWAs & Cross-Platform UI',
      description:
        'Building fast, responsive mobile and cross-platform web applications including Progressive Web Apps (PWAs) with smooth native-like experiences.',
      subSkills: ['Mobile-First UI', 'Progressive Web Apps', 'Cross-Platform', 'REST API Integration', 'App Performance'],
      highlight: true,
    },
    {
      name: 'AI Application Development',
      iconName: 'Bot',
      category: 'Tools & AI',
      level: 94,
      experience: 'Google AI Studio & Gemini Workflows',
      description:
        'Developing intelligent AI web apps including hybrid assistants, voice synthesis studios, video dubbing tools, and AI product studios.',
      subSkills: ['Google AI Studio', 'Prompt Engineering', 'Multimodal AI', 'AI API Integration', 'Streaming Responses'],
      highlight: true,
    },
    {
      name: 'Google AI Studio',
      iconName: 'Sparkles',
      category: 'Tools & AI',
      level: 93,
      experience: 'Model Prototyping & Gemini API',
      description:
        'Rapidly prototyping system instructions, structured JSON outputs, and real-time Gemini-powered web workflows.',
      subSkills: ['Gemini Models', 'System Instructions', 'Structured Outputs', 'Voice & Vision', 'Rapid Prototyping'],
      highlight: true,
    },
    {
      name: 'Claude AI (Anthropic)',
      iconName: 'Cpu',
      category: 'Tools & AI',
      level: 94,
      experience: 'Advanced Prompting & API Integration',
      description:
        'Building intelligent web solutions and advanced text generation workflows leveraging Anthropic Claude API and expert prompt engineering.',
      subSkills: ['Claude API Integration', 'Advanced Prompt Engineering', 'Content Generation', 'Structured Outputs', 'AI Coding Assistants'],
      highlight: true,
    },
    {
      name: 'API Integration',
      iconName: 'Webhook',
      category: 'Tools & AI',
      level: 91,
      experience: 'REST, Webhooks & Third-Party Services',
      description:
        'Connecting frontend apps with secure backend APIs, email delivery providers, payment gateways, and AI endpoints.',
      subSkills: ['REST APIs', 'Server Proxies', 'Webhooks', 'Auth Flows', 'Error Resilience'],
      highlight: true,
    },
    {
      name: 'Supabase',
      iconName: 'Database',
      category: 'Cloud & Hosting',
      level: 89,
      experience: 'Postgres, Auth & Storage',
      description:
        'Implementing real-time PostgreSQL databases, authentication, row-level security policies, and cloud file storage.',
      subSkills: ['PostgreSQL', 'Supabase Auth', 'Row-Level Security', 'Realtime Subscriptions', 'Cloud Storage'],
      highlight: true,
    },
    {
      name: 'Git & GitHub',
      iconName: 'GitBranch',
      category: 'Tools & AI',
      level: 92,
      experience: 'Version Control & CI/CD',
      description:
        'Managing structured code repositories, pull requests, release branches, and automated Vercel/cloud deployments.',
      subSkills: ['Branch Workflows', 'Code Reviews', 'GitHub Actions', 'Vercel Sync', 'Clean Commits'],
      highlight: true,
    },
    {
      name: 'Cloud & Hosting',
      iconName: 'Cloud',
      category: 'Cloud & Hosting',
      level: 92,
      experience: 'Vercel, Firebase & Cloud Deployment',
      description:
        'Deploying high-performance web applications with secure cloud databases, serverless functions, custom domains, and SSL.',
      subSkills: ['Vercel Deployment', 'Firebase Firestore', 'Google Cloud', 'SSL & DNS Setup', 'CI/CD Pipelines'],
      highlight: true,
    },
    {
      name: 'WordPress & Elementor',
      iconName: 'Globe',
      category: 'CMS & Platforms',
      level: 94,
      experience: 'Custom Themes, Elementor Pro & WooCommerce',
      description:
        'Creating editable business websites, custom Elementor layouts, and conversion-ready WooCommerce storefronts.',
      subSkills: ['Elementor Pro', 'Custom Themes', 'WooCommerce', 'Speed Optimization', 'SEO Setup'],
      highlight: false,
    },
    {
      name: 'Content Writing & Copywriting',
      iconName: 'PenTool',
      category: 'Design & Creative',
      level: 93,
      experience: 'SEO Articles, Website Copy & Blogs',
      description:
        'Writing compelling website copy, engaging blog posts, SEO-optimized articles, and high-converting marketing text.',
      subSkills: ['SEO Copywriting', 'Landing Page Copy', 'Blog Articles', 'Brand Voice', 'CTA Writing'],
      highlight: true,
    },
    {
      name: 'Presentation Design',
      iconName: 'Presentation',
      category: 'Presentation Design',
      level: 96,
      experience: 'Executive Slides & Pitch Decks',
      description:
        'Transforming complex business ideas into stunning, investor-ready executive slides and high-impact visual presentations.',
      subSkills: ['Executive Slide Decks', 'Master Templates', 'Visual Storytelling', 'Data Diagrams', 'Typography'],
      highlight: true,
    },
    {
      name: 'Pitch Deck Design',
      iconName: 'TrendingUp',
      category: 'Presentation Design',
      level: 95,
      experience: 'Investor-Ready Fundraising Decks',
      description:
        'Crafting compelling pitch decks for startups and enterprises to secure venture funding and impress stakeholders.',
      subSkills: ['Investor Pitch Decks', 'TAM & Market Slides', 'Financial Highlights', 'Problem-Solution Flow'],
      highlight: true,
    },
    {
      name: 'UI/UX Design',
      iconName: 'Figma',
      category: 'Design & Creative',
      level: 92,
      experience: 'Wireframes, Prototypes & User Flow',
      description:
        'Designing user-centered interfaces, wireframes, and high-contrast visual systems before writing a single line of code.',
      subSkills: ['Figma Wireframes', 'Design Systems', 'Visual Hierarchy', 'Prototyping', 'Micro-interactions'],
      highlight: false,
    },
    {
      name: 'AI Video Creation',
      iconName: 'Clapperboard',
      category: 'Tools & AI',
      level: 95,
      experience: 'Cinematic AI Videos, Shorts & Narration',
      description:
        'Producing cinematic AI-generated product promos, engaging shorts, and neural voiceover video content.',
      subSkills: ['AI Video Generation', 'Text-to-Video', 'AI Voiceover', 'Prompt Engineering'],
      highlight: false,
    },
  ] as PortfolioSkill[],
  presentationDesign: {
    title: 'Presentation Design',
    badge: 'Executive Slide Craft & Pitch Decks',
    tagline:
      'Transforming complex business strategies, investor pitches, and educational concepts into compelling, high-converting visual slide experiences.',
    summary:
      'Specialized in crafting modern, bespoke PowerPoint and Canva presentations that captivate audiences, command boardroom respect, and close investor rounds. Every slide is architected with obsessive attention to typographic scale, narrative pacing, data visualization, and brand cohesion.',
    overallProficiency: 95,
    tools: [
      {
        name: 'Microsoft PowerPoint',
        proficiency: 96,
        description: 'Master templates, vector icons, customized color themes & smooth slide builds',
      },
      {
        name: 'Canva Pro',
        proficiency: 92,
        description: 'Modern collaborative presentations, fast turnarounds & interactive decks',
      },
      {
        name: 'Adobe Illustrator',
        proficiency: 88,
        description: 'Bespoke infographics, custom vector assets & branded diagram styling',
      },
      {
        name: 'Google Slides',
        proficiency: 90,
        description: 'Cross-functional enterprise collaboration & cloud deck synchronization',
      },
    ],
    specialties: [
      {
        id: 'powerpoint',
        title: 'Professional PowerPoint Presentations',
        category: 'Corporate & Executive',
        proficiency: 96,
        description:
          'Bespoke slide master creation, custom vector icon libraries, subtle motion builds, and executive boardroom aesthetics.',
        deliverables: ['Custom Master Slide Themes', 'Executive Decks', 'Hyperlinked Navigation', 'High-Res PDF Export'],
      },
      {
        id: 'pitch-decks',
        title: 'Investor Pitch Deck Design',
        category: 'Startups & Fundraising',
        proficiency: 95,
        description:
          'High-converting investor pitch decks that distill complex business models, market TAM, and unit economics into crisp slides.',
        deliverables: ['Problem-Solution Framing', 'Market Sizing Charts', 'Financial Slides', 'Traction & Team Showcases'],
      },
      {
        id: 'business',
        title: 'Business & Strategy Presentations',
        category: 'Corporate Strategy',
        proficiency: 94,
        description:
          'Quarterly reviews, sales proposals, stakeholder updates, and company capability profiles that command boardroom attention.',
        deliverables: ['Sales Pitch Proposals', 'Quarterly Business Reviews', 'Company Profiles', 'Board Reports'],
      },
      {
        id: 'infographics',
        title: 'Infographics & Data Visualization',
        category: 'Data & Analytics',
        proficiency: 93,
        description:
          'Transforming dry spreadsheets, metrics, and workflows into intuitive charts, timelines, and graphical diagrams.',
        deliverables: ['Custom Growth Charts', 'Process Architecture', 'Milestone Graphics', 'Comparison Tables'],
      },
    ],
    sampleSlides: [
      {
        slideNumber: '01',
        label: 'Title & Vision',
        title: 'Next-Generation AI Workflow Infrastructure',
        subtitle: 'Series A Investor Briefing · 2026',
        metrics: ['3.4x Faster Execution', '$4.2B Addressable Market', '99.9% Uptime SLA'],
      },
      {
        slideNumber: '02',
        label: 'Problem & Opportunity',
        title: 'Fragmented Tools Slow Modern Product Teams by 40%',
        subtitle: 'Operational Bottlenecks Across Engineering & Content Teams',
        metrics: ['14 Tools Average Stack', '11 hrs/wk Context Switching', '68% Manual Handoffs'],
      },
      {
        slideNumber: '03',
        label: 'Traction & Roadmap',
        title: 'Consistent Quarter-over-Quarter Adoption Across 50+ Launches',
        subtitle: 'Validated Global Client Delivery Across Pakistan, Malaysia & Europe',
        metrics: ['80+ Shipped Projects', '100% Mobile Responsive', '5.0★ Client Rating'],
      },
    ],
  },
  projects: [
    {
      id: 'proj-fitbase',
      name: 'Fit Base Fitness Center — Elite Gym & Fitness Training Web Platform',
      category: 'Business',
      tagline: 'Build Your Strongest Self — Faisalabad’s Premium Fitness Destination',
      description:
        'A high-performance fitness center and gym web platform engineered for Fit Base Fitness Center featuring training programs, expert trainers, pricing tiers, and direct trial booking.',
      image: '/assets/aistudio/image_dca955a5.png',
      technologies: ['React', 'Tailwind CSS', 'Fitness Portal', 'WhatsApp Booking', 'Vercel Deployment'],
      features: [
        'Elite strength training, bodybuilding, cardio and crossfit program showcases',
        'Professional trainers directory and membership pricing plans',
        'Book Free Trial & Join Now CTA flows with direct WhatsApp dispatch',
        'Dark athletic aesthetic with cyan accents and full mobile responsiveness',
      ],
      liveUrl: 'https://fit-base-fitness.vercel.app/',
      githubUrl: '',
      clientName: 'Fit Base Fitness Center',
      completionTime: '1 Week',
      overview:
        'Designed and engineered a premium gym and fitness center web platform for Fit Base Fitness Center featuring workout programs, membership pricing, and online trial booking.',
      featured: true,
    },
    {
      id: 'proj-kararmatab',
      name: 'Karar Matab — Traditional Herbal & Wellness E-Commerce',
      category: 'E-Commerce',
      tagline: 'Vitality Restored At Your Door — Natural Herbal Remedies & Organic Tonics',
      description:
        'An authentic herbal and wellness e-commerce web platform engineered for Karar Matab featuring herbal formulations, Sidr wild honey, Shahi Majoon, and WhatsApp order integration.',
      image: '/assets/aistudio/image_316fed5b.png',
      technologies: ['React', 'Tailwind CSS', 'E-Commerce', 'WhatsApp Ordering', 'Vercel Deployment'],
      features: [
        'Herbal formulations, Sidr wild honey, Shahi Majoon & Unani tonics catalog',
        'Health category browsing: Pain & Gut Care, Joint Relief, Men’s Vitality & Herbal Oils',
        'Free COD delivery & instant Order on WhatsApp direct integration',
        'Deep emerald green natural wellness aesthetic with full mobile responsiveness',
      ],
      liveUrl: 'https://kararmatab.vercel.app/',
      githubUrl: '',
      clientName: 'Karar Matab Herbal Store',
      completionTime: '1 Week',
      overview:
        'Designed and engineered a traditional herbal and wellness e-commerce web platform for Karar Matab with deep emerald branding, product catalogs, and WhatsApp order routing.',
      featured: true,
    },
    {
      id: 'proj-offnex',
      name: 'Offnex AI — Online and Offline AI Assistant',
      category: 'Web App',
      tagline: 'Hybrid Online & Offline AI Assistant Workspace',
      description:
        'A hybrid intelligent AI assistant engineered to operate seamlessly across connected cloud inference and local offline environments for uninterrupted productivity.',
      image: '/src/assets/images/project_offnex_ai_1795770590939.jpg',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'AI Integration', 'Vercel Deployment'],
      features: [
        'Seamless dual-mode operation supporting online cloud models and offline workflows',
        'Structured conversational prompt threads with rapid context switching',
        'Clean dark obsidian workspace tailored for engineering and writing productivity',
        'Live Vercel deployment with mobile and desktop responsiveness',
      ],
      liveUrl: 'https://offnex-ai.vercel.app/',
      githubUrl: '',
      clientName: 'Offnex AI Platform',
      completionTime: '2 Weeks',
      overview:
        'Built Offnex AI to give users reliable AI assistance regardless of connectivity constraints, pairing a responsive React interface with intelligent prompt routing.',
      featured: true,
    },
    {
      id: 'proj-voicecraft',
      name: 'VoiceCraft AI — AI Voice and Text Studio',
      category: 'Web App',
      tagline: 'Neural Speech Synthesis & Script Crafting Suite',
      description:
        'An all-in-one AI voice synthesis and script editing studio crafted for creators, podcasters, and product teams to produce natural narration and structured copy.',
      image: '/src/assets/images/project_voicecraft_ai_1795770591076.jpg',
      technologies: ['React', 'TypeScript', 'Google AI Studio', 'Web Audio API', 'Tailwind CSS'],
      features: [
        'Real-time acoustic waveform timeline with segment pacing controls',
        'Expressive voice tone, pitch, and emphasis tuning studio',
        'Integrated AI script refinement and structured narration editor',
        'Responsive dark studio interface built for rapid creative production',
      ],
      liveUrl: 'https://voice-flow-liard.vercel.app/',
      githubUrl: '',
      clientName: 'VoiceCraft / VoiceFlow AI Studio',
      completionTime: '1 Week',
      overview:
        'Engineered an interactive AI voice and text studio with real-time waveform feedback, bilingual speech controls, and clean dark studio aesthetics.',
      featured: true,
    },
    {
      id: 'proj-worlddub',
      name: 'WorldDub AI — AI Video Dubbing Platform',
      category: 'Web App',
      tagline: 'Multilingual AI Video Localization & Dubbing Studio',
      description:
        'A multilingual video dubbing and localization platform translating scripts, aligning timed voice tracks, and streamlining global video publishing.',
      image: '/src/assets/images/project_worlddub_ai_1795770593242.jpg',
      technologies: ['React', 'TypeScript', 'AI Pipelines', 'API Integration', 'Tailwind CSS'],
      features: [
        'Multi-language timeline track editor with synchronized vocal waveforms',
        'Automated script translation and subtitle alignment preview',
        'One-click voice timbre selection across global languages',
        'Built for educators, YouTube creators, and international SaaS teams',
      ],
      liveUrl: '',
      githubUrl: '',
      clientName: 'WorldDub AI',
      completionTime: '2 Weeks',
      overview:
        'Designed a widescreen AI video dubbing interface enabling content teams to localize video tracks across multiple languages from a single timeline.',
      featured: true,
    },
    {
      id: 'proj-salonpilot',
      name: 'SalonPilot AI — Salon Management System',
      category: 'Business',
      tagline: 'Intelligent Salon Scheduling, POS & Client Retention Platform',
      description:
        'An intelligent salon operations and booking system combining multi-stylist appointment calendars, client profiles, and revenue insights.',
      image: '/src/assets/images/project_salonpilot_ai_1795770592536.jpg',
      technologies: ['React', 'Supabase', 'JavaScript', 'Tailwind CSS', 'Responsive UI'],
      features: [
        'Interactive multi-stylist appointment grid and booking management',
        'Real-time daily revenue analytics and top services reporting',
        'Supabase-backed client history and automated reminder workflows',
        'Fluid tablet and desktop counter interface for salon reception teams',
      ],
      liveUrl: '',
      githubUrl: '',
      clientName: 'SalonPilot AI SaaS',
      completionTime: '2 Weeks',
      overview:
        'Created a modern salon management dashboard backed by Supabase to replace manual paper booking ledgers with live schedule and client analytics.',
    },
    {
      id: 'proj-productshot',
      name: 'ProductShot AI — AI Product Image Studio',
      category: 'E-Commerce',
      tagline: 'Commercial Product Photography & Studio Lighting AI',
      description:
        'An AI-powered product photography studio helping e-commerce brands transform raw product photos into clean, studio-lit commercial imagery.',
      image: '/src/assets/images/project_productshot_ai_1795770593083.jpg',
      technologies: ['React', 'Google AI Studio', 'Tailwind CSS', 'Image APIs'],
      features: [
        'Studio surface presets including dark basalt stone and minimalist travertine',
        'Before-and-after interactive comparison toggle with lighting controls',
        'Mood, edge light, and shadow intensity fine-tuning tools',
        'Export-ready product visuals tailored for online stores and ad campaigns',
      ],
      liveUrl: '',
      githubUrl: '',
      clientName: 'ProductShot AI Studio',
      completionTime: '1 Week',
      overview:
        'Built an intuitive e-commerce visual studio allowing brands to stage products with studio lighting and high-resolution backgrounds in seconds.',
    },
    {
      id: 'proj-the-dentist-kl',
      name: 'The Dentist@KL — Premium Dental Clinic & Healthcare Booking',
      category: 'Business',
      tagline: 'Menara Hap Seng, Kuala Lumpur Elite Dental Care Platform',
      description:
        'A calming, authoritative dental clinic web application crafted for The Dentist@KL in Kuala Lumpur with treatment catalogs and online consultation booking.',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
      technologies: ['React', 'Tailwind CSS', 'Schema.org JSON-LD', 'Vercel Deployment'],
      features: [
        'Personalized dental care & cosmetic dentistry treatment showcases',
        'Interactive consultation & patient appointment booking system',
        'Comprehensive treatments: Teeth Whitening, Orthodontics & Implants',
        '100% mobile-friendly responsive healthcare experience',
      ],
      liveUrl: 'https://the-dentist-kl-five.vercel.app/',
      clientName: 'The Dentist@KL (Menara Hap Seng, Kuala Lumpur)',
      completionTime: '1 Week',
      overview:
        'Designed and engineered an elite dental clinic web platform for The Dentist@KL in Kuala Lumpur with clean medical aesthetics and frictionless appointment booking.',
      featured: true,
    },
    {
      id: 'proj-der-salon',
      name: 'DER SALON — European Luxury Hair & Editorial Styling',
      category: 'Salon',
      tagline: 'Hair, Styled Your Way — Frankfurt-Süd, Germany',
      description:
        'An editorial European hair salon web application crafted for DER SALON in Frankfurt-Süd featuring bespoke haircuts, balayage menus, and online booking.',
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200',
      technologies: ['React', 'Tailwind CSS', 'Schema.org JSON-LD', 'Vercel Deployment'],
      features: [
        'Bespoke haircuts, editorial styling & wash lounge care menus',
        'Balayage, glossing, blonding & master hair coloration showcases',
        'Frankfurt-Süd location, hours, and seamless booking flow',
        'European minimalist editorial design with luxury serif typography',
      ],
      liveUrl: 'https://der-salon-chi.vercel.app/',
      clientName: 'DER SALON (Frankfurt-Süd, Germany)',
      completionTime: '1 Week',
      overview:
        'Designed and engineered an elite hair salon web platform for DER SALON in Frankfurt am Main, Germany with fluid mobile responsiveness and online booking.',
    },
    {
      id: 'proj-mezturkish',
      name: 'MEZ Turkish Restaurant — Authentic Fine Dining in Gulberg Lahore',
      category: 'Restaurant',
      tagline: 'Authentic Ottoman Cuisine, Fire-Grilled Kebabs & Fine Dining',
      description:
        'A heritage culinary web platform engineered for MEZ Turkish Restaurant in Gulberg 2, Lahore featuring fire-grilled kebabs, Iskender, pides, and WhatsApp table reservations.',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
      technologies: ['React', 'Tailwind CSS', 'Schema.org JSON-LD', 'Vercel Deployment'],
      features: [
        'Authentic Ottoman & Turkish cuisine menu with Iskender and pides',
        'Signature MEZ Special Platter and traditional Turkish Kunafa',
        'Direct WhatsApp table reservation dispatch for Gulberg 2, Lahore',
        'Deep Ottoman emerald & gold aesthetic with full mobile responsiveness',
      ],
      liveUrl: 'https://mez-turkish-restaurant.vercel.app/',
      clientName: 'MEZ Turkish Restaurant (Gulberg 2, Lahore)',
      completionTime: '1 Week',
      overview:
        'Designed a luxurious Turkish dining showcase and reservation experience with warm royal gold accents and effortless WhatsApp booking.',
    },
    {
      id: 'proj-thedonpizza',
      name: 'The Don Pizza — Artisan Wood-Fired Pizzeria',
      category: 'Restaurant',
      tagline: 'Artisan Neapolitan Wood-Fired Pizza & Handcrafted Crusts',
      description:
        'A dark-themed culinary web platform engineered for The Don Pizza featuring wood-fired Neapolitan pizzas, stuffed crust selectors, and mobile-optimized ordering UX.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
      technologies: ['React', 'Tailwind CSS', 'Schema.org JSON-LD', 'Vercel Deployment'],
      features: [
        'Artisan wood-fired Neapolitan pizza menu with San Marzano sauce',
        'Interactive crust selection: Stuffed Cheesy, Classic Pan & Golden',
        'Frictionless online order customization & quick add-to-cart flow',
        'High-impact dark gourmet culinary aesthetic',
      ],
      liveUrl: 'https://the-don-pizza-ruby.vercel.app/',
      clientName: 'The Don Pizza Artisan Pizzeria',
      completionTime: '1 Week',
      overview:
        'Engineered an online pizzeria showcase and ordering web platform with interactive crust selectors and lightning-fast mobile responsiveness.',
    },
    {
      id: 'proj-libertygrand',
      name: 'Liberty Grand Marquee — Premium Wedding & Event Venue',
      category: 'Hotel',
      tagline: 'Faisalabad’s Premier Luxury Wedding Marquee & Banquet Hall',
      description:
        'A royal web application and venue showcase engineered for Liberty Grand Marquee in Millat Town, Faisalabad with hall galleries and Barat/Walima banquet packages.',
      image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80',
      technologies: ['React', 'Tailwind CSS', 'Schema.org JSON-LD', 'Vercel Deployment'],
      features: [
        'Grand Barat, Walima & luxury wedding reception booking inquiries',
        'Crystal chandelier hall galleries & royal stage lighting showcases',
        'Executive corporate conferences & banquet catering packages',
        'Millat Town, Faisalabad venue locator and direct call dispatch',
      ],
      liveUrl: 'https://liberty-grand.vercel.app/',
      clientName: 'Liberty Grand Marquee (Millat Town, Faisalabad)',
      completionTime: '1 Week',
      overview:
        'Built an elite wedding marquee and banquet venue platform with royal gold aesthetics and high-resolution interior galleries.',
    },
    {
      id: 'proj-furniture-sheheryar',
      name: 'Furniture Store By Sheheryar — Luxury Designer Showroom',
      category: 'E-Commerce',
      tagline: 'Bespoke Luxury Sofas, Curved Collections & Interior Showroom',
      description:
        'An editorial digital showroom crafted for Furniture Store By Sheheryar in D Ground, Faisalabad featuring curved living room collections and WhatsApp consultations.',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
      technologies: ['React', 'Tailwind CSS', 'Schema.org JSON-LD', 'Vercel Deployment'],
      features: [
        'Curated luxury furniture catalog: living room, curved sofas & bedrooms',
        'Direct WhatsApp bespoke inquiry & showroom consultation',
        'D Ground, People’s Colony No. 1, Faisalabad showroom locator',
        'Warm ivory & gold editorial typography with mobile responsiveness',
      ],
      liveUrl: 'https://furniture-store-gules-six.vercel.app/',
      clientName: 'Furniture Store By Sheheryar (D Ground, Faisalabad)',
      completionTime: '1 Week',
      overview:
        'Engineered a bespoke luxury showroom experience with interactive collection galleries and instant WhatsApp inquiry routing.',
    },
    {
      id: 'proj-flyingscissor',
      name: 'Flying Scissor — Premium Hair Salon & Styling',
      category: 'Salon',
      tagline: 'Where Style Meets Precision — Faisalabad Salon & Grooming',
      description:
        'A modern salon and grooming web platform crafted for Flying Scissor on West Canal Road, Faisalabad with haircut menus, ratings, and direct WhatsApp booking.',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
      technologies: ['React', 'Tailwind CSS', 'Schema.org JSON-LD', 'Vercel Deployment'],
      features: [
        'Comprehensive hair styling, grooming, and luxury salon packages',
        'Direct WhatsApp appointment booking & phone inquiry',
        'West Canal Road, Faisal Town location & verified 4.3★ reviews',
        'Warm gold-accented dark editorial design',
      ],
      liveUrl: 'https://flying-scissor.vercel.app/',
      clientName: 'Flying Scissor (West Canal Rd, Faisalabad)',
      completionTime: '1 Week',
      overview:
        'Created an elite salon web platform with gold-accented dark aesthetics, interactive service menu cards, and online booking.',
    },
    {
      id: 'proj-neonstrike',
      name: 'NEON STRIKE — 3D Cyberpunk Survival FPS',
      category: 'Game',
      tagline: 'High-Octane 3D Cyberpunk Survival Shooter Web App',
      description:
        'A browser-based 3D first-person survival shooter built with Three.js, WebGL, React, and Web Audio featuring cybernetic drones, bosses, and wave survival.',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop',
      technologies: ['Three.js', 'WebGL', 'React', 'Web Audio API', 'Vite'],
      features: [
        'Real-time 3D WebGL renderer & futuristic cyberpunk city environment',
        'Dynamic wave survival mechanics with scaling enemy AI difficulty',
        'Multiple sci-fi weapons: Plasma Pistol, Assault Rifle, Shotgun',
        'Synthesizer spatial audio & responsive browser controls',
      ],
      liveUrl: 'https://neon-strike-sable.vercel.app/',
      clientName: 'NEON STRIKE Studios',
      completionTime: '2 Weeks',
      overview:
        'Engineered a full-featured 3D first-person shooter running natively in the browser with Three.js lighting, projectile physics, and HUD telemetry.',
    },
    {
      id: 'proj-delaqua',
      name: 'DELAQUA Beauty Salon — Signature By Asma',
      category: 'Salon',
      tagline: 'Signature Bridal Makeovers, Clinical Hydra Facials & Luxury Spa',
      description:
        'A dark-luxe beauty salon and spa web platform crafted for Delaqua Beauty Salon in Faisalabad featuring bridal makeup artistry, hydra facials, and WhatsApp booking.',
      image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80',
      technologies: ['React', 'Tailwind CSS', 'Schema.org JSON-LD', 'Vercel Deployment'],
      features: [
        'Signature Bridal Makeover showcases with HD finish galleries',
        'Clinical Hydra Facial, gold glow therapies & restorative spa menus',
        'People’s Colony No. 1, Faisalabad premier salon location',
        'Instant WhatsApp appointment booking & bridal consultations',
      ],
      liveUrl: 'https://saloon-eta-tawny.vercel.app/',
      clientName: 'Delaqua Beauty Salon (Signature By Asma)',
      completionTime: '1 Week',
      overview:
        'Designed a sleek dark-luxe beauty salon platform with interactive service category menus and frictionless WhatsApp booking.',
    },
  ] as PortfolioProject[],
  process: [
    {
      step: '01',
      title: 'Discovery & Strategy',
      shortDesc:
        'We examine your business goals, target audience, brand voice, and technical specifications to build a clear roadmap.',
      deliverable: 'Project scope blueprint, sitemap, and style direction',
      icon: 'Compass',
    },
    {
      step: '02',
      title: 'UI/UX Wireframing & Design',
      shortDesc:
        'Translating concepts into interactive wireframes and high-fidelity mockups in Figma, perfecting visual hierarchy.',
      deliverable: 'Figma prototypes, design system, and component library',
      icon: 'Map',
    },
    {
      step: '03',
      title: 'Development & Integration',
      shortDesc:
        'Writing clean, modular code with React, TypeScript, and Tailwind CSS, wiring forms, AI workflows, and APIs.',
      deliverable: 'Responsive, accessible frontend & backend integration',
      icon: 'Code',
    },
    {
      step: '04',
      title: 'Quality Assurance & Testing',
      shortDesc:
        'Rigorously testing responsiveness across multiple devices, verifying cross-browser compatibility, and optimizing speed.',
      deliverable: 'Speed test scores, cross-browser QA report, and SEO validation',
      icon: 'PenTool',
    },
    {
      step: '05',
      title: 'Launch & Continued Support',
      shortDesc:
        'Deploying to high-performance cloud servers, configuring custom domains, and providing post-launch walkthroughs.',
      deliverable: 'Live website deployment, source files, and 30-day support',
      icon: 'Rocket',
    },
  ],
  testimonials: [
    {
      id: 'test-pk-1',
      clientName: 'umer janjua',
      clientRole: 'Student ya Friend',
      clientCompany: 'Independent Reviewer',
      country: 'Pakistan',
      flag: 'PK',
      rating: 5,
      quote:
        'Rizwan is a talented web developer who creates modern, responsive, and user-friendly websites. His attention to detail, creative approach, and dedication to quality make his work stand out. Highly recommended for professional web development projects.',
      projectType: 'Full-Stack Web App',
    },
    {
      id: 'test-my-1',
      clientName: 'Dr. Arisya Tan',
      clientRole: 'Principal Dental Surgeon',
      clientCompany: 'TheDentist@KL (Menara Hap Seng, Kuala Lumpur)',
      country: 'Malaysia',
      flag: 'MY',
      rating: 5,
      quote:
        'Rizwan designed an exceptional web platform for our dental clinic at Menara Hap Seng, Kuala Lumpur. The treatments menu, patient consultation booking flow, and sleek aesthetics have substantially increased our appointment requests. Highly recommended across Malaysia!',
      projectType: 'Clinic & Healthcare Web App',
    },
    {
      id: 'test-pk-2',
      clientName: 'Muhammad Ali Khan',
      clientRole: 'CEO & Founder',
      clientCompany: 'LahoreTech Ventures (Gulberg, Lahore)',
      country: 'Pakistan',
      flag: 'PK',
      rating: 5,
      quote:
        'Rizwan built an exceptional web platform for our tech hub in Gulberg Lahore. His attention to detail, lightning-fast React performance, and WhatsApp integration doubled our inbound client inquiries!',
      projectType: 'Corporate Web App & Branding',
    },
    {
      id: 'test-my-2',
      clientName: 'Farhan Zulkifli',
      clientRole: 'Head of Product',
      clientCompany: 'Nusantara Digital Solutions (Bangsar South, KL)',
      country: 'Malaysia',
      flag: 'MY',
      rating: 5,
      quote:
        'Collaborating with Rizwan from Malaysia was completely frictionless. He delivered our responsive web application ahead of schedule with clean React architecture, ultra-fast performance, and high-converting UI/UX. A truly gifted engineer!',
      projectType: 'Modern SaaS Web Application',
    },
    {
      id: 'test-pk-3',
      clientName: 'Fatima Noor',
      clientRole: 'Creative Director',
      clientCompany: 'Karachi Couture & E-Commerce (Clifton, Karachi)',
      country: 'Pakistan',
      flag: 'PK',
      rating: 5,
      quote:
        'Working with Rizwan on our online boutique store was fantastic. The product catalog, cart checkout flow, and mobile responsiveness are world-class. Our customers love ordering across Pakistan!',
      projectType: 'E-Commerce Store',
    },
    {
      id: 'test-my-3',
      clientName: 'Melissa Lim',
      clientRole: 'Managing Director',
      clientCompany: 'KL Artisan Living (Mont Kiara, Kuala Lumpur)',
      country: 'Malaysia',
      flag: 'MY',
      rating: 5,
      quote:
        'The luxury digital catalog Rizwan developed for our lifestyle showroom in Kuala Lumpur exceeded all our expectations. Fast loading speeds, mobile-first design, and seamless WhatsApp lead generation!',
      projectType: 'Luxury Brand & Catalog Experience',
    },
    {
      id: 'test-pk-4',
      clientName: 'Sheikh Tariq Mehmood',
      clientRole: 'Managing Director',
      clientCompany: 'Liberty Grand Marquee (Millat Town, Faisalabad)',
      country: 'Pakistan',
      flag: 'PK',
      rating: 5,
      quote:
        'Rizwan created a royal, high-converting showcase for our marquee and hospitality business. Inquiries through WhatsApp and mobile visitors grew immediately after launch.',
      projectType: 'Hospitality & Venue Showcase',
    },
    {
      id: 'test-pk-5',
      clientName: 'Hamza Raza',
      clientRole: 'Founder',
      clientCompany: 'The Don Pizza (Faisalabad)',
      country: 'Pakistan',
      flag: 'PK',
      rating: 5,
      quote:
        'Our new artisan pizza website brought an instant boost in mobile orders. The interactive crust selector, clean menu browsing, and dark gourmet aesthetic match our brand perfectly.',
      projectType: 'Restaurant & Ordering Web App',
    },
    {
      id: 'test-my-4',
      clientName: 'Daniel Tan',
      clientRole: 'Operations Lead',
      clientCompany: 'StraitSync Logistics (Petaling Jaya, Selangor)',
      country: 'Malaysia',
      flag: 'MY',
      rating: 5,
      quote:
        'Rizwan delivered a clean, fast web portal with seamless API integrations and mobile responsiveness. Clear communication from kickoff to deployment in Kuala Lumpur.',
      projectType: 'Full-Stack Web App',
    },
    {
      id: 'test-pk-6',
      clientName: 'Asma Kashif',
      clientRole: 'Founder & Lead Stylist',
      clientCompany: 'Delaqua Beauty Salon (Peoples Colony, Faisalabad)',
      country: 'Pakistan',
      flag: 'PK',
      rating: 5,
      quote:
        'Rizwan captured the exact luxury feel we wanted for our beauty salon. Clients love exploring bridal makeover packages and booking consultations directly on WhatsApp.',
      projectType: 'Luxury Salon Platform',
    },
    {
      id: 'test-pk-7',
      clientName: 'Sheheryar Ahmad',
      clientRole: 'Managing Partner',
      clientCompany: 'Furniture Store By Sheheryar (D Ground, Faisalabad)',
      country: 'Pakistan',
      flag: 'PK',
      rating: 5,
      quote:
        'Our digital furniture showroom looks editorial and loads effortlessly on every phone. Showroom inquiries through WhatsApp increased right from the first week.',
      projectType: 'E-Commerce & Showroom',
    },
  ] as TestimonialItem[],
  contentSamples: [
    {
      id: 'ai-changing-future',
      title: 'How Artificial Intelligence Is Changing Our Future',
      subtitle:
        'An in-depth exploration of artificial intelligence across education, business, creativity, and daily life.',
      category: 'Blog Writing',
      description:
        'An informative, comprehensive blog exploring how artificial intelligence is transforming education, corporate business models, creative industries, and everyday life.',
      wordCount: '840 words',
      readingTime: '4 min read',
      disclaimer: 'Personal Sample Project — Created for Portfolio',
      previewSnippet:
        'We have crossed the threshold from speculative science fiction to tangible reality. Artificial intelligence is no longer confined to research laboratories; it has permeated our workflows and strategic roadmaps...',
      deliverables: [
        'Comprehensive 840-Word Long-Form Article',
        'Logical H2 & H3 Editorial Hierarchy',
        'Balanced Analysis of Benefits vs. Ethics',
        'Real-World Healthcare & Education Examples',
      ],
      sections: [
        {
          heading: '1. The Workplace Transformation: Automation to Augmentation',
          body: [
            'Contrary to early anxieties that artificial intelligence would replace entire sectors overnight, the deepest shift is happening through augmentation. Modern professionals are not competing against AI—they are outperforming peers by pairing domain expertise with intelligent tools.',
            'Software engineers accelerate debugging cycles, product marketers distill research in minutes, and small founders ship production platforms with lean teams.',
          ],
          listItems: [
            'Executive workflows: Automated meeting synthesis and structured action delegation.',
            'Customer operations: Context-aware assistants resolving routine tier-one requests quickly.',
            'Creative production: Rapid prototyping of scripts, voiceovers, and visual storyboards.',
          ],
        },
        {
          heading: '2. Education, Healthcare & Responsible Adoption',
          body: [
            'Personalized tutoring adapts to each student’s learning pace while diagnostic imaging models assist clinicians in catching anomalies earlier than ever before.',
            'Sustainable AI adoption depends on transparent human oversight, clear data boundaries, and thoughtful UX that puts clarity first.',
          ],
        },
      ],
    },
    {
      id: 'agency-conversion-copy',
      title: 'Apex Digital — High-Converting Agency Website Copy',
      subtitle:
        'Complete landing page messaging architecture from hero hook to trust proof and closing CTA.',
      category: 'Website Content',
      description:
        'Conversion-driven SaaS & web agency copy crafted to position technical expertise clearly, eliminate visitor friction, and drive qualified consultation bookings.',
      wordCount: '620 words',
      readingTime: '3 min read',
      disclaimer: 'Personal Sample Project — Created for Portfolio',
      previewSnippet:
        'Your website should not just look impressive—it should qualify leads while you sleep. We architect fast, accessible web platforms built for measurable conversion...',
      deliverables: [
        'Hero Value Proposition & Dual CTA Architecture',
        'Problem-Agitation-Solution Section Flow',
        'Service Pillar Messaging & Proof Points',
        'Conversion-Optimized Closing CTA',
      ],
      webSections: [
        {
          sectionName: 'Hero Section',
          headline: 'Websites Engineered to Convert Visitors Into Clients.',
          subheadline: 'Custom React interfaces, sub-second speed, and frictionless booking flows.',
          content:
            'Most business websites lose qualified prospects within 8 seconds because of slow load times and unclear messaging. We pair modern visual craft with conversion-first architecture.',
          cta: 'Book Your Free Strategy Call',
          bulletPoints: [
            'Mobile-first layouts tested across 12+ viewport sizes',
            'Direct WhatsApp & CRM lead routing built in',
            'SEO-structured semantic markup from day one',
          ],
        },
        {
          sectionName: 'Value Pillars',
          headline: 'Built for Clarity, Speed & Scale',
          subheadline: 'Every section answers one question: Why choose your brand today?',
          content:
            'We strip away bloated templates and confusing jargon, replacing them with crisp headlines, authentic client proof, and clear next steps.',
          cta: 'Explore Live Case Studies',
        },
      ],
    },
    {
      id: 'technova-social-campaign',
      title: 'TechNova — 5-Part Multi-Channel Social Media Campaign',
      subtitle:
        'Scroll-stopping LinkedIn, X, and Instagram captions for an AI developer tools launch.',
      category: 'Social Media Copywriting',
      description:
        'A cohesive 5-post launch campaign featuring pattern-interrupt hooks, concise value-first storytelling, targeted hashtags, and visual asset concepts.',
      wordCount: '540 words',
      readingTime: '3 min read',
      disclaimer: 'Personal Sample Project — Created for Portfolio',
      previewSnippet:
        'Stop shipping generic landing pages that blend into the feed. Here are 3 structural shifts that doubled inbound inquiries for our last 5 client launches...',
      deliverables: [
        '5 Platform-Tailored Launch Posts',
        'Scroll-Stopping Opening Hooks',
        'Targeted Niche Hashtag Sets',
        'Visual & Reel Asset Direction',
      ],
      socialPosts: [
        {
          postNumber: 1,
          platform: 'LinkedIn / Founder Story',
          hook: 'Most business websites don’t have a traffic problem. They have a clarity problem.',
          caption:
            'Last month we rebuilt a clinic booking platform from scratch.\n\nNo flashy gimmicks. Just:\n1. Clear above-the-fold value in 5 words\n2. Sub-second mobile loading\n3. One-tap WhatsApp & consultation booking\n\nResult? Appointment inquiries climbed within the very first week.',
          cta: 'Drop "AUDIT" below or DM me for a quick 3-point teardown of your current homepage.',
          hashtags: ['#WebDesign', '#ConversionUX', '#ReactDev', '#DigitalGrowth'],
          visualConcept: 'Split-screen before/after mobile mockup showing cluttered vs. clean hero.',
        },
        {
          postNumber: 2,
          platform: 'X (Twitter) / AI Engineering',
          hook: 'Building AI apps in 2026 isn’t about wrapping a prompt in a dark box.',
          caption:
            'Users don’t care which model runs under the hood if the interface feels clumsy.\n\nWhen building Offnex AI and VoiceCraft AI, 70% of the work went into:\n• Fast streaming feedback\n• Clean keyboard-friendly workspaces\n• Zero-friction export flows\n\nGreat AI needs great frontend craft.',
          cta: 'Try Offnex AI live and let me know what workflow you want automated next.',
          hashtags: ['#AIApplications', '#GoogleAIStudio', '#FrontendEngineering'],
          visualConcept: '15-second screen recording of live AI workspace transition.',
        },
      ],
    },
    {
      id: 'seo-web-performance-guide',
      title: 'Core Web Vitals & Modern SEO Architecture Guide',
      subtitle:
        'Search-optimized technical pillar guide for founders and marketing teams.',
      category: 'SEO Content',
      description:
        'An authoritative long-form SEO resource breaking down Core Web Vitals, semantic HTML structure, Schema.org JSON-LD, and conversion retention.',
      wordCount: '910 words',
      readingTime: '5 min read',
      disclaimer: 'Personal Sample Project — Created for Portfolio',
      previewSnippet:
        'Every 100ms of unnecessary layout shift or render blocking costs search visibility and visitor trust. Here is how modern React architectures stay fast...',
      deliverables: [
        'Keyword-Structured Pillar Article',
        'Schema.org & Meta Tag Checklist',
        'Actionable Core Web Vitals Benchmarks',
        'Internal Linking & CTA Structure',
      ],
      sections: [
        {
          heading: '1. Why Speed & Semantic Structure Govern Organic Visibility',
          body: [
            'Search engines reward websites that deliver fast first contentful paint, predictable layout stability, and clear semantic hierarchy.',
            'By pairing compressed modern imagery with clean heading levels and JSON-LD structured data, service businesses establish both search authority and instant user trust.',
          ],
          listItems: [
            'LCP under 2.5s via optimized image sizing and lazy loading below the fold',
            'CLS near 0.00 using explicit aspect-ratio containers',
            'Rich JSON-LD Person, LocalBusiness, and Service schema markup',
          ],
        },
      ],
    },
  ] as ContentWritingSample[],
  cv: {
    fullName: 'Rizwan Ahmad',
    jobTitle: 'Professional Web Developer & Designer',
    tagline: 'Web Designer & Developer | Graphic Designer | AI Specialist',
    email: 'ra2826572@gmail.com',
    phone: '03081509520',
    altPhone: '03095793662',
    location: 'Faisalabad, Pakistan',
    portfolioUrl: 'https://my-potfolio-seven-rho.vercel.app/',
    experienceYears: '2+ Years Experience',
    summary:
      'Creative and motivated Graphic Designer and Professional Web Developer with a strong passion for visual design, branding, AI web applications, and digital content. Skilled in creating modern, engaging, and responsive websites with attention to detail and conversion performance.',
    avatar: '/src/assets/images/rizwan_poster_emblem.jpg',
    experience: [
      {
        company: 'WEVERSITY',
        role: 'Graphic Designer / Creative & Web Professional',
        period: '2 Years (2024 - Present)',
        type: 'Creative Agency / Professional Team',
        location: 'Faisalabad, Pakistan',
        highlights: [
          'Designed high-impact visual branding, creative assets, and client presentation decks.',
          'Built responsive landing pages and custom websites with modern UI/UX principles.',
          'Collaborated on digital marketing campaigns, social media assets, and digital transformations.',
        ],
      },
      {
        company: 'Independent Freelance Web Developer',
        role: 'Full-Stack Web Developer, UI Designer & AI Builder',
        period: '2023 - Present',
        type: 'Global Client Delivery',
        location: 'Pakistan, Malaysia, Germany & Remote',
        highlights: [
          'Engineered 80+ web projects and launched 50+ production websites for healthcare, luxury salons, events, AI startups, and retail.',
          'Developed fast-loading, mobile-first websites with React, TypeScript, Tailwind CSS, WordPress, and Elementor.',
          'Delivered international projects including The Dentist@KL (Malaysia), DER SALON (Germany), and Offnex AI.',
        ],
      },
    ],
    education: [
      {
        degree: 'Matric / 10th Class',
        institution: 'Board of Intermediate and Secondary Education (BISE) Faisalabad',
        status: 'Completed',
        year: 'Faisalabad, Pakistan',
      },
      {
        degree: 'Continuous Technical Development & AI Web Engineering',
        institution: 'Frontend Development, Google AI Studio & Modern React SPA Architecture',
        status: 'Active',
        year: '2023 - Present',
      },
    ],
    languages: [
      {name: 'English', level: 'Professional Working Proficiency'},
      {name: 'Urdu', level: 'Native / Bilingual'},
      {name: 'Punjabi', level: 'Native'},
    ],
    skillCategories: [
      {
        category: 'Web & App Development',
        items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'TypeScript', 'Tailwind CSS', 'App Development'],
      },
      {
        category: 'AI & Backend Tools',
        items: ['Python', 'Google AI Studio', 'AI Web Apps', 'API Integration', 'Supabase', 'Git & GitHub'],
      },
      {
        category: 'CMS & Page Builders',
        items: ['WordPress', 'Elementor Pro', 'Custom Themes', 'WooCommerce', 'Speed Optimization'],
      },
      {
        category: 'Creative & Presentations',
        items: ['PowerPoint Decks', 'Pitch Decks', 'Content Writing', 'Figma UI/UX', 'Canva Pro'],
      },
    ],
    featuredProjects: [
      {
        name: 'Offnex AI',
        category: 'Online & Offline AI Assistant',
        clientLocation: 'Live Vercel App',
        description:
          'Hybrid online and offline intelligent AI assistant workspace engineered with React and TypeScript.',
        link: 'https://offnex-ai.vercel.app/',
      },
      {
        name: 'The Dentist@KL',
        category: 'Healthcare & Dental Portal',
        clientLocation: 'Kuala Lumpur, Malaysia',
        description:
          'Elite dental clinic web platform with treatment catalogs and direct patient appointment bookings.',
        link: 'https://the-dentist-kl-five.vercel.app/',
      },
      {
        name: 'DER SALON',
        category: 'Luxury Salon & Editorial Lookbook',
        clientLocation: 'Frankfurt-Süd, Germany',
        description:
          'Bespoke European salon web experience with editorial lookbook and online appointment flow.',
        link: 'https://der-salon-chi.vercel.app/',
      },
      {
        name: 'VoiceFlow / VoiceCraft AI',
        category: 'AI Voice & Text Studio',
        clientLocation: 'Live Web App',
        description:
          'Neural text-to-speech and bilingual audio synthesis studio with waveform controls.',
        link: 'https://voice-flow-liard.vercel.app/',
      },
    ],
  },
};
