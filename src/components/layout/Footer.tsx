import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E4E8F2] bg-[#101827] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#315EF5] text-white">
                <Compass className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="font-display text-base font-bold tracking-tight text-white">
                  Smart Career Intelligence
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Evidence-based career mapping, skill gap diagnostics, and structured
              learning roadmaps designed for students and early-career professionals.
            </p>
            <div className="mt-6 flex items-center gap-6 text-xs text-slate-400">
              <div>
                <span className="block font-display text-lg font-bold text-white">48,000+</span>
                <span>Roadmaps Built</span>
              </div>
              <div className="h-8 w-px bg-slate-800" />
              <div>
                <span className="block font-display text-lg font-bold text-white">120+</span>
                <span>Partner Universities</span>
              </div>
              <div className="h-8 w-px bg-slate-800" />
              <div>
                <span className="block font-display text-lg font-bold text-white">92%</span>
                <span>Clarity Rating</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/careers" className="transition-colors hover:text-white">
                    Career Tracks
                  </Link>
                </li>
                <li>
                  <Link to="/opportunities" className="transition-colors hover:text-white">
                    Internships & Roles
                  </Link>
                </li>
                <li>
                  <Link to="/careers/ai-ml-engineer" className="transition-colors hover:text-white">
                    AI/ML Engineer
                  </Link>
                </li>
                <li>
                  <Link to="/careers/data-scientist" className="transition-colors hover:text-white">
                    Data Scientist
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Workspace
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/dashboard" className="transition-colors hover:text-white">
                    Skill Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/roadmap" className="transition-colors hover:text-white">
                    Visual Roadmap
                  </Link>
                </li>
                <li>
                  <Link to="/resume" className="transition-colors hover:text-white">
                    Resume Analyzer
                  </Link>
                </li>
                <li>
                  <Link to="/mentor" className="transition-colors hover:text-white">
                    Career Advisor
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Start Today
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Benchmark your current skills in under three minutes.
              </p>
              <Link
                to="/dashboard"
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#315EF5] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#244ed9]"
              >
                <span>Open Dashboard</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Smart Career Intelligence. Built for clarity and human potential.</p>
          <div className="flex items-center gap-6">
            <Link to="/careers" className="hover:text-slate-300">
              Methodology
            </Link>
            <Link to="/mentor" className="hover:text-slate-300">
              Mentorship Standards
            </Link>
            <Link to="/opportunities" className="hover:text-slate-300">
              University Partners
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
