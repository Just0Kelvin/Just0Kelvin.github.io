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
  {
    hoverBorder: string;
    numHover: string;
    glowColor: string;
    cueText: string;
    hex: string;
  }
> = {
  blue: {
    hoverBorder:
      "hover:border-[#60a5fa] focus-visible:border-[#60a5fa] hover:shadow-[0_0_0_1px_#60a5fa,0_14px_32px_-8px_rgba(0,0,0,0.65)]",
    numHover: "group-hover:text-[#60a5fa] group-focus-visible:text-[#60a5fa]",
    glowColor: "rgba(96, 165, 250, 0.14)",
    cueText: "group-hover:text-[#60a5fa]",
    hex: "#60a5fa",
  },
  purple: {
    hoverBorder:
      "hover:border-[#c084fc] focus-visible:border-[#c084fc] hover:shadow-[0_0_0_1px_#c084fc,0_14px_32px_-8px_rgba(0,0,0,0.65)]",
    numHover: "group-hover:text-[#c084fc] group-focus-visible:text-[#c084fc]",
    glowColor: "rgba(192, 132, 252, 0.14)",
    cueText: "group-hover:text-[#c084fc]",
    hex: "#c084fc",
  },
  cyan: {
    hoverBorder:
      "hover:border-[#2dd4bf] focus-visible:border-[#2dd4bf] hover:shadow-[0_0_0_1px_#2dd4bf,0_14px_32px_-8px_rgba(0,0,0,0.65)]",
    numHover: "group-hover:text-[#2dd4bf] group-focus-visible:text-[#2dd4bf]",
    glowColor: "rgba(45, 212, 191, 0.14)",
    cueText: "group-hover:text-[#2dd4bf]",
    hex: "#2dd4bf",
  },
  amber: {
    hoverBorder:
      "hover:border-[#fbbf24] focus-visible:border-[#fbbf24] hover:shadow-[0_0_0_1px_#fbbf24,0_14px_32px_-8px_rgba(0,0,0,0.65)]",
    numHover: "group-hover:text-[#fbbf24] group-focus-visible:text-[#fbbf24]",
    glowColor: "rgba(251, 191, 36, 0.14)",
    cueText: "group-hover:text-[#fbbf24]",
    hex: "#fbbf24",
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.44,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      aria-label={`Inspect project ${project.number}: ${project.title}`}
      className={`group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[10px] border border-white/[0.08] bg-[#131826] p-0 text-left text-inherit transition-colors duration-200 hover:bg-[#171e2f] focus-visible:outline-none ${accentStyle.hoverBorder} ${
        featured ? "md:grid md:grid-cols-[445px_1fr] md:items-stretch" : ""
      }`}
    >
      {/* Pointer-tracking spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Top accent scan line on hover */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: accentStyle.hex }}
        className="pointer-events-none absolute top-0 right-0 left-0 z-20 h-[2px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
      />

      <div
        style={project.thumbnailBg ? { backgroundColor: project.thumbnailBg } : undefined}
        className={`relative w-full overflow-hidden border-b border-white/[0.08] ${
          featured
            ? "aspect-[890/475] md:h-full md:border-r md:border-b-0"
            : "aspect-[16/10]"
        } ${
          project.thumbnailLight && !project.thumbnailBg
            ? "bg-white p-2.5"
            : project.thumbnailContain || project.thumbnailBlurFill
              ? "bg-[#090c11]"
              : project.thumbnailBg
                ? ""
                : "bg-[#111622]"
        }`}
      >
        {project.thumbnailBlurFill && (
          <img
            src={project.thumbnail}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-115 object-cover opacity-55 blur-xl brightness-75 saturate-110"
          />
        )}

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
          className={`relative z-[1] h-full w-full transition-transform duration-300 ease-out group-hover:[transform:scale(calc(var(--thumb-scale)*1.035))] ${
            project.thumbnailLight || project.thumbnailContain || project.thumbnailBlurFill
              ? "object-contain"
              : "object-cover"
          }`}
        />

        {project.status && (
          <span className="pointer-events-none absolute top-2.5 right-2.5 z-[2] inline-flex items-center gap-1.5 rounded-full border border-[#34d399]/45 bg-[#0b0e14]/80 px-2.5 py-0.5 font-mono text-[0.62rem] font-medium tracking-[0.09em] text-[#ecfdf5] backdrop-blur-md">
            <span
              className="status-pulse h-1.5 w-1.5 rounded-full bg-[#34d399]"
              aria-hidden="true"
            />
            {project.status}
          </span>
        )}
      </div>

      <div
        className={`relative z-[2] flex flex-1 flex-col justify-between gap-2 ${
          featured ? "p-5 md:justify-center md:gap-2.5 md:px-7 md:py-5" : "px-5 pt-4 pb-4.5"
        }`}
      >
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`font-mono text-[0.78rem] font-medium tabular-nums text-[#6f7d90] transition-colors ${accentStyle.numHover}`}
            >
              {project.number}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={`${project.id}-${tag.label}`}
                  className={`rounded-[3px] border px-1.5 py-[0.15rem] font-mono text-[0.62rem] tracking-[0.08em] ${
                    TAG_CATEGORY_CLASSES[tag.category]
                  }`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          </div>

          <h3
            className={`m-0 font-sans font-semibold leading-[1.28] tracking-[-0.015em] text-[#f1f5f9] transition-colors group-hover:text-white ${
              featured ? "text-[1.2rem] md:text-[1.38rem]" : "text-[1.08rem]"
            }`}
          >
            {project.title}
          </h3>

          <p className="m-0 line-clamp-2 text-[0.83rem] leading-[1.48] text-[#9aa7b8]">
            {project.summary}
          </p>
        </div>

        <div className="mt-1 flex items-center justify-between border-t border-white/[0.06] pt-2.5">
          <span className="font-mono text-[0.66rem] text-[#6f7d90]">
            {featured && project.role ? project.role : project.timeline || "Case study"}
          </span>
          <span
            className={`inline-flex items-center gap-1 font-mono text-[0.68rem] text-[#9aa7b8] transition-colors ${accentStyle.cueText}`}
          >
            Inspect
            <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}
