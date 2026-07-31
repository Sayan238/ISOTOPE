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
  }
];
