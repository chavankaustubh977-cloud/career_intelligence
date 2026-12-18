import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  Code2,
  Database,
  Layers,
  Rocket,
  Sigma,
} from 'lucide-react';
import { AIML_ROADMAP, type RoadmapStage } from '../data/careerData';
import { DashboardShell } from '../components/layout/DashboardShell';
import { EDITORIAL_EASE } from '../components/motion/MotionPrimitives';
import { useToast } from '../components/ui/ToastContext';

const TRACKS: Record<string, { label: string; stages: RoadmapStage[] }> = {
  'ai-ml': {
    label: 'AI/ML Engineer',
    stages: AIML_ROADMAP,
  },
  'data-sci': {
    label: 'Data Scientist',
    stages: AIML_ROADMAP.map((s, idx) =>
      idx === 4
        ? {
            ...s,
            title: 'Causal Inference & Experimentation',
            summary:
              'Design A/B tests, estimate heterogeneous treatment effects, and diagnose selection bias in product telemetry.',
            skills: ['A/B Testing', 'Causal Inference', 'Power Analysis', 'R / Python'],
          }
        : s,
    ),
  },
  'swe': {
    label: 'Software Developer',
    stages: AIML_ROADMAP.map((s, idx) => {
      if (idx === 0) {
        return {
          ...s,
          title: 'TypeScript & Modern JavaScript',
          summary:
            'Write strictly typed, modular application code with clean asynchronous patterns and automated unit tests.',
          skills: ['TypeScript', 'ES2023', 'Vitest', 'Git Workflows'],
        };
      }
      if (idx === 3) {
        return {
          ...s,
          title: 'Frontend & API Architecture',
          summary:
            'Build accessible React interfaces paired with resilient REST/GraphQL endpoints and relational schemas.',
          skills: ['React', 'REST / GraphQL', 'PostgreSQL', 'Accessibility'],
        };
      }
      if (idx === 4) {
        return {
          ...s,
          title: 'System Design & Reliability',
          summary:
            'Design caching layers, rate limiters, observability dashboards, and CI/CD deployment pipelines.',
          skills: ['System Design', 'Redis', 'CI/CD', 'OpenTelemetry'],
        };
      }
      return s;
    }),
  },
};

const STAGE_ICONS = [Code2, Sigma, Database, Layers, Brain, Rocket, Award];

export const RoadmapPage: React.FC = () => {
  const [trackKey, setTrackKey] = useState<'ai-ml' | 'data-sci' | 'swe'>('ai-ml');
  const [completedIds, setCompletedIds] = useState<string[]>([
    'python-programming',
    'math-statistics',
    'data-analysis',
  ]);
  const [expandedId, setExpandedId] = useState<string>('machine-learning');
  const prefersReduced = useReducedMotion();
  const { pushToast } = useToast();

  const currentTrack = TRACKS[trackKey];
  const progress = Math.round(
    (completedIds.length / currentTrack.stages.length) * 100,
  );

  const toggleStage = (stage: RoadmapStage) => {
    setCompletedIds((prev) => {
      const done = prev.includes(stage.id);
      pushToast({
        title: done
          ? `Reopened "${stage.title}"`
          : `Milestone completed: ${stage.title}`,
        description: done
          ? 'Stage marked as in progress.'
          : 'Your readiness progress has been updated.',
        tone: done ? 'info' : 'success',
      });
      return done ? prev.filter((id) => id !== stage.id) : [...prev, stage.id];
    });
  };

  return (
    <DashboardShell
      title={`Career Roadmap · ${currentTrack.label}`}
      subtitle="A sequenced 16-week progression from core foundations to internship readiness."
      headerAction={
        <div className="inline-flex rounded-xl border border-[#E4E8F2] bg-white p-1">
          {(Object.keys(TRACKS) as Array<'ai-ml' | 'data-sci' | 'swe'>).map((key) => {
            const active = trackKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setTrackKey(key)}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active ? 'text-white' : 'text-[#64748B] hover:text-[#172033]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="roadmap-track-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { duration: 0.28, ease: EDITORIAL_EASE }
                    }
                    className="absolute inset-0 rounded-lg bg-[#172554]"
                  />
                )}
                <span className="relative z-10">{TRACKS[key].label}</span>
              </button>
            );
          })}
        </div>
      }
    >
      {/* Progress Summary Bar */}
      <div className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Overall Milestone Progress
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-[#172554]">
              {completedIds.length} of {currentTrack.stages.length} stages completed
            </p>
          </div>
          <span className="rounded-full bg-[#DCE7FF] px-3.5 py-1.5 font-display text-sm font-bold text-[#172554]">
            {progress}% Complete
          </span>
        </div>
        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#DCE7FF]/60">
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="h-full rounded-full bg-[#315EF5]"
          />
        </div>
      </div>

      {/* Connected Vertical Roadmap */}
      <div className="relative mt-8">
        <div
          aria-hidden="true"
          className="absolute top-6 bottom-6 left-5 w-[2px] bg-[#DCE7FF]"
        >
          <motion.div
            animate={{ height: `${progress}%` }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="w-full bg-[#315EF5]"
          />
        </div>

        <div className="space-y-4">
          {currentTrack.stages.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
            const isDone = completedIds.includes(stage.id);
            const isExpanded = expandedId === stage.id;

            return (
              <motion.div
                key={`${trackKey}-${stage.id}`}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                className="relative pl-14"
              >
                <button
                  type="button"
                  onClick={() => toggleStage(stage)}
                  aria-label={`Toggle completion for ${stage.title}`}
                  className={`absolute top-4 left-0 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                    isDone
                      ? 'border-[#315EF5] bg-[#315EF5] text-white shadow-xs'
                      : 'border-[#DCE7FF] bg-white text-[#172554] hover:border-[#315EF5]'
                  }`}
                >
                  {isDone ? <Check className="h-4.5 w-4.5" /> : <Icon className="h-4 w-4" />}
                </button>

                <div
                  className={`rounded-2xl border bg-white transition-colors ${
                    isExpanded
                      ? 'border-[#315EF5]/40 shadow-xs'
                      : 'border-[#E4E8F2] hover:border-[#CBD5E1]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? '' : stage.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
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
                      <h2 className="mt-1 font-display text-lg font-bold text-[#172033]">
                        {stage.stageNumber}. {stage.title}
                      </h2>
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
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#E4E8F2] px-6 pt-4 pb-6">
                          <p className="text-sm leading-relaxed text-[#64748B]">
                            {stage.summary}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {stage.skills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-md border border-[#DCE7FF] bg-[#F7F8FC] px-2.5 py-1 text-[11px] font-medium text-[#172554]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>

                          <div className="mt-5 grid gap-3 sm:grid-cols-2">
                            {stage.resources.map((res) => (
                              <div
                                key={res.title}
                                className="flex items-center gap-3 rounded-xl border border-[#E4E8F2] bg-[#F7F8FC] p-3"
                              >
                                <BookOpen className="h-4 w-4 shrink-0 text-[#315EF5]" />
                                <div>
                                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                                    {res.type}
                                  </p>
                                  <p className="text-xs font-semibold text-[#172033]">
                                    {res.title}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E8F2] pt-4">
                            <p className="text-xs font-semibold text-[#172554]">
                              Capstone Deliverable:{' '}
                              <span className="font-normal text-[#64748B]">
                                {stage.deliverable}
                              </span>
                            </p>
                            <button
                              type="button"
                              onClick={() => toggleStage(stage)}
                              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                                isDone
                                  ? 'border border-[#E4E8F2] bg-white text-[#172033] hover:bg-[#F7F8FC]'
                                  : 'bg-[#172554] text-white hover:bg-[#315EF5]'
                              }`}
                            >
                              {isDone ? 'Mark as In Progress' : 'Complete Milestone'}
                            </button>
                          </div>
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
    </DashboardShell>
  );
};
