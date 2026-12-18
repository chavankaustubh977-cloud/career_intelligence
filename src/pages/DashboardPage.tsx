import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileSearch,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  CAREERS,
  DASHBOARD_RADAR_DATA,
  DASHBOARD_WEEKLY_ACTIVITY,
  LEARNING_PRIORITIES,
} from '../data/careerData';
import { DashboardShell } from '../components/layout/DashboardShell';
import { AnimatedNumber, EDITORIAL_EASE } from '../components/motion/MotionPrimitives';
import { PhotoFrame } from '../components/ui/PhotoFrame';

type TabId = 'overview' | 'network' | 'activity';

interface SkillNode {
  id: string;
  label: string;
  level: number;
  x: number;
  y: number;
  group: 'Core' | 'Applied' | 'Production';
  links: string[];
}

const SKILL_NODES: SkillNode[] = [
  { id: 'python', label: 'Python', level: 88, x: 140, y: 145, group: 'Core', links: ['sql', 'ml', 'pytorch'] },
  { id: 'sql', label: 'SQL', level: 86, x: 255, y: 72, group: 'Core', links: ['python', 'eda'] },
  { id: 'stats', label: 'Statistics', level: 74, x: 255, y: 218, group: 'Core', links: ['ml', 'eda'] },
  { id: 'eda', label: 'Data Analysis', level: 82, x: 385, y: 105, group: 'Applied', links: ['sql', 'stats', 'ml'] },
  { id: 'ml', label: 'Scikit-Learn', level: 71, x: 405, y: 195, group: 'Applied', links: ['python', 'stats', 'eda', 'pytorch'] },
  { id: 'pytorch', label: 'PyTorch', level: 64, x: 545, y: 145, group: 'Applied', links: ['python', 'ml', 'mlops'] },
  { id: 'mlops', label: 'Docker & MLOps', level: 52, x: 675, y: 145, group: 'Production', links: ['pytorch'] },
];

const RECENT_ACTIVITY = [
  {
    title: 'Completed Stage 03: Data Analysis & Cohort Diagnostics',
    time: 'Yesterday · 4:20 PM',
    tag: 'Roadmap',
  },
  {
    title: 'Resume scan matched 11 of 14 core ML Engineer skills',
    time: '3 days ago',
    tag: 'Resume',
  },
  {
    title: 'Saved Northstar Systems ML Intern opening (86% fit)',
    time: '5 days ago',
    tag: 'Opportunity',
  },
  {
    title: 'Completed SQL Window Functions assessment (92%)',
    time: '1 week ago',
    tag: 'Skill Check',
  },
];

export const DashboardPage: React.FC = () => {
  const [selectedSlug, setSelectedSlug] = useState('ai-ml-engineer');
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [activeNodeId, setActiveNodeId] = useState<string>('ml');
  const prefersReduced = useReducedMotion();

  const targetCareer = CAREERS.find((c) => c.slug === selectedSlug) ?? CAREERS[0];
  const recommendedCareers = CAREERS.filter((c) => c.slug !== targetCareer.slug).slice(0, 3);

  const circumference = 2 * Math.PI * 48;
  const scoreOffset = circumference * (1 - targetCareer.readinessMatch / 100);
  const selectedNode = SKILL_NODES.find((n) => n.id === activeNodeId) ?? SKILL_NODES[0];

  return (
    <DashboardShell
      title="Welcome back, Alex"
      subtitle="Your live readiness benchmarks, skill coverage, and weekly roadmap momentum."
      headerAction={
        <div className="flex items-center gap-2.5">
          <label htmlFor="target-role-select" className="text-xs font-semibold text-[#64748B]">
            Target Track:
          </label>
          <select
            id="target-role-select"
            value={selectedSlug}
            onChange={(e) => setSelectedSlug(e.target.value)}
            className="rounded-xl border border-[#D4DCEF] bg-white px-3.5 py-2 text-xs font-semibold text-[#172554] focus:border-[#315EF5] focus:outline-none"
          >
            {CAREERS.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
      }
    >
      {/* Smooth Workspace Tabs */}
      <div className="inline-flex rounded-xl border border-[#E4E8F2] bg-white p-1">
        {(
          [
            { id: 'overview', label: 'Analytics Overview' },
            { id: 'network', label: 'Interactive Skill Network' },
            { id: 'activity', label: 'Learning & Activity' },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active ? 'text-white' : 'text-[#64748B] hover:text-[#172033]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="dashboard-tab-pill"
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.28, ease: EDITORIAL_EASE }
                  }
                  className="absolute inset-0 rounded-lg bg-[#172554]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'overview' && (
          <motion.div
            key="overview"
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="mt-6 space-y-6"
          >
            {/* Unified Top Summary Band */}
            <div className="grid divide-y divide-[#E4E8F2] overflow-hidden rounded-2xl border border-[#E4E8F2] bg-white shadow-xs lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Career Readiness Circular Score */}
              <div className="p-6 lg:col-span-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Career Readiness Score
                </p>
                <div className="mt-5 flex items-center gap-5">
                  <div className="relative h-28 w-28 shrink-0">
                    <svg viewBox="0 0 116 116" className="h-28 w-28 -rotate-90">
                      <circle
                        cx="58"
                        cy="58"
                        r="48"
                        fill="none"
                        stroke="#DCE7FF"
                        strokeWidth="9"
                      />
                      <motion.circle
                        key={targetCareer.slug}
                        cx="58"
                        cy="58"
                        r="48"
                        fill="none"
                        stroke="#315EF5"
                        strokeWidth="9"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: scoreOffset }}
                        transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display text-2xl font-extrabold text-[#172554]">
                        <AnimatedNumber value={targetCareer.readinessMatch} suffix="%" />
                      </span>
                      <span className="text-[10px] font-medium text-[#64748B]">
                        Readiness
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-[#172033]">
                      {targetCareer.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                      +6% improvement over the last 14 days from completing Stage 03.
                    </p>
                    <Link
                      to="/roadmap"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#315EF5] hover:text-[#172554]"
                    >
                      <span>Continue Stage 04</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Animated Radar Chart */}
              <div className="p-6 lg:col-span-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Competency Radar
                  </p>
                  <span className="text-[11px] font-medium text-[#315EF5]">
                    You vs. Benchmark
                  </span>
                </div>
                <div className="mt-2 h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={DASHBOARD_RADAR_DATA}>
                      <PolarGrid stroke="#E4E8F2" />
                      <PolarAngleAxis
                        dataKey="dimension"
                        tick={{ fill: '#64748B', fontSize: 10 }}
                      />
                      <Radar
                        name="Required"
                        dataKey="target"
                        stroke="#94A3B8"
                        fill="#DCE7FF"
                        fillOpacity={0.4}
                        animationDuration={700}
                      />
                      <Radar
                        name="Current"
                        dataKey="current"
                        stroke="#315EF5"
                        fill="#315EF5"
                        fillOpacity={0.28}
                        animationDuration={800}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#101827',
                          border: 'none',
                          borderRadius: '8px',
                          color: '#fff',
                          fontSize: '12px',
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Weekly Learning Velocity Bar Chart */}
              <div className="p-6 lg:col-span-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Weekly Study Hours
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                    <TrendingUp className="h-3 w-3" />
                    11.8 hrs this wk
                  </span>
                </div>
                <div className="mt-3 h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={DASHBOARD_WEEKLY_ACTIVITY}
                      margin={{ top: 8, right: 6, left: -24, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#E4E8F2"
                      />
                      <XAxis
                        dataKey="week"
                        tick={{ fill: '#64748B', fontSize: 11 }}
                        axisLine={{ stroke: '#E4E8F2' }}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: '#64748B', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#101827',
                          border: 'none',
                          borderRadius: '8px',
                          color: '#fff',
                          fontSize: '12px',
                        }}
                      />
                      <Bar
                        dataKey="hours"
                        name="Hours"
                        fill="#172554"
                        radius={[5, 5, 0, 0]}
                        animationDuration={750}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Skills Analysis + Recommended Careers */}
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs lg:col-span-7">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#172033]">
                      Skills Analysis · {targetCareer.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      Smoothly benchmarked against target role thresholds
                    </p>
                  </div>
                  <Link
                    to="/resume"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DCEF] px-3 py-1.5 text-xs font-semibold text-[#172554] hover:bg-[#F7F8FC]"
                  >
                    <FileSearch className="h-3.5 w-3.5 text-[#315EF5]" />
                    <span>Refresh via Resume</span>
                  </Link>
                </div>

                <div className="mt-6 space-y-4">
                  {targetCareer.skillBreakdown.map((skill, i) => {
                    const gap = Math.max(0, skill.required - skill.current);
                    return (
                      <div key={skill.name}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#172033]">
                            {skill.name}
                          </span>
                          <span className="text-[#64748B]">
                            <strong className="text-[#172554]">{skill.current}%</strong> /{' '}
                            {skill.required}% target
                            {gap > 0 && (
                              <span className="ml-2 text-amber-700">(-{gap}%)</span>
                            )}
                          </span>
                        </div>
                        <div className="relative mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#DCE7FF]/55">
                          {/* Required threshold marker */}
                          <div
                            style={{ left: `${skill.required}%` }}
                            className="absolute top-0 bottom-0 z-10 w-0.5 bg-[#172554]/50"
                            title={`Target: ${skill.required}%`}
                          />
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.current}%` }}
                            transition={{
                              duration: 0.7,
                              delay: i * 0.06,
                              ease: EDITORIAL_EASE,
                            }}
                            className="h-full rounded-full bg-[#315EF5]"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recommended Careers */}
              <div className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs lg:col-span-5">
                <h2 className="font-display text-lg font-bold text-[#172033]">
                  Recommended Adjacent Roles
                </h2>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  High skill overlap with your current strengths
                </p>

                <div className="mt-5 space-y-3.5">
                  {recommendedCareers.map((role) => (
                    <Link
                      key={role.slug}
                      to={`/careers/${role.slug}`}
                      className="group flex items-center gap-3.5 rounded-xl border border-[#E4E8F2] p-3 transition-colors hover:border-[#315EF5]/40 hover:bg-[#F7F8FC]"
                    >
                      <PhotoFrame
                        src={role.image}
                        alt={role.title}
                        aspectClassName="h-14 w-16"
                        className="shrink-0 rounded-lg"
                        hoverZoom={false}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate font-display text-sm font-bold text-[#172033]">
                            {role.title}
                          </p>
                          <span className="shrink-0 rounded-full bg-[#DCE7FF] px-2 py-0.5 text-[11px] font-bold text-[#172554]">
                            {role.readinessMatch}%
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[#64748B]">
                          {role.salaryRange} · {role.growthRate}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:text-[#315EF5]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'network' && (
          <motion.div
            key="network"
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="mt-6 grid gap-6 lg:grid-cols-12"
          >
            {/* Interactive Skill Network SVG */}
            <div className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#172033]">
                    Connected Skill Dependency Graph
                  </h2>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    Select any node to inspect prerequisite relationships and next unlocks.
                  </p>
                </div>
                <span className="rounded-full bg-[#DCE7FF] px-3 py-1 text-[11px] font-semibold text-[#172554]">
                  Interactive Map
                </span>
              </div>

              <div className="mt-5 overflow-x-auto rounded-xl border border-[#E4E8F2] bg-[#F7F8FC] p-3">
                <svg viewBox="0 0 780 285" className="h-auto w-full min-w-[540px]">
                  {/* Edges */}
                  {SKILL_NODES.map((node) =>
                    node.links.map((targetId) => {
                      if (node.id > targetId) return null;
                      const target = SKILL_NODES.find((n) => n.id === targetId);
                      if (!target) return null;
                      const highlighted =
                        node.id === activeNodeId || target.id === activeNodeId;
                      return (
                        <motion.line
                          key={`${node.id}-${target.id}`}
                          x1={node.x}
                          y1={node.y}
                          x2={target.x}
                          y2={target.y}
                          stroke={highlighted ? '#315EF5' : '#CBD5E1'}
                          strokeWidth={highlighted ? 2.5 : 1.5}
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                        />
                      );
                    }),
                  )}

                  {/* Nodes */}
                  {SKILL_NODES.map((node) => {
                    const isSelected = node.id === activeNodeId;
                    const isNeighbor = selectedNode.links.includes(node.id);
                    return (
                      <g
                        key={node.id}
                        className="cursor-pointer"
                        onClick={() => setActiveNodeId(node.id)}
                      >
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isSelected ? 32 : 26}
                          fill={
                            isSelected
                              ? '#172554'
                              : isNeighbor
                                ? '#DCE7FF'
                                : '#FFFFFF'
                          }
                          stroke={isSelected || isNeighbor ? '#315EF5' : '#CBD5E1'}
                          strokeWidth={isSelected ? 3 : 1.5}
                        />
                        <text
                          x={node.x}
                          y={node.y - 2}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="700"
                          fill={isSelected ? '#FFFFFF' : '#172033'}
                        >
                          {node.level}%
                        </text>
                        <text
                          x={node.x}
                          y={node.y + 46}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="600"
                          fill="#172554"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Selected Node Inspector */}
            <div className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs lg:col-span-4">
              <span className="rounded-full bg-[#DCE7FF] px-2.5 py-1 text-[11px] font-bold text-[#172554]">
                {selectedNode.group} Layer
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-[#172033]">
                {selectedNode.label}
              </h3>
              <p className="mt-1 text-sm text-[#64748B]">
                Current proficiency: <strong className="text-[#172554]">{selectedNode.level}%</strong>
              </p>

              <div className="mt-5 border-t border-[#E4E8F2] pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Connected Capabilities
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedNode.links.map((id) => {
                    const neighbor = SKILL_NODES.find((n) => n.id === id);
                    if (!neighbor) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setActiveNodeId(id)}
                        className="rounded-lg border border-[#DCE7FF] bg-[#F7F8FC] px-3 py-1.5 text-xs font-semibold text-[#172554] hover:border-[#315EF5]"
                      >
                        {neighbor.label} ({neighbor.level}%)
                      </button>
                    );
                  })}
                </div>
              </div>

              <Link
                to="/roadmap"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#172554] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#315EF5]"
              >
                <span>Practice in Roadmap</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        )}

        {activeTab === 'activity' && (
          <motion.div
            key="activity"
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="mt-6 grid gap-6 lg:grid-cols-12"
          >
            {/* Learning Progress Priorities */}
            <div className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#315EF5]">
                <Sparkles className="h-4 w-4" />
                <span>Recommended Learning Priorities</span>
              </div>
              <div className="mt-4 space-y-3.5">
                {LEARNING_PRIORITIES.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#E4E8F2] bg-[#F7F8FC] p-4"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#315EF5]">{item.priority}</span>
                      <span className="font-semibold text-emerald-700">{item.impact}</span>
                    </div>
                    <p className="mt-1.5 font-display text-sm font-bold text-[#172033]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-[#64748B]">
                      {item.effort} · {item.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#172554]">
                <Clock className="h-4 w-4 text-[#315EF5]" />
                <span>Recent Activity</span>
              </div>
              <div className="mt-4 divide-y divide-[#E4E8F2]">
                {RECENT_ACTIVITY.map((act) => (
                  <div key={act.title} className="flex items-start gap-3 py-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#315EF5]" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[#172033]">{act.title}</p>
                      <p className="mt-0.5 text-xs text-[#64748B]">{act.time}</p>
                    </div>
                    <span className="rounded-md bg-[#F7F8FC] px-2 py-0.5 text-[11px] font-semibold text-[#172554]">
                      {act.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardShell>
  );
};
