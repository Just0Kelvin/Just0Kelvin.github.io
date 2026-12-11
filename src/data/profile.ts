import type { ExperienceItem, SkillGroup } from "../types/portfolio";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "software",
    label: "Software",
    accentClass: "border-l-[#3b82f6]",
    items: [
      "SolidWorks (CAD/FEA)",
      "ANSYS Fluent (CFD)",
      "Fusion 360",
      "COMSOL",
      "Excel / Visio",
      "LaTeX",
    ],
  },
  {
    id: "programming",
    label: "Programming",
    accentClass: "border-l-[#8b5cf6]",
    items: [
      "Python (NumPy, SciPy, OpenCV, Matplotlib)",
      "MATLAB",
      "C++",
      "Java",
      "Arduino",
      "G-Code",
      "Visual Basic",
    ],
  },
  {
    id: "hardware",
    label: "Machining & Fab",
    accentClass: "border-l-[#f59e0b]",
    items: [
      "CNC Mill",
      "Haas Desktop Mill",
      "Manual Lathe",
      "GD&T",
      "Composites Manufacturing",
      "3D Printing",
      "Lean Six Sigma",
    ],
  },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: "airborne",
    company: "Airborne Systems",
    role: "Space & Recovery Engineer Intern",
    date: "June 2026 – Aug 2026",
    location: "Santa Ana, CA",
    logoSrc: "./assets/airborne%20systems%20image.png",
    logoAlt: "Airborne Systems logo",
    logoVariant: "airborne",
    bullets: [
      "Built a 3D trajectory visualizer and telemetry dashboard in Python using quaternion orientation and velocity data to evaluate parachute and capsule descent dynamics.",
      "Designed and 3D-printed custom sensor mounting fixtures in SolidWorks for repeated test runs.",
      "Developed a Python flight-data extraction pipeline to parse IMU (accelerometer, gyroscope) and GPS metadata from GoPro .MP4 footage, characterizing deployment shock and loading events.",
      "Executed 100+ uniaxial tensile tests on recovery material to characterize ultimate tensile strength and applied low-pass filtering to raw sensor data for flight-test reporting.",
    ],
  },
  {
    id: "honeywell",
    company: "Honeywell Aerospace",
    role: "Systems Engineer Intern",
    date: "June 2025 – Aug 2025",
    location: "Torrance, CA",
    logoSrc: "./assets/honeywell%20iamge.png",
    logoAlt: "Honeywell Aerospace logo",
    logoVariant: "honeywell",
    bullets: [
      "Implemented a machine learning model in Python and integrated it with Honeywell’s thermodynamic systems software, accelerating thermal cycle solver run times.",
      "Validated thermodynamic system performance by conducting steady-state vapor compression cycle analyses, ensuring all models satisfied program design requirements.",
    ],
  },
];

export const LEADERSHIP_EXPERIENCE: ExperienceItem[] = [
  {
    id: "gaucho-racing",
    company: "Gaucho Racing | UCSB's Formula SAE Team",
    role: "Aerodynamics Lead",
    date: "Oct 2023 – Present",
    location: "Santa Barbara, CA",
    logoSrc: "./assets/gacuho%20racing%20image.jpg",
    logoAlt: "UCSB Gaucho Racing logo",
    logoVariant: "gaucho",
    bullets: [
      "Led a 20+ member team in the end-to-end design and manufacturing of the vehicle aerodynamics package, overseeing bodywork, wing structures, and undertray diffusers.",
      "Designed aero components in SolidWorks, conducted ANSYS CFD simulations to increase downforce, and ran FEA and hand calculations to validate mounting structure factors of safety.",
      "Directed manufacturing efforts including mold fabrication, carbon fiber/fiberglass wet layup, vacuum bagging, and post-processing.",
    ],
  },
  {
    id: "teledyne-capstone-exp",
    company: "Teledyne Space Imaging Senior Capstone",
    role: "Co-Team Leader · Wafer Shimming Automation Robot",
    date: "Sept 2026 – Present",
    location: "Santa Barbara, CA",
    logoSrc: "./assets/teledyne%20image.png",
    logoAlt: "Teledyne Space Imaging logo",
    logoVariant: "teledyne",
    bullets: [
      "Designing an automated robotic cell (Dobot MG400 arm and Zaber XY-θ stage) to align, press, and check infrared sensor wafer/shim stacks within ±50 µm slip and ±20 µm height.",
      "Integrating closed-loop OpenCV fiducial alignment with a telecentric camera, a wrist-mounted FUTEK load cell for controlled pressing, and non-contact height verification.",
    ],
  },
  {
    id: "ucsb-urca",
    company: "UCSB's Undergraduate Research | URCA",
    role: "Lead Researcher",
    date: "Nov 2024 – May 2025",
    location: "Santa Barbara, CA",
    logoSrc: "./assets/ucsb%20logo.jpg",
    logoAlt: "UC Santa Barbara logo",
    logoVariant: "ucsb",
    bullets: [
      "Led a 4-member multidisciplinary research team in the design and optimization of the nose cone and undertray diffuser, earning a $2,000 research grant and meeting all project milestones.",
    ],
  },
];
