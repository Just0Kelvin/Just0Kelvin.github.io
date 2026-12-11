import { motion } from "motion/react";
import { SKILL_GROUPS } from "../data/profile";

const GROUP_STYLES = {
  software: {
    border: "border-l-[#3b82f6]",
    label: "text-[#60a5fa]",
    pill: "border-[#3b82f6]/25 bg-[#3b82f6]/[0.07] hover:border-[#60a5fa] hover:bg-[#3b82f6]/16",
  },
  programming: {
    border: "border-l-[#8b5cf6]",
    label: "text-[#c084fc]",
    pill: "border-[#a855f7]/28 bg-[#a855f7]/[0.08] hover:border-[#c084fc] hover:bg-[#a855f7]/18",
  },
  hardware: {
    border: "border-l-[#f59e0b]",
    label: "text-[#fbbf24]",
    pill: "border-[#f59e0b]/25 bg-[#f59e0b]/[0.07] hover:border-[#fbbf24] hover:bg-[#f59e0b]/16",
  },
} as const;

export function SkillsSection() {
  return (
    <section
      className="border-b border-white/[0.08] py-14 md:py-[4.75rem]"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto w-[min(100%-3rem,1100px)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background:
              "radial-gradient(circle at 10% 10%, rgba(59, 130, 246, 0.08), transparent 45%), #131826",
          }}
          className="rounded-xl border border-white/15 p-5 sm:p-8"
        >
          <div className="mb-5.5 flex flex-wrap items-baseline justify-between gap-3 border-b border-white/[0.08] pb-5">
            <h2
              id="skills-heading"
              className="m-0 font-sans text-[1.25rem] font-semibold tracking-[-0.015em] text-[#f1f5f9]"
            >
              Technical Skills
            </h2>
            <span className="font-mono text-[0.75rem] text-[#6f7d90]">
              Software, programming, and machining &amp; fabrication
            </span>
          </div>

          <div className="flex flex-col gap-4.5">
            {SKILL_GROUPS.map((group, rowIdx) => {
              const style = GROUP_STYLES[group.id];
              return (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.4,
                    delay: rowIdx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`grid grid-cols-1 items-center gap-2.5 border-l-2 pl-3.5 md:grid-cols-[165px_minmax(0,1fr)] md:gap-5 ${style.border}`}
                >
                  <span
                    className={`font-mono text-[0.78rem] tracking-[0.08em] uppercase ${style.label}`}
                  >
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item, pillIdx) => (
                      <motion.span
                        key={item}
                        initial={{ opacity: 0, scale: 0.94 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{
                          duration: 0.25,
                          delay: rowIdx * 0.07 + pillIdx * 0.025,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        whileHover={{ y: -2, scale: 1.03 }}
                        className={`inline-flex cursor-default items-center rounded-[5px] border px-3 py-1.5 font-mono text-[0.77rem] text-[#f1f5f9] transition-colors duration-200 hover:text-white ${style.pill}`}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
