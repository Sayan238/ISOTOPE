import React from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1], // Custom premium ease-out cubic
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const getPageStyle = (pathname) => {
  switch (pathname) {
    case '/services':
      return {
        bgClass: 'bg-gradient-to-tr from-violet-100/50 via-slate-50/50 to-indigo-100/50',
        blobs: [
          { className: 'absolute -top-40 -left-20 w-[500px] h-[500px] rounded-full bg-violet-500/10 blur-[120px] opacity-80' },
          { className: 'absolute top-1/4 -right-20 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[130px] opacity-70' },
          { className: 'absolute -bottom-40 left-1/4 w-[700px] h-[700px] rounded-full bg-purple-500/5 blur-[150px] opacity-80' }
        ]
      };
    case '/about':
      return {
        bgClass: 'bg-gradient-to-tr from-emerald-100/40 via-slate-50/50 to-indigo-100/40',
        blobs: [
          { className: 'absolute -top-40 -left-20 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[120px] opacity-80' },
          { className: 'absolute top-1/4 -right-20 w-[600px] h-[600px] rounded-full bg-teal-500/10 blur-[130px] opacity-70' },
          { className: 'absolute -bottom-40 left-1/4 w-[700px] h-[700px] rounded-full bg-indigo-500/5 blur-[150px] opacity-85' }
        ]
      };
    case '/portfolio':
      return {
        bgClass: 'bg-gradient-to-tr from-blue-100/40 via-slate-50/50 to-slate-200/50',
        blobs: [
          { className: 'absolute -top-40 -left-20 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px] opacity-80' },
          { className: 'absolute top-1/4 -right-20 w-[600px] h-[600px] rounded-full bg-sky-500/10 blur-[130px] opacity-70' },
          { className: 'absolute -bottom-40 left-1/4 w-[700px] h-[700px] rounded-full bg-indigo-500/5 blur-[150px] opacity-80' }
        ]
      };
    case '/team':
      return {
        bgClass: 'bg-gradient-to-tr from-fuchsia-100/40 via-slate-50/50 to-violet-100/40',
        blobs: [
          { className: 'absolute -top-40 -left-20 w-[500px] h-[500px] rounded-full bg-fuchsia-500/10 blur-[120px] opacity-80' },
          { className: 'absolute top-1/4 -right-20 w-[600px] h-[600px] rounded-full bg-violet-500/10 blur-[130px] opacity-70' },
          { className: 'absolute -bottom-40 left-1/4 w-[700px] h-[700px] rounded-full bg-indigo-500/5 blur-[150px] opacity-80' }
        ]
      };
    case '/testimonials':
      return {
        bgClass: 'bg-gradient-to-tr from-amber-100/40 via-slate-50/50 to-rose-100/40',
        blobs: [
          { className: 'absolute -top-40 -left-20 w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-[120px] opacity-75' },
          { className: 'absolute top-1/4 -right-20 w-[600px] h-[600px] rounded-full bg-rose-500/10 blur-[130px] opacity-70' },
          { className: 'absolute -bottom-40 left-1/4 w-[700px] h-[700px] rounded-full bg-orange-500/5 blur-[150px] opacity-80' }
        ]
      };
    case '/contact':
      return {
        bgClass: 'bg-gradient-to-tr from-sky-100/50 via-slate-50/50 to-violet-100/50',
        blobs: [
          { className: 'absolute -top-40 -left-20 w-[500px] h-[500px] rounded-full bg-sky-500/10 blur-[120px] opacity-85' },
          { className: 'absolute top-1/4 -right-20 w-[600px] h-[600px] rounded-full bg-violet-500/10 blur-[130px] opacity-75' },
          { className: 'absolute -bottom-40 left-1/4 w-[700px] h-[700px] rounded-full bg-indigo-500/10 blur-[150px] opacity-85' }
        ]
      };
    default:
      return {
        bgClass: 'bg-gradient-to-b from-slate-50 via-[#EDF2F7] to-[#E2E8F0]/40',
        blobs: [
          { className: 'absolute -top-40 -left-20 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] opacity-70' },
          { className: 'absolute top-1/4 -right-20 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[130px] opacity-60' },
          { className: 'absolute -bottom-40 left-1/4 w-[700px] h-[700px] rounded-full bg-blue-400/5 blur-[150px] opacity-80' }
        ]
      };
  }
};

const PageWrapper = ({ children }) => {
  const location = useLocation();
  const isNotHome = location.pathname !== '/';
  const pageStyle = getPageStyle(location.pathname);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`w-full min-h-screen pt-28 relative overflow-hidden transition-colors duration-500 ${
        isNotHome ? pageStyle.bgClass : 'bg-background'
      }`}
    >
      {isNotHome && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          {pageStyle.blobs.map((blob, idx) => (
            <div key={idx} className={blob.className}></div>
          ))}
        </div>
      )}
      {children}
    </motion.div>
  );
};

export default PageWrapper;
