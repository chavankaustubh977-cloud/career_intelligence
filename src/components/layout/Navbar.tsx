import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Compass,
  FileSearch,
  LayoutDashboard,
  Map,
  Menu,
  MessageSquareText,
  X,
} from 'lucide-react';
import { EDITORIAL_EASE } from '../motion/MotionPrimitives';

const PRIMARY_LINKS = [
  { label: 'Overview', to: '/' },
  { label: 'Careers', to: '/careers' },
  { label: 'Opportunities', to: '/opportunities' },
  { label: 'Dashboard', to: '/dashboard' },
];

const TOOL_ITEMS = [
  {
    label: 'Skill Gap Dashboard',
    description: 'Track readiness score, skill radar, and learning priorities.',
    to: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Career Roadmap',
    description: 'Follow milestone stages from Python to internship prep.',
    to: '/roadmap',
    icon: Map,
  },
  {
    label: 'Resume Analyzer',
    description: 'Scan your resume against target hiring rubrics.',
    to: '/resume',
    icon: FileSearch,
  },
  {
    label: 'Career Advisor',
    description: 'Ask tailored questions and schedule human mentoring.',
    to: '/mentor',
    icon: MessageSquareText,
  },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setToolsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const isToolRoute = ['/roadmap', '/resume', '/mentor'].includes(location.pathname);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E4E8F2] bg-[#F7F8FC]/95 shadow-sm backdrop-blur-sm'
          : 'border-b border-transparent bg-[#F7F8FC]/85'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Mark */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315EF5] focus-visible:ring-offset-2 rounded-lg"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#172554] text-white transition-transform duration-300 group-hover:scale-[1.03]">
            <Compass className="h-4.5 w-4.5 text-[#DCE7FF]" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-[15px] font-bold leading-none tracking-tight text-[#172554]">
              Smart Career
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              Intelligence
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {PRIMARY_LINKS.map((link) => {
            const active =
              link.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.to);

            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                  active ? 'text-[#172554]' : 'text-[#64748B] hover:text-[#172033]'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { duration: 0.32, ease: EDITORIAL_EASE }
                    }
                    className="absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-[#315EF5]"
                  />
                )}
              </Link>
            );
          })}

          {/* Interactive Tools Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setToolsOpen((v) => !v)}
              aria-expanded={toolsOpen}
              className={`relative flex items-center gap-1 px-3.5 py-2 text-sm font-medium transition-colors ${
                isToolRoute || toolsOpen
                  ? 'text-[#172554]'
                  : 'text-[#64748B] hover:text-[#172033]'
              }`}
            >
              <span>Platform Tools</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  toolsOpen ? 'rotate-180' : ''
                }`}
              />
              {isToolRoute && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.32, ease: EDITORIAL_EASE }
                  }
                  className="absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-[#315EF5]"
                />
              )}
            </button>

            <AnimatePresence>
              {toolsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  className="absolute left-0 mt-2 w-80 rounded-2xl border border-[#E4E8F2] bg-white p-2 shadow-editorial-lg"
                >
                  {TOOL_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const itemActive = location.pathname === item.to;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`flex items-start gap-3 rounded-xl p-3 transition-colors ${
                          itemActive
                            ? 'bg-[#DCE7FF]/45 text-[#172554]'
                            : 'hover:bg-[#F7F8FC]'
                        }`}
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#DCE7FF]/60 text-[#315EF5]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#172033]">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-xs leading-snug text-[#64748B]">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/resume"
            className="rounded-lg px-3 py-2 text-sm font-medium text-[#172554] transition-colors hover:bg-[#DCE7FF]/50"
          >
            Scan Resume
          </Link>
          <Link
            to="/roadmap"
            className="group inline-flex items-center gap-2 rounded-lg bg-[#172554] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#315EF5] active:scale-[0.98]"
          >
            <span>Build Roadmap</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E8F2] bg-white text-[#172554] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Slide-in Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-t border-[#E4E8F2] bg-white md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {PRIMARY_LINKS.map((link) => {
                const active =
                  link.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                      active
                        ? 'bg-[#DCE7FF]/60 text-[#172554]'
                        : 'text-[#172033] hover:bg-[#F7F8FC]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[#315EF5]" />}
                  </Link>
                );
              })}

              <div className="pt-2 pb-1">
                <p className="px-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Platform Tools
                </p>
              </div>

              {TOOL_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                      active
                        ? 'bg-[#DCE7FF]/60 text-[#172554]'
                        : 'text-[#172033] hover:bg-[#F7F8FC]'
                    }`}
                  >
                    <Icon className="h-4 w-4 text-[#315EF5]" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <div className="pt-3">
                <Link
                  to="/roadmap"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#172554] px-4 py-3 text-sm font-semibold text-white"
                >
                  <span>Start Your Roadmap</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
