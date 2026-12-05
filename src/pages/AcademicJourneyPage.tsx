import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { GraduationCap, MapPin, CheckCircle2 } from 'lucide-react';
import { ACADEMIC_JOURNEY, PROFILE } from '../data/profileData';
import { PageHeader } from '../components/PageHeader';
import { EASE_OUT_EXPO, Reveal } from '../components/MotionPrimitives';

export function AcademicJourneyPage() {
  const [selectedId, setSelectedId] = useState<string>(ACADEMIC_JOURNEY[0].id);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

  return (
    <div>
      <PageHeader
        kicker="Academic Credentials & Foundations"
        title="Academic Journey"
        subtitle="Chronological progression through Mechanical Engineering, Design Optimization, and Autonomous Robotics scholarship."
      />

      <section className="py-16 lg:py-24 bg-white dark:bg-[#0B1426]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Interactive Milestone Switcher Strip */}
          <div className="flex flex-wrap items-center gap-2 mb-12 pb-6 border-b border-slate-200 dark:border-slate-800">
            {ACADEMIC_JOURNEY.map((item) => {
              const active = selectedId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    const el = document.getElementById(`milestone-${item.id}`);
                    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1746A2] text-white'
                      : 'bg-[#F3F7FD] dark:bg-[#13223D] text-[#102A56] dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.year} · {item.degree}
                </button>
              );
            })}
          </div>

          {/* Animated Vertical Timeline */}
          <div ref={timelineRef} className="relative pl-6 sm:pl-12 space-y-12">
            {/* Background Rail */}
            <div
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[19px] top-3 bottom-3 w-[2px] bg-slate-200 dark:bg-slate-800"
            />
            {/* Animated Royal Blue Progress Line */}
            {!shouldReduceMotion && (
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScaleY, originY: 0 }}
                className="absolute left-[11px] sm:left-[19px] top-3 bottom-3 w-[2px] bg-[#1746A2] dark:bg-[#55A8F5]"
              />
            )}

            {ACADEMIC_JOURNEY.map((milestone, index) => {
              const isSelected = selectedId === milestone.id;
              return (
                <Reveal
                  key={milestone.id}
                  delay={index * 0.08}
                  className="relative"
                >
                  <motion.div
                    id={`milestone-${milestone.id}`}
                    onClick={() => setSelectedId(milestone.id)}
                    whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(milestone.id);
                      }
                    }}
                    className={`scroll-mt-24 group rounded-xl border p-6 sm:p-8 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#F3F7FD]/70 dark:bg-[#101C33] border-[#1746A2] dark:border-[#55A8F5] shadow-[0_12px_32px_-16px_rgba(23,70,162,0.28)]'
                        : 'bg-white dark:bg-[#13223D] border-slate-200 dark:border-slate-800 hover:border-[#1746A2]/50 dark:hover:border-[#55A8F5]/50'
                    }`}
                  >
                    {/* Milestone Node Marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[22px] sm:-left-[38px] top-8 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-[#1746A2] dark:bg-[#55A8F5] border-[#1746A2] dark:border-[#55A8F5]'
                          : 'bg-white dark:bg-[#0B1426] border-[#1746A2] dark:border-[#55A8F5]'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isSelected
                            ? 'bg-white dark:bg-[#0B1426]'
                            : 'bg-[#1746A2] dark:bg-[#55A8F5]'
                        }`}
                      />
                    </span>

                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1746A2] dark:text-[#55A8F5] mb-1">
                          {milestone.shortTitle}
                        </p>
                        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#102A56] dark:text-white">
                          {milestone.degree}
                        </h2>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#4A5568] dark:text-slate-300">
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#202B3C] dark:text-slate-200">
                            <GraduationCap className="w-4 h-4 text-[#1746A2] dark:text-[#55A8F5]" />
                            {milestone.university}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-[#718096] dark:text-slate-400">
                            <MapPin className="w-3.5 h-3.5" />
                            {milestone.location}
                          </span>
                        </div>
                      </div>

                      <div className="shrink-0">
                        <span className="inline-block font-mono text-xl sm:text-2xl font-semibold text-[#1746A2] dark:text-[#55A8F5] tabular-nums">
                          {milestone.year}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-7 space-y-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#718096] dark:text-slate-400">
                            Academic Specialization
                          </p>
                          <p className="text-sm font-semibold text-[#102A56] dark:text-white mt-1">
                            {milestone.specialization}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#718096] dark:text-slate-400">
                            Dissertation / Thesis
                          </p>
                          <p className="text-sm italic text-[#202B3C] dark:text-slate-200 mt-1 leading-relaxed">
                            “{milestone.dissertationTitle}”
                          </p>
                        </div>
                        <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                          {milestone.summary}
                        </p>
                      </div>

                      <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-slate-200/80 dark:lg:border-slate-800 lg:pl-6">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#718096] dark:text-slate-400 mb-2">
                            Research Interests
                          </p>
                          <p className="text-xs text-[#202B3C] dark:text-slate-200 leading-relaxed">
                            {milestone.researchInterests.join(' · ')}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#718096] dark:text-slate-400 mb-2">
                            Academic Highlights
                          </p>
                          <ul className="space-y-2">
                            {milestone.highlights.map((hl, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#1746A2] dark:text-[#55A8F5] shrink-0 mt-0.5" />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-12 text-xs text-[#718096] dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-6">
            Note: Sample university titles and milestone metrics are illustrative demonstration content. {PROFILE.demoNotice}
          </p>
        </div>
      </section>
    </div>
  );
}
