import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Search, X, Copy, Check, BookOpen } from 'lucide-react';
import {
  RESEARCH_AREAS,
  RESEARCH_PAPERS,
  ResearchCategory,
  ResearchPaper,
} from '../data/profileData';
import { PageHeader } from '../components/PageHeader';
import {
  EASE_OUT_EXPO,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

export function ResearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ResearchCategory>('All');
  const [activePaper, setActivePaper] = useState<ResearchPaper | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredPapers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RESEARCH_PAPERS.filter((paper) => {
      const matchesCategory =
        selectedCategory === 'All' || paper.category === selectedCategory;
      const matchesQuery =
        !q ||
        paper.title.toLowerCase().includes(q) ||
        paper.abstract.toLowerCase().includes(q) ||
        paper.authors.toLowerCase().includes(q) ||
        paper.journal.toLowerCase().includes(q) ||
        String(paper.year).includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    if (!activePaper) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePaper(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePaper]);

  useEffect(() => {
    if (!copiedId) return;
    const timer = window.setTimeout(() => setCopiedId(null), 2200);
    return () => window.clearTimeout(timer);
  }, [copiedId]);

  const handleCopyCitation = (paper: ResearchPaper) => {
    const citation = `${paper.authors} (${paper.year}). "${paper.title}." ${paper.journal}. DOI: ${paper.doi}`;
    navigator.clipboard?.writeText(citation).catch(() => {});
    setCopiedId(paper.id);
  };

  return (
    <div>
      <PageHeader
        kicker="Scholarly Output & Technical Library"
        title="Research & Publications"
        subtitle="Peer-reviewed investigations across robotics, AI-enabled manufacturing, Industrial IoT, smart factories, and sustainable engineering."
      />

      <section className="py-14 lg:py-20 bg-white dark:bg-[#0B1426]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Illustrative Label */}
          <Reveal className="mb-8 p-4 rounded-lg bg-[#F3F7FD] dark:bg-[#101C33] border border-slate-200/80 dark:border-slate-800 text-xs text-[#4A5568] dark:text-slate-300">
            Illustrative Demonstration Library: Sample publication titles, journals, DOIs, and citation figures represent fictional demonstration records for portfolio evaluation.
          </Reveal>

          {/* Search & Category Controls */}
          <div className="space-y-5 mb-10 pb-8 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-xl">
                <Search className="w-4 h-4 text-[#718096] dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, author, keyword, or year..."
                  aria-label="Search research publications"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-[#13223D] border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1746A2] focus:border-[#1746A2] text-[#202B3C] dark:text-slate-100 placeholder:text-slate-400"
                />
              </div>
              <p className="text-xs font-medium text-[#718096] dark:text-slate-400 tabular-nums">
                Showing {filteredPapers.length} of {RESEARCH_PAPERS.length} publications
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === 'All'
                    ? 'bg-[#1746A2] text-white'
                    : 'bg-slate-100 dark:bg-[#13223D] text-[#202B3C] dark:text-slate-200 hover:bg-[#F3F7FD] dark:hover:bg-slate-800 hover:text-[#1746A2] dark:hover:text-[#55A8F5]'
                }`}
              >
                All Research Areas
              </button>
              {RESEARCH_AREAS.map((area) => {
                const active = selectedCategory === area;
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setSelectedCategory(area)}
                    className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#1746A2] text-white'
                        : 'bg-slate-100 dark:bg-[#13223D] text-[#202B3C] dark:text-slate-200 hover:bg-[#F3F7FD] dark:hover:bg-slate-800 hover:text-[#1746A2] dark:hover:text-[#55A8F5]'
                    }`}
                  >
                    {area}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results Grid */}
          {filteredPapers.length === 0 ? (
            <div className="text-center py-16 border border-slate-200 dark:border-slate-800 rounded-xl bg-[#F3F7FD]/40 dark:bg-[#101C33]">
              <BookOpen className="w-8 h-8 text-[#718096] dark:text-slate-400 mx-auto mb-3" />
              <p className="text-base font-semibold text-[#102A56] dark:text-white">
                No matching publications found
              </p>
              <p className="text-xs text-[#718096] dark:text-slate-400 mt-1">
                Try clearing your search query or selecting another research domain.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold bg-[#1746A2] text-white rounded-md cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedCategory}-${searchQuery}`}
                initial={shouldReduceMotion ? undefined : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <StaggerContainer
                  triggerOnMount
                  staggerDelay={0.04}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {filteredPapers.map((paper) => (
                    <StaggerItem key={paper.id} className="h-full">
                      <motion.article
                        whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                        transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                        className="h-full flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#13223D] p-6 sm:p-7 hover:border-[#1746A2]/45 dark:hover:border-[#55A8F5]/45 transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-[#718096] dark:text-slate-400 mb-2.5">
                            <span className="font-medium text-[#1746A2] dark:text-[#55A8F5]">
                              {paper.category}
                            </span>
                            <span className="font-mono tabular-nums font-semibold text-[#102A56] dark:text-white">
                              {paper.year}
                            </span>
                          </div>
                          <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#102A56] dark:text-white leading-snug">
                            {paper.title}
                          </h2>
                          <p className="mt-2 text-xs text-[#718096] dark:text-slate-400">
                            {paper.authors} · <span className="italic">{paper.journal}</span>
                          </p>
                          <p className="mt-3 text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed line-clamp-3">
                            {paper.abstract}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
                          <span className="text-xs font-mono text-[#718096] dark:text-slate-400 tabular-nums">
                            Citations: {paper.citations} · DOI: {paper.doi}
                          </span>
                          <button
                            type="button"
                            onClick={() => setActivePaper(paper)}
                            className="px-3.5 py-2 text-xs font-semibold text-[#1746A2] dark:text-[#55A8F5] hover:text-white dark:hover:text-[#0B1426] hover:bg-[#1746A2] dark:hover:bg-[#55A8F5] border border-[#1746A2]/30 dark:border-[#55A8F5]/40 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          >
                            View Details
                          </button>
                        </div>
                      </motion.article>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>

      {/* Publication Detail Modal */}
      <AnimatePresence>
        {activePaper && (
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#102A56]/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActivePaper(null)}
          >
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-paper-title"
              className="bg-white dark:bg-[#13223D] rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <p className="text-xs font-semibold text-[#1746A2] dark:text-[#55A8F5]">
                    {activePaper.category} · {activePaper.year}
                  </p>
                  <h3
                    id="modal-paper-title"
                    className="font-serif text-xl sm:text-2xl font-semibold text-[#102A56] dark:text-white mt-1 leading-snug"
                  >
                    {activePaper.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePaper(null)}
                  aria-label="Close publication details"
                  className="w-9 h-9 rounded-md flex items-center justify-center text-[#718096] dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#102A56] dark:hover:text-white cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 space-y-5 text-sm">
                <div className="text-xs text-[#4A5568] dark:text-slate-300 space-y-1">
                  <p>
                    <strong className="text-[#102A56] dark:text-white">Authors:</strong> {activePaper.authors}
                  </p>
                  <p>
                    <strong className="text-[#102A56] dark:text-white">Publication:</strong>{' '}
                    <span className="italic">{activePaper.journal}</span>
                  </p>
                  <p className="font-mono tabular-nums">
                    <strong className="font-sans text-[#102A56] dark:text-white">DOI:</strong> {activePaper.doi} ·{' '}
                    <strong className="font-sans text-[#102A56] dark:text-white">Citations:</strong>{' '}
                    {activePaper.citations}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1746A2] dark:text-[#55A8F5] mb-1.5">
                    Abstract
                  </h4>
                  <p className="text-[#202B3C] dark:text-slate-200 leading-relaxed">{activePaper.abstract}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1746A2] dark:text-[#55A8F5] mb-1.5">
                    Methodology
                  </h4>
                  <p className="text-[#4A5568] dark:text-slate-300 leading-relaxed">{activePaper.methodology}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1746A2] dark:text-[#55A8F5] mb-2">
                    Key Research Findings
                  </h4>
                  <ul className="list-disc pl-5 space-y-1.5 text-[#202B3C] dark:text-slate-200">
                    {activePaper.keyFindings.map((finding, idx) => (
                      <li key={idx}>{finding}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => handleCopyCitation(activePaper)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#F3F7FD] dark:bg-[#0B1426] hover:bg-slate-200/70 dark:hover:bg-slate-800 text-[#102A56] dark:text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                >
                  {copiedId === activePaper.id ? (
                    <>
                      <Check className="w-4 h-4 text-[#1746A2] dark:text-[#55A8F5]" />
                      <span>Citation Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#1746A2] dark:text-[#55A8F5]" />
                      <span>Copy Citation</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setActivePaper(null)}
                  className="px-4 py-2 bg-[#1746A2] text-white text-xs font-semibold rounded-md hover:bg-[#102A56] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
