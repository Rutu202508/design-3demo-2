import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Building2, Calendar, Check } from 'lucide-react';
import { EXPERIENCE_ROLES, ExperienceRole } from '../data/profileData';
import { PageHeader } from '../components/PageHeader';
import {
  EASE_OUT_EXPO,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

const CATEGORIES: Array<'All' | ExperienceRole['category']> = [
  'All',
  'Institutional Leadership',
  'Department Leadership',
  'Research & Development',
  'Faculty Mentorship',
  'Industry Collaboration',
  'Academic Administration',
];

export function ExperiencePage() {
  const [activeCategory, setActiveCategory] =
    useState<'All' | ExperienceRole['category']>('All');
  const shouldReduceMotion = useReducedMotion();

  const filteredRoles =
    activeCategory === 'All'
      ? EXPERIENCE_ROLES
      : EXPERIENCE_ROLES.filter((role) => role.category === activeCategory);

  return (
    <div>
      <PageHeader
        kicker="Executive Career Trajectory"
        title="Professional & Academic Leadership"
        subtitle="Over two decades of progressive leadership spanning institutional stewardship, departmental transformation, research governance, and industry partnerships."
      />

      {/* Horizontal Executive Phase Overview */}
      <section className="py-12 bg-white dark:bg-[#0B1426] border-b border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1746A2] dark:text-[#55A8F5] mb-6">
            Career Progression Overview
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                years: '2007 – 2010',
                title: 'Industry Automation Bridge',
                desc: 'Applied machine diagnostics & fixture consultancy for regional manufacturers.',
              },
              {
                years: '2010 – 2014',
                title: 'Faculty Mentorship & Pedagogy',
                desc: 'Chaired Teaching-Learning Innovation & project-based mechanical design.',
              },
              {
                years: '2014 – 2020',
                title: 'Department & R&D Leadership',
                desc: 'Head of Mechanical Engineering & Dean of Research & Industry Relations.',
              },
              {
                years: '2020 – Present',
                title: 'Principal & Institutional Stewardship',
                desc: 'Strategic governance of Meridian College of Engineering, Pune.',
              },
            ].map((phase, idx) => (
              <Reveal
                key={phase.years}
                delay={idx * 0.06}
                className="relative p-5 rounded-xl bg-[#F3F7FD] dark:bg-[#101C33] border border-slate-200/80 dark:border-slate-800"
              >
                <p className="font-mono text-xs font-semibold text-[#1746A2] dark:text-[#55A8F5] tabular-nums">
                  {phase.years}
                </p>
                <h2 className="mt-1.5 text-base font-semibold text-[#102A56] dark:text-white">
                  {phase.title}
                </h2>
                <p className="mt-1.5 text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  {phase.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Detailed Career Timeline */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#0B1426]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-[#1746A2] text-white'
                      : 'bg-slate-100 dark:bg-[#13223D] text-[#202B3C] dark:text-slate-200 hover:bg-[#F3F7FD] dark:hover:bg-slate-800 hover:text-[#1746A2] dark:hover:text-[#55A8F5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            >
              <StaggerContainer triggerOnMount className="space-y-6">
                {filteredRoles.map((role) => (
                  <StaggerItem key={role.id}>
                    <motion.article
                      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                      transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#13223D] p-6 sm:p-8 hover:border-[#1746A2]/45 dark:hover:border-[#55A8F5]/45 transition-colors"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        {/* Left Metadata Column */}
                        <div className="lg:col-span-4 space-y-2 lg:border-r lg:border-slate-200/80 dark:lg:border-slate-800 lg:pr-6">
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#1746A2] dark:text-[#55A8F5]">
                            {role.category}
                          </p>
                          <p className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#102A56] dark:text-white tabular-nums">
                            <Calendar className="w-4 h-4 text-[#1746A2] dark:text-[#55A8F5]" />
                            <span>{role.period}</span>
                          </p>
                          <p className="flex items-start gap-1.5 text-sm font-medium text-[#202B3C] dark:text-slate-200 pt-1">
                            <Building2 className="w-4 h-4 text-[#718096] dark:text-slate-400 shrink-0 mt-0.5" />
                            <span>
                              {role.organization} · {role.location}
                            </span>
                          </p>
                          <p className="text-xs text-[#1746A2] dark:text-[#55A8F5] font-medium pt-2">
                            {role.impactMetric}
                          </p>
                        </div>

                        {/* Right Initiatives Column */}
                        <div className="lg:col-span-8 space-y-4">
                          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#102A56] dark:text-white">
                            {role.role}
                          </h3>
                          <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                            {role.summary}
                          </p>
                          <div className="pt-2">
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#718096] dark:text-slate-400 mb-2.5">
                              Key Responsibilities & Initiatives
                            </p>
                            <ul className="space-y-2">
                              {role.keyInitiatives.map((init, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-sm text-[#202B3C] dark:text-slate-200 leading-relaxed"
                                >
                                  <Check className="w-4 h-4 text-[#1746A2] dark:text-[#55A8F5] shrink-0 mt-0.5" />
                                  <span>{init}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
