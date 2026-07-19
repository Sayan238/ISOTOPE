import giftauraImg from '../assets/giftaura.png';
import physiqueaiImg from '../assets/physiqueai.png';

export const projectsData = [
  {
    id: "giftaura",
    title: "GiftAura Gift Shop",
    description: "A luxury curated online gift shop with seamless product configurators and custom cart workflows.",
    details: "GiftAura is a modern e-commerce storefront. Designed to offer a premium gifting experience, featuring custom personalization tools, elegant card packaging selectors, integrated Stripe checkout, and real-time delivery notifications.",
    category: "E-Commerce",
    technologies: ["React", "Tailwind CSS", "Stripe API", "Vercel", "Redux Toolkit"],
    image: giftauraImg,
    visitUrl: "https://giftaura-shop.vercel.app/",
    caseStudyUrl: "#",
    metric: "$1.8M Sales Handled"
  },
  {
    id: "physique-ai",
    title: "Physique AI Coach",
    description: "An AI-powered computer vision fitness and pose estimation coach giving real-time workout alignment feedback.",
    details: "Physique AI uses client-side TensorFlow pose estimation to analyze training form. It guides users through exercises with interactive voice overlays and logs performance telemetry to custom dashboards.",
    category: "AI",
    technologies: ["React", "TensorFlow.js", "Tailwind CSS", "Framer Motion", "FastAPI"],
    image: physiqueaiImg,
    visitUrl: "https://physiqueai-chi.vercel.app/",
    caseStudyUrl: "#",
    metric: "250k+ Workouts Audited"
  },
  {
    id: "apex-dashboard",
    title: "Apex Finance Dashboard",
    description: "A real-time financial tracking and wealth management dashboard designed for high-net-worth individuals and modern investment firms.",
    details: "Apex is a comprehensive financial engine built to centralize portfolio tracking across traditional equity markets, real estate, and crypto assets. Featuring WebSockets for zero-latency tick data, advanced charts with technical indicators, and automated tax reporting.",
    category: "Dashboard",
    technologies: ["React", "Tailwind CSS", "Recharts", "WebSockets", "Node.js"],
    image: "bg-gradient-to-tr from-slate-900 to-indigo-950",
    visitUrl: "https://apex.isotope.dev",
    caseStudyUrl: "#",
    metric: "$45M+ Transactions Tracked"
  },
  {
    id: "aurora-ai",
    title: "Aurora AI Writing Assistant",
    description: "An advanced LLM-powered writing and ideation suite featuring semantic analysis and real-time multiplayer document collaboration.",
    details: "Aurora integrates custom fine-tuned GPT models to offer context-aware copywriting, syntax enhancement, and multi-language translation. The application leverages CRDTs for real-time document collaboration and version control.",
    category: "AI",
    technologies: ["React", "Framer Motion", "OpenAI API", "Socket.io", "Express"],
    image: "bg-gradient-to-tr from-violet-950 to-blue-900",
    visitUrl: "https://aurora.isotope.dev",
    caseStudyUrl: "#",
    metric: "1.2M Articles Generated"
  },
  {
    id: "velvet-cuisine",
    title: "Velvet Restaurant System",
    description: "An online booking, interactive digital menu, and digital table ordering system designed for fine-dining luxury restaurants.",
    details: "Velvet redefines premium culinary experiences. It allows guests to preview dishes in high-definition, book tables with specific seating locations via an interactive map, and settle their tab using Apple Pay or Stripe with split-billing capabilities.",
    category: "Restaurant",
    technologies: ["React", "Redux Toolkit", "Tailwind CSS", "Stripe API", "Firebase"],
    image: "bg-gradient-to-tr from-stone-900 to-amber-950",
    visitUrl: "https://velvet.isotope.dev",
    caseStudyUrl: "#",
    metric: "30k+ Table Bookings"
  },
  {
    id: "zenith-ecommerce",
    title: "Zenith Apparel Store",
    description: "A high-performance headless e-commerce store with custom product builders and lightning-fast checkout.",
    details: "Zenith leverages static site generation and incremental build updates to deliver an instant shopping experience. Features custom 3D model product configurations, smart coupon rule engines, and multi-currency global settlement.",
    category: "E-Commerce",
    technologies: ["Next.js", "Tailwind CSS", "Shopify API", "Three.js", "Vercel"],
    image: "bg-gradient-to-tr from-sky-950 to-teal-900",
    visitUrl: "https://zenith.isotope.dev",
    caseStudyUrl: "#",
    metric: "$2.4M Sales Handled"
  },
  {
    id: "quantum-saas",
    title: "Quantum Project Workspace",
    description: "A secure team collaboration tool featuring interactive Kanban boards, sprint planners, and automated Slack integration.",
    details: "Quantum is a project management tool built to scale. It provides teams with multi-level workspace access, sprint planning charts, task assignment dependencies, and webhook integrations with major version control tools.",
    category: "SaaS",
    technologies: ["React", "Tailwind CSS", "DnD Kit", "PostgreSQL", "Prisma"],
    image: "bg-gradient-to-tr from-rose-950 to-orange-900",
    visitUrl: "https://quantum.isotope.dev",
    caseStudyUrl: "#",
    metric: "120k+ Daily Active Users"
  },
  {
    id: "pulse-health",
    title: "Pulse Telehealth App",
    description: "A cross-platform mobile application providing patients with instant video consulting and automated prescription updates.",
    details: "Pulse makes quality healthcare accessible. Patients can schedule instant WebRTC video calls with verified physicians, upload records securely with end-to-end encryption, and sync vitals directly from Apple HealthKit.",
    category: "Mobile Apps",
    technologies: ["React Native", "WebRTC", "Expo", "FastAPI", "MongoDB"],
    image: "bg-gradient-to-tr from-teal-950 to-emerald-900",
    visitUrl: "https://pulse.isotope.dev",
    caseStudyUrl: "#",
    metric: "100k+ Medical consults"
  },
  {
    id: "lumina-branding",
    title: "Lumina Cosmetics Identity",
    description: "A complete luxury brand identity reboot, from minimalist logo packaging to high-end digital styling guides.",
    details: "Lumina required a premium positioning update. We designed high-contrast typography, premium gold-foil packaging templates, and an interactive digital style guide that unified their presence across all major e-retail platforms.",
    category: "Branding",
    technologies: ["Adobe CC", "Figma", "Digital Art", "Creative Direction"],
    image: "bg-gradient-to-tr from-fuchsia-950 to-slate-900",
    visitUrl: "https://lumina.isotope.dev",
    caseStudyUrl: "#",
    metric: "80% Brand Recall Boost"
  },
  {
    id: "vortex-agency",
    title: "Vortex Consulting Site",
    description: "A modern corporate platform showcasing executive leadership, white papers, and global client advisory services.",
    details: "Vortex is a global management firm. We built a high-performance corporate portal featuring interactive financial calculators, case study indexing, gated market reports, and global office locator tools.",
    category: "Business",
    technologies: ["React", "Gatsby", "Tailwind CSS", "Contentful CMS"],
    image: "bg-gradient-to-tr from-blue-950 to-slate-900",
    visitUrl: "https://vortex.isotope.dev",
    caseStudyUrl: "#",
    metric: "140+ Countries Covered"
  }
];
