import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ZoomIn, X } from "lucide-react";
import type { Project, ProjectMediaItem, TagCategory } from "../types/portfolio";
import { Lightbox, type LightboxImage } from "./Lightbox";

interface ProjectModalProps {
  projects: Project[];
  activeIndex: number | null;
  initialImageSrc?: string | null;
  onClose: () => void;
  onStepProject: (delta: number) => void;
}

const TAG_CATEGORY_CLASSES: Record<TagCategory, string> = {
  aero: "text-[#7cb7ff] bg-[#3b82f6]/12 border-[#3b82f6]/30",
  robotics: "text-[#d09eff] bg-[#a855f7]/12 border-[#a855f7]/30",
  controls: "text-[#5eead4] bg-[#14b8a6]/12 border-[#14b8a6]/30",
  fabrication: "text-[#fcd34d] bg-[#f59e0b]/12 border-[#f59e0b]/30",
};

interface GroupedSection {
  title: string;
  items: Array<{ item: ProjectMediaItem; figNum: number }>;
}

export function ProjectModal({
  projects,
  activeIndex,
  initialImageSrc = null,
  onClose,
  onStepProject,
}: ProjectModalProps) {
  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const project = activeIndex !== null ? projects[activeIndex] ?? null : null;

  const { groupedSections, hasGroups, flatIndexed, lightboxImages } = useMemo(() => {
    const mediaList = project?.media ?? [];
    const usesGroups = mediaList.some((m) => Boolean(m.group));
    const sections: GroupedSection[] = [];
    const map = new Map<string, GroupedSection>();
    const zoomables: LightboxImage[] = [];
    const flat: Array<{ item: ProjectMediaItem; figNum: number }> = [];

    let counter = 0;
    mediaList.forEach((item) => {
      counter += 1;
      const figLabel = `FIG. ${counter}`;
      flat.push({ item, figNum: counter });

      if (item.type === "image") {
        zoomables.push({
          src: item.src,
          alt: item.alt,
          caption: item.caption,
          figLabel,
          lightBackdrop: item.lightBackdrop,
        });
      }

      if (usesGroups) {
        const key = item.group || "Other";
        if (!map.has(key)) {
          const entry: GroupedSection = { title: key, items: [] };
          map.set(key, entry);
          sections.push(entry);
        }
        map.get(key)!.items.push({ item, figNum: counter });
      }
    });

    return {
      groupedSections: sections,
      hasGroups: usesGroups,
      flatIndexed: flat,
      lightboxImages: zoomables,
    };
  }, [project]);

  useEffect(() => {
    if (initialImageSrc) {
      const idx = lightboxImages.findIndex((img) => img.src === initialImageSrc);
      setLightboxIdx(idx >= 0 ? idx : null);
    } else {
      setLightboxIdx(null);
    }
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [activeIndex, initialImageSrc, lightboxImages]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxIdx !== null) {
          setLightboxIdx(null);
        } else {
          onClose();
        }
        return;
      }
      if (e.key === "ArrowLeft") {
        if (lightboxIdx !== null) {
          setLightboxIdx((prev) =>
            prev !== null ? (prev - 1 + lightboxImages.length) % lightboxImages.length : null,
          );
        } else {
          onStepProject(-1);
        }
      } else if (e.key === "ArrowRight") {
        if (lightboxIdx !== null) {
          setLightboxIdx((prev) =>
            prev !== null ? (prev + 1) % lightboxImages.length : null,
          );
        } else {
          onStepProject(1);
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, lightboxIdx, lightboxImages.length, onClose, onStepProject]);

  const findZoomIndex = (src: string, figLabel: string) =>
    lightboxImages.findIndex((z) => z.src === src && z.figLabel === figLabel);

  const renderMediaCard = (
    item: ProjectMediaItem,
    figNum: number,
    isFull: boolean,
    projTitle: string,
  ) => {
    const figLabel = `FIG. ${figNum}`;
    const cardSpanClass = isFull ? "md:col-span-2" : "";

    if (item.type === "video-link") {
      return (
        <figure
          key={`${figLabel}-${item.url}`}
          className={`flex flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-[#0b0e14] ${cardSpanClass}`}
        >
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${item.caption || projTitle} on YouTube`}
            className="group relative block aspect-video overflow-hidden bg-[#05070a]"
          >
            <img
              src={item.thumb}
              alt={item.alt || item.caption || projTitle}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-all duration-200 group-hover:scale-[1.03] group-hover:brightness-85"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 m-auto flex h-[58px] w-[58px] items-center justify-center rounded-full border-2 border-white/85 bg-[#0b0e14]/82 shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-all duration-200 group-hover:scale-110 group-hover:border-white group-hover:bg-[#3b82f6]"
            >
              <span className="ml-1 block h-0 w-0 border-y-[10px] border-l-[18px] border-y-transparent border-l-white" />
            </span>
          </a>
          <figcaption className="border-t border-white/[0.08] px-3.5 py-3 text-[0.81rem] leading-[1.45] text-[#9aa7b8]">
            <span className="mr-2 font-mono text-[0.7rem] tracking-[0.08em] text-[#c084fc] tabular-nums">
              {figLabel}
            </span>
            {item.caption}
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-block font-mono text-[0.72rem] text-[#60a5fa] hover:text-white hover:underline"
            >
              Watch on YouTube ↗
            </a>
          </figcaption>
        </figure>
      );
    }

    if (item.type === "youtube") {
      const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(item.videoId)}?rel=0`;
      const watchUrl = item.url || `https://youtu.be/${encodeURIComponent(item.videoId)}`;
      return (
        <figure
          key={`${figLabel}-${item.videoId}`}
          className={`flex flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-[#0b0e14] ${cardSpanClass}`}
        >
          <div className="aspect-video w-full bg-[#05070a]">
            <iframe
              src={embedUrl}
              title={item.caption || projTitle}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="block h-full w-full border-0"
            />
          </div>
          <figcaption className="border-t border-white/[0.08] px-3.5 py-3 text-[0.81rem] leading-[1.45] text-[#9aa7b8]">
            <span className="mr-2 font-mono text-[0.7rem] tracking-[0.08em] text-[#c084fc] tabular-nums">
              {figLabel}
            </span>
            {item.caption}
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-block font-mono text-[0.72rem] text-[#60a5fa] hover:text-white hover:underline"
            >
              Watch on YouTube ↗
            </a>
          </figcaption>
        </figure>
      );
    }

    if (item.type === "video") {
      return (
        <figure
          key={`${figLabel}-${item.src}`}
          className={`flex flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-[#0b0e14] ${cardSpanClass}`}
        >
          <div
            className={`flex items-center justify-center overflow-hidden bg-[#090c11] ${
              isFull ? "max-h-[420px] min-h-[220px]" : "aspect-[16/10]"
            }`}
          >
            <video
              controls
              preload="metadata"
              playsInline
              className={
                isFull ? "max-h-[400px] w-full object-contain" : "h-full w-full object-contain"
              }
            >
              <source src={item.src} type="video/mp4" />
              Your browser does not support embedded MP4 playback.
            </video>
          </div>
          <figcaption className="border-t border-white/[0.08] px-3.5 py-3 text-[0.81rem] leading-[1.45] text-[#9aa7b8]">
            <span className="mr-2 font-mono text-[0.7rem] tracking-[0.08em] text-[#c084fc] tabular-nums">
              {figLabel}
            </span>
            {item.caption}
          </figcaption>
        </figure>
      );
    }

    const zoomIndex = findZoomIndex(item.src, figLabel);

    return (
      <figure
        key={`${figLabel}-${item.src}`}
        className={`group flex flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-[#0b0e14] transition-colors hover:border-white/15 ${cardSpanClass}`}
      >
        <button
          type="button"
          onClick={() => {
            if (zoomIndex >= 0) setLightboxIdx(zoomIndex);
          }}
          aria-label={`Inspect ${figLabel}: ${item.alt || projTitle}`}
          className={`relative flex w-full cursor-zoom-in items-center justify-center overflow-hidden border-0 ${
            item.lightBackdrop ? "bg-[#edf1f5] p-3.5" : "bg-[#090c11]"
          } ${isFull ? "max-h-[420px] min-h-[220px]" : "aspect-[16/10]"}`}
        >
          <img
            src={item.src}
            alt={item.alt || projTitle}
            loading="lazy"
            decoding="async"
            className={
              isFull
                ? "max-h-[400px] w-full object-contain transition-transform duration-200 group-hover:scale-[1.015]"
                : "h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            }
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded border border-white/15 bg-[#0b0e14]/75 px-2 py-1 font-mono text-[0.65rem] text-[#f1f5f9] opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100"
          >
            <ZoomIn className="h-3 w-3" />
            Zoom
          </span>
        </button>
        <figcaption className="border-t border-white/[0.08] px-3.5 py-3 text-[0.81rem] leading-[1.45] text-[#9aa7b8]">
          <span className="mr-2 font-mono text-[0.7rem] tracking-[0.08em] text-[#c084fc] tabular-nums">
            {figLabel}
          </span>
          {item.caption}
        </figcaption>
      </figure>
    );
  };

  return (
    <>
      <AnimatePresence>
        {project && activeIndex !== null && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#06080d]/85 p-2 backdrop-blur-md md:p-5"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            <motion.div
              key="project-modal-panel"
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className="flex max-h-[92vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-[10px] border border-white/15 bg-[#111622] shadow-[0_28px_80px_rgba(0,0,0,0.68)]"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#131826]/95 px-5 py-3.5">
                <motion.button
                  type="button"
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onClose}
                  className="inline-flex cursor-pointer items-center gap-2 rounded border border-transparent px-2.5 py-1.5 font-mono text-[0.76rem] text-[#9aa7b8] transition-colors hover:border-white/[0.08] hover:bg-white/[0.04] hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Portfolio
                </motion.button>

                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[0.78rem] text-[#60a5fa] tabular-nums">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(projects.length).padStart(2, "0")}
                  </span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => onStepProject(-1)}
                    aria-label="Previous project"
                    className="inline-flex cursor-pointer items-center gap-1 rounded border border-white/15 bg-transparent px-2.5 py-1.5 font-mono text-[0.72rem] text-[#9aa7b8] transition-colors hover:border-[#60a5fa] hover:bg-[#3b82f6]/10 hover:text-white"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    Prev
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => onStepProject(1)}
                    aria-label="Next project"
                    className="inline-flex cursor-pointer items-center gap-1 rounded border border-white/15 bg-transparent px-2.5 py-1.5 font-mono text-[0.72rem] text-[#9aa7b8] transition-colors hover:border-[#60a5fa] hover:bg-[#3b82f6]/10 hover:text-white"
                  >
                    Next
                    <ArrowRight className="h-3 w-3" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={onClose}
                    aria-label="Close project details"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-white/15 bg-transparent text-[#9aa7b8] transition-colors hover:border-[#c084fc] hover:bg-[#8b5cf6]/12 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>

              {/* Scrollable Body */}
              <div
                ref={scrollBodyRef}
                className="flex-1 overflow-y-auto bg-[#0b0e14] p-4 md:px-7 md:py-5 md:pb-8"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* Hero Banner */}
                    <div
                      style={
                        project.bannerTheme ? { background: project.bannerTheme } : undefined
                      }
                      className="relative mb-5 flex min-h-[215px] items-end overflow-hidden rounded-xl border border-white/15"
                    >
                      <img
                        src={project.thumbnail}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 saturate-110"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0e14]/92 via-[#0b0e14]/55 to-[#0b0e14]/25"
                      />
                      <div className="relative z-[1] w-full p-6 md:px-7">
                        <div className="mb-2.5 flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={`${project.id}-modal-${tag.label}`}
                              className={`rounded-[3px] border px-2 py-[0.2rem] font-mono text-[0.66rem] tracking-[0.1em] ${
                                TAG_CATEGORY_CLASSES[tag.category]
                              }`}
                            >
                              {tag.label}
                            </span>
                          ))}
                        </div>
                        <h3
                          id="modal-title"
                          className="mb-1.5 font-sans text-[clamp(1.6rem,2.8vw,2.15rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white"
                        >
                          {project.title}
                        </h3>
                        {(project.subtitle || project.role) && (
                          <p className="mb-2 text-[0.92rem] text-[#cbd5e1]">
                            {project.subtitle || project.role}
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-2.5">
                          {project.timeline && (
                            <span className="font-mono text-[0.74rem] text-[#6f7d90]">
                              {project.timeline}
                            </span>
                          )}
                          {project.status && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34d399]/45 bg-[#10b981]/14 px-2.5 py-0.5 font-mono text-[0.65rem] font-medium tracking-[0.09em] text-[#ecfdf5]">
                              <span
                                className="status-pulse h-1.5 w-1.5 rounded-full bg-[#34d399]"
                                aria-hidden="true"
                              />
                              {project.status}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-5">
                      {/* Overview */}
                      <section className="rounded-xl border border-white/[0.08] bg-[#131826] p-6 md:px-7">
                        <h4 className="mb-4 font-sans text-[1.25rem] font-semibold tracking-[-0.015em] text-[#c4b5fd]">
                          Overview
                        </h4>
                        <p className="mb-4 leading-[1.68] text-[#cbd5e1]">
                          {project.overview || project.summary}
                        </p>
                        {project.highlights && project.highlights.length > 0 && (
                          <ul className="m-0 list-disc space-y-2 pl-5 text-[0.94rem] text-[#9aa7b8]">
                            {project.highlights.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                        )}
                      </section>

                      {/* Documentation & Photos */}
                      <section className="rounded-xl border border-white/[0.08] bg-[#131826] p-6 md:px-7">
                        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-sans text-[1.25rem] font-semibold tracking-[-0.015em] text-[#c4b5fd]">
                            Documentation &amp; Photos
                          </h4>
                          {lightboxImages.length > 0 && (
                            <span className="font-mono text-[0.7rem] text-[#6f7d90]">
                              Click any image to inspect full size
                            </span>
                          )}
                        </div>

                        {hasGroups ? (
                          <div>
                            {groupedSections.map((group, gIdx) => (
                              <div
                                key={group.title}
                                className={
                                  gIdx > 0 ? "mt-6 border-t border-white/[0.08] pt-5" : ""
                                }
                              >
                                <div className="mb-3.5 flex items-center gap-2">
                                  <h5 className="m-0 inline-flex items-center gap-2 font-mono text-[0.74rem] font-medium tracking-[0.1em] text-[#2dd4bf] uppercase">
                                    <span
                                      aria-hidden="true"
                                      className="grad-primary-bg inline-block h-[7px] w-[7px] rounded-[2px]"
                                    />
                                    {group.title}
                                  </h5>
                                  <span className="rounded border border-white/[0.08] bg-white/[0.05] px-1.5 py-0.5 font-mono text-[0.68rem] leading-none text-[#9aa7b8]">
                                    {group.items.length}
                                  </span>
                                </div>
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                  {group.items.map(({ item, figNum }, idxInGroup) => {
                                    const isFull =
                                      group.items.length === 1 ||
                                      (group.items.length % 2 === 1 && idxInGroup === 0);
                                    return renderMediaCard(item, figNum, isFull, project.title);
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {flatIndexed.map(({ item, figNum }, idx) => {
                              const isFull =
                                flatIndexed.length === 1 ||
                                (flatIndexed.length % 2 === 1 && idx === 0);
                              return renderMediaCard(item, figNum, isFull, project.title);
                            })}
                          </div>
                        )}
                      </section>

                      {/* At a Glance */}
                      {project.atGlance && project.atGlance.length > 0 && (
                        <section className="rounded-xl border border-white/[0.08] bg-[#131826] p-6 md:px-7">
                          <h4 className="mb-4 font-sans text-[1.25rem] font-semibold tracking-[-0.015em] text-[#c4b5fd]">
                            At a Glance
                          </h4>
                          <dl className="m-0 grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
                            {project.atGlance.map((row) => (
                              <div key={row.label} className="border-b border-white/[0.08] pb-3">
                                <dt className="mb-1 font-mono text-[0.72rem] text-[#6f7d90]">
                                  {row.label}
                                </dt>
                                <dd className="m-0 text-[0.95rem] text-[#f1f5f9]">
                                  {row.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </section>
                      )}

                      {/* System Architecture & Engineering Details */}
                      {project.subsystems && project.subsystems.length > 0 && (
                        <section className="rounded-xl border border-white/[0.08] bg-[#131826] p-6 md:px-7">
                          <h4 className="mb-4 font-sans text-[1.25rem] font-semibold tracking-[-0.015em] text-[#c4b5fd]">
                            System Architecture &amp; Engineering Details
                          </h4>
                          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {project.subsystems.map((sub) => (
                              <article
                                key={sub.title}
                                className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0b0e14]/55 p-5"
                              >
                                <div>
                                  <h5 className="mb-2 text-[0.98rem] font-semibold text-[#f1f5f9]">
                                    {sub.title}
                                  </h5>
                                  <p className="mb-3.5 text-[0.88rem] leading-[1.58] text-[#9aa7b8]">
                                    {sub.body}
                                  </p>
                                </div>
                                <span className="border-t border-white/[0.08] pt-2.5 font-mono text-[0.72rem] text-[#60a5fa]">
                                  {sub.specs}
                                </span>
                              </article>
                            ))}
                          </div>
                        </section>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Lightbox
        items={lightboxImages}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onStep={(delta) =>
          setLightboxIdx((prev) =>
            prev !== null ? (prev + delta + lightboxImages.length) % lightboxImages.length : null,
          )
        }
      />
    </>
  );
}
