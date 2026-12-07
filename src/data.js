// ─────────────────────────────────────────────────────────────
// All portfolio content lives here.
// To add a project, skill or agent, edit this file only.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Harideepak',
  first: 'Hari',
  last: 'deepak',
  title: 'Full Stack & AI Engineer',
  company: 'Krypsos',
  location: 'Based in India',
  photo: '/img/profile.jpg',
  tagline: 'I build products end to end, from the API to the AI agent.',
  status: 'Building AI agents that do real work',
  email: 'harideepak.s10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harideepak10',
  github: 'https://github.com/harideepak2004',
  formspree: 'https://formspree.io/f/mqegzlwa',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const about = [
  "I'm a full-stack developer at Krypsos. I work across the whole product: REST APIs in Django and DRF, FastAPI microservices, React dashboards, Flutter apps, and the AI layer that ties them together.",
  'Most of my recent work is AI agents that do real business work: a multi-agent platform, an agent that gets rental properties guest-ready, a social media agent and a clinic SaaS with an AI assistant. They call tools, read email, documents and photos, and take real actions. What I care about most is making them reliable in production, with a person approving anything risky.',
  'Before Krypsos I designed, built and deployed my own websites, and that habit of shipping stuck.',
]

export const stats = [
  { n: '10+', label: 'Live projects' },
  { n: '4', label: 'AI agent products' },
  { n: '30+', label: 'Technologies' },
  { n: '7', label: 'Full-stack apps' },
]

export const experience = [
  {
    when: 'Present',
    current: true,
    org: 'Krypsos',
    role: 'Software Developer · Full Stack & AI',
    points: [
      'Building Super Agent, a multi-agent AI platform: a dozen agents on a Django core and FastAPI agent service, with a React web app, an Agent Builder, a Business Hub with CRM, and human-in-the-loop approvals.',
      'Built a Telegram bot for staff chat and daily nudges, and AI replies to customers on Telegram and WhatsApp that wait for approval before sending.',
      'Built the Property Onboarding Agent (FastAPI, React, Claude): inspectors record rooms with photos, AI finds what is missing or damaged, and the agent gets vendor quotes over email and WhatsApp after approval and tracks every item until it is installed.',
      'Built the backend for Aura, a clinic management system (bookings, patients, inventory, Stripe payments in EUR and an AI assistant), and am turning it into a multi-tenant SaaS with Stripe subscriptions.',
      'Integrated Gmail (OAuth), Google Drive, WhatsApp, Telegram, Slack and Stripe, and made LLM tool-calling reliable with grounding checks, retries, output recovery and timeouts.',
      'Built a Digital Marketing Agent with a React dashboard that creates the company\'s daily posts and website explainer videos with AI voice-over for LinkedIn, Instagram and Facebook, with approval before anything is posted.',
      'Deploy and run the apps on Netlify (frontends) and Render (APIs and databases).',
    ],
  },
  {
    when: 'Before',
    org: 'Personal Projects',
    role: 'Web Developer',
    points: [
      'Designed, built and deployed websites for an electrical shop, an interior design studio and a watch showcase.',
      'Responsive layouts, scroll animations and live deployments on Netlify.',
    ],
  },
]

// Featured case studies. The first one is shown large; the rest sit in a grid.
// summary: one or two short sentences shown on the card
// points:  3 short highlights ({ title, text })
// diagram: one of 'superAgent' | 'property' | 'aura' | 'marketing'
// screenshot: path under /public (optional). Without one the card shows the diagram.
// roster (optional): shown under "See all agents"
export const caseStudies = [
  {
    kind: 'Multi-agent AI platform',
    org: 'Krypsos',
    title: 'Super Agent Platform',
    summary: 'An AI workforce for a business. A dozen agents handle email, messaging, documents, finance and CRM work, and anything risky waits for a person to approve it.',
    points: [
      { title: 'Real integrations', text: 'Gmail, Google Drive, WhatsApp, Telegram and Slack.' },
      { title: 'Agent Builder', text: 'A default assistant recommends and hires agents; admins create new ones by describing them.' },
      { title: 'Reliable by design', text: 'Grounding checks, approvals by role, retries and timeouts.' },
    ],
    tags: ['Django', 'FastAPI', 'React', 'Claude', 'Groq', 'OAuth'],
    demo: 'https://super-agent-platform.netlify.app/',
    screenshot: '/img/super-agent.jpg',
    diagram: 'superAgent',
    roster: [
      {
        tier: 'P0',
        name: 'Platform core',
        core: true,
        agents: [
          { name: 'Base Agent', area: 'Platform foundation' },
          { name: 'Orchestrator Agent', area: 'Coordination' },
          { name: 'Default Assistant', area: 'Chat · recommends & hires agents' },
        ],
      },
      {
        tier: 'P1',
        name: 'Domain agents',
        agents: [
          { name: 'Email Operations', area: 'Gmail' },
          { name: 'Document Processing', area: 'Google Drive' },
          { name: 'Invoice & Expense', area: 'Finance' },
          { name: 'Communication', area: 'WhatsApp · Telegram · Slack' },
          { name: 'CRM', area: 'Deals · follow-ups · activity' },
          { name: 'Reporting', area: 'Analytics' },
          { name: 'Compliance', area: 'Risk & policy' },
          { name: 'Data Quality (QA)', area: 'Cross-cutting' },
          { name: 'Workflow Automation', area: 'Saved workflows' },
          { name: 'Calendar', area: 'Scheduling' },
        ],
      },
      {
        tier: 'P2',
        name: 'Roadmap',
        agents: [
          { name: 'Browser Agent', area: 'Acts on websites', status: 'In progress' },
        ],
      },
    ],
  },
  {
    kind: 'AI operations agent',
    org: 'Krypsos',
    title: 'Property Onboarding Agent',
    summary: 'Gets short-term rental homes guest-ready. Inspectors record each room, AI finds what is missing or damaged, and the agent buys it from vendors and tracks it until it is installed.',
    points: [
      { title: 'AI inspections', text: 'Claude reads inspector notes and room photos to spot tears, stains and missing items.' },
      { title: 'Vendors on autopilot', text: 'Quotes over email and WhatsApp, only after the team approves the purchase.' },
      { title: 'Tracked to the door', text: 'Delivery tracking, reminders, reports and a private link for owners.' },
    ],
    tags: ['FastAPI', 'PostgreSQL', 'React', 'Claude Vision', 'WhatsApp', 'PWA'],
    demo: 'https://property-readiness-web.onrender.com/',
    screenshot: '/img/property-agent.jpg',
    diagram: 'property',
  },
  {
    kind: 'Healthcare SaaS',
    org: 'Krypsos',
    title: 'Aura Clinic Management',
    summary: 'Runs high-end clinics: bookings, patients, inventory, billing and an AI assistant for staff. Now a multi-tenant SaaS where every clinic\'s data stays separate.',
    points: [
      { title: 'Smart booking', text: 'Catches overlaps across therapists, rooms, breaks and leave.' },
      { title: 'Stripe billing', text: 'Payments in EUR plus SaaS subscriptions with a free trial.' },
      { title: 'Multi-tenant', text: 'One backend, many clinics, with a console for the super admin.' },
    ],
    tags: ['Django 5', 'DRF', 'PostgreSQL', 'Stripe', 'React'],
    demo: 'https://krypsos-auro.onrender.com/',
    screenshot: '/img/aura.jpg',
    diagram: 'aura',
  },
  {
    kind: 'AI marketing agent',
    org: 'Krypsos',
    title: 'Digital Marketing Agent',
    summary: 'Runs the company\'s social media. It plans the week, creates posts and explainer videos, and publishes on schedule after a person approves them.',
    points: [
      { title: 'Content from anything', text: 'Posts from a website link, events, festivals or trends.' },
      { title: 'AI videos', text: 'Explainer videos with AI voice-over.' },
      { title: 'Review queue', text: 'Quality scores, and nothing goes live without approval.' },
    ],
    tags: ['React', 'TypeScript', 'Supabase', 'Claude Haiku'],
    demo: 'https://krypsos-agent-app.onrender.com/',
    screenshot: '/img/marketing-agent.jpg',
    diagram: 'marketing',
  },
]

export const aiPrinciples = [
  { title: 'Agents & orchestration', text: 'Specialised agents with clear tools, coordinated by an orchestrator that routes tasks and passes results between steps, with a default assistant that picks the right agent for each request.' },
  { title: 'Reliability first', text: 'Retry logic, recovery from malformed tool calls and task timeouts, so an agent fails safely instead of silently.' },
  { title: 'Grounded answers', text: 'The model answers from real application data through tools, with guardrails that stop it inventing appointments, prices or records.' },
  { title: 'Human in the loop', text: 'Agents connect to Gmail, Drive, WhatsApp, Telegram, Slack and Stripe to take real actions, and anything risky waits for a person to approve it first.' },
]

export const skills = [
  { group: 'Backend', items: ['Python', 'Django · DRF', 'FastAPI', 'SQLAlchemy · Alembic', 'Node.js', 'REST APIs · JWT', 'Webhooks · background jobs'] },
  { group: 'Frontend & Mobile', items: ['React.js · React Router', 'Vite', 'Flutter', 'Android (voice assistant)', 'JavaScript · TypeScript', 'HTML5 · CSS3 · Tailwind'] },
  { group: 'AI & LLMs', items: ['Multi-agent systems', 'Tool / function calling', 'Anthropic Claude · Groq', 'Vision (photo analysis)', 'Tavily web search', 'Voice in / voice out', 'Prompt design & guardrails'] },
  { group: 'Integrations & Deploy', items: ['PostgreSQL · MySQL · Supabase', 'Stripe · OAuth 2.0', 'Gmail · Google Drive APIs', 'Telegram · WhatsApp · Slack', 'Netlify · Render', 'Git · GitHub Actions'] },
]

// Other projects, shown as cards under "More Projects".
// image: path under /public, or null to show a drawn placeholder
export const earlierWork = [
  {
    title: 'Buddy',
    kind: 'AI voice assistant · Android',
    url: null, // private project, no public link
    note: 'Private project · for my own phone',
    image: null,
    mock: 'voice',
    desc: 'A personal voice assistant for my Android phone that talks in English, Tamil and Thanglish. It makes calls, sends messages and files, opens apps, sets reminders and notes, drafts emails and searches the web with cited sources. A hybrid brain handles simple commands on-device and sends complex ones to a cloud LLM.',
    tags: ['Python', 'Groq', 'Tavily', 'Android', 'GitHub Actions'],
  },
  {
    title: 'Dealership Management',
    kind: 'Automotive dealer platform · Demo',
    url: 'https://dealership-management-01.netlify.app/',
    image: '/img/dealership.jpg',
    desc: 'A management platform for a Porsche dealer: leads, customers, test drives, quotations, bookings, inventory, payments, deliveries and service job cards, with a live dashboard of sales and lead sources. Django REST backend in progress.',
    tags: ['React', 'Django REST', 'Netlify'],
  },
  {
    title: 'Smart Parking',
    kind: 'Parking management app',
    url: 'https://smart-parking-platform.netlify.app/',
    image: '/img/smart-parking.jpg',
    desc: 'QR-based parking: drivers scan a code to find and book a free slot, and staff check them out and send the bill in one tap, with a live floor map of free and taken slots.',
    tags: ['React 19', 'Vite', 'React Router', 'Django REST', 'Render'],
  },
  {
    title: 'Pets Cafe',
    kind: 'Cafe ordering & bookings',
    url: 'https://pet-cafe.netlify.app/',
    image: '/img/pets-cafe.jpg',
    desc: 'A cafe for pet lovers in Tuticorin: order from the table or for takeaway, book an hour with the dogs, cats, hamsters and love birds, with customer accounts and feedback.',
    tags: ['React 19', 'Vite', 'React Router', 'Django REST', 'Render'],
  },
  {
    title: 'Sri Electricals',
    kind: 'Business website',
    url: 'https://sri-electricals.netlify.app/',
    image: '/img/electricals.jpg',
    desc: 'A website for an electricals, hardware and plumbing shop in Thoothukudi: products, brands, industries served, reviews, quote requests, directions and WhatsApp chat.',
    tags: ['React', 'CSS3', 'Netlify'],
  },
  {
    title: 'Interiors',
    kind: 'Interior design',
    url: 'https://interiors1.netlify.app/',
    image: '/img/interiors.jpg',
    desc: 'An interior design studio site with room galleries, décor showcases and service highlights in a clean, responsive layout.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    title: 'Watches',
    kind: 'Luxury showcase',
    url: 'https://watches10.netlify.app/',
    image: '/img/watches.jpg',
    desc: 'A premium watch showcase with sections on craftsmanship and design, smooth scroll animations and a luxury feel.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
  },
]
