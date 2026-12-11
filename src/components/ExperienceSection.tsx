import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { LEADERSHIP_EXPERIENCE, WORK_EXPERIENCE } from "../data/profile";
import type { ExperienceItem } from "../types/portfolio";

const LOGO_CONTAINER_CLASSES: Record<ExperienceItem["logoVariant"], string> = {
  airborne: "w-[76px] rounded-[7px] bg-[#006ba6] p-0",
  honeywell: "w-[44px] rounded-[7px] bg-[#ee3124]",
  teledyne: "w-[76px] rounded-[7px] bg-white p-0",
  gaucho: "w-[44px] rounded-full bg-[#0b0e14]",
  ucsb: "w-[44px] rounded-[7px] bg-[#003660]",
};

const LOGO_IMG_CLASSES: Record<ExperienceItem["logoVariant"], string> = {
  airborne: "object-contain scale-110",
  honeywell: "object-cover",
  teledyne: "object-contain scale-110",
  gaucho: "object-cover",
  ucsb: "object-cover",
};

function ExperienceCard({
  item,
  variant,
  index,
}: {
  item: ExperienceItem;
  variant: "work" | "lead";
  index: number;
}) {
  const isWork = variant === "work";
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowColor = isWork ? "rgba(59, 130, 246, 0.1)" : "rgba(168, 85, 247, 0.1)";
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.42,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -2 }}
      className={`group relative overflow-hidden rounded-lg border border-white/[0.08] border-l-[3px] bg-[#131826] p-5 pl-6 transition-colors duration-200 hover:bg-[#171e2f] ${
        isWork
          ? "border-l-[#3b82f6] hover:border-[#3b82f6]/35 hover:border-l-[#60a5fa]"
          : "border-l-[#8b5cf6] hover:border-[#a855f7]/35 hover:border-l-[#c084fc]"
      }`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-[1] mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-start sm:gap-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <div
            className={`flex h-[44px] shrink-0 items-center justify-center overflow-hidden border border-white/14 ${
              LOGO_CONTAINER_CLASSES[item.logoVariant]
            }`}
          >
            <img
              src={item.logoSrc}
              alt={item.logoAlt}
              loading="lazy"
              decoding="async"
              className={`h-full w-full ${LOGO_IMG_CLASSES[item.logoVariant]}`}
            />
          </div>

          <div className="min-w-0">
            <h3 className="m-0 mb-0.5 font-sans text-[1.03rem] font-semibold leading-[1.25] text-[#f1f5f9]">
              {item.company}
            </h3>
            <p
              className={`m-0 font-mono text-[0.76rem] ${
                isWork ? "text-[#60a5fa]" : "text-[#c084fc]"
              }`}
            >
              {item.role}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-row flex-wrap items-center gap-3 pt-0.5 sm:flex-col sm:items-end sm:gap-0.5 sm:text-right">
          <span className="font-mono text-[0.74rem] whitespace-nowrap tabular-nums text-[#9aa7b8]">
            {item.date}
          </span>
          <span className="font-mono text-[0.72rem] whitespace-nowrap text-[#2dd4bf]">
            {item.location}
          </span>
        </div>
      </div>

      <ul className="relative z-[1] m-0 list-disc space-y-1.5 pl-4.5 text-[0.9rem] leading-[1.55] text-[#9aa7b8]">
        {item.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </motion.article>
  );
}

export function ExperienceSection() {
  return (
    <section
      className="border-b border-white/[0.08] py-14 md:py-[4.75rem]"
      id="experience"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto w-[min(100%-3rem,1100px)]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="group mb-9 flex flex-wrap items-baseline justify-between gap-4"
        >
          <div className="inline-flex flex-col gap-2">
            <h2
              id="experience-heading"
              className="m-0 font-mono text-[0.82rem] font-medium tracking-[0.16em] text-[#f1f5f9]"
            >
              EXPERIENCE &amp; EDUCATION
            </h2>
            <span
              className="grad-primary-bg block h-[2px] w-11 rounded-[2px] transition-all duration-300 group-hover:w-[72px]"
              aria-hidden="true"
            />
          </div>
          <p className="m-0 text-[0.85rem] text-[#6f7d90]">
            Industry internships, engineering leadership, and academic foundation.
          </p>
        </motion.div>

        <div className="mb-9 grid grid-cols-1 gap-9 lg:grid-cols-2">
          {/* Work Experience */}
          <div aria-labelledby="work-exp-heading">
            <div className="mb-3.5">
              <span
                id="work-exp-heading"
                className="inline-block rounded-[3px] border border-[#3b82f6]/35 bg-[#3b82f6]/12 px-2.5 py-1 font-mono text-[0.68rem] font-medium tracking-[0.14em] text-[#7dd3fc]"
              >
                WORK EXPERIENCE
              </span>
            </div>
            <div className="flex flex-col gap-4">
              {WORK_EXPERIENCE.map((item, idx) => (
                <ExperienceCard key={item.id} item={item} variant="work" index={idx} />
              ))}
            </div>
          </div>

          {/* Leadership Experience */}
          <div id="leadership-experience" aria-labelledby="lead-exp-heading">
            <div className="mb-3.5">
              <span
                id="lead-exp-heading"
                className="inline-block rounded-[3px] border border-[#a855f7]/35 bg-[#a855f7]/12 px-2.5 py-1 font-mono text-[0.68rem] font-medium tracking-[0.14em] text-[#d8b4fe]"
              >
                LEADERSHIP EXPERIENCE
              </span>
            </div>
            <div className="flex flex-col gap-4">
              {LEADERSHIP_EXPERIENCE.map((item, idx) => (
                <ExperienceCard key={item.id} item={item} variant="lead" index={idx} />
              ))}
            </div>
          </div>
        </div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2 }}
          className="rounded-lg border border-white/[0.08] border-l-[3px] border-l-[#10b981] bg-[#131826] p-5 pl-6 transition-colors duration-200 hover:border-[#34d399]/35 hover:border-l-[#34d399] hover:bg-[#171e2f]"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-block rounded-[3px] border border-[#34d399]/35 bg-[#34d399]/12 px-2.5 py-1 font-mono text-[0.68rem] font-medium tracking-[0.14em] text-[#34d399]">
              EDUCATION
            </span>
            <span className="font-mono text-[0.75rem] text-[#6f7d90]">
              Expected June 2027 · Santa Barbara, CA
            </span>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="flex items-start gap-3.5">
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-[7px] border border-white/14 bg-[#003660]">
                <img
                  src="./assets/ucsb%20logo.jpg"
                  alt="UC Santa Barbara logo"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h3 className="m-0 mb-1 font-sans text-[1.1rem] font-semibold text-[#f1f5f9]">
                  University of California, Santa Barbara
                </h3>
                <p className="m-0 mb-1.5 font-mono text-[0.8rem] text-[#34d399]">
                  B.S. in Mechanical Engineering · GPA: 3.72
                </p>
                <p className="m-0 text-[0.84rem] leading-[1.5] text-[#9aa7b8]">
                  <strong className="font-medium text-[#f1f5f9]">Planned 4+1 BS/MS:</strong>{" "}
                  M.S. in Mechanical Engineering, Computational Science &amp; Engineering
                </p>
              </div>
            </div>

            <p className="m-0 text-[0.9rem] leading-[1.6] text-[#9aa7b8]">
              <strong className="font-medium text-[#f1f5f9]">Relevant Coursework:</strong>{" "}
              Thermodynamics, Fluid Mechanics, Advanced Strength in Materials, Machine
              Learning, FEA, Vehicle Dynamics, CAD/CAM, Vector Calculus, Vibrations,
              Controls System Design, Dynamical Systems.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
