import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface PageHeroProps {
  title: React.ReactNode;
  description: string;
  kicker?: string;
  children?: React.ReactNode;
  /** Optional backdrop rendered behind the content (the page-wide light rays show through otherwise). */
  background?: React.ReactNode;
}

export function PageHero({ title, description, kicker, children, background }: PageHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-38 lg:pb-24 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[#C6F432]/10 blur-3xl"
      />
      {background}
      <div className="container-viktron relative z-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {kicker && (
            <p className="mb-5 inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.16em] text-white/70">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C6F432] shadow-[0_0_10px_rgba(198,244,50,0.8)]" />
              {kicker}
            </p>
          )}
          <h1 className="font-display text-[36px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[46px] lg:text-[54px]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-[16.5px] leading-[1.68] text-white/75 sm:text-[18px]">
            {description}
          </p>
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}

