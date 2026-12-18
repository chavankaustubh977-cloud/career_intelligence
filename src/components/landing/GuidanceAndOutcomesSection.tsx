import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Quote } from 'lucide-react';
import { OPPORTUNITIES, PHOTOS, TESTIMONIALS } from '../../data/careerData';
import { ClipImageReveal, Reveal, StaggerGroup, StaggerItem } from '../motion/MotionPrimitives';
import { PhotoFrame } from '../ui/PhotoFrame';

export const GuidanceAndOutcomesSection: React.FC = () => {
  const featuredOpportunities = OPPORTUNITIES.slice(0, 3);

  return (
    <>
      {/* Human-Centered Career Guidance Split Section */}
      <section className="border-t border-[#E4E8F2] bg-[#F7F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 overflow-hidden rounded-3xl border border-[#E4E8F2] bg-white p-6 shadow-editorial sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#315EF5]">
                  Human-Centered Career Guidance
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#172033] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                  Clarity today. Confidence tomorrow.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#64748B] sm:text-lg">
                  Your career is more than a job title. Understand your strengths, explore
                  opportunities, and make informed decisions about your future.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#E4E8F2] pt-6">
                  <div>
                    <p className="font-display text-lg font-bold text-[#172554]">
                      1-on-1 Advisory
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                      Combine objective skill diagnostics with candid industry mentor reviews.
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-[#172554]">
                      Portfolio Critiques
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                      Prepare resumes, projects, and interview narratives with senior practitioners.
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to="/mentor"
                    className="group inline-flex items-center gap-2.5 rounded-xl bg-[#172554] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#315EF5]"
                  >
                    <span>Start Your Journey</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/resume"
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-[#172554] transition-colors hover:bg-[#F7F8FC]"
                  >
                    <span>Analyze Resume First</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <ClipImageReveal>
                <PhotoFrame
                  src={PHOTOS.mentorGuidance}
                  alt="Senior mentor guiding a university student through career planning on a laptop"
                  aspectClassName="aspect-[4/3]"
                  className="rounded-2xl shadow-editorial"
                  hoverZoom
                />
              </ClipImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Internships & Early-Career Opportunities Strip */}
      <section className="border-t border-[#E4E8F2] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#315EF5]">
                  Curated Internships & Fellowships
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#172033] sm:text-4xl">
                  Apply to roles matched to your verified readiness.
                </h2>
              </div>
              <Link
                to="/opportunities"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#172554] hover:text-[#315EF5]"
              >
                <span>Browse all openings</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredOpportunities.map((item) => (
              <StaggerItem key={item.id}>
                <Link
                  to="/opportunities"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E8F2] bg-[#F7F8FC] transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial"
                >
                  <PhotoFrame
                    src={item.image}
                    alt={`${item.role} at ${item.company}`}
                    aspectClassName="aspect-[16/10]"
                    hoverZoom
                  />
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#315EF5]">{item.type}</span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 font-semibold text-[#172554]">
                          {item.matchScore}% skill fit
                        </span>
                      </div>
                      <h3 className="mt-2.5 font-display text-lg font-bold text-[#172033] group-hover:text-[#315EF5] transition-colors">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#172554]">
                        {item.company}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#64748B]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {item.deadline}
                        </span>
                      </div>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[#E4E8F2] pt-3.5 text-xs font-semibold text-[#172554]">
                      <span>{item.stipendOrSalary}</span>
                      <span className="inline-flex items-center gap-1 text-[#315EF5]">
                        View details
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Editorial Testimonials */}
      <section className="border-t border-[#E4E8F2] bg-[#F7F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#315EF5]">
                Student & Graduate Outcomes
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#172033] sm:text-4xl">
                Designed for people making real career transitions.
              </h2>
            </div>
          </Reveal>

          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <StaggerItem key={item.id}>
                <figure className="flex h-full flex-col justify-between rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs">
                  <div>
                    <div className="flex items-center justify-between">
                      <Quote className="h-5 w-5 text-[#315EF5]/50" />
                      <span className="rounded-full bg-[#DCE7FF]/60 px-2.5 py-1 text-[11px] font-semibold text-[#172554]">
                        {item.outcomeMetric}
                      </span>
                    </div>
                    <blockquote className="mt-4 text-sm leading-relaxed text-[#172033]">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 flex items-center gap-3.5 border-t border-[#E4E8F2] pt-4">
                    <PhotoFrame
                      src={item.avatar}
                      alt={item.name}
                      aspectClassName="h-11 w-11"
                      className="shrink-0 rounded-full"
                      hoverZoom={false}
                    />
                    <div>
                      <p className="text-sm font-bold text-[#172033]">{item.name}</p>
                      <p className="text-xs text-[#64748B]">
                        {item.role} · {item.universityOrCompany}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
};
