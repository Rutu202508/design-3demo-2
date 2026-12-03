import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award } from 'lucide-react';
import {
  ACHIEVEMENT_CATEGORIES,
  ACHIEVEMENTS,
  AchievementCategory,
} from '../data/profileData';
import { PageHeader } from '../components/PageHeader';
import {
  EASE_OUT_EXPO,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

export function AchievementsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const shouldReduceMotion = useReducedMotion();

  const rawCategory = searchParams.get('category');
  const selectedCategory: 'All' | AchievementCategory =
    rawCategory && ACHIEVEMENT_CATEGORIES.includes(rawCategory as AchievementCategory)
      ? (rawCategory as AchievementCategory)
      : 'All';

  const handleSelectCategory = (category: 'All' | AchievementCategory) => {
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: ACHIEVEMENTS.length };
    for (const cat of ACHIEVEMENT_CATEGORIES) {
      counts[cat] = ACHIEVEMENTS.filter((item) => item.category === cat).length;
    }
    return counts;
  }, []);

  const filtered = useMemo(
    () =>
      selectedCategory === 'All'
        ? ACHIEVEMENTS
        : ACHIEVEMENTS.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <div>
      <PageHeader
        kicker="Honors, Fellowships & Citations"
        title="Awards & Achievements"
        subtitle="Illustrative recognitions across academic excellence, engineering research, institutional leadership, and professional society fellowships."
      />

      <section className="py-12 lg:py-20 bg-white dark:bg-[#0B1426]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Responsive Category Filter Sidebar (Desktop) / Horizontal Scroll Bar (Mobile) */}
            <aside
              aria-label="Achievement Categories"
              className="lg:col-span-3 lg:sticky lg:top-24"
            >
              <p className="hidden lg:block text-xs font-semibold uppercase tracking-[0.14em] text-[#1746A2] dark:text-[#55A8F5] mb-3">
                Filter Recognitions
              </p>

              {/* Mobile Horizontal Scrollable Filter Strip */}
              <div className="flex lg:hidden items-center gap-2 overflow-x-auto pb-3 border-b border-slate-200 dark:border-slate-800 -mx-1 px-1">
                <button
                  type="button"
                  onClick={() => handleSelectCategory('All')}
                  aria-pressed={selectedCategory === 'All'}
                  className={`px-3.5 py-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedCategory === 'All'
                      ? 'bg-[#1746A2] text-white'
                      : 'bg-slate-100 dark:bg-[#13223D] text-[#202B3C] dark:text-slate-200 hover:bg-[#F3F7FD] dark:hover:bg-slate-800'
                  }`}
                >
                  All Recognitions ({categoryCounts.All})
                </button>
                {ACHIEVEMENT_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleSelectCategory(category)}
                      aria-pressed={active}
                      className={`px-3.5 py-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#1746A2] text-white'
                          : 'bg-slate-100 dark:bg-[#13223D] text-[#202B3C] dark:text-slate-200 hover:bg-[#F3F7FD] dark:hover:bg-slate-800'
                      }`}
                    >
                      {category} ({categoryCounts[category]})
                    </button>
                  );
                })}
              </div>

              {/* Desktop Sidebar Navigation */}
              <div className="hidden lg:flex flex-col gap-1.5 bg-[#F3F7FD]/70 dark:bg-[#101C33] border border-slate-200/90 dark:border-slate-800 rounded-xl p-3">
                <button
                  type="button"
                  onClick={() => handleSelectCategory('All')}
                  aria-pressed={selectedCategory === 'All'}
                  className={`relative flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg text-xs font-semibold text-left transition-colors cursor-pointer ${
                    selectedCategory === 'All'
                      ? 'text-white'
                      : 'text-[#202B3C] dark:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-800/70 hover:text-[#1746A2] dark:hover:text-[#55A8F5]'
                  }`}
                >
                  {selectedCategory === 'All' && (
                    <motion.span
                      layoutId="achievements-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#1746A2] z-0"
                    />
                  )}
                  <span className="relative z-10">All Recognitions</span>
                  <span
                    className={`relative z-10 font-mono text-[11px] tabular-nums ${
                      selectedCategory === 'All'
                        ? 'text-slate-100'
                        : 'text-[#718096] dark:text-slate-400'
                    }`}
                  >
                    {categoryCounts.All}
                  </span>
                </button>

                {ACHIEVEMENT_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleSelectCategory(category)}
                      aria-pressed={active}
                      className={`relative flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg text-xs font-semibold text-left transition-colors cursor-pointer ${
                        active
                          ? 'text-white'
                          : 'text-[#202B3C] dark:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-800/70 hover:text-[#1746A2] dark:hover:text-[#55A8F5]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="achievements-active-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-lg bg-[#1746A2] z-0"
                        />
                      )}
                      <span className="relative z-10 leading-snug">{category}</span>
                      <span
                        className={`relative z-10 font-mono text-[11px] tabular-nums shrink-0 ${
                          active
                            ? 'text-slate-100'
                            : 'text-[#718096] dark:text-slate-400'
                        }`}
                      >
                        {categoryCounts[category]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Recognition Cards Grid */}
            <div className="lg:col-span-9">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
                <p className="text-sm font-semibold text-[#102A56] dark:text-white">
                  {selectedCategory === 'All' ? 'All Recognitions' : selectedCategory}
                </p>
                <p className="text-xs text-[#718096] dark:text-slate-400 tabular-nums">
                  Showing {filtered.length} of {ACHIEVEMENTS.length} honors
                </p>
              </div>

              {filtered.length === 0 ? (
                <div className="text-center py-16 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F3F7FD]/50 dark:bg-[#101C33]">
                  <Award className="w-8 h-8 text-[#718096] dark:text-slate-400 mx-auto mb-3" />
                  <p className="text-base font-semibold text-[#102A56] dark:text-white">
                    No recognitions in this category
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelectCategory('All')}
                    className="mt-4 px-4 py-2 text-xs font-semibold bg-[#1746A2] text-white rounded-md hover:bg-[#102A56] transition-colors cursor-pointer"
                  >
                    Show All Recognitions
                  </button>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedCategory}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  >
                    <StaggerContainer
                      triggerOnMount
                      staggerDelay={0.05}
                      className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                      {filtered.map((item) => (
                        <StaggerItem key={item.id} className="h-full">
                          <motion.article
                            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                            transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                            className="h-full flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#13223D] p-6 sm:p-7 hover:border-[#1746A2]/50 dark:hover:border-[#55A8F5]/50 hover:shadow-[0_12px_30px_-14px_rgba(23,70,162,0.22)] transition-colors"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-3 mb-4">
                                <div className="w-10 h-10 rounded-lg bg-[#F3F7FD] dark:bg-[#0B1426] border border-[#1746A2]/15 dark:border-slate-700 flex items-center justify-center text-[#1746A2] dark:text-[#55A8F5]">
                                  <Award className="w-5 h-5" />
                                </div>
                                <span className="font-mono text-xs font-semibold text-[#1746A2] dark:text-[#55A8F5] tabular-nums">
                                  {item.year}
                                </span>
                              </div>

                              <p className="text-xs font-medium text-[#718096] dark:text-slate-400 mb-1.5">
                                {item.category}
                              </p>
                              <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#102A56] dark:text-white leading-snug">
                                {item.title}
                              </h2>
                              <p className="mt-3 text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
                                {item.description}
                              </p>
                            </div>

                            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-[#718096] dark:text-slate-400">
                              <p className="font-semibold text-[#202B3C] dark:text-slate-200">
                                {item.conferringBody}
                              </p>
                              <p className="mt-0.5">{item.location}</p>
                            </div>
                          </motion.article>
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
