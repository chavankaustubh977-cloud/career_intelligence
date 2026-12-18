import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  ScanLine,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { DashboardShell } from '../components/layout/DashboardShell';
import { EDITORIAL_EASE } from '../components/motion/MotionPrimitives';
import { useToast } from '../components/ui/ToastContext';

interface ScanResult {
  fileName: string;
  roleTarget: string;
  overallScore: number;
  matchedSkills: string[];
  missingKeywords: string[];
  improvements: { title: string; detail: string; impact: string }[];
}

const DEFAULT_RESULT: ScanResult = {
  fileName: 'Alex_Rivera_Resume_2026.pdf',
  roleTarget: 'AI/ML Engineer Intern',
  overallScore: 81,
  matchedSkills: ['Python', 'SQL', 'Pandas', 'Scikit-Learn', 'Git', 'A/B Testing', 'REST APIs'],
  missingKeywords: ['Docker', 'FastAPI', 'Model Monitoring', 'PyTorch Lightning'],
  improvements: [
    {
      title: 'Quantify model evaluation outcomes',
      detail:
        'Add latency, precision/recall, or business impact metrics to your Capstone Predictor bullet points.',
      impact: '+7 pts',
    },
    {
      title: 'Surface deployment tooling',
      detail:
        'Include containerization (Docker) and serving frameworks (FastAPI) in your technical skills header.',
      impact: '+6 pts',
    },
    {
      title: 'Trim generic coursework list',
      detail:
        'Replace broad intro class names with reproducible project links and GitHub architecture summaries.',
      impact: '+4 pts',
    },
  ],
};

export const ResumePage: React.FC = () => {
  const [scanning, setScanning] = useState(false);
  const [scanStage, setScanStage] = useState('Parsing document structure...');
  const [result, setResult] = useState<ScanResult | null>(DEFAULT_RESULT);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const prefersReduced = useReducedMotion();
  const { pushToast } = useToast();

  const startScan = (fileName: string) => {
    setScanning(true);
    setResult(null);
    setScanStage('Extracting technical competencies...');

    window.setTimeout(() => {
      setScanStage('Benchmarking against AI/ML Engineer rubrics...');
    }, 650);

    window.setTimeout(() => {
      setScanning(false);
      setResult({
        ...DEFAULT_RESULT,
        fileName,
      });
      pushToast({
        title: 'Resume diagnostic complete',
        description: `${fileName} scored 81/100 for AI/ML Engineer alignment.`,
        tone: 'success',
      });
    }, 1500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      startScan(file.name);
    }
  };

  return (
    <DashboardShell
      title="Resume Analyzer"
      subtitle="Upload your resume to uncover skill matches, missing keywords, and high-impact edits."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Upload & Scanner Panel */}
        <div className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs lg:col-span-5">
          <h2 className="font-display text-lg font-bold text-[#172033]">
            Upload Resume Document
          </h2>
          <p className="mt-1 text-xs text-[#64748B]">
            PDF or DOCX up to 5 MB · Evaluated against live industry hiring rubrics.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="hidden"
          />

          <div
            onClick={() => !scanning && fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !scanning) {
                fileInputRef.current?.click();
              }
            }}
            className="relative mt-5 flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F7F8FC] px-6 py-12 text-center transition-colors hover:border-[#315EF5] hover:bg-[#DCE7FF]/20"
          >
            {/* Scanning Animation Beam */}
            <AnimatePresence>
              {scanning && !prefersReduced && (
                <motion.div
                  initial={{ top: '0%' }}
                  animate={{ top: ['0%', '92%', '0%'] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.35, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute right-0 left-0 h-1 bg-gradient-to-r from-transparent via-[#315EF5] to-transparent"
                />
              )}
            </AnimatePresence>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#315EF5] shadow-xs">
              {scanning ? (
                <ScanLine className="h-6 w-6" />
              ) : (
                <UploadCloud className="h-6 w-6" />
              )}
            </div>

            {scanning ? (
              <div className="mt-4">
                <p className="font-display text-sm font-bold text-[#172554]">
                  Scanning Resume...
                </p>
                <p className="mt-1 text-xs text-[#64748B]">{scanStage}</p>
              </div>
            ) : (
              <div className="mt-4">
                <p className="font-display text-sm font-bold text-[#172033]">
                  Click to upload PDF or DOCX
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Or run a live sample scan below
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={scanning}
            onClick={() => startScan('Alex_Rivera_ML_Resume_v2.pdf')}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#172554] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#315EF5] disabled:opacity-60"
          >
            <FileText className="h-4 w-4" />
            <span>{scanning ? 'Analyzing Document...' : 'Run Sample Resume Scan'}</span>
          </button>
        </div>

        {/* Results Panel */}
        <div className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs lg:col-span-7">
          <AnimatePresence mode="wait">
            {scanning ? (
              <motion.div
                key="skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <div className="skeleton-shimmer h-7 w-52 rounded-lg" />
                <div className="skeleton-shimmer h-24 w-full rounded-xl" />
                <div className="skeleton-shimmer h-28 w-full rounded-xl" />
                <div className="skeleton-shimmer h-28 w-full rounded-xl" />
              </motion.div>
            ) : (
              result && (
                <motion.div
                  key="results"
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E8F2] pb-5">
                    <div>
                      <p className="text-xs font-semibold text-[#315EF5]">
                        {result.fileName} · {result.roleTarget}
                      </p>
                      <h2 className="mt-1 font-display text-xl font-bold text-[#172033]">
                        Resume Readiness Report
                      </h2>
                    </div>
                    <div className="flex items-center gap-2 rounded-xl bg-[#DCE7FF]/60 px-4 py-2">
                      <span className="font-display text-2xl font-extrabold text-[#172554]">
                        {result.overallScore}
                      </span>
                      <span className="text-xs font-semibold text-[#64748B]">/ 100</span>
                    </div>
                  </div>

                  {/* Matched & Missing */}
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Detected Strengths</span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {result.matchedSkills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-900"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        <span>Missing Keywords</span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {result.missingKeywords.map((kw) => (
                          <span
                            key={kw}
                            className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-900"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actionable Recommendations */}
                  <div className="mt-7 border-t border-[#E4E8F2] pt-5">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#172554]">
                      <Sparkles className="h-3.5 w-3.5 text-[#315EF5]" />
                      <span>High-Impact Revisions</span>
                    </div>
                    <div className="mt-3.5 space-y-3">
                      {result.improvements.map((imp) => (
                        <div
                          key={imp.title}
                          className="rounded-xl border border-[#E4E8F2] bg-[#F7F8FC] p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-display text-sm font-bold text-[#172033]">
                              {imp.title}
                            </p>
                            <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#315EF5]">
                              {imp.impact}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                            {imp.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>
      </div>
    </DashboardShell>
  );
};
