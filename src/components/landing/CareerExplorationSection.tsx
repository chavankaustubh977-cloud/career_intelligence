import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CAREERS } from '../../data/careerData';
import { EDITORIAL_EASE, Reveal } from '../motion/MotionPrimitives';
import { PhotoFrame } from '../ui/PhotoFrame';

const CATEGORIES = ['All Tracks', 'Data & AI', 'Engineering', 'Security & Cloud', 'Strategy'] as const;

export const CareerExplorationSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All Tracks');
  const prefersReduced = useReducedMotion();

  const filteredCareers =
    selectedCategory === 'All Tracks'
      ? CAREERS
      : CAREERS.filter((career) => career.category === selectedCategory);

  const getEditorialSpan = (index: number) => {
    if (selectedCategory !== 'All Tracks') {
      return 'md:col-span-6';
    }
    // Asymmetric editorial rhythm across 12-column grid
    if (index === 0) return 'lg:col-span-7';
    if (index === 1) return 'lg:col-span-5';
    if (index === 2) return 'lg:col-span-4';
    if (index === 3) return 'lg:col-span-4';
    if (index === 4) return 'lg:col-span-4';
    return 'lg:col-span-12';
  };

  return (
    <section className="border-t border-[#E4E8F2] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#315EF5]">
                Interactive Career Exploration
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#172033] sm:text-4xl">
                Explore high-impact career paths through real work, not guesswork.
              </h2>
            </div>

            <Link
              to="/careers"
              className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-[#172554] transition-colors hover:text-[#315EF5] lg:self-auto"
            >
              <span>View all career profiles</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        {/* Animated Category Filter Tabs */}
        <Reveal delay={0.08}>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active ? 'text-white' : 'bg-[#F7F8FC] text-[#64748B] hover:text-[#172033]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="landing-career-filter"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { duration: 0.34, ease: EDITORIAL_EASE }
                      }
                      className="absolute inset-0 rounded-full bg-[#172554]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetric Editorial Photo Cards */}
        <motion.div
          layout={!prefersReduced}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredCareers.map((career, index) => {
              const isHorizontalFeature =
                selectedCategory === 'All Tracks' && index === 5;

              return (
                <motion.article
                  key={career.slug}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.48,
                    delay: Math.min(index * 0.06, 0.28),
                    ease: EDITORIAL_EASE,
                  }}
                  className={`group relative overflow-hidden rounded-2xl border border-[#E4E8F2] bg-[#F7F8FC] transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial-lg ${getEditorialSpan(
                    index,
                  )}`}
                >
                  <Link
                    to={`/careers/${career.slug}`}
                    className={`flex h-full flex-col ${
                      isHorizontalFeature ? 'lg:flex-row' : ''
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden ${
                        isHorizontalFeature
                          ? 'lg:w-7/12'
                          : index === 0 && selectedCategory === 'All Tracks'
                            ? 'aspect-[16/10]'
                            : 'aspect-[4/3]'
                      }`}
                    >
                      <PhotoFrame
                        src={career.image}
                        alt={career.imageAlt}
                        aspectClassName="h-full w-full"
                        hoverZoom
                        overlayGradient
                      />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#172554] shadow-xs">
                          {career.category}
                        </span>
                        <span className="rounded-full bg-[#172554]/85 px-2.5 py-1 text-[11px] font-medium text-white">
                          {career.readinessMatch}% match
                        </span>
                      </div>
                    </div>

                    <div
                      className={`flex flex-1 flex-col justify-between p-6 transition-transform duration-300 group-hover:-translate-y-1 ${
                        isHorizontalFeature ? 'lg:w-5/12 lg:p-8' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="font-display text-xl font-bold text-[#172033] sm:text-2xl">
                            {career.title}
                          </h3>
                          <span className="shrink-0 text-xs font-semibold text-[#315EF5]">
                            {career.growthRate}
                          </span>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                          {career.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {career.essentialSkills.slice(0, 4).map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-[#DCE7FF] bg-white px-2.5 py-1 text-[11px] font-medium text-[#172554]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[#E4E8F2] pt-4 text-sm font-semibold text-[#172554]">
                        <span>Explore career</span>
                        <ArrowRight className="h-4 w-4 text-[#315EF5] transition-transform duration-300 group-hover:translate-x-1.5" />
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
