import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Auth Context
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';

// Layout components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ContactPopup from './components/ui/ContactPopup';

// Pages
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Team from './pages/Team';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import Login from './pages/Login';
import Signup from './pages/Signup';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Animated Route Wrapper
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        <Route path="/services" element={<ProtectedRoute><Services /></ProtectedRoute>} />
        <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
        <Route path="/portfolio" element={<ProtectedRoute><Portfolio /></ProtectedRoute>} />
        <Route path="/team" element={<ProtectedRoute><Team /></ProtectedRoute>} />
        <Route path="/testimonials" element={<ProtectedRoute><Testimonials /></ProtectedRoute>} />
        <Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
        
        {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <ScrollToTop />
          <Navbar />
          <main className="flex-grow">
            <AnimatedRoutes />
          </main>
          <Footer />
          <ContactPopup />

          {/* Floating WhatsApp Contact Button */}
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group flex-row-reverse">
            <a
              href="https://wa.me/917099715845"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:bg-[#20ba5a] hover:scale-110 active:scale-95 transition-all duration-300 relative"
              aria-label="Contact us on WhatsApp"
            >
              {/* WhatsApp SVG Logo */}
              <svg 
                viewBox="0 0 24 24" 
                className="w-7 h-7 fill-current"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.002 5.234 5.238.001 11.679.001c3.123.001 6.061 1.217 8.268 3.427C22.153 5.637 23.37 8.577 23.37 11.7c-.002 6.467-5.238 11.7-11.679 11.7-2.001-.001-3.968-.518-5.708-1.503L0 24zm6.59-4.846c1.62.962 3.238 1.464 4.887 1.465 5.377 0 9.752-4.372 9.754-9.75.002-2.607-1.011-5.059-2.85-6.897C16.54 2.135 14.093 1.122 11.488 1.122c-5.378 0-9.753 4.373-9.755 9.75-.001 1.83.483 3.616 1.401 5.2l-.924 3.377 3.456-.906zM17.47 15.3c-.32-.16-1.897-.937-2.189-1.042-.29-.106-.503-.16-.714.16-.21.32-.816.103-1-.16-.184-.265-.39-.583-.65-1.041-.61-.54-1.02-1.2-1.14-1.4-.12-.2-.013-.31.087-.41.09-.09.21-.24.312-.36.1-.12.137-.2.206-.34.068-.14.034-.26-.017-.36-.05-.1-.503-1.21-.69-1.66-.18-.435-.36-.377-.503-.384-.13-.005-.28-.006-.43-.006-.15 0-.395.056-.6.28-.206.223-.787.77-.787 1.876s.803 2.17 1.14 2.624c.338.455 2.148 3.28 5.203 4.6 1.213.525 2.16.84 2.9.1.74-.74.62-1.58.62-1.9 0-.32-.12-.48-.44-.64z" />
              </svg>
              
              {/* Soft pulsing halo ring */}
              <span className="absolute inset-0 rounded-full bg-[#25D366]/20 animate-ping -z-10 group-hover:hidden"></span>
            </a>

            {/* Styled popout bubble */}
            <div className="bg-slate-900 text-white text-xs font-heading font-medium px-3 py-1.5 rounded-lg shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap border border-slate-800">
              Chat on WhatsApp
            </div>
          </div>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
