import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Send } from 'lucide-react';
import { Linkedin, Twitter, Instagram, Github } from '../ui/BrandIcons';
import logo from '../../assets/logo.png';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-8 text-slateSecondary font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
        {/* Brand Column */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-3 group">
            <img src={logo} alt="ISOTOPE Logo" className="w-8 h-8 object-contain" />
            <span className="font-heading font-extrabold text-xl tracking-tight text-slateText relative">
              <span className="bg-gradient-to-r from-cyan-400 via-red-500 to-indigo-600 bg-clip-text text-transparent">
                ISOTOPE
              </span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed max-w-sm">
            We build premium digital experiences that help businesses grow, scale, and succeed in the digital world.
          </p>
          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-2">
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2.5 bg-slate-50 rounded-xl hover:bg-primary/10 hover:text-primary transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2.5 bg-slate-50 rounded-xl hover:bg-primary/10 hover:text-primary transition-all duration-300"
              aria-label="Twitter/X"
            >
              <Twitter size={18} />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2.5 bg-slate-50 rounded-xl hover:bg-primary/10 hover:text-primary transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2.5 bg-slate-50 rounded-xl hover:bg-primary/10 hover:text-primary transition-all duration-300"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-5">
          <span className="font-heading font-semibold text-sm tracking-wider uppercase text-slateText">
            Quick Links
          </span>
          <div className="flex flex-col gap-3 text-sm">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <Link to="/about" className="hover:text-primary transition-colors">About Us</Link>
            <Link to="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link>
            <Link to="/team" className="hover:text-primary transition-colors">Our Team</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
          </div>
        </div>

        {/* Services Links */}
        <div className="flex flex-col gap-5">
          <span className="font-heading font-semibold text-sm tracking-wider uppercase text-slateText">
            Services
          </span>
          <div className="flex flex-col gap-3 text-sm">
            <Link to="/services" className="hover:text-primary transition-colors">Web Development</Link>
            <Link to="/services" className="hover:text-primary transition-colors">Mobile Development</Link>
            <Link to="/services" className="hover:text-primary transition-colors">UI/UX Design</Link>
            <Link to="/services" className="hover:text-primary transition-colors">AI Solutions</Link>
            <Link to="/services" className="hover:text-primary transition-colors">E-Commerce</Link>
          </div>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-5">
          <span className="font-heading font-semibold text-sm tracking-wider uppercase text-slateText">
            Newsletter
          </span>
          <p className="text-xs leading-relaxed">
            Subscribe to get updates, industry insights, and latest news.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="relative flex items-center">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 text-slateText"
              />
              <button
                type="submit"
                className="absolute right-1.5 p-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all duration-300"
                aria-label="Subscribe"
              >
                <Send size={14} />
              </button>
            </div>
            {subscribed && (
              <span className="text-xs text-emerald-600 font-medium">
                Thank you for subscribing!
              </span>
            )}
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <span>© {currentYear} ISOTOPE. All rights reserved.</span>
        
        <div className="flex items-center gap-6">
          <a href="mailto:help.isotope@gmail.com" className="flex items-center gap-1.5 hover:text-primary transition-colors">
            <Mail size={14} /> help.isotope@gmail.com
          </a>
          <span className="flex items-center gap-1.5">
            <MapPin size={14} /> India
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
