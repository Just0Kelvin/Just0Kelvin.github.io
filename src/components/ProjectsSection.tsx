import { motion } from "motion/react";
import type { Project } from "../types/portfolio";
import { ProjectCard } from "./ProjectCard";

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (index: number, initialImageSrc?: string) => void;
}

export function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  const hasFeaturedLead = projects.length % 2 === 1;

  return (
    <section
      className="relative border-b border-white/[0.08] py-12 md:py-14"
      id="work"
      aria-labelledby="work-heading"
    >
      <div className="mx-auto w-[min(100%-3rem,1100px)]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="group mb-7 flex flex-wrap items-baseline justify-between gap-4"
        >
          <div className="inline-flex flex-col gap-2">
            <h2
              id="work-heading"
              className="m-0 font-mono text-[0.82rem] font-medium tracking-[0.16em] text-[#f1f5f9]"
            >
              PROJECTS
            </h2>
            <span
              className="grad-primary-bg block h-[2px] w-11 rounded-[2px] transition-all duration-300 group-hover:w-[72px]"
              aria-hidden="true"
            />
          </div>

          <p className="m-0 text-[0.83rem] text-[#6f7d90]">
            Select any project to inspect overview, specs, CAD, and photos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2" role="list">
          {projects.map((project, idx) => {
            const isFeatured = hasFeaturedLead && idx === 0;
            return (
              <div
                key={project.id}
                role="listitem"
                className={`flex ${isFeatured ? "md:col-span-2" : ""}`}
              >
                <ProjectCard
                  project={project}
                  index={idx}
                  featured={isFeatured}
                  onSelect={() => onSelectProject(idx)}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
