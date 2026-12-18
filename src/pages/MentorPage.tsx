import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Send, UserCheck } from 'lucide-react';
import { PHOTOS } from '../data/careerData';
import { DashboardShell } from '../components/layout/DashboardShell';
import { EDITORIAL_EASE } from '../components/motion/MotionPrimitives';
import { PhotoFrame } from '../components/ui/PhotoFrame';
import { useToast } from '../components/ui/ToastContext';

interface ChatMessage {
  id: string;
  sender: 'advisor' | 'user';
  text: string;
}

const QUICK_PROMPTS = [
  'Which skill should I prioritize first for AI/ML internships?',
  'How do I position academic projects on my resume?',
  'Compare Data Scientist vs. AI/ML Engineer for 2026.',
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    sender: 'advisor',
    text: 'Hi Alex — looking at your 78% AI/ML Engineer readiness, your Python and SQL foundations are already above target. What would you like to plan next?',
  },
];

function buildAdvisorReply(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes('resume') || lower.includes('project')) {
    return 'Lead each project bullet with the problem and evaluation metric—for example, "Built a FastAPI inference service reducing batch latency by 38% across 12k queries." Pairing code links with concise error analysis stands out immediately.';
  }
  if (lower.includes('compare') || lower.includes('data scientist')) {
    return 'Data Scientist leans deeper into causal inference, A/B experimentation, and executive storytelling (where you already match 84%). AI/ML Engineer weights PyTorch, model serving, and Docker/Kubernetes higher. Many students keep Stage 01–03 shared before specializing.';
  }
  return 'Prioritize Docker + FastAPI model serving next. Closing that Cloud Deployment gap raises your AI/ML Engineer match by +9% and directly unlocks internships like Northstar Systems.';
}

export const MentorPage: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [bookedMentor, setBookedMentor] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();
  const { pushToast } = useToast();

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    window.setTimeout(() => {
      const reply: ChatMessage = {
        id: `a-${Date.now()}`,
        sender: 'advisor',
        text: buildAdvisorReply(trimmed),
      };
      setMessages((prev) => [...prev, reply]);
      setTyping(false);
    }, 900);
  };

  const handleBook = (mentorName: string) => {
    setBookedMentor(mentorName);
    pushToast({
      title: `Session requested with ${mentorName}`,
      description: 'Calendar invite and skill diagnostic summary sent to your inbox.',
      tone: 'success',
    });
  };

  return (
    <DashboardShell
      title="Career Advisor & Mentorship"
      subtitle="Get immediate roadmap guidance or book a 1-on-1 review with an industry practitioner."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Interactive Career Chatbot */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E4E8F2] bg-white shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#E4E8F2] px-6 py-4">
            <div>
              <h2 className="font-display text-base font-bold text-[#172033]">
                Career Strategy Assistant
              </h2>
              <p className="text-xs text-[#64748B]">
                Grounded in your live skill profile and target tracks
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              Ready
            </span>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto bg-[#F7F8FC] p-5 sm:p-6" style={{ minHeight: 330, maxHeight: 420 }}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#172554] text-white'
                      : 'border border-[#E4E8F2] bg-white text-[#172033]'
                  }`}
                >
                  {msg.text}
                </div>
              </motion.div>
            ))}

            {/* Animated Typing Indicator */}
            {typing && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E4E8F2] bg-white px-4 py-3">
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      animate={
                        prefersReduced
                          ? undefined
                          : { opacity: [0.3, 1, 0.3], y: [0, -3, 0] }
                      }
                      transition={{
                        duration: 0.85,
                        repeat: Infinity,
                        delay: dot * 0.16,
                      }}
                      className="h-2 w-2 rounded-full bg-[#315EF5]"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="flex flex-wrap gap-2 border-t border-[#E4E8F2] bg-white px-5 pt-3.5">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="rounded-full border border-[#DCE7FF] bg-[#F7F8FC] px-3 py-1 text-[11px] font-medium text-[#172554] transition-colors hover:border-[#315EF5] hover:bg-[#DCE7FF]/35"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2.5 bg-white p-4"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, portfolios, or internship timing..."
              aria-label="Ask career advisor"
              className="flex-1 rounded-xl border border-[#D4DCEF] bg-[#F7F8FC] px-4 py-2.5 text-sm text-[#172033] placeholder:text-[#64748B] focus:border-[#315EF5] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send message"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#172554] text-white transition-colors hover:bg-[#315EF5] disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Human Mentorship Panel */}
        <div className="space-y-5 lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#E4E8F2] bg-white shadow-xs">
            <PhotoFrame
              src={PHOTOS.mentorGuidance}
              alt="Industry mentor reviewing a career roadmap with a student"
              aspectClassName="aspect-[16/9]"
              hoverZoom
            />
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#315EF5]">
                Human Advisory Sessions
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#172033]">
                Book a 30-Minute Portfolio & Career Review
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                Pair your skill diagnostics with candid feedback from practicing engineers
                and hiring leads.
              </p>

              <div className="mt-5 space-y-3">
                {[
                  {
                    name: 'Priya Nair',
                    role: 'Staff ML Engineer · Former Hiring Lead',
                    slot: 'Thu · 2:00 PM EST',
                    avatar: PHOTOS.avatar1,
                  },
                  {
                    name: 'Marcus Chen',
                    role: 'Principal Data Scientist',
                    slot: 'Fri · 11:30 AM EST',
                    avatar: PHOTOS.avatar4,
                  },
                ].map((mentor) => {
                  const booked = bookedMentor === mentor.name;
                  return (
                    <div
                      key={mentor.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#E4E8F2] bg-[#F7F8FC] p-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <PhotoFrame
                          src={mentor.avatar}
                          alt={mentor.name}
                          aspectClassName="h-10 w-10"
                          className="shrink-0 rounded-full"
                          hoverZoom={false}
                        />
                        <div>
                          <p className="text-sm font-bold text-[#172033]">{mentor.name}</p>
                          <p className="text-[11px] text-[#64748B]">{mentor.role}</p>
                          <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#315EF5]">
                            <Calendar className="h-3 w-3" />
                            {mentor.slot}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleBook(mentor.name)}
                        disabled={booked}
                        className={`shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                          booked
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-[#172554] text-white hover:bg-[#315EF5]'
                        }`}
                      >
                        {booked ? (
                          <span className="inline-flex items-center gap-1">
                            <UserCheck className="h-3.5 w-3.5" />
                            Requested
                          </span>
                        ) : (
                          'Book'
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
};
