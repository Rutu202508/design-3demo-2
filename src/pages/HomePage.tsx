import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Eye,
  Mail,
  BookOpen,
  Cpu,
  Award,
  FileText,
} from 'lucide-react';
import {
  ABOUT_CONTENT,
  ENGINEERING_PROJECTS,
  IMAGES,
  PROFILE,
  RESEARCH_PAPERS,
} from '../data/profileData';
import {
  AnimatedCounter,
  EASE_OUT_EXPO,
  GeometricBackdrop,
  MagneticWrapper,
  Reveal,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from '../components/MotionPrimitives';
import { ResilientImage } from '../components/ResilientImage';
import { CvPreviewModal } from '../components/CvPreviewModal';

export function HomePage() {
  const [cvPreviewOpen, setCvPreviewOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const campusParallaxY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <div>
      {/* IMPACTFUL HERO SECTION */}
      <section
        ref={heroRef}
        className="relative bg-white dark:bg-[#0B1426] overflow-hidden border-b border-slate-200/80 dark:border-slate-800"
      >
        <GeometricBackdrop />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Editorial Hierarchy & CTAs */}
            <div className="lg:col-span-6 xl:col-span-6 space-y-6">
              <Reveal yOffset={10}>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1746A2] dark:text-[#55A8F5]">
                  {PROFILE.hero.kicker}
                </p>
              </Reveal>

              <TextReveal delay={0.06}>
                <h1 className="font-serif text-4xl sm:text-5xl xl:text-[3.5rem] font-semibold text-[#102A56] dark:text-white tracking-tight leading-[1.08]">
                  {PROFILE.name}
                </h1>
              </TextReveal>

              <Reveal delay={0.14} yOffset={12}>
                <div className="space-y-1">
                  <p className="text-lg sm:text-xl font-semibold text-[#1746A2] dark:text-[#55A8F5]">
                    {PROFILE.shortDesignation} · Mechanical Engineering
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[#4A5568] dark:text-slate-300">
                    {PROFILE.institution}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.2} yOffset={12}>
                <p className="text-base sm:text-[17px] text-[#202B3C]/85 dark:text-slate-300 leading-relaxed max-w-xl">
                  {PROFILE.hero.intro}
                </p>
              </Reveal>

              {/* Action Buttons */}
              <Reveal delay={0.26} yOffset={12}>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <MagneticWrapper>
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#1746A2] hover:bg-[#102A56] dark:hover:bg-[#55A8F5] dark:hover:text-[#0B1426] text-white text-sm font-semibold rounded-md shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1746A2]"
                    >
                      <span>Explore Profile</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </MagneticWrapper>

                  <MagneticWrapper strength={0.16}>
                    <button
                      type="button"
                      onClick={() => setCvPreviewOpen(true)}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-white dark:bg-[#13223D] hover:bg-[#F3F7FD] dark:hover:bg-slate-800 text-[#102A56] dark:text-white border border-slate-300 dark:border-slate-700 hover:border-[#1746A2]/40 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1746A2]"
                    >
                      <Eye className="w-4 h-4 text-[#1746A2] dark:text-[#55A8F5]" />
                      <span>Preview Official CV</span>
                    </button>
                  </MagneticWrapper>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#1746A2] dark:text-[#55A8F5] hover:text-[#102A56] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1746A2] rounded-md"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Contact Me</span>
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.32} yOffset={8}>
                <p className="text-xs text-[#718096] dark:text-slate-400 pt-2 max-w-lg leading-relaxed">
                  Specialization: {PROFILE.specialization}
                </p>
              </Reveal>
            </div>

            {/* Right Column: Overlapping Editorial Portrait Composition */}
            <div className="lg:col-span-6 xl:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none lg:pl-6">
                {/* Decorative Animated Architectural Frame */}
                <motion.div
                  aria-hidden="true"
                  initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                  className="absolute -top-4 right-4 sm:right-8 w-3/4 h-4/5 rounded-2xl border border-[#55A8F5]/35 bg-[#F3F7FD]/70 dark:bg-[#101C33]/80 -z-0"
                />

                {/* Main Portrait Container */}
                <motion.div
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={shouldReduceMotion ? undefined : { y: portraitParallaxY }}
                  transition={{ duration: 0.75, delay: 0.1, ease: EASE_OUT_EXPO }}
                  className="relative z-10 ml-auto w-[88%] sm:w-[82%] aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_24px_60px_-20px_rgba(16,42,86,0.28)] border border-white dark:border-slate-700"
                >
                  <ResilientImage
                    src={IMAGES.portrait}
                    alt="Portrait of Prof. Rohan Kulkarni, Principal and Professor of Mechanical Engineering"
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover object-top"
                  />
                </motion.div>

                {/* Overlapping Campus Architectural Inset */}
                <motion.div
                  initial={shouldReduceMotion ? undefined : { opacity: 0, x: -18, y: 18 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  style={shouldReduceMotion ? undefined : { y: campusParallaxY }}
                  transition={{ duration: 0.7, delay: 0.25, ease: EASE_OUT_EXPO }}
                  className="hidden sm:block absolute -bottom-6 left-0 z-20 w-[46%] aspect-[16/10] rounded-xl overflow-hidden shadow-[0_18px_40px_-14px_rgba(16,42,86,0.25)] border-4 border-white dark:border-[#0B1426]"
                >
                  <ResilientImage
                    src={IMAGES.campus}
                    alt="Meridian College of Engineering campus atrium in Pune"
                    className="w-full h-full"
                  />
                </motion.div>

                {/* Floating Academic Credential Card 1 */}
                <motion.div
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, y: [0, -5, 0] }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.4 }
                      : {
                          opacity: { duration: 0.6, delay: 0.35 },
                          y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                        }
                  }
                  className="hidden md:block absolute top-6 left-0 z-20 max-w-[230px] bg-white/95 dark:bg-[#13223D]/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-700 rounded-xl p-3.5 shadow-[0_12px_32px_-10px_rgba(16,42,86,0.16)]"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1746A2] dark:text-[#55A8F5]">
                    Doctoral Credential
                  </p>
                  <p className="text-xs font-semibold text-[#102A56] dark:text-white mt-1">
                    {PROFILE.hero.floatingCredentials[0].title}
                  </p>
                  <p className="text-[11px] text-[#718096] dark:text-slate-400 mt-0.5">
                    {PROFILE.hero.floatingCredentials[0].subtitle}
                  </p>
                </motion.div>

                {/* Floating Academic Credential Card 2 */}
                <motion.div
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, y: [0, 5, 0] }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.4 }
                      : {
                          opacity: { duration: 0.6, delay: 0.42 },
                          y: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
                        }
                  }
                  className="hidden md:block absolute bottom-8 right-0 xl:-right-3 z-20 max-w-[225px] bg-white/95 dark:bg-[#13223D]/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-700 rounded-xl p-3.5 shadow-[0_12px_32px_-10px_rgba(16,42,86,0.16)]"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1746A2] dark:text-[#55A8F5]">
                    Institutional Role
                  </p>
                  <p className="text-xs font-semibold text-[#102A56] dark:text-white mt-1">
                    {PROFILE.hero.floatingCredentials[1].title}
                  </p>
                  <p className="text-[11px] text-[#718096] dark:text-slate-400 mt-0.5">
                    {PROFILE.hero.floatingCredentials[1].subtitle}
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-WIDTH STATISTICS BAND */}
      <section
        aria-label="Academic Impact Metrics"
        className="bg-[#F3F7FD] dark:bg-[#101C33] border-b border-slate-200/80 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-slate-200/90 dark:lg:divide-slate-800">
            {PROFILE.stats.map((stat) => (
              <div key={stat.id} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
                <p className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#1746A2] dark:text-[#55A8F5] tracking-tight tabular-nums">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#102A56] dark:text-white">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-[#718096] dark:text-slate-400">{stat.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP PILLARS EDITORIAL SECTION */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#0B1426]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1746A2] dark:text-[#55A8F5] mb-3">
                  Executive Stewardship
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102A56] dark:text-white leading-tight">
                  Bridging Mechanical Engineering Rigor with Future-Ready Academic Governance
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <p className="text-sm sm:text-base text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  {ABOUT_CONTENT.leadQuote}
                </p>
              </Reveal>
            </div>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-slate-200 dark:border-slate-800">
            {ABOUT_CONTENT.leadershipPhilosophy.map((pillar) => (
              <StaggerItem key={pillar.title} className="space-y-3">
                <h3 className="text-lg font-semibold text-[#102A56] dark:text-white">{pillar.title}</h3>
                <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-6">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1746A2] dark:text-[#55A8F5] hover:text-[#102A56] dark:hover:text-white transition-colors"
            >
              <span>Read Leadership Philosophy</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/experience"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1746A2] dark:text-[#55A8F5] hover:text-[#102A56] dark:hover:text-white transition-colors"
            >
              <span>View Career Timeline</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FEATURED RESEARCH & INNOVATION SPLIT */}
      <section className="py-16 lg:py-24 bg-[#F3F7FD] dark:bg-[#101C33] border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1746A2] dark:text-[#55A8F5] mb-2">
                Research & Applied Innovation
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#102A56] dark:text-white">
                Selected Laboratories & Publications
              </h2>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1746A2] dark:text-[#55A8F5] hover:text-[#102A56] dark:hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Browse Full Research Library</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Featured Project Showcase */}
            <Reveal className="lg:col-span-6 bg-white dark:bg-[#13223D] rounded-xl border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col">
              <div className="aspect-[16/10] w-full">
                <ResilientImage
                  src={ENGINEERING_PROJECTS[0].image}
                  alt={ENGINEERING_PROJECTS[0].title}
                  className="w-full h-full"
                  reveal
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#718096] dark:text-slate-400 mb-2">
                    {ENGINEERING_PROJECTS[0].category} · {ENGINEERING_PROJECTS[0].year}
                  </p>
                  <h3 className="text-xl font-semibold text-[#102A56] dark:text-white leading-snug">
                    {ENGINEERING_PROJECTS[0].title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                    {ENGINEERING_PROJECTS[0].shortDescription}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-[#718096] dark:text-slate-400">
                    {ENGINEERING_PROJECTS[0].technologies.slice(0, 2).join(' · ')}
                  </span>
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1746A2] dark:text-[#55A8F5] hover:text-[#102A56] dark:hover:text-white"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Recent Publications List */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              {RESEARCH_PAPERS.slice(0, 3).map((paper, idx) => (
                <Reveal
                  key={paper.id}
                  delay={idx * 0.08}
                  className="bg-white dark:bg-[#13223D] rounded-xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm hover:border-[#1746A2]/40 dark:hover:border-[#55A8F5]/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3 text-xs text-[#718096] dark:text-slate-400 mb-2">
                    <span>{paper.category}</span>
                    <span className="font-mono tabular-nums text-[#1746A2] dark:text-[#55A8F5] font-medium">
                      {paper.year}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#102A56] dark:text-white leading-snug">
                    {paper.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#4A5568] dark:text-slate-300 line-clamp-2 leading-relaxed">
                    {paper.abstract}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUICK PORTAL TO ACADEMIC PORTFOLIO SECTIONS */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#0B1426]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StaggerItem>
              <Link
                to="/academic-journey"
                className="group block h-full p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#13223D] hover:border-[#1746A2]/50 dark:hover:border-[#55A8F5]/50 hover:bg-[#F3F7FD]/50 dark:hover:bg-[#172847] transition-all"
              >
                <BookOpen className="w-5 h-5 text-[#1746A2] dark:text-[#55A8F5] mb-4" />
                <h3 className="text-base font-semibold text-[#102A56] dark:text-white group-hover:text-[#1746A2] dark:group-hover:text-[#55A8F5] transition-colors">
                  Academic Journey
                </h3>
                <p className="mt-1.5 text-xs text-[#718096] dark:text-slate-400 leading-relaxed">
                  Ph.D., M.Tech, and B.E. milestones with doctoral research focuses.
                </p>
              </Link>
            </StaggerItem>

            <StaggerItem>
              <Link
                to="/projects"
                className="group block h-full p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#13223D] hover:border-[#1746A2]/50 dark:hover:border-[#55A8F5]/50 hover:bg-[#F3F7FD]/50 dark:hover:bg-[#172847] transition-all"
              >
                <Cpu className="w-5 h-5 text-[#1746A2] dark:text-[#55A8F5] mb-4" />
                <h3 className="text-base font-semibold text-[#102A56] dark:text-white group-hover:text-[#1746A2] dark:group-hover:text-[#55A8F5] transition-colors">
                  Projects & Innovation
                </h3>
                <p className="mt-1.5 text-xs text-[#718096] dark:text-slate-400 leading-relaxed">
                  Robotics workcells, IIoT testbeds, and student engineering labs.
                </p>
              </Link>
            </StaggerItem>

            <StaggerItem>
              <Link
                to="/achievements"
                className="group block h-full p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#13223D] hover:border-[#1746A2]/50 dark:hover:border-[#55A8F5]/50 hover:bg-[#F3F7FD]/50 dark:hover:bg-[#172847] transition-all"
              >
                <Award className="w-5 h-5 text-[#1746A2] dark:text-[#55A8F5] mb-4" />
                <h3 className="text-base font-semibold text-[#102A56] dark:text-white group-hover:text-[#1746A2] dark:group-hover:text-[#55A8F5] transition-colors">
                  Awards & Honors
                </h3>
                <p className="mt-1.5 text-xs text-[#718096] dark:text-slate-400 leading-relaxed">
                  Academic excellence citations, leadership honors, and memberships.
                </p>
              </Link>
            </StaggerItem>

            <StaggerItem>
              <Link
                to="/cv"
                className="group block h-full p-6 rounded-xl border border-[#1746A2]/25 dark:border-[#55A8F5]/30 bg-[#F3F7FD] dark:bg-[#101C33] hover:border-[#1746A2] dark:hover:border-[#55A8F5] transition-all"
              >
                <FileText className="w-5 h-5 text-[#1746A2] dark:text-[#55A8F5] mb-4" />
                <h3 className="text-base font-semibold text-[#102A56] dark:text-white group-hover:text-[#1746A2] dark:group-hover:text-[#55A8F5] transition-colors">
                  Official Curriculum Vitae
                </h3>
                <p className="mt-1.5 text-xs text-[#4A5568] dark:text-slate-300 leading-relaxed">
                  Read the complete formatted CV online or download the official PDF.
                </p>
              </Link>
            </StaggerItem>
          </StaggerContainer>

          <p className="mt-10 text-xs text-[#718096] dark:text-slate-400 text-center max-w-3xl mx-auto leading-relaxed">
            {PROFILE.demoNotice}
          </p>
        </div>
      </section>

      <CvPreviewModal
        isOpen={cvPreviewOpen}
        onClose={() => setCvPreviewOpen(false)}
      />
    </div>
  );
}
