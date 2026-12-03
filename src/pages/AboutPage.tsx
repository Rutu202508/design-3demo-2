import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT, IMAGES, PROFILE } from '../data/profileData';
import { PageHeader } from '../components/PageHeader';
import { EASE_OUT_EXPO, Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { ResilientImage } from '../components/ResilientImage';

export function AboutPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div>
      <PageHeader
        kicker="Biography & Leadership Vision"
        title="Shaping Purposeful Engineering Institutions"
        subtitle={`${PROFILE.name} · ${PROFILE.designation}, ${PROFILE.institution}`}
      />

      {/* Professional Introduction Split */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#0B1426]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm aspect-[4/5]">
                <ResilientImage
                  src={IMAGES.portrait}
                  alt={PROFILE.name}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover object-top"
                  reveal
                />
              </div>
              <p className="mt-3 text-xs text-[#718096] dark:text-slate-400 italic">
                {PROFILE.name} at the Faculty of Engineering Atrium, {PROFILE.institution}.
              </p>
            </Reveal>

            <div className="lg:col-span-7 space-y-8">
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1746A2] dark:text-[#55A8F5] mb-3">
                  Professional Introduction
                </p>
                <blockquote className="font-serif italic text-2xl sm:text-3xl text-[#102A56] dark:text-white leading-snug pb-6 border-b border-slate-200 dark:border-slate-800">
                  “{ABOUT_CONTENT.leadQuote}”
                </blockquote>
              </Reveal>

              <Reveal delay={0.1} className="space-y-4 text-base text-[#202B3C] dark:text-slate-200 leading-relaxed max-w-2xl">
                {ABOUT_CONTENT.introduction.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </Reveal>

              <Reveal delay={0.15} className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#718096] dark:text-slate-400">
                    Current Appointment
                  </p>
                  <p className="text-sm font-semibold text-[#102A56] dark:text-white mt-1">
                    {PROFILE.designation}
                  </p>
                  <p className="text-xs text-[#4A5568] dark:text-slate-300 mt-0.5">{PROFILE.institution}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#718096] dark:text-slate-400">
                    Core Specializations
                  </p>
                  <p className="text-sm font-medium text-[#202B3C] dark:text-slate-200 mt-1 leading-relaxed">
                    {PROFILE.specialization}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Philosophy */}
      <section className="py-16 lg:py-20 bg-[#F3F7FD] dark:bg-[#101C33] border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1746A2] dark:text-[#55A8F5] mb-2">
              Leadership Philosophy
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#102A56] dark:text-white">
              Three Principles of Academic Stewardship
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ABOUT_CONTENT.leadershipPhilosophy.map((item) => (
              <StaggerItem key={item.title}>
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  className="h-full bg-white dark:bg-[#13223D] rounded-xl border border-slate-200/90 dark:border-slate-800 p-7 shadow-sm hover:border-[#1746A2]/40 dark:hover:border-[#55A8F5]/40 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-[#102A56] dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Vision for Engineering Education */}
      <section className="py-16 lg:py-24 bg-[#102A56] dark:bg-[#070E1C] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#55A8F5]">
                Vision for Engineering Education
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug text-white">
                {ABOUT_CONTENT.vision}
              </h2>
            </Reveal>
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-white/15 aspect-[16/10]">
                <ResilientImage
                  src={IMAGES.campus}
                  alt="Meridian College of Engineering campus courtyard"
                  className="w-full h-full"
                  reveal
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Institutional Values + Personal Journey */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#0B1426]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-20">
          <div>
            <Reveal className="max-w-2xl mb-10">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1746A2] dark:text-[#55A8F5] mb-2">
                Mission & Institutional Values
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#102A56] dark:text-white">
                Foundations of Campus Excellence
              </h2>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ABOUT_CONTENT.missionValues.map((val, idx) => (
                <StaggerItem
                  key={val.title}
                  className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#13223D]"
                >
                  <p className="text-xs font-mono text-[#1746A2] dark:text-[#55A8F5] font-medium mb-2">
                    0{idx + 1}
                  </p>
                  <h3 className="text-lg font-semibold text-[#102A56] dark:text-white mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {val.detail}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-12 border-t border-slate-200 dark:border-slate-800">
            <Reveal className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1746A2] dark:text-[#55A8F5]">
                Personal Academic Journey
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#102A56] dark:text-white">
                From Precision Machine Design to Campus Leadership
              </h2>
              <p className="text-base text-[#202B3C] dark:text-slate-200 leading-relaxed">
                {ABOUT_CONTENT.personalJourney}
              </p>
              <div className="pt-3 flex flex-wrap gap-5">
                <Link
                  to="/academic-journey"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1746A2] dark:text-[#55A8F5] hover:text-[#102A56] dark:hover:text-white"
                >
                  <span>Explore Academic Qualifications</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/cv"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1746A2] dark:text-[#55A8F5] hover:text-[#102A56] dark:hover:text-white"
                >
                  <span>View Official CV</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 aspect-[4/3]">
                <ResilientImage
                  src={IMAGES.mentorship}
                  alt="Prof. Kulkarni mentoring engineering students in laboratory"
                  className="w-full h-full"
                  reveal
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
