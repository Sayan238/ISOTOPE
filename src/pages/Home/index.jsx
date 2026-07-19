import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Globe, Smartphone, Palette, CheckCircle, 
  Users, Briefcase, Award, MessageSquare, Play, Star 
} from 'lucide-react';
import PageWrapper from '../../components/layout/PageWrapper';
import { servicesData } from '../../data/servicesData';
import { projectsData } from '../../data/projectsData';
import { testimonialsData, partnerLogos } from '../../data/testimonialsData';

const Home = () => {
  const navigate = useNavigate();

  // Animations configuration
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
  };

  // Select first 3 services to preview
  const previewServices = servicesData.slice(0, 3);
  // Select first 4 projects to preview
  const previewProjects = projectsData.slice(0, 4);

  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 md:px-12 pt-8 pb-20 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Hero Headlines */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading font-extrabold text-5xl md:text-7xl leading-tight text-slateText max-w-4xl tracking-tight"
        >
          Business Website <br />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Design & Development
          </span>
        </motion.h1>

        {/* Hero Description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-slateSecondary max-w-2xl font-sans font-light leading-relaxed"
        >
          Premium digital experiences for startups, enterprises, and modern businesses. We design and build products that convert.
        </motion.p>

        {/* Hero Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center w-full"
        >
          <button 
            onClick={() => navigate('/contact')}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-primary text-white font-sans font-semibold rounded-full hover:bg-primary-dark transition-all duration-300 shadow-premium hover:shadow-premiumHover active:scale-95 text-base"
          >
            Get Started <ArrowRight size={18} />
          </button>
          <button 
            onClick={() => navigate('/portfolio')}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 text-slateText font-sans font-semibold rounded-full hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 shadow-premium active:scale-95 text-base"
          >
            View Portfolio
          </button>
        </motion.div>

        {/* CSS Mockup Laptop (Reference Match) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 w-full max-w-5xl relative z-10"
        >
          {/* Laptop Screen Wrapper */}
          <div className="relative mx-auto w-[85%] md:w-[90%] aspect-[16/10] bg-slate-800 rounded-t-3xl p-3 md:p-4 shadow-2xl border-4 border-slate-700">
            {/* Camera dot */}
            <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-slate-900"></div>
            
            {/* Screen Content Mock Dashboard */}
            <div className="w-full h-full bg-slate-50 rounded-xl overflow-hidden flex flex-col border border-slate-200 select-none">
              {/* Browser bar */}
              <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                </div>
                <div className="bg-white px-8 py-0.5 rounded text-[10px] text-slate-400 border border-slate-200 w-1/3 text-center">
                  apex.isotope.dev/dashboard
                </div>
                <div className="w-6"></div>
              </div>
              
              {/* Dashboard Content */}
              <div className="flex-1 flex text-left font-sans text-xs">
                {/* Sidebar */}
                <div className="w-1/5 bg-slate-900 text-slate-400 p-3 hidden md:flex flex-col gap-4 border-r border-slate-800">
                  <div className="font-semibold text-[10px] text-slate-500 uppercase tracking-wider">Metrics</div>
                  <div className="flex flex-col gap-2">
                    <div className="h-4 bg-slate-800 rounded w-full flex items-center px-1.5 gap-1.5 text-white font-medium text-[10px]">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Overview
                    </div>
                    <div className="h-4 bg-transparent rounded w-full flex items-center px-1.5 gap-1.5 text-[10px]">
                      Analytics
                    </div>
                    <div className="h-4 bg-transparent rounded w-full flex items-center px-1.5 gap-1.5 text-[10px]">
                      Projects
                    </div>
                    <div className="h-4 bg-transparent rounded w-full flex items-center px-1.5 gap-1.5 text-[10px]">
                      Customers
                    </div>
                  </div>
                </div>

                {/* Dashboard Main Area */}
                <div className="flex-1 bg-slate-50 p-4 md:p-6 flex flex-col gap-4 overflow-y-auto">
                  {/* Title and Button */}
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-[10px] text-slate-400 font-semibold uppercase">Dashboard</div>
                      <div className="text-sm font-heading font-bold text-slateText">Growth Analytics</div>
                    </div>
                    <div className="bg-primary text-white font-semibold text-[9px] px-2 py-1 rounded">Export Report</div>
                  </div>

                  {/* Top Stats Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                    <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
                      <div className="text-[9px] text-slate-400 font-medium">Total Revenue</div>
                      <div className="text-sm font-bold text-slateText mt-1">$45,231.89</div>
                      <div className="text-[8px] text-emerald-500 font-semibold mt-1">▲ +12.5% this month</div>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
                      <div className="text-[9px] text-slate-400 font-medium">Active Users</div>
                      <div className="text-sm font-bold text-slateText mt-1">12,345</div>
                      <div className="text-[8px] text-emerald-500 font-semibold mt-1">▲ +8.2% this month</div>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm col-span-2 lg:col-span-1">
                      <div className="text-[9px] text-slate-400 font-medium">Conversion Rate</div>
                      <div className="text-sm font-bold text-slateText mt-1">3.42%</div>
                      <div className="text-[8px] text-rose-500 font-semibold mt-1">▼ -0.3% this month</div>
                    </div>
                  </div>

                  {/* Chart Row */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 flex-1 min-h-[100px]">
                    <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                      <div className="text-[9px] text-slate-400 font-semibold uppercase mb-2">Visitor Traffic</div>
                      {/* Fake Line Chart */}
                      <div className="flex-1 flex items-end gap-1.5 h-16 pt-2">
                        <div className="bg-primary/20 hover:bg-primary/30 transition-colors w-full h-[30%] rounded-sm"></div>
                        <div className="bg-primary/20 hover:bg-primary/30 transition-colors w-full h-[50%] rounded-sm"></div>
                        <div className="bg-primary/20 hover:bg-primary/30 transition-colors w-full h-[40%] rounded-sm"></div>
                        <div className="bg-primary/20 hover:bg-primary/30 transition-colors w-full h-[70%] rounded-sm"></div>
                        <div className="bg-primary hover:bg-primary-dark transition-colors w-full h-[95%] rounded-sm"></div>
                        <div className="bg-primary/20 hover:bg-primary/30 transition-colors w-full h-[60%] rounded-sm"></div>
                      </div>
                    </div>
                    
                    <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                      <div className="text-[9px] text-slate-400 font-semibold uppercase mb-2">Platform Growth</div>
                      {/* Fake Area Chart */}
                      <div className="flex-1 relative overflow-hidden flex items-end border-b border-l border-slate-200">
                        <svg className="w-full h-full absolute bottom-0 left-0" viewBox="0 0 100 50" preserveAspectRatio="none">
                          <path d="M0,50 L0,35 Q25,20 50,15 T100,5 L100,50 Z" fill="rgba(59, 130, 246, 0.1)" stroke="#2563EB" strokeWidth="2"></path>
                        </svg>
                        <div className="w-full flex justify-between px-1 text-[8px] text-slate-400 z-10">
                          <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Laptop Base (Body) */}
          <div className="relative mx-auto w-full h-4 bg-slate-400 rounded-b-xl shadow-lg border-t border-slate-300">
            {/* Opening Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-slate-500 rounded-b"></div>
          </div>
          {/* Laptop Base Stand / Shadow */}
          <div className="mx-auto w-[92%] h-1 bg-slate-900/10 rounded-full filter blur-sm"></div>
        </motion.div>
      </section>

      {/* Partners section */}
      <section className="bg-white border-y border-slate-100 py-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center">
          <span className="text-xs font-semibold text-slateSecondary uppercase tracking-wider mb-6">
            Trusted by innovators worldwide
          </span>
          <div className="w-full flex flex-wrap justify-center items-center gap-x-16 gap-y-6">
            {partnerLogos.map((logoName, idx) => (
              <span 
                key={idx} 
                className="font-heading font-extrabold text-lg md:text-xl text-slateSecondary/40 hover:text-slateSecondary/80 transition-colors duration-300 cursor-default"
              >
                {logoName}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
            Professional Offerings
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slateText mt-4 tracking-tight">
            Design Solutions Built to Scale
          </h2>
          <p className="text-slateSecondary mt-4 font-light">
            We merge luxury aesthetics with powerful engineering to deliver high-converting applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-8 rounded-24 shadow-premium hover:shadow-premiumHover transition-all duration-300 flex flex-col items-start border border-slate-100">
            <div className="p-4 bg-primary/5 text-primary rounded-2xl mb-6">
              <Globe size={24} />
            </div>
            <h3 className="font-heading font-semibold text-lg text-slateText">Website Design</h3>
            <p className="text-slateSecondary text-sm mt-3 font-light leading-relaxed">
              Modern, responsive websites crafted to match luxury brand principles and conversion optimizations.
            </p>
          </div>

          <div className="bg-white p-8 rounded-24 shadow-premium hover:shadow-premiumHover transition-all duration-300 flex flex-col items-start border border-slate-100">
            <div className="p-4 bg-primary/5 text-primary rounded-2xl mb-6">
              <CheckCircle size={24} />
            </div>
            <h3 className="font-heading font-semibold text-lg text-slateText">SEO & Growth</h3>
            <p className="text-slateSecondary text-sm mt-3 font-light leading-relaxed">
              Rank higher on Google, capture high-intent users, and scale your organic user base.
            </p>
          </div>

          <div className="bg-white p-8 rounded-24 shadow-premium hover:shadow-premiumHover transition-all duration-300 flex flex-col items-start border border-slate-100">
            <div className="p-4 bg-primary/5 text-primary rounded-2xl mb-6">
              <Smartphone size={24} />
            </div>
            <h3 className="font-heading font-semibold text-lg text-slateText">E-Commerce</h3>
            <p className="text-slateSecondary text-sm mt-3 font-light leading-relaxed">
              Headless stores and Stripe architectures that speed up checkout and drive sales.
            </p>
          </div>

          <div className="bg-white p-8 rounded-24 shadow-premium hover:shadow-premiumHover transition-all duration-300 flex flex-col items-start border border-slate-100">
            <div className="p-4 bg-primary/5 text-primary rounded-2xl mb-6">
              <Users size={24} />
            </div>
            <h3 className="font-heading font-semibold text-lg text-slateText">24/7 Support</h3>
            <p className="text-slateSecondary text-sm mt-3 font-light leading-relaxed">
              Dedicated engineering support, server updates, regular backups, and active code maintenance.
            </p>
          </div>
        </div>

        {/* Home Stats Summary Row */}
        <div className="mt-16 bg-white border border-slate-100 rounded-24 p-8 md:p-12 shadow-premium grid grid-cols-2 lg:grid-cols-4 gap-8 text-center items-center">
          <div>
            <div className="font-heading font-extrabold text-3xl md:text-4xl text-primary">500+</div>
            <div className="text-slateSecondary text-xs md:text-sm mt-2 font-medium">Projects Completed</div>
          </div>
          <div>
            <div className="font-heading font-extrabold text-3xl md:text-4xl text-primary">98%</div>
            <div className="text-slateSecondary text-xs md:text-sm mt-2 font-medium">Client Satisfaction</div>
          </div>
          <div>
            <div className="font-heading font-extrabold text-3xl md:text-4xl text-primary">120+</div>
            <div className="text-slateSecondary text-xs md:text-sm mt-2 font-medium">Happy Clients</div>
          </div>
          <div>
            <div className="font-heading font-extrabold text-3xl md:text-4xl text-primary">24/7</div>
            <div className="text-slateSecondary text-xs md:text-sm mt-2 font-medium">Support Available</div>
          </div>
        </div>
      </section>

      {/* Services Preview Grid */}
      <section className="bg-white border-y border-slate-100 py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
                Services
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slateText mt-4 tracking-tight">
                Solutions That Drive Your<br />Business Forward
              </h2>
            </div>
            <button 
              onClick={() => navigate('/services')}
              className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-300"
            >
              View All Services <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {previewServices.map((service) => {
              // Dynamically map icons
              const IconComponent = service.icon === 'Globe' ? Globe : service.icon === 'Smartphone' ? Smartphone : Palette;
              return (
                <div 
                  key={service.id}
                  className="p-8 rounded-24 border border-slate-100 shadow-premium hover:shadow-premiumHover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="p-4 bg-primary/5 text-primary rounded-2xl w-fit mb-6">
                      <IconComponent size={24} />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-slateText">{service.title}</h3>
                    <p className="text-slateSecondary text-sm mt-3 font-light leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <Link 
                    to="/services" 
                    className="flex items-center gap-1.5 text-primary text-xs font-semibold mt-6 hover:gap-2.5 transition-all duration-300 w-fit"
                  >
                    Learn More <ArrowRight size={12} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
            About ISOTOPE
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slateText mt-4 tracking-tight">
            We Combine Premium Design and Powerful Engineering
          </h2>
          <p className="text-slateSecondary text-base mt-6 font-light leading-relaxed">
            ISOTOPE was founded by designers and engineers who believed that enterprise websites don't have to look dry and generic. We build custom applications that emphasize high performance, clean structures, and memorable visual details.
          </p>
          <div className="mt-8 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="p-1 bg-emerald-100 text-emerald-600 rounded-full">
                <CheckCircle size={16} />
              </div>
              <span className="text-sm font-medium text-slateText">Highly customizable and reusable React code</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-1 bg-emerald-100 text-emerald-600 rounded-full">
                <CheckCircle size={16} />
              </div>
              <span className="text-sm font-medium text-slateText">Expert staff engineering team located in India</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-1 bg-emerald-100 text-emerald-600 rounded-full">
                <CheckCircle size={16} />
              </div>
              <span className="text-sm font-medium text-slateText">High customer retention with 24/7 dedicated support</span>
            </div>
          </div>
          <button 
            onClick={() => navigate('/about')}
            className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-full font-sans text-sm font-semibold hover:bg-slate-800 transition-all duration-300 mt-10 shadow-premium active:scale-95"
          >
            Learn More About Us <ArrowRight size={15} />
          </button>
        </div>

        {/* Visual Showcase (Gradient Stack) */}
        <div className="relative">
          <div className="aspect-[4/3] rounded-24 bg-gradient-to-tr from-primary/20 to-accent/20 relative overflow-hidden p-8 border border-slate-100 shadow-premium">
            <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl"></div>
            <div className="relative z-10 flex flex-col justify-between h-full">
              <span className="font-heading font-extrabold text-5xl text-primary">ISOTOPE.</span>
              <div className="bg-white/80 p-6 rounded-2xl border border-slate-200 shadow-sm max-w-sm ml-auto backdrop-blur-sm">
                <p className="text-xs italic text-slateText">
                  "Our platform went from a sluggish legacy bundle to an instant site. We're now converting 45% more direct leads."
                </p>
                <div className="text-[10px] font-semibold text-slateText mt-3 uppercase tracking-wider">
                  — CEO, ScribeSaaS
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="bg-white border-y border-slate-100 py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
                Portfolio
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slateText mt-4 tracking-tight">
                Recent Projects
              </h2>
            </div>
            <button 
              onClick={() => navigate('/portfolio')}
              className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-300"
            >
              View All Projects <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {previewProjects.slice(0, 4).map((project) => (
              <div 
                key={project.id}
                className="group bg-slate-50 border border-slate-100 rounded-24 overflow-hidden shadow-premium hover:shadow-premiumHover hover:-translate-y-1 transition-all duration-300"
              >
                {/* Thumbnail Area */}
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
                    <span className="text-xs bg-white/20 backdrop-blur-sm border border-white/10 px-3 py-1 rounded-full uppercase tracking-wider w-fit">
                      {project.category}
                    </span>
                    
                    {/* Styled Mock Content inside thumbnail (only for gradient fallbacks) */}
                    {project.image && (typeof project.image === 'string' && project.image.startsWith('bg-')) && (
                      <div className="w-full flex items-center justify-center opacity-70 group-hover:opacity-90 transition-opacity duration-500 py-6">
                        <div className="w-4/5 h-20 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 p-3 flex flex-col gap-1">
                          <div className="w-1/3 h-2 bg-white/30 rounded"></div>
                          <div className="w-2/3 h-3 bg-white/50 rounded mt-1"></div>
                          <div className="w-1/2 h-2 bg-white/20 rounded mt-1"></div>
                        </div>
                      </div>
                    )}

                    <span className="text-xs font-semibold text-white/80">{project.metric}</span>
                  </div>
                </div>

                {/* Details Footer */}
                <div className="p-8 bg-white flex justify-between items-center border-t border-slate-100">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slateText">{project.title}</h3>
                    <div className="flex gap-2 mt-2">
                      {project.technologies.slice(0, 3).map((tech, idx) => (
                        <span key={idx} className="text-[10px] bg-slate-50 px-2 py-0.5 border border-slate-200 text-slateSecondary rounded-md">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link 
                    to="/portfolio"
                    className="p-3 bg-slate-50 rounded-full hover:bg-primary/10 hover:text-primary transition-colors text-slateText"
                    aria-label={`View ${project.title}`}
                  >
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Banner Grid */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slateText mt-4 tracking-tight">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonialsData.slice(0, 2).map((item) => (
            <div 
              key={item.id}
              className="bg-white p-8 rounded-24 border border-slate-100 shadow-premium hover:shadow-premiumHover transition-all duration-300"
            >
              <div className="flex gap-1 text-amber-400 mb-6">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-slateText text-base font-light italic leading-relaxed">
                "{item.comment}"
              </p>
              <div className="flex items-center gap-4 mt-8">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${item.gradient} flex items-center justify-center text-white text-xs font-bold`}>
                  {item.avatarInitials}
                </div>
                <div>
                  <div className="font-heading font-semibold text-sm text-slateText">{item.name}</div>
                  <div className="text-slateSecondary text-xs">{item.position}, {item.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="px-6 md:px-12 pb-24 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-primary to-accent rounded-24 p-12 md:p-20 text-white text-center relative overflow-hidden shadow-2xl">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full filter blur-3xl translate-y-1/2 -translate-x-1/2"></div>

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold tracking-tight leading-tight">
              Have a project in mind?
            </h2>
            <p className="mt-4 text-white/80 font-light text-base md:text-lg leading-relaxed">
              Let's build something amazing together. Get a free design consultation and product scope estimate.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full justify-center">
              <button 
                onClick={() => navigate('/contact')}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary font-sans font-semibold rounded-full hover:bg-slate-50 transition-colors duration-300 shadow-lg active:scale-95"
              >
                Let's Talk <ArrowRight size={18} />
              </button>
              <button 
                onClick={() => navigate('/contact')}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-white/20 text-white font-sans font-semibold rounded-full hover:bg-white/10 transition-colors duration-300 active:scale-95"
              >
                Schedule Call
              </button>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Home;
