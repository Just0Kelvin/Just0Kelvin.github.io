import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
  onBrandClick: () => void;
}

const NAV_ITEMS = [
  { id: "work", label: "PROJECTS" },
  { id: "skills", label: "SKILLS" },
  { id: "experience", label: "EXPERIENCE" },
];

export function Navbar({ activeSection, onOpenResume, onBrandClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0b0e14]/85 backdrop-blur-md">
      <div className="mx-auto flex w-[min(100%-3rem,1100px)] items-center justify-between py-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onBrandClick();
          }}
          aria-label="Kelvin Quach Home"
          className="font-mono text-[0.95rem] font-medium tracking-[0.14em] text-[#f1f5f9] transition-colors hover:text-[#60a5fa]"
        >
          KELVIN QUACH
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative font-mono text-[0.75rem] tracking-[0.12em] transition-colors ${
                  isActive ? "text-[#f1f5f9]" : "text-[#9aa7b8] hover:text-[#f1f5f9]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    className="grad-primary-bg absolute -bottom-1.5 left-0 right-0 h-[1.5px] rounded-full"
                  />
                )}
              </a>
            );
          })}

          <button
            type="button"
            onClick={onOpenResume}
            aria-haspopup="dialog"
            className="cursor-pointer font-mono text-[0.75rem] font-medium tracking-[0.12em] text-[#60a5fa] transition-colors hover:text-white"
          >
            RESUME
          </button>

          <a
            href="#contact"
            className={`relative font-mono text-[0.75rem] tracking-[0.12em] transition-colors ${
              activeSection === "contact" ? "text-[#f1f5f9]" : "text-[#9aa7b8] hover:text-[#f1f5f9]"
            }`}
          >
            CONTACT
            {activeSection === "contact" && (
              <motion.span
                layoutId="active-nav-underline"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                aria-hidden="true"
                className="grad-primary-bg absolute -bottom-1.5 left-0 right-0 h-[1.5px] rounded-full"
              />
            )}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          className="flex h-9 w-9 cursor-pointer flex-col justify-center gap-[5px] rounded border border-white/[0.08] px-2 md:hidden"
        >
          <span className="block h-[1.5px] w-full bg-[#f1f5f9]" />
          <span className="block h-[1.5px] w-full bg-[#f1f5f9]" />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#111622] md:hidden"
          >
            <div className="flex flex-col gap-3.5 px-6 pb-5 pt-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  className="font-mono text-[0.85rem] tracking-[0.12em] text-[#9aa7b8] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="cursor-pointer text-left font-mono text-[0.85rem] tracking-[0.12em] text-[#60a5fa]"
              >
                RESUME
              </button>
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="font-mono text-[0.85rem] tracking-[0.12em] text-[#9aa7b8] hover:text-white"
              >
                CONTACT
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
