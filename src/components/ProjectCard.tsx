import { ArrowUpRight } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import type { Project, ProjectAccent, TagCategory } from "../types/portfolio";

interface ProjectCardProps {
  project: Project;
  index: number;
  featured?: boolean;
  onSelect: () => void;
}

const ACCENT_CLASSES: Record<
  ProjectAccent,
  { hoverBorder: string; numHover: string; glowColor: string; cueText: string }
> = {
  blue: {
    hoverBorder:
      "hover:border-[#60a5fa] focus-visible:border-[#60a5fa] hover:shadow-[0_0_0_1px_#60a5fa,0_14px_32px_-8px_rgba(0,0,0,0.65)]",
    numHover: "group-hover:text-[#60a5fa] group-focus-visible:text-[#60a5fa]",
    glowColor: "rgba(96, 165, 250, 0.14)",
    cueText: "group-hover:text-[#60a5fa]",
  },
  purple: {
    hoverBorder:
      "hover:border-[#c084fc] focus-visible:border-[#c084fc] hover:shadow-[0_0_0_1px_#c084fc,0_14px_32px_-8px_rgba(0,0,0,0.65)]",
    numHover: "group-hover:text-[#c084fc] group-focus-visible:text-[#c084fc]",
    glowColor: "rgba(192, 132, 252, 0.14)",
    cueText: "group-hover:text-[#c084fc]",
  },
  cyan: {
    hoverBorder:
      "hover:border-[#2dd4bf] focus-visible:border-[#2dd4bf] hover:shadow-[0_0_0_1px_#2dd4bf,0_14px_32px_-8px_rgba(0,0,0,0.65)]",
    numHover: "group-hover:text-[#2dd4bf] group-focus-visible:text-[#2dd4bf]",
    glowColor: "rgba(45, 212, 191, 0.14)",
    cueText: "group-hover:text-[#2dd4bf]",
  },
  amber: {
    hoverBorder:
      "hover:border-[#fbbf24] focus-visible:border-[#fbbf24] hover:shadow-[0_0_0_1px_#fbbf24,0_14px_32px_-8px_rgba(0,0,0,0.65)]",
    numHover: "group-hover:text-[#fbbf24] group-focus-visible:text-[#fbbf24]",
    glowColor: "rgba(251, 191, 36, 0.14)",
    cueText: "group-hover:text-[#fbbf24]",
  },
};

const TAG_CATEGORY_CLASSES: Record<TagCategory, string> = {
  aero: "text-[#7cb7ff] bg-[#3b82f6]/12 border-[#3b82f6]/30",
  robotics: "text-[#d09eff] bg-[#a855f7]/12 border-[#a855f7]/30",
  controls: "text-[#5eead4] bg-[#14b8a6]/12 border-[#14b8a6]/30",
  fabrication: "text-[#fcd34d] bg-[#f59e0b]/12 border-[#f59e0b]/30",
};

export function ProjectCard({
  project,
  index,
  featured = false,
  onSelect,
}: ProjectCardProps) {
  const accentStyle = ACCENT_CLASSES[project.accent] ?? ACCENT_CLASSES.blue;
  const thumbScale = project.thumbnailScale ?? 1;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${accentStyle.glowColor}, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      aria-label={`Inspect project ${project.number}: ${project.title}`}
      className={`group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-[10px] border border-white/[0.08] bg-[#131826] p-0 text-left text-inherit transition-colors duration-200 hover:bg-[#171e2f] focus-visible:outline-none ${accentStyle.hoverBorder} ${
        featured ? "md:grid md:grid-cols-[1.15fr_0.85fr] md:items-stretch" : ""
      }`}
    >
      {/* Pointer-tracking spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div
        className={`relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] ${
          featured ? "md:h-full md:border-r md:border-b-0" : ""
        } ${
          project.thumbnailLight
            ? "bg-white p-3.5"
            : project.thumbnailContain
              ? "bg-[#090c11]"
              : "bg-[#111622]"
        }`}
      >
        <img
          src={project.thumbnail}
          alt={project.thumbnailAlt || project.title}
          loading="lazy"
          decoding="async"
          style={
            {
              "--thumb-scale": thumbScale,
              transform: `scale(${thumbScale})`,
            } as React.CSSProperties
          }
          className={`h-full w-full transition-transform duration-300 ease-out group-hover:[transform:scale(calc(var(--thumb-scale)*1.035))] ${
            project.thumbnailLight || project.thumbnailContain ? "object-contain" : "object-cover"
          }`}
        />

        {project.status && (
          <span className="pointer-events-none absolute top-2.5 right-2.5 z-[2] inline-flex items-center gap-1.5 rounded-full border border-[#34d399]/45 bg-[#0b0e14]/80 px-2.5 py-1 font-mono text-[0.65rem] font-medium tracking-[0.09em] text-[#ecfdf5] backdrop-blur-md">
            <span
              className="status-pulse h-1.5 w-1.5 rounded-full bg-[#34d399]"
              aria-hidden="true"
            />
            {project.status}
          </span>
        )}
      </div>

      <div
        className={`relative z-[2] flex flex-1 flex-col justify-between gap-2.5 ${
          featured ? "p-6 md:justify-center md:gap-3.5 md:px-8 md:py-7" : "px-5 pt-5 pb-5"
        }`}
      >
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`font-mono text-[0.82rem] font-medium tabular-nums text-[#6f7d90] transition-colors ${accentStyle.numHover}`}
            >
              {project.number}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={`${project.id}-${tag.label}`}
                  className={`rounded-[3px] border px-2 py-[0.2rem] font-mono text-[0.66rem] tracking-[0.1em] ${
                    TAG_CATEGORY_CLASSES[tag.category]
                  }`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          </div>

          <h3
            className={`m-0 font-sans font-semibold leading-[1.3] tracking-[-0.015em] text-[#f1f5f9] transition-colors group-hover:text-white ${
              featured ? "text-[1.25rem] md:text-[1.48rem]" : "text-[1.2rem]"
            }`}
          >
            {project.title}
          </h3>

          <p className="m-0 text-[0.92rem] leading-[1.55] text-[#9aa7b8]">{project.summary}</p>
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-3">
          <span className="font-mono text-[0.7rem] text-[#6f7d90]">
            {featured && project.role ? project.role : project.timeline || "Case study"}
          </span>
          <span
            className={`inline-flex items-center gap-1 font-mono text-[0.72rem] text-[#9aa7b8] transition-colors ${accentStyle.cueText}`}
          >
            Inspect
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}
