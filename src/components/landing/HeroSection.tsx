import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Compass, TrendingUp } from 'lucide-react';
import { PHOTOS } from '../../data/careerData';
import { EDITORIAL_EASE } from '../motion/MotionPrimitives';
import { PhotoFrame } from '../ui/PhotoFrame';

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Subtle restrained parallax on hero image & floating insight card
  const imageY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 28]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -18]);

  const headingWords = ['Your', 'potential', 'deserves', 'a', 'clear', 'direction.'];

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#F7F8FC] pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE7FF] bg-white px-3.5 py-1.5 shadow-xs"
            >
              <span className="h-2 w-2 rounded-full bg-[#315EF5]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#172554]">
                Career Intelligence Platform
              </span>
            </motion.div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#172033] sm:text-5xl lg:text-[56px]">
              {headingWords.map((word, idx) => (
                <span key={word + idx} className="inline-block overflow-hidden pr-[0.26em] align-bottom">
                  <motion.span
                    className={`inline-block ${
                      word === 'clear' || word === 'direction.'
                        ? 'text-[#172554]'
                        : ''
                    }`}
                    initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + idx * 0.055,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: EDITORIAL_EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg"
            >
              Discover where your skills can take you. Explore career opportunities,
              identify skill gaps, and create a roadmap towards your professional goals.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.48, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/careers"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#172554] px-6 py-3.5 text-sm font-semibold text-white shadow-editorial transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#315EF5] active:translate-y-0"
              >
                <span>Discover Your Career</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/opportunities"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D4DCEF] bg-white px-6 py-3.5 text-sm font-semibold text-[#172554] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#315EF5]/40 hover:bg-[#DCE7FF]/30"
              >
                <span>Explore Opportunities</span>
              </Link>
            </motion.div>

            {/* Quiet Credibility Strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.62, ease: EDITORIAL_EASE }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-[#E4E8F2] pt-6"
            >
              <div>
                <p className="font-display text-2xl font-bold text-[#172554]">140+</p>
                <p className="mt-0.5 text-xs text-[#64748B]">Skill benchmarks</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#172554]">16 wks</p>
                <p className="mt-0.5 text-xs text-[#64748B]">Structured roadmaps</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#172554]">4.9 / 5</p>
                <p className="mt-0.5 text-xs text-[#64748B]">Advisor clarity score</p>
              </div>
            </motion.div>
          </div>

          {/* Right Editorial Photography + Floating Insight */}
          <div className="relative lg:col-span-6">
            <motion.div
              style={{ y: imageY }}
              initial={
                prefersReduced
                  ? false
                  : { clipPath: 'inset(6% 4% 6% 4% round 24px)', opacity: 0.3 }
              }
              animate={{ clipPath: 'inset(0% 0% 0% 0% round 24px)', opacity: 1 }}
              transition={{ duration: 0.78, delay: 0.14, ease: EDITORIAL_EASE }}
              className="relative"
            >
              <PhotoFrame
                src={PHOTOS.heroCollaboration}
                alt="Diverse young professionals and students collaborating around laptops in a modern bright workspace"
                aspectClassName="aspect-[4/3] sm:aspect-[16/13]"
                className="rounded-3xl shadow-editorial-lg ring-1 ring-[#172554]/8"
                priority
              />

              {/* Subtle animated circular indicator in top-right of frame */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.55, ease: EDITORIAL_EASE }}
                className="absolute top-4 right-4 flex items-center gap-2.5 rounded-full border border-white/80 bg-white/95 px-3.5 py-2 shadow-editorial"
              >
                <div className="relative h-7 w-7">
                  <svg viewBox="0 0 36 36" className="h-7 w-7 -rotate-90">
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="#DCE7FF"
                      strokeWidth="3.5"
                    />
                    <motion.circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="#315EF5"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray={88}
                      initial={{ strokeDashoffset: 88 }}
                      animate={{ strokeDashoffset: 88 * (1 - 0.84) }}
                      transition={{ duration: 0.9, delay: 0.65, ease: EDITORIAL_EASE }}
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-[#172554]">
                    84
                  </span>
                </div>
                <div className="pr-1">
                  <p className="text-[11px] font-bold leading-none text-[#172033]">
                    Role Alignment
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#64748B]">Updated live</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Overlapping Career Insight Panel */}
            <motion.div
              style={{ y: badgeY }}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52, ease: EDITORIAL_EASE }}
              className="relative z-10 mx-4 -mt-12 rounded-2xl border border-[#E4E8F2] bg-white p-4 shadow-editorial-lg sm:mx-0 sm:mt-0 sm:w-80 sm:absolute sm:-bottom-6 sm:-left-6 sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCE7FF] text-[#172554]">
                    <Compass className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Career Insight
                    </p>
                    <p className="font-display text-sm font-bold text-[#172033]">
                      AI/ML Engineer Track
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <TrendingUp className="h-3 w-3" />
                  +26%
                </span>
              </div>

              <div className="mt-3.5 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#64748B]">Current readiness</span>
                  <span className="font-semibold text-[#172554]">78% matched</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DCE7FF]/60">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '78%' }}
                    transition={{ duration: 0.8, delay: 0.7, ease: EDITORIAL_EASE }}
                    className="h-full rounded-full bg-[#315EF5]"
                  />
                </div>
                <p className="pt-1 text-[11px] text-[#64748B]">
                  Next milestone: <span className="font-medium text-[#172033]">PyTorch & Model Serving</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
