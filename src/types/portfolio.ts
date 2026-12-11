export type ProjectAccent = "blue" | "purple" | "cyan" | "amber";

export type TagCategory = "aero" | "robotics" | "controls" | "fabrication";

export interface ProjectTag {
  label: string;
  category: TagCategory;
}

export interface ProjectAtGlanceItem {
  label: string;
  value: string;
}

export interface ProjectSubsystem {
  title: string;
  body: string;
  specs: string;
}

export type ProjectMediaItem =
  | {
      group?: string;
      type: "image";
      src: string;
      alt: string;
      caption: string;
      lightBackdrop?: boolean;
    }
  | {
      group?: string;
      type: "video";
      src: string;
      caption: string;
    }
  | {
      group?: string;
      type: "video-link";
      thumb: string;
      url: string;
      alt?: string;
      caption: string;
    }
  | {
      group?: string;
      type: "youtube";
      videoId: string;
      url?: string;
      caption: string;
    };

export interface Project {
  id: string;
  number: string;
  accent: ProjectAccent;
  status?: string;
  bannerTheme?: string;
  tags: ProjectTag[];
  title: string;
  subtitle?: string;
  summary: string;
  metric?: string;
  thumbnail: string;
  thumbnailAlt?: string;
  thumbnailLight?: boolean;
  thumbnailContain?: boolean;
  thumbnailBlurFill?: boolean;
  thumbnailBg?: string;
  thumbnailScale?: number;
  role?: string;
  timeline?: string;
  metricsStrip?: Array<{ value: string; label: string }>;
  atGlance?: ProjectAtGlanceItem[];
  overview?: string;
  highlights?: string[];
  subsystems?: ProjectSubsystem[];
  media: ProjectMediaItem[];
}

export interface SkillGroup {
  id: "software" | "programming" | "hardware";
  label: string;
  accentClass: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  date: string;
  location: string;
  logoSrc: string;
  logoAlt: string;
  logoVariant: "airborne" | "honeywell" | "gaucho" | "teledyne" | "ucsb";
  bullets: string[];
}
