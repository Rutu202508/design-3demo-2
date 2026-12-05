import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, Printer, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { EASE_OUT_EXPO } from './MotionPrimitives';
import { CvDocumentPreview } from './CvDocumentPreview';
import { downloadOfficialCvPdf } from '../utils/pdfGenerator';

interface CvPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  zoom?: number;
  onZoomChange?: (nextZoom: number) => void;
}

export function CvPreviewModal({
  isOpen,
  onClose,
  zoom: controlledZoom,
  onZoomChange,
}: CvPreviewModalProps) {
  const [internalZoom, setInternalZoom] = useState(100);
  const shouldReduceMotion = useReducedMotion();

  const zoom = controlledZoom ?? internalZoom;
  const setZoom = (updater: number | ((prev: number) => number)) => {
    const next = typeof updater === 'function' ? updater(zoom) : updater;
    if (onZoomChange) {
      onZoomChange(next);
    } else {
      setInternalZoom(next);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    document.body.classList.add('cv-modal-open');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('cv-modal-open');
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          role="dialog"
          aria-modal="true"
          aria-label={`Official CV Preview - ${PROFILE.name}`}
          className="cv-preview-portal fixed inset-0 z-50 bg-[#102A56]/85 backdrop-blur-sm flex flex-col"
        >
          {/* Viewer Toolbar */}
          <div className="no-print bg-[#102A56] text-white border-b border-white/15 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center justify-between w-full sm:w-auto gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">
                  Official CV Preview · {PROFILE.name}
                </p>
                <p className="text-[11px] text-slate-300 hidden sm:block">
                  Read complete curriculum vitae online or download the formatted PDF
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV preview"
                className="sm:hidden p-2 rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between sm:justify-end w-full sm:w-auto gap-2 sm:gap-3">
              <div className="flex items-center bg-white/10 rounded-md px-1.5 py-1">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(70, z - 10))}
                  aria-label="Zoom out in viewer"
                  className="p-1.5 hover:bg-white/15 rounded cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono tabular-nums px-2 min-w-[3.25rem] text-center">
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
                <button
                  type="button"
                  onClick={() => setZoom(100)}
                  aria-label="Reset zoom in viewer"
                  className="p-1.5 hover:bg-white/15 rounded cursor-pointer text-slate-300 hover:text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>

                <button
                  type="button"
                  onClick={downloadOfficialCvPdf}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#55A8F5] hover:bg-white text-[#102A56] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CV</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="hidden sm:inline-flex p-2 rounded-md hover:bg-white/15 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Scrollable Document Canvas */}
          <div
            onClick={onClose}
            className="cv-preview-portal-scroll flex-1 overflow-y-auto p-3 sm:p-8"
          >
            <div onClick={(e) => e.stopPropagation()} className="max-w-5xl mx-auto">
              <CvDocumentPreview zoom={zoom} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
