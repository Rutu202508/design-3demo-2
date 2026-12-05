import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
} from '../data/profileData';
import { PageHeader } from '../components/PageHeader';
import { EASE_OUT_EXPO, Reveal } from '../components/MotionPrimitives';
import { ResilientImage } from '../components/ResilientImage';

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, handleNext, handlePrev]);

  const activePhoto =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <div>
      <PageHeader
        kicker="Campus & Academic Chronicle"
        title="Photographic Gallery"
        subtitle="Moments from international conferences, robotics workshops, student capstone reviews, and institutional milestones."
      />

      <section className="py-14 lg:py-20 bg-white dark:bg-[#0B1426]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Filter Tabs */}
          <Reveal className="flex flex-wrap items-center gap-2 mb-10 pb-6 border-b border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setLightboxIndex(null);
              }}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === 'All'
                  ? 'bg-[#1746A2] text-white'
                  : 'bg-slate-100 dark:bg-[#13223D] text-[#202B3C] dark:text-slate-200 hover:bg-[#F3F7FD] dark:hover:bg-slate-800 hover:text-[#1746A2] dark:hover:text-[#55A8F5]'
              }`}
            >
              All Moments
            </button>
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1746A2] text-white'
                      : 'bg-slate-100 dark:bg-[#13223D] text-[#202B3C] dark:text-slate-200 hover:bg-[#F3F7FD] dark:hover:bg-slate-800 hover:text-[#1746A2] dark:hover:text-[#55A8F5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </Reveal>

          {/* Responsive Masonry Columns with Smooth Category Switch */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
            >
              {filteredItems.map((item, idx) => (
                <motion.figure
                  key={item.id}
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
                  className="break-inside-avoid group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#13223D] overflow-hidden shadow-sm hover:border-[#1746A2]/45 dark:hover:border-[#55A8F5]/45 transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open ${item.title} in lightbox`}
                    className="relative block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1746A2]"
                  >
                    <div className={`${item.aspectClass} w-full overflow-hidden`}>
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full"
                        imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102A56]/75 via-[#102A56]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                      <span className="text-xs font-medium text-white">
                        Inspect Photograph
                      </span>
                      <span className="w-8 h-8 rounded-md bg-white/90 text-[#102A56] flex items-center justify-center">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </button>

                  <figcaption className="p-5">
                    <p className="text-[11px] font-semibold text-[#1746A2] dark:text-[#55A8F5] mb-1">
                      {item.category} · {item.date}
                    </p>
                    <h2 className="text-base font-semibold text-[#102A56] dark:text-white leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs text-[#718096] dark:text-slate-400 leading-relaxed">
                      {item.caption}
                    </p>
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox Modal with Next / Previous Navigation */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#102A56]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={activePhoto.title}
              className="relative max-w-5xl w-full flex flex-col items-center"
            >
              {/* Top Controls */}
              <div className="w-full flex items-center justify-between text-white mb-4">
                <p className="text-xs font-mono text-slate-200 tabular-nums">
                  {lightboxIndex + 1} / {filteredItems.length} · {activePhoto.category}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="w-10 h-10 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Image Stage */}
              <div className="relative w-full flex items-center justify-center">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photograph"
                  className="hidden sm:flex absolute left-3 z-10 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#102A56] shadow-lg items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.id}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="w-full max-h-[68vh] rounded-xl overflow-hidden bg-black/20 flex items-center justify-center"
                  >
                    <img
                      src={activePhoto.image}
                      alt={activePhoto.title}
                      referrerPolicy="no-referrer"
                      className="max-h-[68vh] w-auto object-contain mx-auto rounded-lg"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photograph"
                  className="hidden sm:flex absolute right-3 z-10 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#102A56] shadow-lg items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Caption Bar & Mobile Prev/Next */}
              <div className="w-full mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-semibold">
                    {activePhoto.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 mt-1">
                    {activePhoto.caption} ({activePhoto.location} · {activePhoto.date})
                  </p>
                </div>
                <div className="flex sm:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="px-4 py-2 rounded-md bg-white/15 text-xs font-semibold text-white cursor-pointer"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-4 py-2 rounded-md bg-white/15 text-xs font-semibold text-white cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
