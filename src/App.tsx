import { useCallback, useEffect, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import { PROJECTS } from "./data/projects";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { ContactSection } from "./components/ContactSection";
import { ProjectModal } from "./components/ProjectModal";
import { ResumeModal } from "./components/ResumeModal";

export function App() {
  const [activeProjectIndex, setActiveProjectIndex] = useState<number | null>(null);
  const [initialLightboxSrc, setInitialLightboxSrc] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const anyModalOpen = activeProjectIndex !== null || resumeOpen;
    document.body.classList.toggle("modal-open", anyModalOpen);
    return () => document.body.classList.remove("modal-open");
  }, [activeProjectIndex, resumeOpen]);

  useEffect(() => {
    const sectionIds = ["work", "skills", "experience", "contact"];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    return () => sectionObserver.disconnect();
  }, []);

  const handleStepProject = useCallback((delta: number) => {
    setActiveProjectIndex((prev) => {
      if (prev === null || PROJECTS.length === 0) return prev;
      return (prev + delta + PROJECTS.length) % PROJECTS.length;
    });
  }, []);

  const handleBrandClick = useCallback(() => {
    setActiveProjectIndex(null);
    setResumeOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="grad-primary-bg pointer-events-none fixed top-0 left-0 z-[120] h-[2px] w-full origin-left"
      />

      <a
        href="#work"
        className="fixed top-0 left-[-9999px] z-[200] bg-[#3b82f6] px-4 py-2.5 text-sm font-semibold text-white focus:top-4 focus:left-4"
      >
        Skip to selected work
      </a>

      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
        onBrandClick={handleBrandClick}
      />

      <main className="relative z-[1]">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <ProjectsSection
          projects={PROJECTS}
          onSelectProject={(idx, imageSrc) => {
            setInitialLightboxSrc(imageSrc ?? null);
            setActiveProjectIndex(idx);
          }}
        />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <footer className="relative z-[1] border-t border-white/[0.08] py-7">
        <div className="mx-auto flex w-[min(100%-3rem,1100px)] flex-wrap justify-between gap-4 font-mono text-[0.74rem] text-[#6f7d90]">
          <span>© {new Date().getFullYear()} Kelvin Quach</span>
          <span>B.S. Mechanical Engineering · UC Santa Barbara</span>
        </div>
      </footer>

      <ProjectModal
        projects={PROJECTS}
        activeIndex={activeProjectIndex}
        initialImageSrc={initialLightboxSrc}
        onClose={() => {
          setActiveProjectIndex(null);
          setInitialLightboxSrc(null);
        }}
        onStepProject={(delta) => {
          setInitialLightboxSrc(null);
          handleStepProject(delta);
        }}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </MotionConfig>
  );
}

export default App;
