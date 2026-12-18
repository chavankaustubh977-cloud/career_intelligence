import React, { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Compass, Layers, LineChart, MapPinned } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/careerData';
import { EDITORIAL_EASE, Reveal } from '../motion/MotionPrimitives';
import { PhotoFrame } from '../ui/PhotoFrame';

const STEP_ICONS = [Compass, LineChart, Layers, MapPinned];

export const HowItWorksSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(timelineRef, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="border-t border-[#E4E8F2] bg-[#F7F8FC] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#315EF5]">
              How It Works
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#172033] sm:text-4xl">
              Four structured steps from uncertainty to a clear weekly plan.
            </h2>
          </div>
        </Reveal>

        {/* Horizontal Animated Timeline */}
        <div ref={timelineRef} className="relative mt-14">
          {/* Connecting Timeline Line (Desktop) */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-12 left-12 hidden h-[2px] bg-[#DCE7FF] lg:block"
          >
            <motion.div
              initial={{ scaleX: prefersReduced ? 1 : 0 }}
              animate={isInView ? { scaleX: 1 } : undefined}
              transition={{ duration: 0.85, delay: 0.15, ease: EDITORIAL_EASE }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-[#315EF5]"
            />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index];
              const isSelected = activeStep === index;

              return (
                <motion.div
                  key={step.number}
                  initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                  animate={isInView ? { opacity: 1, y: 0 } : undefined}
                  transition={{
                    duration: 0.52,
                    delay: 0.14 + index * 0.12,
                    ease: EDITORIAL_EASE,
                  }}
                  onMouseEnter={() => setActiveStep(index)}
                  onClick={() => setActiveStep(index)}
                  className="group relative cursor-pointer"
                >
                  {/* Step Node + Animated Icon */}
                  <div className="relative z-10 flex items-center gap-3">
                    <motion.div
                      animate={
                        isSelected && !prefersReduced
                          ? { scale: 1.06 }
                          : { scale: 1 }
                      }
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                        isSelected
                          ? 'border-[#315EF5] bg-[#172554] text-white shadow-editorial'
                          : 'border-[#DCE7FF] bg-white text-[#172554]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                    <span className="font-display text-xs font-bold tracking-widest text-[#315EF5]">
                      STEP {step.number}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div
                    className={`mt-5 rounded-2xl border p-5 transition-all duration-300 ${
                      isSelected
                        ? 'border-[#315EF5]/35 bg-white shadow-editorial'
                        : 'border-[#E4E8F2] bg-white/75 hover:bg-white'
                    }`}
                  >
                    <h3 className="font-display text-lg font-bold text-[#172033]">
                      {step.number} — {step.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#315EF5]">
                      {step.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                      {step.description}
                    </p>
                    <div className="mt-4 overflow-hidden rounded-xl">
                      <PhotoFrame
                        src={step.image}
                        alt={step.imageAlt}
                        aspectClassName="aspect-[16/10]"
                        hoverZoom
                      />
                    </div>
                    <p className="mt-3 text-xs font-semibold text-[#172554]">
                      Output: <span className="font-normal text-[#64748B]">{step.outcome}</span>
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
