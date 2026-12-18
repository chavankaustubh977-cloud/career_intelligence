import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Bookmark, BookmarkCheck, Search, TrendingUp } from 'lucide-react';
import { CAREERS } from '../data/careerData';
import { EDITORIAL_EASE, Reveal } from '../components/motion/MotionPrimitives';
import { PhotoFrame } from '../components/ui/PhotoFrame';
import { useToast } from '../components/ui/ToastContext';

const CATEGORIES = ['All', 'Data & AI', 'Engineering', 'Security & Cloud', 'Strategy'] as const;

export const CareersPage: React.FC = () => {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');
  const [savedSlugs, setSavedSlugs] = useState<string[]>(['ai-ml-engineer']);
  const prefersReduced = useReducedMotion();
  const { pushToast } = useToast();

  const filtered = useMemo(() => {
    return CAREERS.filter((career) => {
      const matchesCat = category === 'All' || career.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        career.title.toLowerCase().includes(q) ||
        career.description.toLowerCase().includes(q) ||
        career.essentialSkills.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  const toggleSave = (e: React.MouseEvent, slug: string, title: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedSlugs((prev) => {
      const exists = prev.includes(slug);
      pushToast({
        title: exists ? `Removed ${title}` : `Saved ${title} to target tracks`,
        description: exists
          ? 'Track removed from your dashboard shortlist.'
          : 'You can compare readiness metrics in your Dashboard.',
        tone: exists ? 'info' : 'success',
      });
      return exists ? prev.filter((item) => item !== slug) : [...prev, slug];
    });
  };

  return (
    <div className="bg-[#F7F8FC] pb-24">
      {/* Editorial Header */}
      <section className="border-b border-[#E4E8F2] bg-white pt-12 pb-12 sm:pt-16 sm:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#315EF5]">
              Career Directory
            </p>
            <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#172033] sm:text-4xl lg:text-5xl">
                  Compare high-growth paths by real skill requirements.
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                  Every profile includes verified compensation ranges, day-in-the-life
                  workflows, and your current readiness benchmark.
                </p>
              </div>

              {/* Search Input */}
              <div className="relative w-full max-w-sm">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search roles or skills (e.g. PyTorch, SQL)"
                  aria-label="Search careers or skills"
                  className="w-full rounded-xl border border-[#D4DCEF] bg-[#F7F8FC] py-3 pr-4 pl-10 text-sm text-[#172033] placeholder:text-[#64748B] focus:border-[#315EF5] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </Reveal>

          {/* Animated Category Filters */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active ? 'text-white' : 'bg-[#F7F8FC] text-[#64748B] hover:text-[#172033]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="careers-page-filter"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { duration: 0.32, ease: EDITORIAL_EASE }
                      }
                      className="absolute inset-0 rounded-full bg-[#172554]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Asymmetric Career Cards */}
      <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E4E8F2] bg-white p-12 text-center">
            <p className="font-display text-lg font-bold text-[#172033]">
              No matching career profiles found
            </p>
            <p className="mt-2 text-sm text-[#64748B]">
              Try clearing your search filter or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
              className="mt-5 rounded-xl bg-[#172554] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <motion.div
            layout={!prefersReduced}
            className="grid gap-6 md:grid-cols-12"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((career, idx) => {
                const isWide = filtered.length >= 4 && (idx === 0 || idx === 3);
                const isSaved = savedSlugs.includes(career.slug);

                return (
                  <motion.article
                    key={career.slug}
                    layout={!prefersReduced}
                    initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{
                      duration: 0.44,
                      delay: idx * 0.05,
                      ease: EDITORIAL_EASE,
                    }}
                    className={`group overflow-hidden rounded-2xl border border-[#E4E8F2] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial-lg ${
                      isWide ? 'md:col-span-7' : 'md:col-span-5'
                    }`}
                  >
                    <Link to={`/careers/${career.slug}`} className="flex h-full flex-col">
                      <div className="relative overflow-hidden">
                        <PhotoFrame
                          src={career.image}
                          alt={career.imageAlt}
                          aspectClassName={isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                          hoverZoom
                          overlayGradient
                        />
                        <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
                          <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#172554]">
                            {career.category}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => toggleSave(e, career.slug, career.title)}
                            aria-label={isSaved ? 'Remove from saved tracks' : 'Save career track'}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#172554] shadow-xs transition-colors hover:bg-[#315EF5] hover:text-white"
                          >
                            {isSaved ? (
                              <BookmarkCheck className="h-4 w-4 text-[#315EF5] group-hover:text-current" />
                            ) : (
                              <Bookmark className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                        <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between text-xs text-white">
                          <span className="font-semibold">{career.salaryRange}</span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 font-medium backdrop-blur-xs">
                            <TrendingUp className="h-3 w-3" />
                            {career.growthRate}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6 transition-transform duration-300 group-hover:-translate-y-0.5">
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <h2 className="font-display text-xl font-bold text-[#172033]">
                              {career.title}
                            </h2>
                            <span className="rounded-full bg-[#DCE7FF] px-2.5 py-0.5 text-[11px] font-bold text-[#172554]">
                              {career.readinessMatch}% match
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                            {career.description}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {career.essentialSkills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-md border border-[#E4E8F2] bg-[#F7F8FC] px-2.5 py-1 text-[11px] font-medium text-[#172554]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-[#E4E8F2] pt-4 text-sm font-semibold text-[#172554]">
                          <span>Inspect skill gaps & roadmap</span>
                          <ArrowRight className="h-4 w-4 text-[#315EF5] transition-transform duration-300 group-hover:translate-x-1.5" />
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </div>
  );
};
