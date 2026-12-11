import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, X } from "lucide-react";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#06080d]/85 p-2 backdrop-blur-md md:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key="resume-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="flex h-[92vh] w-full max-w-[920px] flex-col overflow-hidden rounded-[10px] border border-white/15 bg-[#111622] shadow-[0_28px_80px_rgba(0,0,0,0.68)] md:h-[88vh]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
              <div className="flex items-center gap-3.5">
                <span
                  id="resume-modal-title"
                  className="font-mono text-[0.78rem] font-medium tracking-[0.12em] text-[#60a5fa]"
                >
                  RESUME
                </span>
                <span className="font-mono text-[0.74rem] text-[#6f7d90]">
                  Kelvin_Quach_Resume.pdf
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <motion.a
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  href="./assets/Kelvin_Quach_Resume.pdf"
                  download="Kelvin_Quach_Resume.pdf"
                  className="grad-primary-bg inline-flex items-center gap-1.5 rounded-[4px] px-3.5 py-2 font-mono text-[0.74rem] font-medium tracking-[0.08em] text-white shadow-[0_4px_18px_rgba(99,102,241,0.25)] transition-shadow"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </motion.a>
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-white/15 bg-transparent text-[#9aa7b8] transition-colors hover:border-[#c084fc] hover:bg-[#8b5cf6]/12 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            <div className="min-h-0 flex-1 bg-[#1a202c]">
              <object
                data="./assets/Kelvin_Quach_Resume.pdf#view=FitH"
                type="application/pdf"
                aria-label="Kelvin Quach Resume PDF"
                className="h-full w-full border-0"
              >
                <iframe
                  src="./assets/Kelvin_Quach_Resume.pdf#view=FitH"
                  title="Kelvin Quach Resume PDF"
                  className="h-full w-full border-0"
                >
                  <p className="p-8 text-center text-[#9aa7b8]">
                    Unable to display PDF inline in this browser.{" "}
                    <a
                      href="./assets/Kelvin_Quach_Resume.pdf"
                      download="Kelvin_Quach_Resume.pdf"
                      className="text-[#60a5fa] underline"
                    >
                      Download Kelvin_Quach_Resume.pdf
                    </a>
                  </p>
                </iframe>
              </object>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
