import {
  ABOUT_CONTENT,
  ACADEMIC_JOURNEY,
  ACHIEVEMENTS,
  CV_SKILLS,
  ENGINEERING_PROJECTS,
  EXPERIENCE_ROLES,
  PROFILE,
  RESEARCH_AREAS,
  RESEARCH_PAPERS,
} from '../data/profileData';

interface CvDocumentPreviewProps {
  zoom?: number;
}

export function CvDocumentPreview({ zoom = 100 }: CvDocumentPreviewProps) {
  const scale = zoom / 100;

  return (
    <div className="w-full overflow-x-auto pb-4">
      <div
        className="mx-auto transition-all duration-200"
        style={{
          width: '100%',
          maxWidth: '860px',
          zoom: scale,
        }}
      >
        <article className="print-document bg-white border border-slate-200 shadow-[0_12px_40px_-16px_rgba(16,42,86,0.16)] rounded-lg overflow-hidden">
          {/* Executive Letterhead */}
          <div className="bg-[#102A56] text-white px-5 sm:px-12 py-7 sm:py-9 border-b-4 border-[#55A8F5]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#55A8F5] mb-2">
                  Official Curriculum Vitae
                </p>
                <h2 className="font-serif text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                  {PROFILE.name}
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-slate-200">
                  {PROFILE.designation}
                </p>
                <p className="text-xs sm:text-sm text-slate-300">{PROFILE.institution}</p>
              </div>
              <div className="text-xs sm:text-right text-slate-200 space-y-1">
                {PROFILE.email && <p>{PROFILE.email}</p>}
                <p>{PROFILE.location}</p>
                <p>Academic Tenure: {PROFILE.experienceYears}</p>
              </div>
            </div>
          </div>

          <div className="px-5 sm:px-12 py-7 sm:py-9 space-y-8 sm:space-y-9 text-[#202B3C]">
            {/* Demonstration Profile Note */}
            <p className="text-xs italic text-[#718096] border-b border-slate-200 pb-4">
              {PROFILE.demoNotice}
            </p>

            {/* 1. Professional Summary */}
            <section>
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#1746A2] border-b border-slate-200 pb-2 mb-3.5">
                01. Professional Summary
              </h3>
              <div className="space-y-3 text-sm leading-relaxed text-[#202B3C]">
                {ABOUT_CONTENT.introduction.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* 2. Educational Qualifications */}
            <section>
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#1746A2] border-b border-slate-200 pb-2 mb-4">
                02. Educational Qualifications
              </h3>
              <div className="space-y-4">
                {ACADEMIC_JOURNEY.map((edu) => (
                  <div key={edu.id} className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                    <div>
                      <p className="text-sm font-semibold text-[#102A56]">{edu.degree}</p>
                      <p className="text-xs text-[#4A5568]">
                        {edu.university}, {edu.location} · Specialization: {edu.specialization}
                      </p>
                      <p className="text-xs italic text-[#718096] mt-0.5">
                        Dissertation: {edu.dissertationTitle}
                      </p>
                    </div>
                    <span className="text-xs font-mono font-medium text-[#1746A2] tabular-nums shrink-0">
                      {edu.year}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Professional Experience */}
            <section>
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#1746A2] border-b border-slate-200 pb-2 mb-4">
                03. Academic & Executive Experience
              </h3>
              <div className="space-y-5">
                {EXPERIENCE_ROLES.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <p className="text-sm font-semibold text-[#102A56]">{exp.role}</p>
                      <span className="text-xs font-mono font-medium text-[#1746A2] tabular-nums shrink-0">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs text-[#718096] mb-1.5">
                      {exp.organization} · {exp.location}
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#202B3C] leading-relaxed mb-1.5">
                      {exp.summary}
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-[#4A5568]">
                      {exp.keyInitiatives.slice(0, 2).map((initiative, idx) => (
                        <li key={idx}>{initiative}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Research Interests */}
            <section>
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#1746A2] border-b border-slate-200 pb-2 mb-3">
                04. Research Interests
              </h3>
              <p className="text-sm text-[#202B3C] leading-relaxed">
                {RESEARCH_AREAS.join('  ·  ')}
              </p>
            </section>

            {/* 5. Selected Publications */}
            <section>
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#1746A2] border-b border-slate-200 pb-2 mb-4">
                05. Selected Publications (Illustrative)
              </h3>
              <ol className="space-y-3 text-xs sm:text-[13px]">
                {RESEARCH_PAPERS.slice(0, 6).map((pub, index) => (
                  <li key={pub.id} className="leading-relaxed">
                    <span className="font-mono text-[#1746A2] mr-2 tabular-nums">
                      [{index + 1}]
                    </span>
                    <span className="font-semibold text-[#102A56]">{pub.title}</span>.{' '}
                    <span className="text-[#4A5568]">
                      {pub.authors}, <em>{pub.journal}</em> ({pub.year}). DOI:{' '}
                      <span className="font-mono text-[11px]">{pub.doi}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            {/* 6. Projects & Sponsored Labs */}
            <section>
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#1746A2] border-b border-slate-200 pb-2 mb-4">
                06. Key Engineering Projects & Academic Initiatives
              </h3>
              <div className="space-y-3">
                {ENGINEERING_PROJECTS.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <p className="text-sm font-semibold text-[#102A56]">{proj.title}</p>
                      <span className="text-xs font-mono text-[#718096] tabular-nums shrink-0">
                        {proj.year}
                      </span>
                    </div>
                    <p className="text-xs text-[#4A5568] leading-relaxed">
                      {proj.category} · {proj.shortDescription}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 7. Awards & Memberships */}
            <section>
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#1746A2] border-b border-slate-200 pb-2 mb-4">
                07. Awards, Recognitions & Memberships
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ACHIEVEMENTS.slice(0, 6).map((ach) => (
                  <div key={ach.id} className="border border-slate-200/80 rounded-md p-3 bg-[#F3F7FD]/40">
                    <p className="text-xs font-semibold text-[#102A56]">{ach.title}</p>
                    <p className="text-[11px] text-[#718096] mt-0.5">
                      {ach.conferringBody} · {ach.year}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 8. Skills & Contact */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div>
                <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#1746A2] border-b border-slate-200 pb-2 mb-3">
                  08. Leadership & Technical Competencies
                </h3>
                <p className="text-xs font-semibold text-[#102A56] mb-1">
                  Institutional Leadership
                </p>
                <p className="text-xs text-[#4A5568] leading-relaxed mb-3">
                  {CV_SKILLS.leadership.join(' · ')}
                </p>
                <p className="text-xs font-semibold text-[#102A56] mb-1">
                  Engineering & Research
                </p>
                <p className="text-xs text-[#4A5568] leading-relaxed">
                  {CV_SKILLS.technical.join(' · ')}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#1746A2] border-b border-slate-200 pb-2 mb-3">
                  09. Official Contact Information
                </h3>
                <dl className="space-y-1.5 text-xs text-[#4A5568]">
                  <div>
                    <dt className="font-semibold text-[#102A56] inline">Office: </dt>
                    <dd className="inline">{PROFILE.officeAddress}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#102A56] inline">Email: </dt>
                    <dd className="inline">
                      {PROFILE.email || 'Not configured (Sample Template)'}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#102A56] inline">LinkedIn: </dt>
                    <dd className="inline">
                      {PROFILE.linkedin || 'Not configured (Sample Template)'}
                    </dd>
                  </div>
                </dl>
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
