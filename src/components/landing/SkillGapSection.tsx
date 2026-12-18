import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertCircle, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { CAREERS, LEARNING_PRIORITIES } from '../../data/careerData';
import { AnimatedNumber, EDITORIAL_EASE, Reveal } from '../motion/MotionPrimitives';

const PREVIEW_SLUGS = ['ai-ml-engineer', 'data-scientist', 'software-developer'];

export const SkillGapSection: React.FC = () => {
  const [selectedSlug, setSelectedSlug] = useState('ai-ml-engineer');
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.22 });
  const prefersReduced = useReducedMotion();

  const activeCareer =
    CAREERS.find((c) => c.slug === selectedSlug) ?? CAREERS[0];

  const chartData = activeCareer.skillBreakdown.map((item) => ({
    name: item.name.split(' ')[0],
    fullName: item.name,
    Current: isInView ? item.current : 0,
    Required: isInView ? item.required : 0,
  }));

  const circumference = 2 * Math.PI * 46;
  const strokeDashoffset =
    circumference * (1 - activeCareer.readinessMatch / 100);

  return (
    <section
      ref={sectionRef}
      className="border-t border-[#1E293B] bg-[#101827] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#DCE7FF]">
                Skill Gap Analysis
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                See exactly where you stand—and which skills unlock the next level.
              </h2>
            </div>

            {/* Interactive Role Switcher */}
            <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 p-1.5">
              {PREVIEW_SLUGS.map((slug) => {
                const role = CAREERS.find((c) => c.slug === slug);
                if (!role) return null;
                const active = selectedSlug === slug;
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => setSelectedSlug(slug)}
                    className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active ? 'text-[#172554]' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skill-gap-role-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { duration: 0.3, ease: EDITORIAL_EASE }
                        }
                        className="absolute inset-0 rounded-lg bg-white"
                      />
                    )}
                    <span className="relative z-10">{role.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Unified Editorial Dashboard Frame */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, delay: 0.12, ease: EDITORIAL_EASE }}
          className="mt-12 overflow-hidden rounded-3xl border border-slate-800 bg-[#F7F8FC] text-[#172033] shadow-editorial-lg"
        >
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E8F2] bg-white px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#315EF5]" />
              <span className="font-display text-sm font-bold text-[#172554]">
                Readiness Diagnostic · {activeCareer.title}
              </span>
            </div>
            <Link
              to="/dashboard"
              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#315EF5] hover:text-[#172554]"
            >
              <span>Open full workspace</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid divide-y divide-[#E4E8F2] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Column: Readiness Score & Missing Skills */}
            <div className="p-6 sm:p-8 lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Career Readiness Score
              </p>

              <div className="mt-5 flex items-center gap-5">
                <div className="relative h-28 w-28 shrink-0">
                  <svg viewBox="0 0 112 112" className="h-28 w-28 -rotate-90">
                    <circle
                      cx="56"
                      cy="56"
                      r="46"
                      fill="none"
                      stroke="#DCE7FF"
                      strokeWidth="9"
                    />
                    <motion.circle
                      cx="56"
                      cy="56"
                      r="46"
                      fill="none"
                      stroke="#315EF5"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      animate={
                        isInView
                          ? { strokeDashoffset }
                          : { strokeDashoffset: circumference }
                      }
                      transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display text-2xl font-extrabold text-[#172554]">
                      <AnimatedNumber value={activeCareer.readinessMatch} suffix="%" />
                    </span>
                    <span className="text-[10px] font-medium text-[#64748B]">Ready</span>
                  </div>
                </div>

                <div>
                  <p className="font-display text-lg font-bold text-[#172033]">
                    Strong Foundation
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                    You meet {activeCareer.readinessMatch}% of core hiring benchmarks for{' '}
                    {activeCareer.title} internships.
                  </p>
                </div>
              </div>

              {/* Missing Skills */}
              <div className="mt-8 border-t border-[#E4E8F2] pt-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#172554]">
                  <AlertCircle className="h-3.5 w-3.5 text-[#315EF5]" />
                  <span>Missing Priority Skills</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeCareer.missingSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verified Strengths */}
              <div className="mt-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#172554]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Verified Strengths</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeCareer.essentialSkills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#DCE7FF] bg-white px-3 py-1.5 text-xs font-medium text-[#172554]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Middle Column: Recharts Comparison */}
            <div className="bg-white p-6 sm:p-8 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Current vs. Required Proficiency
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Benchmarked against 2026 entry-level & internship rubrics
                  </p>
                </div>
                <div className="flex items-center gap-4 text-[11px] font-semibold">
                  <span className="flex items-center gap-1.5 text-[#172554]">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#315EF5]" />
                    Current
                  </span>
                  <span className="flex items-center gap-1.5 text-[#64748B]">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#DCE7FF]" />
                    Required
                  </span>
                </div>
              </div>

              <div className="mt-6 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                    barGap={6}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#E4E8F2"
                    />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: '#64748B', fontSize: 11, fontWeight: 500 }}
                      axisLine={{ stroke: '#E4E8F2' }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 100]}
                      tick={{ fill: '#64748B', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: '#F7F8FC' }}
                      contentStyle={{
                        backgroundColor: '#101827',
                        border: 'none',
                        borderRadius: '10px',
                        color: '#FFFFFF',
                        fontSize: '12px',
                      }}
                      labelFormatter={(_, payload) =>
                        payload?.[0]?.payload?.fullName ?? ''
                      }
                    />
                    <Bar
                      dataKey="Current"
                      fill="#315EF5"
                      radius={[5, 5, 0, 0]}
                      animationDuration={750}
                    />
                    <Bar
                      dataKey="Required"
                      fill="#DCE7FF"
                      radius={[5, 5, 0, 0]}
                      animationDuration={750}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right Column: Recommended Learning Priorities */}
            <div className="p-6 sm:p-8 lg:col-span-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#172554]">
                <Sparkles className="h-3.5 w-3.5 text-[#315EF5]" />
                <span>Learning Priorities</span>
              </div>

              <div className="mt-4 space-y-3.5">
                {LEARNING_PRIORITIES.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#E4E8F2] bg-white p-3.5 transition-colors hover:border-[#315EF5]/35"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-[#315EF5]">{item.priority}</span>
                      <span className="font-semibold text-emerald-700">{item.impact}</span>
                    </div>
                    <p className="mt-1.5 text-xs font-semibold leading-snug text-[#172033]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#64748B]">
                      {item.effort} · {item.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
