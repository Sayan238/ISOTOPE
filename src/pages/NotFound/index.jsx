import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import PageWrapper from '../../components/layout/PageWrapper';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      <section className="px-6 md:px-12 py-16 flex flex-col items-center justify-center max-w-lg mx-auto text-center min-h-[70vh]">
        {/* Abstract 404 SVG Illustration */}
        <div className="relative w-64 h-64 mb-8 flex items-center justify-center">
          {/* Animated Background Orbs */}
          <div className="absolute inset-0 bg-primary/5 rounded-full filter blur-xl animate-pulse"></div>
          <div className="absolute w-40 h-40 bg-accent/10 rounded-full filter blur-lg -translate-x-4 translate-y-4"></div>

          {/* SVG Illustration */}
          <svg className="w-full h-full relative z-10" viewBox="0 0 200 200" fill="none">
            {/* Outer dotted circle */}
            <circle cx="100" cy="100" r="80" stroke="rgba(37, 99, 235, 0.15)" strokeWidth="2" strokeDasharray="6 6" />
            
            {/* Center abstract shapes */}
            <rect x="60" y="60" width="80" height="80" rx="20" fill="white" stroke="rgba(15, 23, 42, 0.06)" strokeWidth="2" className="shadow-premium" />
            
            {/* Float Circle */}
            <circle cx="100" cy="100" r="30" fill="url(#grad)" stroke="white" strokeWidth="3" className="shadow-lg" />
            
            {/* Internal code bracket indicators */}
            <path d="M85 95 L78 100 L85 105" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M115 95 L122 100 L115 105" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M103 92 L97 108" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2563EB" />
                <stop offset="1" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Text Details */}
        <span className="text-xs font-semibold text-primary uppercase tracking-widest px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
          Error Code 404
        </span>
        <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-slateText mt-6 tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-4 text-slateSecondary text-sm font-light leading-relaxed">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        {/* Action Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 mt-8 px-6 py-3 bg-primary text-white font-sans font-semibold rounded-full hover:bg-primary-dark transition-all duration-300 shadow-premium hover:shadow-premiumHover active:scale-95 text-sm"
        >
          <Home size={16} /> Back to Home
        </button>
      </section>
    </PageWrapper>
  );
};

export default NotFound;
