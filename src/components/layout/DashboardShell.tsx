import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileSearch,
  LayoutDashboard,
  Map,
  MessageSquareText,
} from 'lucide-react';
import { EDITORIAL_EASE } from '../motion/MotionPrimitives';

const SIDEBAR_ITEMS = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Career Roadmap', to: '/roadmap', icon: Map },
  { label: 'Resume Analyzer', to: '/resume', icon: FileSearch },
  { label: 'Career Advisor', to: '/mentor', icon: MessageSquareText },
  { label: 'Opportunities', to: '/opportunities', icon: Briefcase },
  { label: 'Explore Roles', to: '/careers', icon: Compass },
];

interface DashboardShellProps {
  title: string;
  subtitle: string;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export const DashboardShell: React.FC<DashboardShellProps> = ({
  title,
  subtitle,
  headerAction,
  children,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F7F8FC] lg:flex">
      {/* Dark Navy Collapsible Sidebar (Desktop) */}
      <motion.aside
        animate={{ width: collapsed ? 76 : 244 }}
        transition={
          prefersReduced ? { duration: 0 } : { duration: 0.34, ease: EDITORIAL_EASE }
        }
        className="hidden shrink-0 flex-col justify-between border-r border-slate-800 bg-[#101827] text-slate-200 lg:flex"
      >
        <div className="p-3.5">
          <div className="flex items-center justify-between px-2 py-2">
            {!collapsed && (
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                Workspace
              </span>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="ml-auto flex h-7 w-7 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors hover:text-white"
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          </div>

          <nav className="mt-4 space-y-1" aria-label="Workspace navigation">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  title={collapsed ? item.label : undefined}
                  className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="sidebar-active-bg"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { duration: 0.28, ease: EDITORIAL_EASE }
                      }
                      className="absolute inset-0 rounded-xl bg-[#172554] ring-1 ring-[#315EF5]/50"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4 shrink-0 text-[#DCE7FF]" />
                  {!collapsed && (
                    <span className="relative z-10 truncate">{item.label}</span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Compact Profile Footer */}
        <div className="border-t border-slate-800/90 p-3.5">
          <div className="flex items-center gap-3 rounded-xl bg-slate-900/70 p-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#315EF5] font-display text-xs font-bold text-white">
              AR
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">Alex Rivera</p>
                <p className="truncate text-[11px] text-slate-400">
                  B.S. Data Science · ’26
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <div className="min-w-0 flex-1">
        {/* Compact Workspace Quick Nav on Mobile/Tablet */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-[#E4E8F2] bg-white px-4 py-2.5 lg:hidden">
          {SIDEBAR_ITEMS.slice(0, 4).map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  active
                    ? 'bg-[#172554] text-white'
                    : 'bg-[#F7F8FC] text-[#64748B]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Welcome Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#E4E8F2] pb-6 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-[#172033] sm:text-3xl">
                {title}
              </h1>
              <p className="mt-1 text-sm text-[#64748B]">{subtitle}</p>
            </div>
            {headerAction && <div>{headerAction}</div>}
          </div>

          <div className="mt-7">{children}</div>
        </div>
      </div>
    </div>
  );
};
