import type { Project } from "../types/portfolio";

export const PROJECTS: Project[] = [
  {
    "id": "fsae-aerodynamics",
    "number": "01",
    "accent": "blue",
    "bannerTheme": "linear-gradient(135deg, rgba(37, 99, 235, 0.32) 0%, rgba(139, 92, 246, 0.24) 100%)",
    "tags": [
      {
        "label": "AERODYNAMICS",
        "category": "aero"
      },
      {
        "label": "CFD / FEA",
        "category": "aero"
      },
      {
        "label": "COMPOSITES",
        "category": "fabrication"
      }
    ],
    "title": "GR26 Formula SAE Aerodynamics Package",
    "subtitle": "Gaucho Racing (UCSB Formula SAE) · Full Vehicle Aerodynamics & Composite Tooling",
    "summary": "Designs and builds the carbon-fiber wings, nose cone, and undertray that generate downforce for UCSB's Formula SAE electric race car.",
    "metric": "20+ member aero team led · Front wing, nose cone, sidepods & rear wing",
    "thumbnail": "./assets/Screenshot%202026-12-11%20023834.png",
    "thumbnailAlt": "UC Santa Barbara Gaucho Racing Formula SAE Car 104 with full carbon aerodynamic package",
    "role": "Aerodynamics Lead · Gaucho Racing",
    "timeline": "Oct 2023 – Present",
    "metricsStrip": [
      {
        "value": "20+",
        "label": "Engineers led across bodywork, wings, and undertray diffuser subteams"
      },
      {
        "value": "4 Subsystems",
        "label": "Front wing, nose cone, sidepod undertray, and multi-element rear wing"
      },
      {
        "value": "CFD → Track",
        "label": "Validated from ANSYS Fluent & FEA through vacuum-bagged carbon layup"
      }
    ],
    "atGlance": [
      {
        "label": "Role",
        "value": "Aerodynamics Lead (Oct 2023 – Present)"
      },
      {
        "label": "Organization",
        "value": "Gaucho Racing · UCSB Formula SAE"
      },
      {
        "label": "CAD & Simulation",
        "value": "SolidWorks CAD/FEA, ANSYS Fluent (CFD)"
      },
      {
        "label": "Manufacturing",
        "value": "Laser-cut mold bucks, CF/FG wet layup, vacuum bagging"
      }
    ],
    "overview": "Led a 20+ member subteam from SolidWorks packaging and ANSYS Fluent CFD through mold fabrication and vacuum-bagged carbon/fiberglass layup for UCSB's Formula SAE race car.",
    "highlights": [
      "Designed front wing, nose cone, sidepods, and rear wing mounts in SolidWorks and validated safety factors via FEA and hand calculations.",
      "Conducted iterative ANSYS Fluent CFD studies to raise downforce while managing open-wheel wake.",
      "Directed laser-cut mold plugs, wet layups, vacuum bagging, and demolding for track-ready bodywork."
    ],
    "subsystems": [
      {
        "title": "Front Wing & Nose Cone",
        "body": "Packaged multi-element front wing and low-drag nose cone around front suspension pushrods for clean airflow entry.",
        "specs": "Carbon skin · Laser-cut mold tooling"
      },
      {
        "title": "Undertray & Sidepods",
        "body": "Ground-effect undertray channels and sidepods shaped to sustain suction pressure and clean cooling exit flow.",
        "specs": "Undertray diffuser · Chassis-mounted tabs"
      },
      {
        "title": "CFD & Structural FEA",
        "body": "ANSYS Fluent studies paired with SolidWorks FEA and hand calculations on mounting brackets under peak aero loads.",
        "specs": "ANSYS Fluent · Static load FOS validation"
      },
      {
        "title": "Composite Manufacturing",
        "body": "CNC/laser-cut formers, shaped XPS foam bucks, carbon and fiberglass wet layup, vacuum bagging, and trimming.",
        "specs": "Wet layup · Vacuum bagging · Demolding"
      }
    ],
    "media": [
      {
        "group": "Designs",
        "type": "image",
        "src": "./assets/gr26-full-aero-original-transparent.png",
        "alt": "GR26 full carbon aerodynamic assembly CAD render",
        "caption": "GR26 full-vehicle SolidWorks aero assembly.",
        "lightBackdrop": true
      },
      {
        "group": "Designs",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20020250.png",
        "alt": "Exploded front wing CAD showing XPS core, Nomex honeycomb core, aluminum mount, and PETG-CF parts",
        "caption": "Exploded front wing assembly: XPS foam core, 1/4-in Nomex honeycomb endplates, 6061-T6 mount, and PETG-CF ribs/outwash flap.",
        "lightBackdrop": true
      },
      {
        "group": "Designs",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20020305.png",
        "alt": "Exploded rear wing CAD showing 2-ply carbon skin, XPS foam core, aluminum ribs, and Nomex honeycomb endplates",
        "caption": "Exploded rear wing assembly: 2-ply carbon skins over XPS foam, aluminum/PETG ribs, and 1/8-in Nomex honeycomb endplates.",
        "lightBackdrop": true
      },
      {
        "group": "Designs",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20020312.png",
        "alt": "Exploded undertray CAD showing carbon side skirts, tie rods, welded trick tabs, and PETG-CF ribs",
        "caption": "Exploded undertray CAD: carbon fiber side skirts, welded chassis trick tabs, tie rods, XPS outlet core, and PETG-CF ribs.",
        "lightBackdrop": true
      },
      {
        "group": "Simulations",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20021116.png",
        "alt": "Full-vehicle 3D ANSYS Fluent velocity streamlines from 0 to 20 m/s",
        "caption": "ANSYS Fluent 3D velocity streamlines [0–20 m/s] over the front wing, nose cone, sidepods, and rear wing.",
        "lightBackdrop": true
      },
      {
        "group": "Simulations",
        "type": "image",
        "src": "./assets/013.3.png",
        "alt": "ANSYS Fluent velocity streamlines around front wing and nose cone",
        "caption": "ANSYS Fluent CFD velocity streamlines [0–20 m/s] over the front wing, nose cone, and wheel wake.",
        "lightBackdrop": true
      },
      {
        "group": "Simulations",
        "type": "image",
        "src": "./assets/image.png",
        "alt": "ANSYS Fluent underbody static pressure contour",
        "caption": "ANSYS Fluent underbody static pressure contour [-450 to +170 Pa] showing low-pressure suction zones.",
        "lightBackdrop": true
      },
      {
        "group": "Simulations",
        "type": "image",
        "src": "./assets/lateral%20force%20fea%20on%20front%20wing%20250N.png",
        "alt": "SolidWorks FEA static displacement on front wing under 2g lateral cornering",
        "caption": "Front wing FEA under 2g lateral cornering load (max displacement 0.379 mm).",
        "lightBackdrop": true
      },
      {
        "group": "Simulations",
        "type": "image",
        "src": "./assets/lateral%20force%20fea%20on%20rear%20wing.png",
        "alt": "SolidWorks FEA static displacement on rear wing assembly",
        "caption": "Rear wing and swan-neck mount FEA static displacement (max 0.255 mm).",
        "lightBackdrop": true
      },
      {
        "group": "Manufacturing",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20023834.png",
        "alt": "UC Santa Barbara Gaucho Racing Formula SAE Car 104 with full carbon aerodynamic package",
        "caption": "Track-ready Gaucho Racing #104 at Formula SAE Michigan with full carbon aero package.",
        "lightBackdrop": false
      },
      {
        "group": "Manufacturing",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20023912.png",
        "alt": "UCSB Gaucho Racing aerodynamics team members with Car 104 at Formula SAE Michigan",
        "caption": "Gaucho Racing aerodynamics subteam members with Car #104 at Formula SAE Michigan.",
        "lightBackdrop": false
      },
      {
        "group": "Manufacturing",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20020325.png",
        "alt": "Finished carbon fiber rear wing assembly displaying UCSB Undergraduate Research livery",
        "caption": "Finished carbon fiber rear wing assembly with aluminum truss mount and UCSB Undergraduate Research sponsorship livery.",
        "lightBackdrop": false
      },
      {
        "group": "Manufacturing",
        "type": "image",
        "src": "./assets/resin%20infusion%20testing.jpg",
        "alt": "Vacuum-assisted resin infusion test panel setup",
        "caption": "Vacuum-assisted resin infusion test setup with vacuum pump, catch pot, and carbon layup.",
        "lightBackdrop": false
      },
      {
        "group": "Manufacturing",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20020348.png",
        "alt": "Nomex honeycomb cores bonded onto carbon fiber endplates during wet layup",
        "caption": "Endplate sandwich construction bonding Nomex honeycomb cores onto carbon fiber skins during wet layup.",
        "lightBackdrop": false
      },
      {
        "group": "Manufacturing",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20013549.png",
        "alt": "Laser-cut wooden nose cone mold bulkheads",
        "caption": "Laser-cut wooden bulkheads (NC_Mold) for the nose cone plug.",
        "lightBackdrop": false
      },
      {
        "group": "Manufacturing",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20013553.png",
        "alt": "Assembled pink foam nose cone plug",
        "caption": "Shaped XPS foam nose cone plug prior to surface sealing and layup.",
        "lightBackdrop": false
      },
      {
        "group": "Manufacturing",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20013601.png",
        "alt": "Team performing fiberglass wet layup on nose cone",
        "caption": "Resin wet layup across the nose cone composite mold.",
        "lightBackdrop": false
      },
      {
        "group": "Manufacturing",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20013556.png",
        "alt": "Carbon fiber wet layup on undertray mold",
        "caption": "Carbon fiber wet layup on the undertray/sidepod diffuser mold.",
        "lightBackdrop": false
      },
      {
        "group": "Manufacturing",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20013539.png",
        "alt": "Demolding composite aerodynamic structure",
        "caption": "Demolding and trimming cured composite aero surfaces.",
        "lightBackdrop": false
      },
      {
        "group": "Manufacturing",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20013605.png",
        "alt": "Finished composite nose cone test-fitted on chassis",
        "caption": "Cured composite nose cone shell test-fitted onto the spaceframe chassis.",
        "lightBackdrop": false
      }
    ]
  },
  {
    "id": "hydration-bot",
    "number": "02",
    "accent": "purple",
    "bannerTheme": "linear-gradient(135deg, rgba(139, 92, 246, 0.34) 0%, rgba(59, 130, 246, 0.24) 100%)",
    "tags": [
      {
        "label": "ROBOTICS & VISION",
        "category": "robotics"
      },
      {
        "label": "CONTROLS",
        "category": "controls"
      },
      {
        "label": "SOLIDWORKS",
        "category": "fabrication"
      }
    ],
    "title": "Hydration Bot: Vision-Guided 2-DOF Fluid Turret",
    "subtitle": "UCSB ME 153 Capstone Project · Closed-Loop Computer Vision & Fluid Targeting",
    "summary": "An automated turret that tracks your face with a webcam and sprays a targeted stream of water when you open your mouth.",
    "metric": "100% hit rate at 12 in · 90% at 24 in · 3-stage SolidWorks CAD evolution",
    "thumbnail": "./assets/image-16.jpg",
    "thumbnailAlt": "3D-printed purple 2-DOF pan-tilt turret with mounted webcam",
    "role": "Mechanical & Controls Engineer",
    "timeline": "Spring 2026 · UCSB ME 153",
    "metricsStrip": [
      {
        "value": "100%",
        "label": "Target hit accuracy inside 12 in range during courtyard testing"
      },
      {
        "value": "90%",
        "label": "Target accuracy at 24 in before jet breakup past 30 in"
      },
      {
        "value": "3 CAD Stages",
        "label": "Iterative SolidWorks turret redesigns improving torque & stiffness"
      }
    ],
    "atGlance": [
      {
        "label": "Course / Team",
        "value": "UCSB ME 153 · 4-person engineering team"
      },
      {
        "label": "Vision Stack",
        "value": "Python, OpenCV, MediaPipe Face Landmarker"
      },
      {
        "label": "Actuation",
        "value": "2-DOF high-torque servos + 12V diaphragm pump"
      },
      {
        "label": "Power & Logic",
        "value": "12V 8A PSU, 5V buck converter, Arduino (D2–D4)"
      }
    ],
    "overview": "Built an automated hands-free hydration turret using real-time MediaPipe facial landmarking and Arduino actuation to aim a 2-DOF nozzle and pulse water only when the user's mouth opens.",
    "highlights": [
      "Upgraded SG90 servos to higher-torque servos and reinforced the 3D-printed housing with lateral supports across three CAD iterations.",
      "Switched from vinyl to compliant silicone tubing to reduce pan-tilt bending resistance.",
      "Implemented proportional control with dead-zone and drop-off compensation, hitting 100% accuracy at 12 in and 90% at 24 in."
    ],
    "subsystems": [
      {
        "title": "2-DOF Pan-Tilt CAD",
        "body": "Progressed across three SolidWorks iterations to an enclosed shroud with dual supports, camera mount, and nozzle clamp.",
        "specs": "3D-printed PLA · High-torque servos"
      },
      {
        "title": "Vision & Control Loop",
        "body": "MediaPipe Face Landmarker tracks mouth center/open state in Python with proportional control and ballistic drop-off offset.",
        "specs": "OpenCV · MediaPipe · Dead-zone filter"
      },
      {
        "title": "Power & Fluid Schematic",
        "body": "12V 8A supply drives the pump via Arduino relay (D4) while a 5V buck converter powers the controller and servos (D2/D3).",
        "specs": "12V 8A · 5V Buck · Silicone lines"
      },
      {
        "title": "Empirical Distance Testing",
        "body": "Measured stream accuracy across 12–39 in: 100% at 12 in, 90% at 24 in, and 60% at 30 in.",
        "specs": "12–39 in sweep · Quadratic fit"
      }
    ],
    "media": [
      {
        "group": "CAD & Schematics",
        "type": "image",
        "src": "./assets/pan-tilt-stage-1.webp",
        "alt": "Pan-tilt SolidWorks CAD iteration 1",
        "caption": "CAD Iteration 1: Initial open-frame servo bracket.",
        "lightBackdrop": true
      },
      {
        "group": "CAD & Schematics",
        "type": "image",
        "src": "./assets/pan-tilt-stage-2.webp",
        "alt": "Pan-tilt SolidWorks CAD iteration 2",
        "caption": "CAD Iteration 2: Enclosed shroud and dual-upright yoke.",
        "lightBackdrop": true
      },
      {
        "group": "CAD & Schematics",
        "type": "image",
        "src": "./assets/pan-tilt-stage-3.webp",
        "alt": "Pan-tilt SolidWorks CAD iteration 3",
        "caption": "CAD Iteration 3: Reinforced turret with integrated nozzle clamp and camera mount.",
        "lightBackdrop": true
      },
      {
        "group": "CAD & Schematics",
        "type": "image",
        "src": "./assets/image-18.jpg",
        "alt": "Hydration Bot electrical and fluid system schematic",
        "caption": "Electrical and fluid schematic (12V/5V rails, Arduino, relay, servos, pump).",
        "lightBackdrop": false
      },
      {
        "group": "Hardware & Testing",
        "type": "image",
        "src": "./assets/image-16.jpg",
        "alt": "Final purple 3D-printed pan-tilt turret assembly",
        "caption": "Final 3D-printed 2-DOF pan-tilt turret build with mounted webcam.",
        "lightBackdrop": false
      },
      {
        "group": "Hardware & Testing",
        "type": "image",
        "src": "./assets/image-14.jpg",
        "alt": "Live courtyard water stream targeting demonstration",
        "caption": "Live outdoor courtyard targeting test.",
        "lightBackdrop": false
      },
      {
        "group": "Hardware & Testing",
        "type": "image",
        "src": "./assets/image-17.jpg",
        "alt": "Success Rate vs Distance quadratic fit chart",
        "caption": "Targeting accuracy vs. distance: 100% at 12 in and 90% at 24 in.",
        "lightBackdrop": false
      },
      {
        "group": "Hardware & Testing",
        "type": "image",
        "src": "./assets/image-15.jpg",
        "alt": "Distraught Grapes ME 153 team with project poster",
        "caption": "ME 153 Expo presentation with hardware build and poster.",
        "lightBackdrop": false
      }
    ]
  },
  {
    "id": "teledyne-capstone",
    "number": "03",
    "accent": "purple",
    "status": "IN PROGRESS",
    "bannerTheme": "linear-gradient(135deg, rgba(59, 130, 246, 0.30) 0%, rgba(168, 85, 247, 0.28) 100%)",
    "tags": [
      {
        "label": "ROBOTICS & VISION",
        "category": "robotics"
      },
      {
        "label": "CONTROLS",
        "category": "controls"
      },
      {
        "label": "AUTOMATION",
        "category": "fabrication"
      }
    ],
    "title": "Teledyne Space Imaging: Wafer Shimming Automation Robot",
    "subtitle": "UCSB ME 189A Senior Capstone · Precision Alignment & Force-Controlled Stacking Cell",
    "summary": "A robotic assembly cell that picks up infrared sensor wafers, aligns them with a camera and motorized stage, and presses them together within micron tolerances.",
    "metric": "±50 µm slip & ±20 µm height target · Dobot MG400, FUTEK load cell & Zaber XY-θ stage",
    "thumbnail": "./assets/Screenshot%202026-12-11%20014328.png",
    "thumbnailLight": false,
    "thumbnailScale": 1.02,
    "thumbnailAlt": "Dobot MG400 4-axis desktop robotic arm with vacuum gripper",
    "role": "Co-Team Leader & Arm/Press Lead · Teledyne Capstone",
    "timeline": "Sept 2026 – Present",
    "metricsStrip": [
      {
        "value": "±50 µm",
        "label": "Lateral slip tolerance across 80 × 80 mm silicon, stainless & ROIC stacks"
      },
      {
        "value": "±20 µm",
        "label": "Target stack height tolerance verified via non-contact laser sensor"
      },
      {
        "value": "Dobot + XY-θ",
        "label": "Vision-closed Zaber XY-θ stage compensates for arm ±0.05 mm repeatability"
      }
    ],
    "atGlance": [
      {
        "label": "Role",
        "value": "Co-Team Leader · Arm & Controlled Press Lead"
      },
      {
        "label": "Robot & Gripper",
        "value": "Dobot MG400 + Vacuum Suction Cup + FUTEK LCM100"
      },
      {
        "label": "Precision Stage",
        "value": "Zaber 2× X-LSM100A (XY) + X-RSW60A (θ)"
      },
      {
        "label": "Vision & Software",
        "value": "0.5× Telecentric Lens, 2.8 MP Blackfly S, Python/OpenCV"
      }
    ],
    "overview": "Co-leading a 5-person capstone team building a proof-of-concept robotic cell for Teledyne Scientific & Imaging to align, press, and inspect infrared sensor wafer/shim stacks (silicon shim, stainless steel shim, and ROIC) after manual epoxy application.",
    "highlights": [
      "Replacing manual microscope alignment with a closed-loop measure, correct, and re-check cycle combining a Dobot MG400 arm, telecentric OpenCV fiducial tracking, and a Zaber XY-θ stage.",
      "Integrating an in-line FUTEK wrist load cell to cap press force on fragile wafers, plus a non-contact laser height check.",
      "Completed RoboDK reach simulation, vacuum cup FEA, virtual stage correction loop, and 100% fiducial tracking in prototype software ahead of spring hardware integration."
    ],
    "subsystems": [
      {
        "title": "Dobot MG400 & Wrist Load Cell",
        "body": "4-axis arm picks 80 × 80 mm layers via vacuum cup while an in-line FUTEK load cell stops Z-descent at target press force.",
        "specs": "Dobot MG400 · Vacuum cup · FUTEK LCM100"
      },
      {
        "title": "Telecentric Fiducial Vision",
        "body": "Fixed 2.8 MP camera with 0.5× telecentric lens and coaxial light tracks laser-marked fiducials in Python/OpenCV.",
        "specs": "9.0 µm/px · Offline Python + OpenCV"
      },
      {
        "title": "Zaber XY-θ Correction Stage",
        "body": "Stacked linear and rotary stages cancel X, Y, and θ alignment error below the ±50 µm slip budget before lowering.",
        "specs": "< 3 µm linear · < 0.02° rotary repeat"
      },
      {
        "title": "Height Check & Bond Line",
        "body": "Bead-filled room-temperature epoxy (127 µm spacer beads) sets thickness while a laser sensor checks post-press height.",
        "specs": "Loctite EA 9359.3 · Laser height check"
      }
    ],
    "media": [
      {
        "group": "System Design & Architecture",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20014328.png",
        "alt": "Dobot MG400 desktop robot arm with vacuum gripper",
        "caption": "Dobot MG400 4-axis desktop arm selected for vacuum pickup and controlled pressing.",
        "lightBackdrop": false
      },
      {
        "group": "System Design & Architecture",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20014334.png",
        "alt": "CAD model of stacked Zaber XY-theta stage",
        "caption": "CAD assembly of the Zaber XY-θ stage (2× X-LSM100A linear stages, X-RSW60A rotary stage, and stack plate).",
        "lightBackdrop": true
      },
      {
        "group": "System Design & Architecture",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20014309.png",
        "alt": "Fiducial alignment loop comparing stack and hovering part",
        "caption": "Two-step fiducial alignment loop: image stack, image hovering part, and cancel offset with XY-θ stage.",
        "lightBackdrop": true
      },
      {
        "group": "System Design & Architecture",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20014229.png",
        "alt": "Wafer and shim stack tolerance diagram showing ±50 um slip and ±20 um height",
        "caption": "Stack architecture and Teledyne tolerances (±50 µm lateral slip, ±20 µm stack height).",
        "lightBackdrop": true
      },
      {
        "group": "Prototype Videos",
        "type": "video",
        "src": "./assets/teledyne-fiducial-demo.mp4",
        "caption": "Prototype V0: OpenCV fiducial detection and alignment offset tracking demo."
      },
      {
        "group": "Prototype Videos",
        "type": "video",
        "src": "./assets/teledyne-robot-arm-demo.mp4",
        "caption": "Robot arm pick-and-place prototype motion demonstration."
      },
      {
        "group": "Prototype Videos",
        "type": "video-link",
        "thumb": "./assets/teledyne-vacuum-thumb.jpg",
        "url": "https://www.youtube.com/watch?v=IKLXsZwzbGA",
        "alt": "Capstone Vacuum Gripper Prototype lifting sample shim",
        "caption": "Prototype E1: Capstone vacuum gripper pickup demonstration."
      }
    ]
  },
  {
    "id": "urca-aero-cfd",
    "number": "04",
    "accent": "cyan",
    "bannerTheme": "linear-gradient(135deg, rgba(20, 184, 166, 0.30) 0%, rgba(59, 130, 246, 0.25) 100%)",
    "tags": [
      {
        "label": "CFD SIMULATION",
        "category": "aero"
      },
      {
        "label": "DATA & ANALYSIS",
        "category": "controls"
      },
      {
        "label": "RESEARCH",
        "category": "robotics"
      }
    ],
    "title": "Nose Cone & Undertray Diffuser Optimization",
    "subtitle": "UCSB Undergraduate Research (URCA) · GR25 Ground-Effect Flow & Composite Integration",
    "summary": "Researched and built an elevated nose cone and Venturi undertray using ANSYS Fluent CFD to increase downforce by 58% and cut drag by 19.4%.",
    "metric": "$2,000 URCA grant · +58% downforce · -19.4% drag vs. GR24",
    "thumbnail": "./assets/Screenshot%202026-12-11%20021116.png",
    "thumbnailLight": true,
    "thumbnailAlt": "ANSYS Fluent 3D velocity streamlines around Formula SAE nose cone, undertray, and wings",
    "role": "Lead Researcher · UCSB URCA",
    "timeline": "Nov 2024 – May 2025",
    "metricsStrip": [
      {
        "value": "+58% DF",
        "label": "449.6 N full-car downforce vs. 284 N on prior GR24 aero package"
      },
      {
        "value": "-19.4% Drag",
        "label": "164.4 N total drag vs. 204 N prior baseline in ANSYS Fluent"
      },
      {
        "value": "$2,000",
        "label": "UCSB URCA grant awarded for a 4-member research team"
      }
    ],
    "atGlance": [
      {
        "label": "Role & Advisor",
        "value": "Lead Researcher · Advisor: Prof. Frederic Gibou (UCSB)"
      },
      {
        "label": "Grant",
        "value": "UCSB URCA ($2,000 Undergraduate Research Award)"
      },
      {
        "label": "CFD Results",
        "value": "449.6 N downforce (+58%), 164.4 N drag (-19.4% vs. GR24)"
      },
      {
        "label": "Tools & Fab",
        "value": "ANSYS Fluent (2D/3D), SolidWorks, XPS Molds, CF/FG Layup"
      }
    ],
    "overview": "Funded by a $2,000 UCSB URCA grant, our 4-member team redesigned the GR25 nose cone and Venturi undertray using 2D and 3D ANSYS Fluent CFD, raising full-car downforce to 449.6 N (+58%) while cutting drag by 19.4% over GR24.",
    "highlights": [
      "Elevated the nose cone apex to feed cleaner underbody airflow into the Venturi undertray, adding 60.8 N downforce for 12.03 N drag.",
      "Replaced bolted brackets with quarter-turn Dzus fasteners (<5 s nose removal, 50% mount weight cut) and welded chassis trick tabs for the undertray.",
      "Built 2-in discretized laser-cut wood templates and hotwire-cut XPS foam molds for vacuum-bagged carbon fiber and fiberglass layups."
    ],
    "subsystems": [
      {
        "title": "2D & 3D ANSYS Fluent CFD",
        "body": "Optimized nose apex height and Venturi expansion angles, improving full-car aero from 284 N / 204 N (GR24) to 449.6 N downforce and 164.4 N drag.",
        "specs": "+58% downforce · -19.4% drag"
      },
      {
        "title": "Dzus & Trick-Tab Mounting",
        "body": "Engineered quarter-turn Dzus nose mounts for <5 s removal at 50% lower hardware weight, paired with welded chassis trick tabs and carbon tie rods.",
        "specs": "<5 s removal · 50% weight savings"
      },
      {
        "title": "Sandwich Core & Wing Architecture",
        "body": "Combined XPS foam wing cores, 3D-printed PETG-CF ribs, 6061-T6 mounts, and Nomex honeycomb endplates across front, undertray, and rear assemblies.",
        "specs": "XPS foam · Nomex honeycomb · PETG-CF"
      },
      {
        "title": "Composite Mold & Layup Workflow",
        "body": "Converted sliced CAD profiles into laser-cut wood templates, hotwire-cut XPS male molds, vacuum-bagged carbon/fiberglass skins, and liveried panels.",
        "specs": "Wet layup · Vacuum bagging · URCA Livery"
      }
    ],
    "media": [
      {
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20021116.png",
        "alt": "Full-vehicle 3D ANSYS Fluent velocity magnitude streamlines from 0 to 20 m/s",
        "caption": "Full-car ANSYS Fluent 3D velocity streamlines [0–20 m/s] evaluating nose cone, front wing, sidepod, and rear wing flow.",
        "lightBackdrop": true
      },
      {
        "type": "image",
        "src": "./assets/image.png",
        "alt": "ANSYS Fluent underbody static pressure contour",
        "caption": "Underbody static pressure contour [-450 to +170 Pa] showing ground-effect suction across the front wing and Venturi undertray.",
        "lightBackdrop": true
      },
      {
        "type": "video",
        "src": "./assets/video-01.mp4",
        "caption": "ANSYS 2025 R2 CFD velocity field sweep evaluating tire and aerodynamic wake interaction."
      }
    ]
  },
  {
    "id": "haas-desktop-mill",
    "number": "05",
    "accent": "amber",
    "bannerTheme": "linear-gradient(135deg, rgba(245, 158, 11, 0.30) 0%, rgba(59, 130, 246, 0.22) 100%)",
    "tags": [
      {
        "label": "CNC / CAM",
        "category": "fabrication"
      },
      {
        "label": "G-CODE",
        "category": "controls"
      },
      {
        "label": "SOLIDWORKS",
        "category": "aero"
      }
    ],
    "title": "Haas Desktop Mill Creations (ME 158 CAD/CAM)",
    "subtitle": "UCSB ME 158 · HSMWorks CAM, Handwritten G-Code & 3-Axis CNC Milling",
    "summary": "A collection of precision pockets, multi-tool parts, and 3D domes programmed with CAM software and handwritten G-code on a 3-axis CNC mill.",
    "metric": "Adaptive clearing, mid-op M02 tool change, 100×100 nested G-Code loop & 3D milling",
    "thumbnail": "./assets/Screenshot%202026-12-11%20012932.png",
    "thumbnailLight": true,
    "thumbnailBg": "#e6e6e6",
    "thumbnailAlt": "Haas Desktop Mill 3-axis CNC machine",
    "role": "CAD/CAM Programmer & Machinist",
    "timeline": "Winter 2025 · UCSB ME 158",
    "metricsStrip": [
      {
        "value": "4 Labs",
        "label": "Square pocket CAM, handwritten G-code, multi-tool drilling, and 3D elliptical dome"
      },
      {
        "value": "100×100",
        "label": "Hole array generated via nested M98 subroutines and G83 peck drilling"
      },
      {
        "value": "HSM + FlashCut",
        "label": "Toolpaths verified via stock simulation and FlashCut dry-run before cutting"
      }
    ],
    "atGlance": [
      {
        "label": "Machine",
        "value": "Haas Desktop Mill (3-Axis CNC)"
      },
      {
        "label": "CAM & CAD",
        "value": "SolidWorks + HSMWorks (Post-processed)"
      },
      {
        "label": "Verification",
        "value": "FlashCut CNC MDI & HSMWorks Stock Simulation"
      },
      {
        "label": "Operations",
        "value": "Facing, Adaptive Clearing, Spiral/Radial 3D, Drilling"
      }
    ],
    "overview": "Programmed, simulated, and machined a series of 3-axis CNC parts in ME 158 using SolidWorks, HSMWorks CAM, FlashCut verification, and handwritten G-code subroutines on the Haas Desktop Mill.",
    "highlights": [
      "Built SolidWorks models and HSMWorks Adaptive Clearing toolpaths, checking material removal beforehand with Stock Simulation.",
      "Wrote handwritten G-code verified in FlashCut, including nested M98/M99 subroutine loops and G83 peck cycles for a 100×100 hole pattern.",
      "Implemented M02 program stops for manual mid-operation tool changes between Ø3/16\" flat endmill adaptive clearing and Ø9/64\" drilling."
    ],
    "subsystems": [
      {
        "title": "Square Pocket & Adaptive Clearing",
        "body": "Modeled boss/pocket geometries in SolidWorks and programmed Facing + Adaptive Clearing operations in HSMWorks with Stock Simulation.",
        "specs": "SolidWorks · HSMWorks Adaptive Clearing"
      },
      {
        "title": "Handwritten G-Code & Loops",
        "body": "Authored manual G-code verified in FlashCut, including nested M98/L10/L9 subroutines driving G83 peck drilling across a 100×100 array.",
        "specs": "G83 · M98/M99 loops · FlashCut verified"
      },
      {
        "title": "Multi-Tool M02 Tool Change",
        "body": "Combined hexagonal boss and irregular pocket adaptive clearing with an inserted M02 pause to swap to a Ø9/64\" center drill.",
        "specs": "Ø3/16\" endmill → M02 → Ø9/64\" drill"
      },
      {
        "title": "3D Elliptical Dome Milling",
        "body": "Combined Facing, Adaptive Clearing, Spiral, and Radial 3D toolpaths in HSMWorks to contour a smooth elliptical dome.",
        "specs": "3D Spiral & Radial finishing"
      }
    ],
    "media": [
      {
        "group": "Machine & Machined Parts",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20012932.png",
        "alt": "Haas Desktop Mill CNC machine",
        "caption": "Haas Desktop Mill used for all ME 158 machined test parts.",
        "lightBackdrop": false
      },
      {
        "group": "Machine & Machined Parts",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20012940.png",
        "alt": "Machined square pocket and square boss parts",
        "caption": "Machined Square Pocket and Boss Extrude parts.",
        "lightBackdrop": false
      },
      {
        "group": "Machine & Machined Parts",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20012954.png",
        "alt": "Machined Homework 2 G-code part",
        "caption": "Machined part produced directly from FlashCut-verified handwritten G-code.",
        "lightBackdrop": false
      },
      {
        "group": "Machine & Machined Parts",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20013012.png",
        "alt": "Machined hexagonal boss with drilled hole and irregular pocket",
        "caption": "Finished Homework 3 part machined with mid-operation M02 manual tool change.",
        "lightBackdrop": false
      },
      {
        "group": "Machine & Machined Parts",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20013020.png",
        "alt": "Machined 3D elliptical dome part",
        "caption": "Finished Lab 7 machined 3D elliptical dome.",
        "lightBackdrop": false
      },
      {
        "group": "CAD, CAM & G-Code Verification",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20012948.png",
        "alt": "SolidWorks Square Pocket CAD model",
        "caption": "SolidWorks CAD model for the Square Pocket Adaptive Clearing assignment.",
        "lightBackdrop": true
      },
      {
        "group": "CAD, CAM & G-Code Verification",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20012944.png",
        "alt": "HSMWorks Square Pocket Adaptive Clearing toolpath",
        "caption": "HSMWorks Adaptive Clearing toolpath and corner relief pass.",
        "lightBackdrop": false
      },
      {
        "group": "CAD, CAM & G-Code Verification",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20012959.png",
        "alt": "FlashCut G-code toolpath verification",
        "caption": "FlashCut verification plot of handwritten G-code toolpaths (Homework 2).",
        "lightBackdrop": true
      },
      {
        "group": "CAD, CAM & G-Code Verification",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20013007.png",
        "alt": "HSMWorks Homework 3 multi-tool CAM job",
        "caption": "Homework 3 CAM setup: Face1, Adaptive1 (Ø3/16\" flat), and Drill1 (Ø9/64\" drill).",
        "lightBackdrop": false
      },
      {
        "group": "CAD, CAM & G-Code Verification",
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20013017.png",
        "alt": "HSMWorks Lab 7 3D elliptical dome toolpath",
        "caption": "Lab 7 HSMWorks 3D milling toolpath for the elliptical dome.",
        "lightBackdrop": false
      }
    ]
  },
  {
    "id": "birdie-blaster",
    "number": "06",
    "accent": "cyan",
    "bannerTheme": "linear-gradient(135deg, rgba(59, 130, 246, 0.30) 0%, rgba(20, 184, 166, 0.25) 100%)",
    "tags": [
      {
        "label": "MECHATRONICS",
        "category": "robotics"
      },
      {
        "label": "ARDUINO / H-BRIDGE",
        "category": "controls"
      },
      {
        "label": "SOLIDWORKS",
        "category": "fabrication"
      }
    ],
    "title": "Birdie Blaster: Dual-Flywheel Shuttlecock Launcher",
    "subtitle": "UCSB ME 10 Final Project · Badminton Training Prototype",
    "summary": "A tabletop badminton launcher using two spinning 3D-printed flywheels and an Arduino to shoot shuttlecocks over a net for defense drills.",
    "metric": "Counter-rotating PLA flywheels · H-Bridge DC motor control · SolidWorks drawing & BOM",
    "thumbnail": "./assets/Screenshot%202026-12-11%20012705.png",
    "thumbnailBlurFill": true,
    "thumbnailAlt": "Birdie Blaster ME 10 dual-flywheel badminton launcher prototype",
    "role": "Designer & Builder · UCSB ME 10",
    "timeline": "ME 10 Final Project",
    "metricsStrip": [
      {
        "value": "2 × FA-130",
        "label": "Counter-rotating horizontal DC motors driven via H-bridge for shuttlecock geometry"
      },
      {
        "value": "PLA Flywheels",
        "label": "Custom 3D-printed flywheels documented in SolidWorks BOM & Section A-A drawing"
      },
      {
        "value": "Net-Height",
        "label": "Tripod-elevated manual-feed rig launching reactive drop-shot trajectories"
      }
    ],
    "atGlance": [
      {
        "label": "Course",
        "value": "UCSB ME 10 Final Project"
      },
      {
        "label": "Controller",
        "value": "Arduino Nano + Breadboard + H-Bridge IC"
      },
      {
        "label": "Actuators",
        "value": "2× FA-130 Mini DC Motors (CW / CCW)"
      },
      {
        "label": "Structure",
        "value": "3D-printed PLA flywheels + cardboard deck on tripod"
      }
    ],
    "overview": "Designed and built a manual-feed badminton shuttlecock launcher for reactive defense drills. Dual horizontal flywheels spin in opposite directions via an Arduino H-bridge circuit, launching birdies over net height to simulate drop shots.",
    "highlights": [
      "Aligned dual FA-130 DC motors horizontally rather than vertically to grip the non-spherical shuttlecock cork cleanly.",
      "Wired an H-bridge circuit on breadboard with an Arduino and 9V supply to drive one flywheel clockwise and the other counterclockwise.",
      "Documented the full assembly, Section A-A, exploded view, and 5-part BOM in SolidWorks, and identified PLA friction limits as the key bottleneck for launch range."
    ],
    "subsystems": [
      {
        "title": "Horizontal Dual Flywheels",
        "body": "Counter-rotating 3D-printed PLA wheels mounted horizontally on FA-130 shafts match shuttlecock cork geometry.",
        "specs": "2× PLA flywheels · 2× FA-130 motors"
      },
      {
        "title": "H-Bridge Motor Drive",
        "body": "Arduino Nano and H-bridge IC drive opposing motor polarities from a compact breadboard and 9V power source.",
        "specs": "Arduino · H-Bridge · CW + CCW spin"
      },
      {
        "title": "Elevated Tripod Rig",
        "body": "Compact cardboard deck keeps motor leads short to prevent solder fatigue while a tripod elevates launches to net height.",
        "specs": "Tripod-mounted · Manual drop feed"
      },
      {
        "title": "Design Evaluation",
        "body": "Successfully simulated reactive drop shots; identified low PLA wheel friction and motor torque as next-iteration upgrades.",
        "specs": "Drop-shot trajectory · Friction insight"
      }
    ],
    "media": [
      {
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20012705.png",
        "alt": "Birdie Blaster ME 10 Final Project prototype",
        "caption": "Complete Birdie Blaster prototype with Arduino, breadboard, 9V supply, and dual PLA flywheels.",
        "lightBackdrop": false
      },
      {
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20013213.png",
        "alt": "Overhead view of Birdie Blaster hardware and shuttlecock",
        "caption": "Top-down benchtop layout showing horizontal flywheel gap and shuttlecock scale.",
        "lightBackdrop": false
      },
      {
        "type": "image",
        "src": "./assets/Screenshot%202026-12-11%20012741.png",
        "alt": "SolidWorks engineering drawing and BOM for Birdie Blaster",
        "caption": "SolidWorks engineering drawing (DWG. NO. HW 10) with orthographic views, Section A-A, exploded view, and BOM.",
        "lightBackdrop": true
      }
    ]
  },
  {
    "id": "oscillating-pneumatic-engine",
    "number": "07",
    "accent": "amber",
    "bannerTheme": "linear-gradient(135deg, rgba(245, 158, 11, 0.30) 0%, rgba(139, 92, 246, 0.22) 100%)",
    "tags": [
      {
        "label": "CNC & LATHE MACHINING",
        "category": "fabrication"
      },
      {
        "label": "GD&T",
        "category": "fabrication"
      },
      {
        "label": "MECHANICAL DESIGN",
        "category": "aero"
      }
    ],
    "title": "Machined Brass & Aluminum Pneumatic Engine",
    "subtitle": "Precision Shop Fabrication · Single-Acting Oscillating-Cylinder Air Engine",
    "summary": "A miniature air-powered engine machined from solid brass and aluminum bar stock on a manual lathe and mill.",
    "metric": "Manual lathe & CNC mill fabrication · Custom brass flywheel, cylinder & port block",
    "thumbnail": "./assets/7o7SHYgwtd5wrjgsmVo0qJdQs.webp",
    "thumbnailBlurFill": true,
    "thumbnailAlt": "Machined aluminum and brass oscillating-cylinder pneumatic engine on wooden bench",
    "role": "Machinist & Designer",
    "timeline": "Precision Machining",
    "metricsStrip": [
      {
        "value": "6061 + C360",
        "label": "Aluminum frame/baseplate paired with free-machining brass cylinder & flywheel"
      },
      {
        "value": "Self-Valving",
        "label": "Oscillating cylinder alignment ports eliminate external valve linkages"
      },
      {
        "value": "Lathe + Mill",
        "label": "Turned concentric flywheel/base and milled column/cylinder port faces"
      }
    ],
    "atGlance": [
      {
        "label": "Materials",
        "value": "6061 Aluminum, C360 Brass, Delrin / Polymer"
      },
      {
        "label": "Machine Tools",
        "value": "Manual Engine Lathe, CNC & Manual Mill"
      },
      {
        "label": "Valving",
        "value": "Spring-loaded pivot & internal intake/exhaust ports"
      },
      {
        "label": "Standards",
        "value": "GD&T datum-based fixturing & inspection"
      }
    ],
    "overview": "Fabricated a compact oscillating-cylinder pneumatic engine from aluminum and brass stock to practice manual turning, milling, datum fixturing, and sliding-port valving.",
    "highlights": [
      "Turned the aluminum baseplate, stepped brass flywheel, and crank hub on a manual lathe for low runout.",
      "Milled the aluminum upright and brass cylinder block with aligned intake/exhaust ports and a low-friction polymer bearing interface.",
      "Integrated a barbed pneumatic supply inlet and spring-loaded tensioning valve for smooth operation."
    ],
    "subsystems": [
      {
        "title": "Baseplate & Upright Column",
        "body": "Turned 6061 aluminum baseplate and datum-squared column supporting the crank axle and cylinder pivot.",
        "specs": "6061-T6 Aluminum · Datum-squared"
      },
      {
        "title": "Brass Cylinder & Port Block",
        "body": "Milled C360 brass cylinder block with flat mating face rocking across intake and exhaust ports.",
        "specs": "C360 Brass · Sliding-port seal"
      },
      {
        "title": "Flywheel & Crank Interface",
        "body": "Lathe-turned brass flywheel stores rotational inertia to carry the crank pin smoothly past dead center.",
        "specs": "Manual lathe · Stepped brass flywheel"
      },
      {
        "title": "Piston, Bearing & Valve Spring",
        "body": "Low-friction polymer piston/bearing interface and spring-loaded rear tension screw keep ports sealed.",
        "specs": "Delrin interface · Barbed air inlet"
      }
    ],
    "media": [
      {
        "type": "image",
        "src": "./assets/7o7SHYgwtd5wrjgsmVo0qJdQs.webp",
        "alt": "Finished machined aluminum and brass oscillating-cylinder engine",
        "caption": "Completed machined oscillating-cylinder engine (C360 brass & 6061 aluminum).",
        "lightBackdrop": false
      }
    ]
  }
];
