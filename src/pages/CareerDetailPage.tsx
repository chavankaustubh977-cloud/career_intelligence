import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  Briefcase,
  CheckCircle2,
  Map,
  TrendingUp,
} from 'lucide-react';
import { CAREERS } from '../data/careerData';
import { EDITORIAL_EASE, Reveal } from '../components/motion/MotionPrimitives';
import { PhotoFrame } from '../components/ui/PhotoFrame';
import { useToast } from '../components/ui/ToastContext';

export const CareerDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const prefersReduced = useReducedMotion();
  const { pushToast } = useToast();

  const career = CAREERS.find((c) => c.slug === slug) ?? CAREERS[0];
  const related = CAREERS.filter((c) => c.slug !== career.slug).slice(0, 2);

  const chartData = career.skillBreakdown.map((item) => ({
    name: item.name.split(' ')[0],
    fullName: item.name,
    Current: item.current,
    Required: item.required,
  }));

  return (
    <motion.div
      key={career.slug}
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      className="bg-[#F7F8FC] pb-24"
    >
      {/* Top Editorial Banner */}
      <section className="border-b border-[#E4E8F2] bg-white pt-10 pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/careers"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#64748B] transition-colors hover:text-[#172554]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to all careers</span>
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#DCE7FF] px-3 py-1 text-xs font-bold text-[#172554]">
                <span>{career.category}</span>
                <span>·</span>
                <span>{career.demandLevel} Demand</span>
              </div>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#172033] sm:text-5xl">
                {career.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-[#64748B]">
                {career.description}
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#E4E8F2] py-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Compensation
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-[#172554] sm:text-base">
                    {career.salaryRange}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    10-Yr Outlook
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 font-display text-sm font-bold text-emerald-700 sm:text-base">
                    <TrendingUp className="h-4 w-4" />
                    {career.growthRate}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Your Readiness
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-[#315EF5] sm:text-base">
                    {career.readinessMatch}% matched
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/roadmap"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#172554] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#315EF5]"
                >
                  <Map className="h-4 w-4" />
                  <span>Open {career.title} Roadmap</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    pushToast({
                      title: `${career.title} set as primary target`,
                      description:
                        'Your Dashboard and Skill Gap metrics are now aligned to this track.',
                      tone: 'success',
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D4DCEF] bg-white px-5 py-3 text-sm font-semibold text-[#172554] transition-colors hover:bg-[#DCE7FF]/35"
                >
                  <BookmarkCheck className="h-4 w-4 text-[#315EF5]" />
                  <span>Set as Target Role</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <PhotoFrame
                src={career.image}
                alt={career.imageAlt}
                aspectClassName="aspect-[4/3]"
                className="rounded-3xl shadow-editorial-lg"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Skill Gap & Day in Life */}
      <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Skill Benchmark Chart */}
          <Reveal className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-[#172033]">
              Skill Readiness Breakdown
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Comparing your current profile against production hiring expectations.
            </p>

            <div className="mt-6 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E8F2" />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    axisLine={{ stroke: '#E4E8F2' }}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#101827',
                      border: 'none',
                      borderRadius: '10px',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                    labelFormatter={(_, payload) => payload?.[0]?.payload?.fullName ?? ''}
                  />
                  <Bar dataKey="Current" fill="#315EF5" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="Required" fill="#DCE7FF" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Reveal>

          {/* Day in the Life + Gaps */}
          <Reveal delay={0.08} className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#315EF5]">
                <Briefcase className="h-4 w-4" />
                <span>What You Do Weekly</span>
              </div>
              <ul className="mt-4 space-y-3.5">
                {career.dayInLife.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#172033]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#315EF5]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E4E8F2] bg-[#101827] p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-[#DCE7FF]">
                Priority Gaps to Close
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {career.missingSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <Link
                to="/opportunities"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#DCE7FF] hover:text-white"
              >
                <span>View matching internships</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Related Roles */}
        <div className="mt-14">
          <h2 className="font-display text-xl font-bold text-[#172033]">
            Adjacent Career Paths
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/careers/${item.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E8F2] bg-white sm:flex-row hover:shadow-editorial transition-shadow"
              >
                <div className="sm:w-48">
                  <PhotoFrame
                    src={item.image}
                    alt={item.imageAlt}
                    aspectClassName="h-full min-h-[160px]"
                    hoverZoom
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#315EF5]">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#172033]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                      {item.tagline}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#172554]">
                    <span>Compare profile</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};
