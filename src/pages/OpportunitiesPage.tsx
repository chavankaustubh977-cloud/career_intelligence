import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import { OPPORTUNITIES, type OpportunityItem } from '../data/careerData';
import { EDITORIAL_EASE, Reveal } from '../components/motion/MotionPrimitives';
import { PhotoFrame } from '../components/ui/PhotoFrame';
import { useToast } from '../components/ui/ToastContext';

const TYPES = ['All', 'Internship', 'Fellowship', 'Entry-Level'] as const;

export const OpportunitiesPage: React.FC = () => {
  const [selectedType, setSelectedType] = useState<(typeof TYPES)[number]>('All');
  const [activeOpportunity, setActiveOpportunity] = useState<OpportunityItem | null>(null);
  const [appliedIds, setAppliedIds] = useState<string[]>([]);
  const prefersReduced = useReducedMotion();
  const { pushToast } = useToast();

  const filtered = useMemo(() => {
    return OPPORTUNITIES.filter(
      (o) => selectedType === 'All' || o.type === selectedType,
    );
  }, [selectedType]);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeOpportunity) return;
    setAppliedIds((prev) =>
      prev.includes(activeOpportunity.id) ? prev : [...prev, activeOpportunity.id],
    );
    pushToast({
      title: `Application submitted to ${activeOpportunity.company}`,
      description: `${activeOpportunity.role} · Skill match report attached automatically.`,
      tone: 'success',
    });
    setActiveOpportunity(null);
  };

  return (
    <div className="bg-[#F7F8FC] pb-24">
      <section className="border-b border-[#E4E8F2] bg-white pt-12 pb-12 sm:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#315EF5]">
              Internships & Early-Career Openings
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-[#172033] sm:text-4xl lg:text-5xl">
              Verified roles ranked by your actual skill readiness.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[#64748B]">
              Stop blind-applying. Focus on internships and fellowships where your
              validated projects and technical foundations already stand out.
            </p>
          </Reveal>

          <div className="mt-8 flex flex-wrap gap-2">
            {TYPES.map((type) => {
              const active = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active ? 'text-white' : 'bg-[#F7F8FC] text-[#64748B] hover:text-[#172033]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="opp-type-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { duration: 0.3, ease: EDITORIAL_EASE }
                      }
                      className="absolute inset-0 rounded-full bg-[#172554]"
                    />
                  )}
                  <span className="relative z-10">{type}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          layout={!prefersReduced}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const isApplied = appliedIds.includes(item.id);
              return (
                <motion.article
                  key={item.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.05,
                    ease: EDITORIAL_EASE,
                  }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E8F2] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial-lg"
                >
                  <div className="relative">
                    <PhotoFrame
                      src={item.image}
                      alt={`${item.role} at ${item.company}`}
                      aspectClassName="aspect-[16/10]"
                      hoverZoom
                      overlayGradient
                    />
                    <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between">
                      <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#172554]">
                        {item.type}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#172554]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                        <Sparkles className="h-3 w-3 text-[#DCE7FF]" />
                        {item.matchScore}% match
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-semibold text-[#315EF5]">{item.company}</p>
                      <h2 className="mt-1 font-display text-lg font-bold text-[#172033]">
                        {item.role}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                        {item.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.skills.map((s) => (
                          <span
                            key={s}
                            className="rounded-md border border-[#E4E8F2] bg-[#F7F8FC] px-2.5 py-1 text-[11px] font-medium text-[#172554]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#E4E8F2] pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {item.deadline}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="font-display text-sm font-bold text-[#172554]">
                          {item.stipendOrSalary}
                        </span>
                        {isApplied ? (
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Applied
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActiveOpportunity(item)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#172554] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#315EF5]"
                          >
                            <span>Quick Apply</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Smooth Application Modal */}
      <AnimatePresence>
        {activeOpportunity && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#101827]/55 p-4 backdrop-blur-xs"
            onClick={() => setActiveOpportunity(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-editorial-lg sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#315EF5]">
                    {activeOpportunity.company} · {activeOpportunity.matchScore}% Match
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#172033]">
                    {activeOpportunity.role}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveOpportunity(null)}
                  aria-label="Close application modal"
                  className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F7F8FC] hover:text-[#172033]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleApply} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#172033]">
                    Portfolio or GitHub URL
                  </label>
                  <input
                    type="url"
                    required
                    defaultValue="https://github.com/alex-rivera-ml"
                    className="mt-1.5 w-full rounded-xl border border-[#D4DCEF] bg-[#F7F8FC] px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#315EF5] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172033]">
                    Brief Note to Hiring Team
                  </label>
                  <textarea
                    rows={3}
                    required
                    defaultValue={`Excited to contribute to ${activeOpportunity.company}. My recent work in ${activeOpportunity.skills
                      .slice(0, 2)
                      .join(' and ')} aligns directly with your team's scope.`}
                    className="mt-1.5 w-full rounded-xl border border-[#D4DCEF] bg-[#F7F8FC] px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#315EF5] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveOpportunity(null)}
                    className="rounded-xl px-4 py-2.5 text-sm font-semibold text-[#64748B] hover:bg-[#F7F8FC]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#172554] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#315EF5]"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
