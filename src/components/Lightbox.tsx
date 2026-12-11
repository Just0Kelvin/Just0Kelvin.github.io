import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
  figLabel: string;
  lightBackdrop?: boolean;
}

interface LightboxProps {
  items: LightboxImage[];
  activeIndex: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onStep }: LightboxProps) {
  const current = activeIndex !== null ? items[activeIndex] ?? null : null;

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[130] flex items-center justify-center bg-[#06080d]/92 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${current.figLabel} image zoom`}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key={`lightbox-panel-${current.figLabel}`}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="relative flex max-h-[92vh] w-full max-w-[1080px] flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0e131e] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#111622] px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[0.75rem] tracking-[0.1em] text-[#c084fc] tabular-nums">
                  {current.figLabel}
                </span>
                <span className="font-mono text-[0.72rem] text-[#6f7d90] tabular-nums">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {items.length > 1 && (
                  <>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => onStep(-1)}
                      aria-label="Previous figure"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-white/15 bg-transparent text-[#9aa7b8] transition-colors hover:border-[#60a5fa] hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => onStep(1)}
                      aria-label="Next figure"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-white/15 bg-transparent text-[#9aa7b8] transition-colors hover:border-[#60a5fa] hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </motion.button>
                  </>
                )}
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={onClose}
                  aria-label="Close zoomed view"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-white/15 bg-transparent text-[#9aa7b8] transition-colors hover:border-[#c084fc] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            <div
              className={`flex min-h-[260px] flex-1 items-center justify-center overflow-auto p-4 ${
                current.lightBackdrop ? "bg-[#eef2f6]" : "bg-[#080b10]"
              }`}
            >
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />
            </div>

            {current.caption && (
              <div className="border-t border-white/[0.08] bg-[#111622] px-5 py-3 text-[0.86rem] leading-relaxed text-[#cbd5e1]">
                {current.caption}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
