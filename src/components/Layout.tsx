import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgress } from './ScrollProgress';
import { SmoothCursor } from './ui/smooth-cursor';
import { LightRays } from './ui/light-rays';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname, hash } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, prefersReducedMotion]);

  return (
    <div className="isolate flex min-h-screen flex-col bg-[#0B0B0C] text-white/85">
      {/* Page-wide light rays rising from the bottom of the screen, behind every section */}
      <LightRays
        fixed
        origin="bottom"
        count={15}
        speed={16}
        length="112vh"
        color="rgba(198, 244, 50, 0.34)"
        className="-z-10"
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#C6F432] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0B0C]"
      >
        Skip to main content
      </a>
      <ScrollProgress />
      <Navbar />
      <motion.main
        id="main-content"
        key={pathname}
        initial={prefersReducedMotion ? false : { opacity: 0.92 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <Footer />
      <SmoothCursor />
    </div>
  );
}

