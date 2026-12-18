import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Brain,
  Check,
  ChevronDown,
  Code2,
  Database,
  Layers,
  Rocket,
  Sigma,
} from 'lucide-react';
import { AIML_ROADMAP } from '../../data/careerData';
import { EDITORIAL_EASE, Reveal } from '../motion/MotionPrimitives';

const STAGE_ICONS = [Code2, Sigma, Database, Layers, Brain, Rocket, Award];

export const RoadmapPreviewSection: React.FC = () => {
  const [completedIds, setCompletedIds] = useState<string[]>(
    AIML_ROADMAP.filter((s) => s.completedDefault).map((s) => s.id),
  );
  const [expandedId, setExpandedId] = useState<string>(AIML_ROADMAP[3].id);
  const timelineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(timelineRef, { once: true, amount: 0.15 });
  const prefersReduced = useReducedMotion();

  const toggleCompleted = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const progressPct = Math.round((completedIds.length / AIML_ROADMAP.length) * 100);

  return (
    <section className="border-t border-[#E4E8F2] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#315EF5]">
                  Career Roadmap
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#172033] sm:text-4xl">
                  Goal: Become an AI/ML Engineer.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                  Every stage builds sequentially—combining core mathematical depth,
                  real engineering deliverables, and structured internship preparation.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-8 rounded-2xl border border-[#E4E8F2] bg-[#F7F8FC] p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        Roadmap Completion
                      </p>
                      <p className="mt-1 font-display text-2xl font-bold text-[#172554]">
                        {completedIds.length} of {AIML_ROADMAP.length} stages
                      </p>
                    </div>
                    <span className="rounded-full bg-[#DCE7FF] px-3 py-1 font-display text-sm font-bold text-[#172554]">
                      {progressPct}%
                    </span>
                  </div>

                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#DCE7FF]/60">
                    <motion.div
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="h-full rounded-full bg-[#315EF5]"
                    />
                  </div>

                  <p className="mt-3 text-xs text-[#64748B]">
                    Click any stage checkmark to preview completion progress, or expand a
                    milestone to inspect its deliverable.
                  </p>

                  <Link
                    to="/roadmap"
                    className="group mt-5 inline-flex items-center gap-2 rounded-xl bg-[#172554] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#315EF5]"
                  >
                    <span>Customize Full Roadmap</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Vertical Connected Timeline */}
          <div ref={timelineRef} className="relative lg:col-span-7">
            {/* Vertical Connecting Line */}
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-5 w-[2px] bg-[#DCE7FF]"
            >
              <motion.div
                initial={{ scaleY: prefersReduced ? 1 : 0 }}
                animate={isInView ? { scaleY: 1 } : undefined}
                transition={{ duration: 0.9, delay: 0.15, ease: EDITORIAL_EASE }}
                style={{ transformOrigin: 'top center' }}
                className="h-full w-full bg-gradient-to-b from-[#315EF5] via-[#315EF5]/50 to-[#DCE7FF]"
              />
            </div>

            <div className="space-y-4">
              {AIML_ROADMAP.map((stage, index) => {
                const Icon = STAGE_ICONS[index % STAGE_ICONS.length];
                const isDone = completedIds.includes(stage.id);
                const isExpanded = expandedId === stage.id;

                return (
                  <motion.div
                    key={stage.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                    animate={isInView ? { opacity: 1, y: 0 } : undefined}
                    transition={{
                      duration: 0.45,
                      delay: 0.1 + index * 0.07,
                      ease: EDITORIAL_EASE,
                    }}
                    className="relative pl-14"
                  >
                    {/* Timeline Milestone Node */}
                    <button
                      type="button"
                      onClick={() => toggleCompleted(stage.id)}
                      aria-label={`Mark ${stage.title} as ${isDone ? 'incomplete' : 'complete'}`}
                      className={`absolute top-4 left-0 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                        isDone
                          ? 'border-[#315EF5] bg-[#315EF5] text-white shadow-sm'
                          : 'border-[#DCE7FF] bg-white text-[#172554] hover:border-[#315EF5]'
                      }`}
                    >
                      <AnimatePresence mode="wait">
                        {isDone ? (
                          <motion.span
                            key="check"
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.6, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Check className="h-4.5 w-4.5" />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="icon"
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.7, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Icon className="h-4 w-4" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>

                    {/* Expandable Milestone Row */}
                    <div
                      className={`rounded-2xl border transition-colors duration-300 ${
                        isExpanded
                          ? 'border-[#315EF5]/35 bg-[#F7F8FC]'
                          : 'border-[#E4E8F2] bg-white hover:border-[#CBD5E1]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? '' : stage.id)}
                        aria-expanded={isExpanded}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#315EF5]">
                              Stage 0{stage.stageNumber} · {stage.duration}
                            </span>
                            {isDone && (
                              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                                Completed
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1 font-display text-base font-bold text-[#172033] sm:text-lg">
                            {stage.stageNumber}. {stage.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`h-4.5 w-4.5 shrink-0 text-[#64748B] transition-transform duration-300 ${
                            isExpanded ? 'rotate-180 text-[#172554]' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-[#E4E8F2] px-5 pt-3.5 pb-5">
                              <p className="text-sm leading-relaxed text-[#64748B]">
                                {stage.summary}
                              </p>
                              <div className="mt-3.5 flex flex-wrap gap-1.5">
                                {stage.skills.map((skill) => (
                                  <span
                                    key={skill}
                                    className="rounded-md border border-[#DCE7FF] bg-white px-2.5 py-1 text-[11px] font-medium text-[#172554]"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                              <p className="mt-3.5 text-xs font-semibold text-[#172554]">
                                Deliverable:{' '}
                                <span className="font-normal text-[#64748B]">
                                  {stage.deliverable}
                                </span>
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
