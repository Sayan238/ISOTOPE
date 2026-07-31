import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Menu, X, LogOut, LogIn, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../../assets/logo.png';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = React.useRef(null);
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const handleAuthAction = async () => {
    if (currentUser) {
      await logout();
      navigate('/');
    } else {
      navigate('/login');
    }
  };

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
            <span className="bg-gradient-to-r from-cyan-400 via-red-500 to-indigo-600 bg-clip-text text-transparent">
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
        <div className="hidden lg:flex items-center gap-4 relative">
          {currentUser ? (
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-primary overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              >
                {currentUser.photoURL ? (
                  <img src={currentUser.photoURL} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                )}
              </button>

              {/* Profile Dropdown */}
              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute right-0 mt-3 w-64 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl rounded-2xl shadow-premium border border-slate-200/50 dark:border-slate-700/50 overflow-hidden z-50"
                  >
                    {/* User Info Header */}
                    <div className="p-4 bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700/50">
                      <p className="text-sm font-bold text-slate-800 dark:text-white truncate">
                        {currentUser.displayName || 'User'}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5 font-medium">
                        {currentUser.email}
                      </p>
                    </div>

                    {/* Menu Actions */}
                    <div className="p-2">
                      <button
                        onClick={() => {
                          setIsProfileOpen(false);
                          handleAuthAction();
                        }}
                        className="w-full text-left px-3 py-2.5 text-sm font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl flex items-center gap-3 transition-all duration-200 group"
                      >
                        <LogOut size={16} className="group-hover:-translate-x-0.5 transition-transform" />
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button 
              onClick={handleAuthAction}
              className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-full font-sans text-sm font-semibold hover:bg-primary-dark transition-all duration-300 shadow-premium hover:shadow-premiumHover active:scale-95"
            >
              Login <LogIn size={15} />
            </button>
          )}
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
          {currentUser ? (
            <div className="mt-4 flex flex-col gap-4 border-t border-slate-200 dark:border-slate-700 pt-4">
              <div className="flex items-center gap-3 px-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 border border-primary overflow-hidden flex-shrink-0 flex items-center justify-center">
                  {currentUser.photoURL ? (
                    <img src={currentUser.photoURL} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                  )}
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">
                    {currentUser.displayName || 'User'}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {currentUser.email}
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleAuthAction();
                }}
                className="flex items-center justify-center gap-2 w-full py-3 bg-red-50 text-red-600 rounded-xl font-sans text-sm font-semibold hover:bg-red-100 transition-all duration-300"
              >
                Logout <LogOut size={15} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setIsOpen(false);
                handleAuthAction();
              }}
              className="flex items-center justify-center gap-2 w-full mt-4 py-3 bg-primary text-white rounded-xl font-sans text-sm font-semibold hover:bg-primary-dark transition-all duration-300"
            >
              Login <LogIn size={15} />
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
