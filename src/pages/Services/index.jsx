import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Globe, Smartphone, Palette, Cpu, Cloud, Layers, 
  Building, Utensils, ShoppingBag, TrendingUp, Code, 
  ShieldCheck, ArrowRight, Check, Plus, Minus 
} from 'lucide-react';
import PageWrapper from '../../components/layout/PageWrapper';
import { servicesData } from '../../data/servicesData';

// Map icon names from servicesData to Lucide icons
const iconMap = {
  Globe: Globe,
  Smartphone: Smartphone,
  Palette: Palette,
  Cpu: Cpu,
  Cloud: Cloud,
  Layers: Layers,
  Building: Building,
  Utensils: Utensils,
  ShoppingBag: ShoppingBag,
  TrendingUp: TrendingUp,
  Code: Code,
  ShieldCheck: ShieldCheck
};

const Services = () => {
  const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    if (activeFaq === index) {
      setActiveFaq(null);
    } else {
      setActiveFaq(index);
    }
  };

  const pricingPackages = [
    {
      name: "Starter System",
      price: "$2,499",
      description: "Ideal for early startups and landing campaigns requiring standard high-end branding.",
      features: [
        "1 Custom Landing Page",
        "Responsive Mobile Layout",
        "Framer-motion Animations",
        "Stripe Payments Configured",
        "Google Analytics Setup",
        "1 Month Maintenance Support"
      ],
      popular: false
    },
    {
      name: "Growth Scale",
      price: "$5,999",
      description: "Perfect for growing businesses needing complex SaaS products or complete website redesigns.",
      features: [
        "Up to 5 Pages React Website",
        "Custom Design System in Figma",
        "CMS Integration (Contentful)",
        "Advanced Interactive Dashboards",
        "SEO Optimization Setup",
        "3 Months Engineering Support",
        "Priority Slack Channel Support"
      ],
      popular: true
    },
    {
      name: "Enterprise Custom",
      price: "$11,999",
      description: "Dedicated to enterprises looking for secure multi-tenant SaaS, custom LLM solutions, or native apps.",
      features: [
        "Full Scale Multi-tenant SaaS App",
        "AI Agent & LLM APIs Integrated",
        "React Native Mobile App (iOS/Android)",
        "Stripe Billing & Subscription Setup",
        "Dedicated Security Vulnerability Auditing",
        "6 Months Dev Support",
        "Dedicated Product Manager Account"
      ],
      popular: false
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Discover & Strategy",
      description: "We deep-dive into your requirements, map user flows, set success metrics, and outline technical scope documentation."
    },
    {
      step: "02",
      title: "Luxury UI/UX Design",
      description: "We build custom Figma style guides and high-fidelity mockups using the same premium principles seen in Apple or Linear."
    },
    {
      step: "03",
      title: "Frontend Engineering",
      description: "We translate approved mockups into reusable, optimized React code with fluid page transitions and responsive grids."
    },
    {
      step: "04",
      title: "Deploy & Optimize",
      description: "We ship to hosting environments like Vercel or AWS, configure site speed metrics, index for Google search, and launch."
    }
  ];

  const techStack = [
    { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"] },
    { category: "Backend", items: ["Node.js", "Express", "FastAPI", "PostgreSQL", "MongoDB"] },
    { category: "AI & Data", items: ["OpenAI API", "HuggingFace", "Python", "WebSockets", "Recharts"] }
  ];

  const faqs = [
    {
      question: "How long does a standard agency project take?",
      answer: "A standard landing page or starter system takes 2-3 weeks, whereas complete multi-page SaaS applications or enterprise systems typically range from 6 to 12 weeks depending on technical complexities."
    },
    {
      question: "Will the codebase be fully customizable by our team?",
      answer: "Absolutely. We write extremely modular React components using Tailwind CSS utility standards. Upon delivery, you receive full ownership of the GitHub repositories and clean, documented source code."
    },
    {
      question: "Do you offer post-launch technical support?",
      answer: "Yes, we offer maintenance subscriptions for security patches, regular library upgrades, CMS content editing, server load monitoring, and minor feature additions."
    },
    {
      question: "Can you help integrate artificial intelligence APIs?",
      answer: "Yes, our team specializes in incorporating OpenAI, Anthropic, or custom fine-tuned local models into existing workflows, complete with search indexes and interactive prompt fields."
    }
  ];

  return (
    <PageWrapper>
      {/* Hero Banner */}
      <section className="px-6 md:px-12 py-16 text-center max-w-4xl mx-auto">
        <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
          Agency Services
        </span>
        <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-slateText mt-6 tracking-tight leading-tight">
          Modern Digital Capabilities
        </h1>
        <p className="mt-6 text-lg text-slateSecondary font-light leading-relaxed max-w-2xl mx-auto">
          We combine cutting-edge UI/UX design styles with highly optimized React development to launch products that outperform competition.
        </p>
      </section>

      {/* Complete Services Grid */}
      <section className="px-6 md:px-12 py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => {
            const IconComponent = iconMap[service.icon] || Globe;
            return (
              <div 
                key={service.id}
                className="bg-white p-8 rounded-24 border border-slate-100 shadow-premium hover:shadow-premiumHover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="p-4 bg-primary/5 text-primary rounded-2xl mb-6 w-fit">
                    <IconComponent size={24} />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-slateText">{service.title}</h3>
                  <p className="text-slateSecondary text-sm mt-3 font-light leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Service Features checklist */}
                  <div className="mt-6 flex flex-col gap-2">
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs">
                        <Check size={14} className="text-emerald-500" />
                        <span className="text-slateSecondary font-light">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/contact')}
                  className="flex items-center gap-1.5 text-primary text-xs font-semibold mt-8 hover:gap-2.5 transition-all duration-300 w-fit"
                >
                  Order Service <ArrowRight size={12} />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Development Process Timeline */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
            Development Process
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slateText mt-4 tracking-tight">
            How We Bring Projects to Life
          </h2>
          <p className="text-slateSecondary mt-4 font-light">
            We follow a structured framework to guarantee delivery alignment, quality, and velocity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="bg-white p-8 rounded-24 border border-slate-100 shadow-premium hover:shadow-premiumHover transition-all duration-300 h-full flex flex-col justify-between">
                <div>
                  <span className="font-heading font-extrabold text-4xl text-primary/20 group-hover:text-primary transition-colors duration-300">
                    {step.step}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-slateText mt-4">{step.title}</h3>
                  <p className="text-slateSecondary text-sm mt-3 font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technologies Section */}
      <section className="bg-white border-y border-slate-100 py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
            Technologies
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slateText mt-4 tracking-tight">
            Our Development Stack
          </h2>
          <p className="text-slateSecondary mt-4 font-light max-w-xl mx-auto">
            We leverage stable technologies that yield speed, scalability, security, and developer productivity.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto text-left">
            {techStack.map((category, idx) => (
              <div key={idx} className="bg-slate-50 p-6 rounded-24 border border-slate-200/60 shadow-premium">
                <span className="font-heading font-bold text-sm text-slateText">{category.category}</span>
                <div className="flex flex-wrap gap-2 mt-4">
                  {category.items.map((item, itemIdx) => (
                    <span 
                      key={itemIdx} 
                      className="text-xs bg-white border border-slate-200/80 text-slateText px-3 py-1.5 rounded-lg shadow-sm font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collapsible FAQs Section */}
      <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
            FAQs
          </span>
          <h2 className="text-3xl font-extrabold text-slateText mt-4 tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isFaqActive = activeFaq === idx;
            return (
              <div 
                key={idx}
                className="bg-white rounded-2xl border border-slate-100 shadow-premium overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-6 text-left font-heading font-semibold text-sm md:text-base text-slateText hover:text-primary transition-colors"
                >
                  <span>{faq.question}</span>
                  {isFaqActive ? <Minus size={18} className="text-primary" /> : <Plus size={18} />}
                </button>
                
                <div 
                  className={`transition-all duration-500 ease-in-out ${
                    isFaqActive 
                      ? 'max-h-40 border-t border-slate-100 p-6 opacity-100' 
                      : 'max-h-0 opacity-0 overflow-hidden'
                  }`}
                >
                  <p className="text-slateSecondary text-sm font-light leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 pb-24 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-primary to-accent rounded-24 p-12 md:p-20 text-white text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold tracking-tight">
              Ready to begin?
            </h2>
            <p className="mt-4 text-white/80 font-light text-sm md:text-base">
              Book a session with a Co-founder to audit your current system architecture and outline goals.
            </p>
            <button 
              onClick={() => navigate('/contact')}
              className="flex items-center gap-2 px-8 py-4 bg-white text-primary font-sans font-semibold rounded-full hover:bg-slate-50 transition-colors duration-300 mt-8 shadow-lg active:scale-95 text-sm"
            >
              Get Free Consultation <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Services;
