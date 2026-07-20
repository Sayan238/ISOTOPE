import React, { useState } from 'react';
import { 
  ArrowRight, ExternalLink, X, Check, Award, 
  Layers, AppWindow, Cpu, Eye, TrendingUp, Bot,
  Sparkles, UtensilsCrossed, ShoppingBag, Activity, Globe
} from 'lucide-react';
import PageWrapper from '../../components/layout/PageWrapper';
import { projectsData } from '../../data/projectsData';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  const renderProjectMockup = (project) => {
    switch (project.id) {
      case 'apex-dashboard':
        return (
          <div className="w-[85%] h-28 bg-slate-900/60 backdrop-blur-md rounded-xl border border-white/10 p-3 flex flex-col justify-between shadow-lg">
            <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[10px] font-semibold text-slate-300">Live Analytics</span>
              </div>
              <span className="text-[8px] text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                <TrendingUp size={8} /> +12.4%
              </span>
            </div>
            <div className="flex-grow flex items-end gap-1 pt-2 h-10">
              <div className="w-full bg-white/10 h-[20%] rounded-t-sm"></div>
              <div className="w-full bg-white/10 h-[40%] rounded-t-sm"></div>
              <div className="w-full bg-white/15 h-[35%] rounded-t-sm"></div>
              <div className="w-full bg-white/20 h-[60%] rounded-t-sm"></div>
              <div className="w-full bg-primary/40 h-[75%] rounded-t-sm"></div>
              <div className="w-full bg-primary/70 h-[90%] rounded-t-sm"></div>
            </div>
            <div className="flex justify-between items-center text-[8px] text-slate-400 pt-1.5 border-t border-white/5">
              <span>08:00 AM</span>
              <span>12:00 PM</span>
              <span className="font-bold text-white">$45,210.00</span>
            </div>
          </div>
        );
      case 'aurora-ai':
        return (
          <div className="w-[85%] h-28 bg-slate-900/60 backdrop-blur-md rounded-xl border border-white/10 p-3 flex flex-col justify-between shadow-lg text-left">
            <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
              <div className="flex items-center gap-1.5">
                <Bot size={10} className="text-violet-400" />
                <span className="text-[10px] font-semibold text-slate-300">Aurora AI Writer</span>
              </div>
              <Sparkles size={10} className="text-violet-400 animate-pulse" />
            </div>
            <div className="flex-grow flex flex-col gap-1.5 justify-center">
              <div className="bg-white/10 px-2 py-1 rounded text-[9px] text-white/90 leading-tight">
                "Modern design standards bridge agency code..."
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[7px] text-violet-400 font-bold bg-violet-500/10 px-1.5 py-0.5 rounded">Suggested</span>
                <span className="text-[7px] text-slate-400">"Modern web engineering yields..."</span>
              </div>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 h-full w-[85%]"></div>
            </div>
          </div>
        );
      case 'velvet-cuisine':
        return (
          <div className="w-[85%] h-28 bg-slate-900/60 backdrop-blur-md rounded-xl border border-white/10 p-3 flex flex-col justify-between shadow-lg">
            <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
              <div className="flex items-center gap-1.5">
                <UtensilsCrossed size={10} className="text-amber-400" />
                <span className="text-[10px] font-semibold text-slate-300">Velvet Fine Dining</span>
              </div>
              <span className="text-[8px] text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded">Table 12</span>
            </div>
            <div className="flex items-center gap-3 justify-center py-1">
              <div className="w-10 h-10 rounded-full border border-white/10 bg-gradient-to-tr from-stone-800 to-amber-950/60 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full border border-white/10 bg-white/5 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-amber-500/30"></div>
                </div>
              </div>
              <div className="flex flex-col gap-1 text-[8px] text-slate-400">
                <span className="text-white font-medium">Caviar D'Aquitaine</span>
                <span>$180 • Ordered 12m ago</span>
                <span className="text-emerald-400 font-medium">Prepared & Serving</span>
              </div>
            </div>
          </div>
        );
      case 'zenith-ecommerce':
        return (
          <div className="w-[85%] h-28 bg-slate-900/60 backdrop-blur-md rounded-xl border border-white/10 p-3 flex flex-col justify-between shadow-lg">
            <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
              <span className="text-[10px] font-semibold text-slate-300">Zenith Apparel</span>
              <div className="flex gap-1">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-blue-400"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
              </div>
            </div>
            <div className="flex gap-2.5 items-center justify-center">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/60">
                <ShoppingBag size={16} />
              </div>
              <div className="flex-grow flex flex-col gap-0.5 text-left">
                <span className="text-[9px] font-semibold text-white">Classic Trench Coat</span>
                <span className="text-[8px] text-slate-400">Size L / Midnight Black</span>
                <span className="text-[9px] font-bold text-white">$249.00</span>
              </div>
            </div>
            <div className="w-full bg-primary/20 hover:bg-primary/30 border border-primary/40 py-1 rounded text-center text-[8px] font-bold text-primary-light">
              Add to Bag
            </div>
          </div>
        );
      case 'quantum-saas':
        return (
          <div className="w-[85%] h-28 bg-slate-900/60 backdrop-blur-md rounded-xl border border-white/10 p-3 flex flex-col justify-between shadow-lg">
            <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
              <span className="text-[10px] font-semibold text-slate-300">Quantum Workspace</span>
              <span className="text-[8px] text-rose-400 font-semibold bg-rose-500/10 px-1.5 py-0.5 rounded">Sprint #4</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 py-1">
              <div className="bg-white/5 p-1 rounded flex flex-col gap-0.5 text-left border border-white/5">
                <span className="text-[6px] uppercase font-bold text-slate-400">To Do</span>
                <div className="w-full h-1 bg-white/20 rounded-sm"></div>
                <div className="w-3/4 h-1 bg-white/20 rounded-sm"></div>
              </div>
              <div className="bg-white/5 p-1 rounded flex flex-col gap-0.5 text-left border border-white/5">
                <span className="text-[6px] uppercase font-bold text-amber-400">In Progress</span>
                <div className="w-full h-1 bg-amber-500/40 rounded-sm"></div>
                <div className="w-1/2 h-1 bg-white/20 rounded-sm"></div>
              </div>
              <div className="bg-emerald-500/10 p-1 rounded flex flex-col gap-0.5 text-left border border-emerald-500/20">
                <span className="text-[6px] uppercase font-bold text-emerald-400">Done</span>
                <div className="w-full h-1 bg-emerald-500/60 rounded-sm"></div>
                <div className="w-full h-1 bg-emerald-500/60 rounded-sm"></div>
              </div>
            </div>
            <div className="flex justify-between items-center text-[7px] text-slate-400 pt-1 border-t border-white/5">
              <span>12 Completed Tasks</span>
              <span>85% Finished</span>
            </div>
          </div>
        );
      case 'pulse-health':
        return (
          <div className="w-[85%] h-28 bg-slate-900/60 backdrop-blur-md rounded-xl border border-white/10 p-3 flex flex-col justify-between shadow-lg">
            <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
              <div className="flex items-center gap-1">
                <Activity size={10} className="text-teal-400" />
                <span className="text-[10px] font-semibold text-slate-300">Pulse Health E2E</span>
              </div>
              <span className="text-[8px] text-emerald-400 font-bold animate-pulse">● Connected</span>
            </div>
            <div className="flex items-center gap-2 justify-center py-1">
              <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-300 font-bold text-[10px]">
                Dr.K
              </div>
              <div className="flex-grow flex flex-col text-left">
                <span className="text-[9px] font-bold text-white">Jonathan's Vitals Sync</span>
                <div className="flex items-end gap-0.5 h-5 pt-1">
                  <div className="w-1 h-[20%] bg-teal-400 rounded-full"></div>
                  <div className="w-1 h-[40%] bg-teal-400 rounded-full"></div>
                  <div className="w-1 h-[90%] bg-emerald-400 rounded-full"></div>
                  <div className="w-1 h-[10%] bg-teal-400 rounded-full"></div>
                  <div className="w-1 h-[60%] bg-teal-400 rounded-full"></div>
                  <div className="w-1 h-[30%] bg-teal-400 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'lumina-branding':
        return (
          <div className="w-[85%] h-28 bg-slate-900/60 backdrop-blur-md rounded-xl border border-white/10 p-3 flex flex-col justify-between shadow-lg">
            <div className="border border-white/10 rounded p-2 flex flex-col items-center justify-center gap-1.5 flex-grow">
              <span className="text-center font-heading text-[10px] tracking-[0.2em] font-extrabold uppercase bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
                L U M I N A
              </span>
              <div className="w-12 h-[1px] bg-amber-200/30"></div>
              <span className="text-[6px] text-slate-400 uppercase tracking-widest font-semibold">Luxury Cosmetics</span>
            </div>
          </div>
        );
      case 'vortex-agency':
        return (
          <div className="w-[85%] h-28 bg-slate-900/60 backdrop-blur-md rounded-xl border border-white/10 p-3 flex flex-col justify-between shadow-lg">
            <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
              <div className="flex items-center gap-1.5">
                <Globe size={10} className="text-blue-400" />
                <span className="text-[10px] font-semibold text-slate-300">Vortex Global Portal</span>
              </div>
              <span className="text-[7px] text-blue-400 font-bold bg-blue-500/10 px-1.5 py-0.5 rounded">140+ Countries</span>
            </div>
            <div className="flex-grow flex items-center justify-around py-1">
              <div className="flex flex-col items-center">
                <span className="text-[8px] text-slate-400 font-light">Global Advisory</span>
                <span className="text-xs font-bold text-white mt-0.5">$1.2M+</span>
              </div>
              <div className="w-[1px] h-6 bg-white/10"></div>
              <div className="flex flex-col items-center">
                <span className="text-[8px] text-slate-400 font-light">Success Rate</span>
                <span className="text-xs font-bold text-emerald-400 mt-0.5">99.4%</span>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="w-[85%] h-24 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 p-4 flex flex-col gap-2 shadow-lg">
            <div className="flex justify-between items-center">
              <div className="w-1/4 h-2 bg-white/30 rounded"></div>
              <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center">
                <Eye size={8} />
              </div>
            </div>
            <div className="w-3/4 h-4 bg-white/50 rounded"></div>
            <div className="w-1/2 h-2 bg-white/20 rounded"></div>
          </div>
        );
    }
  };

  const categories = [
    'All', 'Business', 'SaaS', 'AI', 'Restaurant', 
    'E-Commerce', 'Mobile Apps', 'Dashboard', 'Branding'
  ];

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter(project => project.category === selectedCategory);

  const openCaseStudy = (project) => {
    setActiveCaseStudy(project);
    document.body.style.overflow = 'hidden';
  };

  const closeCaseStudy = () => {
    setActiveCaseStudy(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <PageWrapper>
      {/* Hero Banner */}
      <section className="px-6 md:px-12 py-16 text-center max-w-4xl mx-auto">
        <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
          Our Portfolio
        </span>
        <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-slateText mt-6 tracking-tight leading-tight">
          Selected Client Work
        </h1>
        <p className="mt-6 text-lg text-slateSecondary font-light leading-relaxed max-w-2xl mx-auto">
          Explore a showcase of design systems, API architectures, SaaS platforms, and mobile apps built to yield performance.
        </p>
      </section>

      {/* Categories Filter Row */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-12">
        <div className="flex flex-wrap justify-center items-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-sans font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-white shadow-md shadow-primary/10'
                  : 'bg-white/60 backdrop-blur-sm border border-slate-200 text-slateSecondary hover:bg-white hover:text-slateText hover:border-slate-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 md:px-12 py-8 max-w-7xl mx-auto mb-24">
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group glass-card-premium rounded-24 overflow-hidden flex flex-col justify-between"
              >
                {/* Thumbnail Header */}
                <div className="aspect-[16/10] relative overflow-hidden text-white">
                  {project.image && (typeof project.image === 'string' && project.image.startsWith('bg-')) ? (
                    <div className={`absolute inset-0 ${project.image}`}></div>
                  ) : (
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                    />
                  )}
                  
                  {/* overlay dark wash */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>

                  <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                    <div className="flex justify-between items-start">
                      <span className="text-xs bg-white/20 backdrop-blur-sm border border-white/10 px-3 py-1 rounded-full uppercase tracking-wider">
                        {project.category}
                      </span>
                      <span className="text-xs bg-emerald-500/80 backdrop-blur-sm border border-emerald-400/20 px-3 py-1 rounded-full font-medium">
                        {project.metric}
                      </span>
                    </div>

                    {/* Visual mockup block (only for gradient fallbacks) */}
                    {project.image && (typeof project.image === 'string' && project.image.startsWith('bg-')) && (
                      <div className="w-full flex items-center justify-center py-6">
                        {renderProjectMockup(project)}
                      </div>
                    )}

                    <span className="text-[10px] text-white/60 tracking-widest uppercase font-bold">
                      ISOTOPE Case File #{project.id.slice(0, 4).toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Details and Actions Area */}
                <div className="p-8 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-heading font-bold text-xl text-slateText">{project.title}</h3>
                    <p className="text-slateSecondary text-sm mt-3 font-light leading-relaxed">
                      {project.description}
                    </p>
                    
                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.technologies.map((tech, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] bg-slate-50 border border-slate-200 text-slateSecondary px-2.5 py-1 rounded-md font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="mt-8 pt-6 border-t border-slate-100 flex gap-4">
                    <a
                      href={project.visitUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slateText rounded-xl text-sm font-semibold transition-all duration-300"
                    >
                      Visit Project <ExternalLink size={14} />
                    </a>
                    <button
                      onClick={() => openCaseStudy(project)}
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-white hover:bg-primary-dark rounded-xl text-sm font-semibold transition-all duration-300 shadow-sm"
                    >
                      Case Study <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 border border-slate-100 rounded-24 max-w-lg mx-auto">
            <Layers className="mx-auto text-slate-300 mb-4" size={40} />
            <h3 className="font-heading font-bold text-lg text-slateText">No projects found</h3>
            <p className="text-slateSecondary text-sm mt-2">
              We are currently preparing case files for this category. Check back soon.
            </p>
          </div>
        )}
      </section>

      {/* Case Study Details Modal */}
      {activeCaseStudy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          {/* Modal Content Box */}
          <div className="bg-white w-full max-w-3xl rounded-24 shadow-2xl overflow-hidden flex flex-col border border-slate-100 max-h-[85vh] animate-scaleUp">
            {/* Header */}
            <div className="relative overflow-hidden text-white p-8">
              {activeCaseStudy.image && (typeof activeCaseStudy.image === 'string' && activeCaseStudy.image.startsWith('bg-')) ? (
                <div className={`absolute inset-0 ${activeCaseStudy.image}`}></div>
              ) : (
                <img 
                  src={activeCaseStudy.image} 
                  alt={activeCaseStudy.title} 
                  className="absolute inset-0 w-full h-full object-cover" 
                />
              )}
              {/* overlay dark wash */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 to-slate-950/40"></div>

              <div className="relative z-10 flex justify-between items-start w-full">
                <div>
                  <span className="text-[10px] bg-white/20 border border-white/10 px-3 py-1 rounded-full uppercase tracking-wider">
                    {activeCaseStudy.category}
                  </span>
                  <h2 className="font-heading font-extrabold text-2xl md:text-3xl mt-4 leading-tight">
                    {activeCaseStudy.title}
                  </h2>
                </div>
                <button
                  onClick={closeCaseStudy}
                  className="p-2 bg-black/10 hover:bg-black/25 text-white rounded-full transition-colors border border-white/10"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-8 overflow-y-auto flex-1 flex flex-col gap-6 text-left">
              <div>
                <span className="font-heading font-bold text-sm text-slateText uppercase tracking-wider">Project Overview</span>
                <p className="text-slateSecondary text-sm md:text-base mt-2 font-light leading-relaxed">
                  {activeCaseStudy.details}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4 border-y border-slate-100">
                <div>
                  <span className="font-heading font-bold text-xs text-slateText uppercase tracking-wider block mb-2">Metrics Delivered</span>
                  <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-center gap-3">
                    <Award className="text-emerald-600 shrink-0" size={20} />
                    <span className="text-sm font-bold text-emerald-800">{activeCaseStudy.metric}</span>
                  </div>
                </div>
                <div>
                  <span className="font-heading font-bold text-xs text-slateText uppercase tracking-wider block mb-2">Primary Stack</span>
                  <div className="flex flex-wrap gap-2">
                    {activeCaseStudy.technologies.map((tech, idx) => (
                      <span key={idx} className="text-xs bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-slateSecondary font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <span className="font-heading font-bold text-sm text-slateText uppercase tracking-wider">Engineering Scope</span>
                <div className="mt-3 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-xs text-slateSecondary">
                    <Check size={14} className="text-emerald-500" />
                    <span>Unit & E2E integration test suites written</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slateSecondary">
                    <Check size={14} className="text-emerald-500" />
                    <span>Serverless edge API routing optimization</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slateSecondary">
                    <Check size={14} className="text-emerald-500" />
                    <span>Responsive mobile layouts verified</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-4">
              <button
                onClick={closeCaseStudy}
                className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-slateText font-sans text-xs font-semibold hover:bg-slate-50 transition-colors"
              >
                Close Case
              </button>
              <a
                href={activeCaseStudy.visitUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeCaseStudy}
                className="px-5 py-2.5 bg-primary text-white rounded-xl font-sans text-xs font-semibold hover:bg-primary-dark transition-colors flex items-center gap-1.5"
              >
                Launch App <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      )}
    </PageWrapper>
  );
};

export default Portfolio;
