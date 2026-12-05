import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Handshake, Lightbulb, X } from 'lucide-react';
import { ENGINEERING_PROJECTS, EngineeringProject } from '../data/profileData';
import { PageHeader } from '../components/PageHeader';
import {
  EASE_OUT_EXPO,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { ResilientImage } from '../components/ResilientImage';

export function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<EngineeringProject | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <div>
      <PageHeader
        kicker="Applied Engineering & Campus Laboratories"
        title="Projects & Innovation"
        subtitle="Translational robotics testbeds, Industrial IoT diagnostics rigs, and student-led engineering design initiatives."
      />

      {/* Project Showcase Grid */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#0B1426]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ENGINEERING_PROJECTS.map((project, index) => (
              <Reveal
                key={project.id}
                delay={index * 0.06}
                className={index === 0 ? 'lg:col-span-2' : ''}
              >
                <motion.article
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  className="h-full group flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#13223D] overflow-hidden hover:border-[#1746A2]/45 dark:hover:border-[#55A8F5]/45 transition-colors"
                >
                  <div
                    className={`w-full overflow-hidden ${
                      index === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={project.image}
                      diagramType={project.diagramType}
                      fallbackTitle={project.title}
                      alt={project.title}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      reveal
                    />
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#718096] dark:text-slate-400 mb-2">
                        <span className="font-semibold text-[#1746A2] dark:text-[#55A8F5]">
                          {project.category}
                        </span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>
                      <h2 className="font-serif text-xl font-semibold text-[#102A56] dark:text-white leading-snug">
                        {project.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                      <p className="text-xs text-[#718096] dark:text-slate-400 leading-relaxed">
                        <span className="font-semibold text-[#202B3C] dark:text-slate-200">
                          Technologies:{' '}
                        </span>
                        {project.technologies.join(' · ')}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1746A2] dark:text-[#55A8F5] hover:text-[#102A56] dark:hover:text-white transition-colors cursor-pointer"
                      >
                        <span>View Project Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Partnerships & Student Innovation */}
      <section className="py-16 lg:py-20 bg-[#F3F7FD] dark:bg-[#101C33] border-t border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <StaggerItem className="bg-white dark:bg-[#13223D] rounded-xl border border-slate-200 dark:border-slate-800 p-8 space-y-4">
              <Handshake className="w-6 h-6 text-[#1746A2] dark:text-[#55A8F5]" />
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1746A2] dark:text-[#55A8F5]">
                Industry Partnerships (Sample)
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#102A56] dark:text-white">
                Co-Engineered Centers of Excellence
              </h3>
              <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                Through structured Memoranda of Understanding with regional automotive, machine-tool, and industrial automation enterprises in Pune, Meridian College of Engineering maintains joint validation laboratories where faculty and industry engineers co-supervise applied manufacturing research.
              </p>
              <ul className="space-y-2 pt-2 text-sm text-[#202B3C] dark:text-slate-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1746A2] dark:text-[#55A8F5] shrink-0 mt-0.5" />
                  <span>Sponsored spindle vibration & predictive diagnostics workbenches</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1746A2] dark:text-[#55A8F5] shrink-0 mt-0.5" />
                  <span>Semester-long industry immersion apprenticeships for senior cohorts</span>
                </li>
              </ul>
            </StaggerItem>

            <StaggerItem className="bg-white dark:bg-[#13223D] rounded-xl border border-slate-200 dark:border-slate-800 p-8 space-y-4">
              <Lightbulb className="w-6 h-6 text-[#1746A2] dark:text-[#55A8F5]" />
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1746A2] dark:text-[#55A8F5]">
                Student Innovation Initiatives (Sample)
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#102A56] dark:text-white">
                Campus Prototyping Grants & Patent Facilitation
              </h3>
              <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                Dedicated campus makerspaces, seed prototyping stipends, and structured design reviews empower multidisciplinary student teams to build autonomous rovers, assistive medical devices, and sustainable workshop retrofits.
              </p>
              <ul className="space-y-2 pt-2 text-sm text-[#202B3C] dark:text-slate-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1746A2] dark:text-[#55A8F5] shrink-0 mt-0.5" />
                  <span>Annual Meridian Engineering Innovation Expo with external jury panels</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1746A2] dark:text-[#55A8F5] shrink-0 mt-0.5" />
                  <span>Faculty-mentored prior-art search & utility patent filing support</span>
                </li>
              </ul>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#102A56]/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="bg-white dark:bg-[#13223D] rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto"
            >
              <div className="aspect-[16/9] w-full">
                <ResilientImage
                  src={selectedProject.image}
                  diagramType={selectedProject.diagramType}
                  fallbackTitle={selectedProject.title}
                  alt={selectedProject.title}
                  className="w-full h-full"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#1746A2] dark:text-[#55A8F5]">
                      {selectedProject.category} · {selectedProject.year}
                    </p>
                    <h3
                      id="project-modal-title"
                      className="font-serif text-2xl font-semibold text-[#102A56] dark:text-white mt-1"
                    >
                      {selectedProject.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="w-9 h-9 rounded-md flex items-center justify-center text-[#718096] dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#102A56] dark:hover:text-white cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-xs text-[#718096] dark:text-slate-400">
                  <strong className="text-[#102A56] dark:text-white">Collaboration:</strong>{' '}
                  {selectedProject.partner}
                </p>

                <p className="text-sm text-[#202B3C] dark:text-slate-200 leading-relaxed">
                  {selectedProject.fullDescription}
                </p>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1746A2] dark:text-[#55A8F5] mb-2">
                    Technology Stack
                  </h4>
                  <p className="text-xs text-[#4A5568] dark:text-slate-300">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1746A2] dark:text-[#55A8F5] mb-2">
                    Demonstrated Outcomes (Illustrative)
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#202B3C] dark:text-slate-200">
                    {selectedProject.outcomes.map((out, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#1746A2] dark:text-[#55A8F5] shrink-0 mt-0.5" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 bg-[#1746A2] text-white text-xs font-semibold rounded-md hover:bg-[#102A56] transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
