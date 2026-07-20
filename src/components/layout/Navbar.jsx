import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '../../assets/logo.png';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/about', label: 'About' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/team', label: 'Team' },
    { path: '/testimonials', label: 'Testimonials' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'py-4 glass-nav shadow-premium' 
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo and Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="animate-logo-float">
            <motion.div
              className="w-9 h-9 relative flex items-center justify-center"
              whileHover={{ 
                rotate: 360, 
                scale: 1.15
              }}
              transition={{ type: "spring", stiffness: 150, damping: 10 }}
            >
              {/* Ambient logo blur glow */}
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <img 
                src={logo} 
                alt="ISOTOPE Logo" 
                className="w-full h-full object-contain relative z-10"
              />
            </motion.div>
          </div>
          <span className="font-heading font-extrabold text-2xl tracking-tight text-slateText relative">
            <span className="bg-gradient-to-r from-slateText via-primary to-slateText bg-[length:200%_auto] bg-clip-text text-transparent group-hover:animate-text-shimmer transition-all duration-300">
              ISOTOPE
            </span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `font-sans text-sm font-medium transition-colors duration-300 hover:text-primary ${
                  isActive 
                    ? 'text-primary' 
                    : 'text-slateSecondary'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex">
          <button 
            onClick={() => navigate('/contact')}
            className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-full font-sans text-sm font-semibold hover:bg-primary-dark transition-all duration-300 shadow-premium hover:shadow-premiumHover active:scale-95"
          >
            Get Started <ArrowRight size={15} />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-slateText hover:text-primary transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 glass-nav shadow-premium py-6 px-6 flex flex-col gap-4 border-t border-slate-100 animate-fadeIn">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `font-sans text-base font-medium py-2 transition-colors duration-300 ${
                  isActive 
                    ? 'text-primary border-l-2 border-primary pl-3' 
                    : 'text-slateSecondary pl-3'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <button
            onClick={() => {
              setIsOpen(false);
              navigate('/contact');
            }}
            className="flex items-center justify-center gap-2 w-full mt-4 py-3 bg-primary text-white rounded-xl font-sans text-sm font-semibold hover:bg-primary-dark transition-all duration-300"
          >
            Get Started <ArrowRight size={15} />
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
