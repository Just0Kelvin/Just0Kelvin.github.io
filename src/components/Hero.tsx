import { useEffect, useState } from "react";
import { FileText } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

interface HeroProps {
  onOpenResume: () => void;
}

interface PortraitSlide {
  src: string;
  alt: string;
  caption: string;
  objectPosition: string;
}

const PORTRAIT_SLIDES: PortraitSlide[] = [
  {
    src: "./assets/image%20of%20me.webp",
    alt: "Kelvin Quach standing behind the UCSB Gaucho Racing Formula SAE race car",
    caption: "Kelvin Quach · Mechanical Engineering, UCSB",
    objectPosition: "50% 12%",
  },
  {
    src: "./assets/IMG_8365.webp",
    alt: "Kelvin Quach suited in a racing helmet inside the Gaucho Racing Formula SAE cockpit at night",
    caption: "Kelvin Quach · Formula SAE Night Track Testing",
    objectPosition: "36% 40%",
  },
  {
    src: "./assets/DSC05076.JPG",
    alt: "Kelvin Quach seated in UCSB Gaucho Racing Car 104 at Formula SAE Michigan",
    caption: "Kelvin Quach · Car #104 at Formula SAE Michigan",
    objectPosition: "58% 48%",
  },
  {
    src: "./assets/IMG_6844.CR2.jpg",
    alt: "Kelvin Quach inspecting the carbon fiber rear wing endplate on Car 104",
    caption: "Kelvin Quach · Carbon Wing Integration (#104)",
    objectPosition: "22% 45%",
  },
];

// Clone first slide at the end so wrap-around always slides smoothly from the right
const TRACK_SLIDES: PortraitSlide[] = [...PORTRAIT_SLIDES, PORTRAIT_SLIDES[0]];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ onOpenResume }: HeroProps) {
  const [trackIdx, setTrackIdx] = useState(0);
  const [instantReset, setInstantReset] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlideIdx = trackIdx % PORTRAIT_SLIDES.length;

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const springX = useSpring(pointerX, { stiffness: 180, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 180, damping: 24 });

  const rotateX = useTransform(springY, [0, 1], [4.5, -4.5]);
  const rotateY = useTransform(springX, [0, 1], [-4.5, 4.5]);
  const glareX = useTransform(springX, [0, 1], [0, 100]);
  const glareY = useTransform(springY, [0, 1], [0, 100]);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.16), transparent 58%)`;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setInstantReset(false);
      setTrackIdx((prev) => (prev >= PORTRAIT_SLIDES.length ? 1 : prev + 1));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleTrackComplete = () => {
    if (trackIdx === PORTRAIT_SLIDES.length) {
      setInstantReset(true);
      setTrackIdx(0);
    }
  };

  const handleSelectSlide = (idx: number) => {
    setInstantReset(false);
    setTrackIdx(idx);
  };

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePortraitLeave = () => {
    setIsPaused(false);
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const currentSlide = PORTRAIT_SLIDES[activeSlideIdx];

  return (
    <section
      className="relative overflow-hidden border-b border-white/[0.08] py-14 md:py-[4.5rem] lg:pb-[4.75rem]"
      aria-labelledby="hero-heading"
    >
      {/* Ghosted aerospace capsule, wing & rocket nozzle CAD blueprint blended into dark backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          maskImage:
            "radial-gradient(ellipse 84% 84% at 52% 46%, #000 28%, transparent 86%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 84% at 52% 46%, #000 28%, transparent 86%)",
        }}
      >
        <img
          src="./assets/aerospace-cad-blueprint.jpg"
          alt=""
          loading="eager"
          decoding="async"
          className="h-full w-full scale-[1.04] object-cover object-center opacity-[0.18] mix-blend-screen"
        />
      </div>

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
          {/* Prominent ME heading above the portrait showcase */}
          <div className="mb-2.5 flex items-baseline justify-between px-0.5">
            <div className="flex items-center gap-2.5">
              <span className="grad-display-text font-sans text-[1.5rem] font-extrabold tracking-[0.18em] leading-none sm:text-[1.7rem]">
                ME
              </span>
              <span
                aria-hidden="true"
                className="grad-primary-bg block h-[2px] w-8 rounded-full"
              />
            </div>
            <span className="font-mono text-[0.7rem] tracking-[0.12em] text-[#6f7d90] tabular-nums">
              0{activeSlideIdx + 1} / 0{PORTRAIT_SLIDES.length}
            </span>
          </div>

          <motion.div
            onMouseEnter={() => setIsPaused(true)}
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="grad-primary-bg group relative aspect-[4/5] overflow-hidden rounded-lg p-[1.5px] shadow-[0_22px_48px_rgba(0,0,0,0.52)] hover:shadow-[0_26px_56px_rgba(59,130,246,0.22)]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[7px] bg-[#111622] transition-transform duration-300 group-hover:scale-[1.02]">
              {/* Pre-mounted continuous horizontal track for silky 60fps right-to-left sliding */}
              <motion.div
                className="flex h-full w-full"
                style={{ willChange: "transform" }}
                animate={{ x: `-${trackIdx * 100}%` }}
                transition={
                  instantReset
                    ? { duration: 0 }
                    : { duration: 0.68, ease: [0.22, 1, 0.36, 1] }
                }
                onAnimationComplete={handleTrackComplete}
              >
                {TRACK_SLIDES.map((slide, idx) => (
                  <div
                    key={`${slide.src}-${idx}`}
                    className="h-full w-full shrink-0 overflow-hidden"
                  >
                    <img
                      src={slide.src}
                      alt={idx < PORTRAIT_SLIDES.length ? slide.alt : ""}
                      aria-hidden={idx >= PORTRAIT_SLIDES.length}
                      loading="eager"
                      decoding="sync"
                      style={{ objectPosition: slide.objectPosition }}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </motion.div>

              {/* Subtle bottom scrim & slide indicator pills */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-16 bg-gradient-to-t from-[#0b0e14]/70 to-transparent"
              />
              <div
                className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-[#0b0e14]/65 px-2.5 py-1"
                role="tablist"
                aria-label="Portrait slides"
              >
                {PORTRAIT_SLIDES.map((s, idx) => {
                  const active = idx === activeSlideIdx;
                  return (
                    <button
                      key={s.src}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show portrait ${idx + 1}`}
                      onClick={() => handleSelectSlide(idx)}
                      className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                        active
                          ? "grad-primary-bg w-5"
                          : "w-1.5 bg-white/40 hover:bg-white/75"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <motion.div
              aria-hidden="true"
              style={{ background: glareBackground }}
              className="pointer-events-none absolute inset-0 z-[5] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          </motion.div>

          {/* Fixed-height caption container prevents any layout height change across slides */}
          <div className="relative mt-3 h-5 overflow-hidden">
            <AnimatePresence initial={false} mode="wait">
              <motion.figcaption
                key={currentSlide.caption}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="truncate font-mono text-[0.72rem] tracking-[0.06em] text-[#6f7d90]"
              >
                {currentSlide.caption}
              </motion.figcaption>
            </AnimatePresence>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
