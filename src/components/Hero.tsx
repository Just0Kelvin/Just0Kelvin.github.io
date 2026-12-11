import { FileText } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";

interface HeroProps {
  onOpenResume: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ onOpenResume }: HeroProps) {
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const springX = useSpring(pointerX, { stiffness: 180, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 180, damping: 24 });

  const rotateX = useTransform(springY, [0, 1], [4.5, -4.5]);
  const rotateY = useTransform(springX, [0, 1], [-4.5, 4.5]);
  const glareX = useTransform(springX, [0, 1], [0, 100]);
  const glareY = useTransform(springY, [0, 1], [0, 100]);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.16), transparent 58%)`;

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePortraitLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <section
      className="relative overflow-hidden border-b border-white/[0.08] py-14 md:py-[4.5rem] lg:pb-[4.75rem]"
      aria-labelledby="hero-heading"
    >
      <div
        className="hero-glow-layer pointer-events-none absolute -top-[18%] -left-[10%] -right-[10%] h-[580px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-[min(100%-3rem,1100px)] grid-cols-1 items-center gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:gap-15">
        <div>
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.03, ease: EASE }}
            className="grad-display-text mb-3 font-sans text-[clamp(2.8rem,5.8vw,4.35rem)] font-extrabold leading-[0.98] tracking-[-0.035em] uppercase"
          >
            KELVIN QUACH
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className="mb-4 font-mono text-[0.78rem] tracking-[0.16em] text-[#c084fc]"
          >
            MECHANICAL ENGINEERING · UC SANTA BARBARA
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.17, ease: EASE }}
            className="mb-5 max-w-[52ch] text-[1.03rem] leading-[1.64] text-[#9aa7b8]"
          >
            Mechanical engineering student at UC Santa Barbara focused on taking
            hardware from CAD and simulation through fabrication and testing. Open
            to roles across mechanical design, systems engineering, aerospace, and
            robotics.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.24, ease: EASE }}
            className="mb-6 flex flex-wrap gap-3.5 pt-1"
          >
            <motion.a
              href="#work"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="grad-primary-bg inline-flex items-center justify-center gap-2 rounded-[4px] px-5 py-3 font-mono text-[0.76rem] font-medium tracking-[0.1em] text-white shadow-[0_4px_18px_rgba(99,102,241,0.25)] transition-shadow hover:shadow-[0_8px_24px_rgba(139,92,246,0.36)]"
            >
              VIEW PROJECTS ↓
            </motion.a>

            <motion.button
              type="button"
              onClick={onOpenResume}
              aria-haspopup="dialog"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-white/15 bg-white/[0.03] px-5 py-3 font-mono text-[0.76rem] tracking-[0.1em] text-[#f1f5f9] transition-colors hover:border-[#c084fc] hover:bg-[#8b5cf6]/12 hover:text-white"
            >
              <span>RESUME (PDF)</span>
              <FileText
                className="h-3.5 w-3.5 text-[#9aa7b8] transition-transform duration-200 group-hover:-translate-y-[1px] group-hover:text-white"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </motion.button>

            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-white/15 bg-white/[0.03] px-5 py-3 font-mono text-[0.76rem] tracking-[0.1em] text-[#f1f5f9] transition-colors hover:border-[#c084fc] hover:bg-[#8b5cf6]/12 hover:text-white"
            >
              CONTACT ↓
            </motion.a>
          </motion.div>
        </div>

        <motion.figure
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
          style={{ perspective: 900 }}
          className="w-full max-w-[300px] justify-self-start lg:max-w-[360px] lg:justify-self-end"
        >
          <motion.div
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="grad-primary-bg group relative aspect-[4/5] overflow-hidden rounded-lg p-[1.5px] shadow-[0_22px_48px_rgba(0,0,0,0.52)] hover:shadow-[0_26px_56px_rgba(59,130,246,0.22)]"
          >
            <img
              src="./assets/image%20of%20me.webp"
              alt="Kelvin Quach standing behind the UCSB Gaucho Racing Formula SAE race car"
              loading="eager"
              decoding="async"
              className="h-full w-full rounded-[7px] bg-[#111622] object-cover object-[center_12%] transition-transform duration-300 group-hover:scale-[1.025]"
            />
            <motion.div
              aria-hidden="true"
              style={{ background: glareBackground }}
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          </motion.div>
          <figcaption className="mt-3 font-mono text-[0.72rem] tracking-[0.06em] text-[#6f7d90]">
            Kelvin Quach · Mechanical Engineering, UC Santa Barbara
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
