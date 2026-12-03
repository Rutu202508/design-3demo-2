import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Download,
  Eye,
  Printer,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { PageHeader } from '../components/PageHeader';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';
import { CvDocumentPreview } from '../components/CvDocumentPreview';
import { downloadOfficialCvPdf } from '../utils/pdfGenerator';

export function CvPage() {
  const [viewerOpen, setViewerOpen] = useState(false);
  const [zoom, setZoom] = useState(100);
  const shouldReduceMotion = useReducedMotion();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      <div className="no-print">
        <PageHeader
          kicker="Executive Academic Dossier"
          title="Official Curriculum Vitae"
          subtitle={`Complete academic record, executive appointments, research publications, and institutional initiatives of ${PROFILE.name}.`}
          rightSlot={
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setViewerOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white dark:bg-[#13223D] hover:bg-slate-50 dark:hover:bg-slate-800 text-[#102A56] dark:text-white border border-slate-300 dark:border-slate-700 hover:border-[#1746A2] text-sm font-semibold rounded-md shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Eye className="w-4 h-4 text-[#1746A2] dark:text-[#55A8F5]" />
                <span>VIEW OFFICIAL CV</span>
              </button>
              <button
                type="button"
                onClick={downloadOfficialCvPdf}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#1746A2] hover:bg-[#102A56] text-white text-sm font-semibold rounded-md shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD OFFICIAL CV</span>
              </button>
            </div>
          }
        />
      </div>

      {/* Inline Document Toolbar + Full Readable CV */}
      <section className="py-10 lg:py-14 bg-[#F3F7FD]/60 dark:bg-[#0B1426] min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="no-print mb-6 bg-white dark:bg-[#13223D] border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(75, z - 10))}
                aria-label="Zoom out CV"
                className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-[#202B3C] dark:text-slate-200 transition-colors cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono font-semibold text-[#102A56] dark:text-white tabular-nums w-12 text-center">
                {zoom}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(130, z + 10))}
                aria-label="Zoom in CV"
                className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-[#202B3C] dark:text-slate-200 transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(100)}
                aria-label="Reset zoom"
                className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-[#718096] dark:text-slate-400 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setViewerOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#102A56] dark:text-white bg-[#F3F7FD] dark:bg-[#0B1426] hover:bg-slate-200/70 dark:hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-[#1746A2] dark:text-[#55A8F5]" />
                <span>Dedicated Reader</span>
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#102A56] dark:text-white bg-white dark:bg-[#13223D] border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-[#1746A2] dark:text-[#55A8F5]" />
                <span>Print CV</span>
              </button>
              <button
                type="button"
                onClick={downloadOfficialCvPdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1746A2] hover:bg-[#102A56] rounded-md transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>

          <CvDocumentPreview zoom={zoom} />
        </div>
      </section>

      {/* Dedicated Fullscreen CV Document Viewer Modal */}
      <AnimatePresence>
        {viewerOpen && (
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 z-50 bg-[#102A56]/80 backdrop-blur-sm flex flex-col no-print"
          >
            {/* Viewer Toolbar */}
            <div className="bg-[#102A56] text-white border-b border-white/15 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <p className="text-sm font-semibold">
                  Official CV Document Viewer · {PROFILE.name}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <div className="flex items-center bg-white/10 rounded-md px-1.5 py-1">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(70, z - 10))}
                    aria-label="Zoom out in viewer"
                    className="p-1.5 hover:bg-white/15 rounded cursor-pointer"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono tabular-nums px-2">
                    {zoom}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(140, z + 10))}
                    aria-label="Zoom in in viewer"
                    className="p-1.5 hover:bg-white/15 rounded cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>

                <button
                  type="button"
                  onClick={downloadOfficialCvPdf}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#55A8F5] hover:bg-white text-[#102A56] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Official PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => setViewerOpen(false)}
                  aria-label="Close CV viewer"
                  className="p-2 rounded-md hover:bg-white/15 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Document Canvas */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-8">
              <CvDocumentPreview zoom={zoom} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
