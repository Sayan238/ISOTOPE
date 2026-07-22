import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  History, Eye, Target, Award, Users, Compass, 
  Lightbulb, Shield, ArrowRight, ArrowUpRight,
  Coffee, Laptop, Presentation, Gamepad2
} from 'lucide-react';
import PageWrapper from '../../components/layout/PageWrapper';

const About = () => {
  const navigate = useNavigate();

  const values = [
    {
      icon: Lightbulb,
      title: "Obsessive Innovation",
      description: "We don't settle for standard templates. We continuously experiment with modern motion standards and server structures."
    },
    {
      icon: Shield,
      title: "Transparency & Trust",
      description: "We provide complete access to repository environments, clear pricing structures, and detailed weekly updates."
    },
    {
      icon: Award,
      title: "Uncompromising Quality",
      description: "We ensure every layout, spacing token, font style, and asset is premium and optimized for speed and conversion."
    },
    {
      icon: Users,
      title: "Cooperative Growth",
      description: "We act as your dedicated engineering and product design partners, aligning code decisions with actual business metrics."
    }
  ];

  const timeline = [
    {
      year: "2024",
      title: "The Genesis",
      description: "Sayan Barman and Sougata Kundu founded ISOTOPE in India to build high-end web experiences that bridge design and code."
    },
    {
      year: "2025",
      title: "Expanding Reach",
      description: "Scaled operations, hired top talent (CEO Pritam Sarkar, engineers Soham & Sagnik), and served 50+ clients globally."
    },
    {
      year: "2026",
      title: "AI Integration & SaaS Leadership",
      description: "Integrated custom LLMs and advanced automation tools into our design ecosystem, supporting 120+ active projects."
    }
  ];

  const stats = [
    { value: "5", label: "Core Specialists" },
    { value: "120+", label: "Clients Served" },
    { value: "3+", label: "Years of Growth" },
    { value: "100%", label: "Delivery Success" }
  ];

  const officeImages = [
    { label: "Collaborative Lounge", bg: "from-blue-600 to-indigo-950" },
    { label: "Focus Workstation", bg: "from-slate-800 to-slate-950" },
    { label: "Brainstorm Board", bg: "from-violet-950 to-blue-900" },
    { label: "Recreation Hub", bg: "from-stone-900 to-amber-950" }
  ];

  const renderOfficeCardContent = (img) => {
    let IconComponent = Laptop;
    if (img.label === 'Collaborative Lounge') IconComponent = Coffee;
    else if (img.label === 'Brainstorm Board') IconComponent = Presentation;
    else if (img.label === 'Recreation Hub') IconComponent = Gamepad2;

    return (
      <>
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:16px_16px]"></div>
        
        {/* Center Glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-24 h-24 rounded-full bg-white/5 filter blur-xl group-hover:scale-125 transition-transform duration-500"></div>
        </div>

        {/* Top bar with HQ tag */}
        <div className="flex justify-between items-start w-full relative z-10">
          <span className="text-[9px] bg-white/10 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10 w-fit">
            ISOTOPE HQ
          </span>
          <div className="p-1.5 bg-white/5 rounded-lg border border-white/10">
            <IconComponent size={14} className="text-white/80" />
          </div>
        </div>

        {/* Floating illustrative components inside the card */}
        <div className="flex-grow flex items-center justify-center relative z-10 w-full my-2">
          {img.label === 'Collaborative Lounge' && (
            <div className="flex items-center gap-1.5 bg-white/5 backdrop-blur-md p-2 rounded-xl border border-white/10 shadow-lg scale-95 group-hover:scale-100 transition-transform duration-300">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
              <div className="w-8 h-1.5 bg-white/30 rounded-full"></div>
              <div className="w-4 h-1.5 bg-white/20 rounded-full"></div>
            </div>
          )}
          {img.label === 'Focus Workstation' && (
            <div className="flex flex-col gap-1 bg-white/5 backdrop-blur-md p-2.5 rounded-xl border border-white/10 shadow-lg w-20 scale-95 group-hover:scale-100 transition-transform duration-300">
              <div className="w-full h-1 bg-white/40 rounded-full"></div>
              <div className="w-3/4 h-1 bg-white/20 rounded-full"></div>
              <div className="flex justify-between items-center mt-1.5">
                <div className="w-3 h-3 rounded-full bg-blue-400/30 border border-blue-400/40"></div>
                <div className="w-6 h-1 bg-blue-400 rounded-full"></div>
              </div>
            </div>
          )}
          {img.label === 'Brainstorm Board' && (
            <div className="flex flex-col gap-1 bg-white/5 backdrop-blur-md p-2.5 rounded-xl border border-white/10 shadow-lg w-24 scale-95 group-hover:scale-100 transition-transform duration-300 text-left">
              <div className="text-[6px] text-white/50 font-bold uppercase tracking-wider">Concept A</div>
              <div className="h-[1px] bg-white/10 w-full my-0.5"></div>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded bg-violet-400/40 border border-violet-400/50"></div>
                <div className="w-2 h-2 rounded bg-blue-400/40 border border-blue-400/50"></div>
                <div className="w-2 h-2 rounded bg-amber-400/40 border border-amber-400/50"></div>
              </div>
            </div>
          )}
          {img.label === 'Recreation Hub' && (
            <div className="flex items-center gap-1.5 bg-white/5 backdrop-blur-md p-2.5 rounded-xl border border-white/10 shadow-lg scale-95 group-hover:scale-100 transition-transform duration-300">
              <div className="w-5 h-2.5 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
              </div>
              <span className="text-[7px] text-amber-300 font-bold">Lvl 99</span>
            </div>
          )}
        </div>

        {/* Bottom label */}
        <span className="text-[10px] font-bold tracking-wide relative z-10 w-full text-left uppercase text-white/95 mt-auto">
          {img.label}
        </span>
      </>
    );
  };

  return (
    <PageWrapper>
      {/* Hero Banner */}
      <section className="px-6 md:px-12 py-16 text-center max-w-4xl mx-auto">
        <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
          About Us
        </span>
        <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-slateText mt-6 tracking-tight leading-tight">
          We Build Digital Products For High-Growth Teams
        </h1>
        <p className="mt-6 text-lg text-slateSecondary font-light leading-relaxed max-w-2xl mx-auto">
          Born out of a desire to eliminate generic corporate styling, ISOTOPE constructs state-of-the-art websites and software systems.
        </p>
      </section>

      {/* Story & Focus */}
      <section className="px-6 md:px-12 py-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-xs font-semibold text-slateSecondary uppercase tracking-wider">Our Story</span>
          <h2 className="text-3xl font-bold text-slateText mt-4 font-heading tracking-tight">
            Bridging Design Excellence and Engineering Rigor
          </h2>
          <p className="text-slateSecondary text-sm md:text-base mt-6 font-light leading-relaxed">
            At ISOTOPE, we believe that design isn't just about looking good—it's about usability, speed, and conversion. Our founders, Sayan and Sougata, recognized that many companies struggle with slow, generic interfaces that fail to represent their brand's luxury quality.
          </p>
          <p className="text-slateSecondary text-sm md:text-base mt-4 font-light leading-relaxed">
            By building modular design systems in React and optimizing database pipelines, we ensure our clients receive secure, blazing-fast, and visually memorable web systems.
          </p>
        </div>

        {/* Story visual component */}
        <div className="bg-slate-900 text-white p-8 rounded-24 relative overflow-hidden shadow-premium">
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full filter blur-2xl"></div>
          <div className="flex flex-col justify-between h-full gap-8">
            <div className="flex items-center gap-2">
              <History className="text-primary-light" size={24} />
              <span className="text-xs font-bold uppercase tracking-wider text-primary-light">Company Milestone</span>
            </div>
            <div className="font-heading font-semibold text-xl leading-relaxed">
              "We have engineered digital products that collectively process millions in transaction volume weekly."
            </div>
            <div className="flex justify-between items-end border-t border-slate-800 pt-6">
              <div>
                <div className="text-xs text-slate-400">Headquartered in</div>
                <div className="text-sm font-semibold mt-1">India</div>
              </div>
              <div className="text-xs text-primary-light font-bold">EST. 2024</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white/40 backdrop-blur-md border-y border-slate-200/50 py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Mission */}
          <div className="glass-card-premium p-8 rounded-24 flex gap-6 items-start">
            <div className="p-4 bg-primary/10 text-primary rounded-2xl shrink-0">
              <Target size={24} />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-slateText">Our Mission</h3>
              <p className="text-slateSecondary text-sm mt-3 font-light leading-relaxed">
                To empower high-growth startups and global enterprises by engineering premium, fast, and secure digital architectures that enhance brand trust and product scalability.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="glass-card-premium p-8 rounded-24 flex gap-6 items-start">
            <div className="p-4 bg-primary/10 text-primary rounded-2xl shrink-0">
              <Eye size={24} />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-slateText">Our Vision</h3>
              <p className="text-slateSecondary text-sm mt-3 font-light leading-relaxed">
                To become the premier global digital agency recognized for bridging the gap between luxury interactive design and state-of-the-art web engineering.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
            Timeline
          </span>
          <h2 className="text-3xl font-extrabold text-slateText mt-4 tracking-tight">
            Our Growth Story
          </h2>
        </div>

        {/* Timeline representation */}
        <div className="flex flex-col gap-12 relative border-l border-slate-200 pl-8 ml-4">
          {timeline.map((item, idx) => (
            <div key={idx} className="relative">
              {/* Dot */}
              <div className="absolute -left-12 top-1.5 w-8 h-8 rounded-full bg-white border-2 border-primary flex items-center justify-center text-[10px] font-bold text-primary shadow-sm">
                {idx + 1}
              </div>
              <div className="glass-card-premium p-6 rounded-2xl">
                <span className="text-xs font-heading font-bold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-wider">
                  {item.year}
                </span>
                <h3 className="font-heading font-bold text-base text-slateText mt-3">{item.title}</h3>
                <p className="text-slateSecondary text-sm mt-2 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Company Values */}
      <section className="bg-white/40 backdrop-blur-md border-y border-slate-200/50 py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
              Values
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slateText mt-4 tracking-tight">
              Principles That Guide Us
            </h2>
            <p className="text-slateSecondary mt-4 font-light">
              We anchor our operational delivery and design standards in core beliefs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div key={idx} className="glass-card-premium p-8 rounded-24 flex gap-6 items-start">
                  <div className="p-4 bg-white text-primary rounded-2xl shadow-sm shrink-0">
                    <IconComp size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-base text-slateText">{val.title}</h3>
                    <p className="text-slateSecondary text-sm mt-3 font-light leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why ISOTOPE & Stats */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        <div className="lg:col-span-2">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider">Why Choose Us</span>
          <h2 className="text-3xl font-bold text-slateText mt-4 font-heading tracking-tight">
            We Treat Code as an Asset, Not a Liability
          </h2>
          <p className="text-slateSecondary text-sm md:text-base mt-6 font-light leading-relaxed">
            Unlike traditional consulting firms that outsource operations or deploy bloated legacy templates, ISOTOPE maintains a core team of top React engineers and senior UI/UX specialists. We custom-code every grid, layout, and database model.
          </p>
          
          <div className="grid grid-cols-2 gap-6 mt-10">
            {stats.map((stat, idx) => (
              <div key={idx} className="glass-card-premium p-6 rounded-2xl">
                <div className="font-heading font-extrabold text-2xl md:text-3xl text-primary">{stat.value}</div>
                <div className="text-slateSecondary text-xs mt-1 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Office Gallery Gradients representation */}
        <div className="flex flex-col gap-6">
          <span className="text-xs font-semibold text-slateSecondary uppercase tracking-wider">Office Roster Gallery</span>
          <div className="grid grid-cols-2 gap-4">
            {officeImages.map((img, idx) => (
              <div 
                key={idx} 
                className={`aspect-square rounded-2xl bg-gradient-to-tr ${img.bg} p-4 flex flex-col justify-between text-white shadow-premium relative group overflow-hidden`}
              >
                {renderOfficeCardContent(img)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 pb-24 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-primary to-accent rounded-24 p-12 md:p-20 text-white text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold tracking-tight">
              Get to know us better
            </h2>
            <p className="mt-4 text-white/80 font-light text-sm md:text-base">
              Set up a direct meet with founders Sayan Barman or Sougata Kundu to learn more.
            </p>
            <button 
              onClick={() => navigate('/contact')}
              className="flex items-center gap-2 px-8 py-4 bg-white text-primary font-sans font-semibold rounded-full hover:bg-slate-50 transition-colors duration-300 mt-8 shadow-lg active:scale-95 text-sm"
            >
              Contact Founders <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default About;
