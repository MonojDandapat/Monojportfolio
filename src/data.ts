import { Project, SkillCategory, EducationItem, ExperienceItem, Certification, Achievement, GalleryItem } from './types';

const profilePicUrl = "/images/IMG_2116.JPG";
const aqiMeterImg = "/images/aqi-meter.jpeg";
const vivadoFpgaImg = "/images/fpga.jpeg";
const forestFireImg = "/images/forest.jpeg";
const smartRepairImg = "/images/myprotfolio.jpeg";
const miningMaskImg = "/images/mask.jpeg";
const vlsiPng = "/images/vlsi.png";

export const personalInfo = {
  name: "Monoj Dandapat",
  title: "Electronics & Telecommunication Engineer",
  subtitle: "Transforming Ideas into Innovation",
  email: "manojdandapat46@gmail.com",
  github: "https://github.com/MonojDandapat", // Based on user email/details
  linkedin: "https://www.linkedin.com/in/monoj-dandapat-2ba7a025b/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BcrivvjKNRfu%2F%2B2PyF5eHaQ%3D%3D",
  location: "Durgapur,WB, India",
  profilePictureUrl: profilePicUrl,

  resumeUrl: "/resume/Monoj_Dandapat_Resume.pdf",
  summary: "A passionate and driven engineering student with a strong interest in developing innovative solutions to real-world problems. Thrives at the intersection of technology, creativity, and entrepreneurship, with a growing focus on VLSI design, software development, electronics, and system design. Committed to learning by doing, consistency, and thinking beyond conventional boundaries.",
  aboutParagraphs: [
    "I am a passionate and driven engineering student with a strong interest in developing innovative solutions to real-world problems. I thrive at the intersection of technology, creativity, and entrepreneurship, where ideas can be transformed into impactful products.",
    "Currently, I am exploring domains such as software development, electronics, VLSI design, and startup development. I enjoy building practical projects—from developing applications and designing smart systems to working on problem-solving concepts that address real needs.",
    "I have a growing focus on VLSI design, where I am strengthening my understanding of digital systems, semiconductor fundamentals, and chip-level architecture. I am gaining hands-on experience with tools and technologies such as Verilog, Cadence, and MATLAB, with a keen interest in designing efficient and scalable hardware systems.",
    "In addition, I have a solid foundation in C programming, basic electronics, and system design. I am committed to continuous learning and consistently upgrading my skill set to stay aligned with evolving technologies.",
    "My goal is to create impactful, scalable solutions that can make a meaningful difference. I strongly believe in learning by doing, maintaining consistency, and thinking beyond conventional boundaries.",
    "I am always open to collaboration, new opportunities, and challenging projects.",
    "Let’s connect and build something meaningful."
  ],
  goals: [
    "Apply Digital Electronics concepts to design efficient and reliable systems.",
    "Develop a strong understanding of Analog Electronics and circuit design.",
    "Explore Semiconductor Devices and their applications in modern technology.",
    "Build Embedded Systems for real-world applications and automation.",
    "Solve real-world engineering problems using innovative hardware and software solutions.",
    "Design and optimize VLSI circuits for high performance and low power consumption.",
    "Continuously improve technical skills through practical projects and hands-on learning."
  ]
};

export const skillsData: SkillCategory[] = [
  {
    title: "Hardware Description Languages",
    skills: [
      { name: "SystemVerilog", level: 85, icon: "Cpu" },
      { name: "Verilog RTL", level: 90, icon: "Binary" },
      { name: "VHDL", level: 75, icon: "Layers" },
      
    ]
  },
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", level: 90, icon: "Code" },
      { name: "C / C++", level: 85, icon: "Terminal" },
      { name: "JavaScript / TS", level: 80, icon: "Braces" },
      { name: "MATLAB & Assembly", level: 70, icon: "Activity" }
    ]
  },
  {
    title: "Semiconductor Physics & EDA",
    skills: [
      { name: "Semiconductor Device Physics", level: 90, icon: "Layers" },
      { name: "ModelSim / QuestaSim", level: 85, icon: "Play" },
      { name: "LTspice & HSpice", level: 85, icon: "TrendingUp" }
    ]
  },
  {
    title: "FPGA & Hardware Dev",
    skills: [
      { name: "Xilinx Vivado", level: 85, icon: "Cpu" },
     
      { name: "Timing Analysis (STA)", level: 80, icon: "Clock" },
      { name: "RTL Synthesis", level: 85, icon: "Share2" }
    ]
  },
  {
    title: "Embedded Systems",
    skills: [
      { name: "ESP32 & ESP8266", level: 85, icon: "Cpu" },
      { name: "Arduino & Nano Board Dev", level: 90, icon: "Layers" },
      { name: "8-bit/32-bit Microcontrollers", level: 80, icon: "Binary" },
      { name: "Sensor Interfacing & IoT", level: 85, icon: "Activity" }
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: "aqi meter",
    title: "Mini AQI Meter",
    category: "Embedded",
    description: "Developed a smart Air Quality Monitoring System using ESP32, MQ135 gas sensor, and OLED display to measure and display real-time air quality levels. The system collects environmental data, processes sensor readings, and provides instant AQI information on a compact display. IoT connectivity enables remote monitoring and data access, making it suitable for environmental awareness and smart-city applications..",
    detailedDescription: `The AQI Meter is an IoT-enabled air quality monitoring system designed to measure and display real-time environmental air quality. The system uses an ESP32 microcontroller and an MQ135 gas sensor to detect the concentration of harmful gases and pollutants present in the air. Sensor data is continuously processed and converted into meaningful air quality information, which is displayed on an OLED screen for instant local monitoring.
To improve measurement stability and accuracy, signal filtering techniques and a regulated power supply are incorporated into the design. The ESP32's built-in Wi-Fi capability enables remote data monitoring, allowing users to access air quality information from connected devices over the internet. The system can be used in homes, offices, classrooms, and industrial environments to increase awareness of air pollution levels and support healthier living conditions.
This project demonstrates the integration of embedded systems, sensor interfacing, IoT communication, and real-time data visualization. It highlights practical skills in hardware design, firmware development, data acquisition, and wireless connectivity while addressing a real-world environmental monitoring challenge..`,
    image: aqiMeterImg,
    tags: ["C++", "ESP32", "PowerManagment", "Team work", "Sensor", "Iot"],
    highlights: [
      "Real-time air quality monitoring using MQ135 gas sensor.",
      "ESP32-based processing and wireless connectivity.",
      "OLED display for live AQI and sensor data visualization.",
      " Signal filtering for improved sensor stability .",
      "Compact, low-power, and cost-effective design."
    ]
  },
  {
    id: "fpga-digital electronics",
    title: "FPGA ",
    category: "FPGA",
    description: "Designed and simulated fundamental digital circuits such as Multiplexers (MUX), Comparators, Gray-to-Binary Converters, AOI Logic Gates, Full Adders, and Full Subtractors using Verilog HDL in Xilinx Vivado. Verified functionality through simulation and waveform analysis, gaining hands-on experience in digital design and FPGA development..",
    detailedDescription: `This project portfolio consists of the design, implementation, and simulation of various combinational digital circuits using Verilog HDL in Xilinx Vivado. The circuits include Multiplexers (MUX), Comparators, Gray-to-Binary Converters, AOI (AND-OR-Invert) Logic Circuits, Full Adders, and Full Subtractors. Each module was developed using hardware description language principles and verified through functional simulation and waveform analysis.
The projects focused on understanding Boolean logic, combinational circuit design, HDL coding techniques, and digital system verification. Vivado's simulation and synthesis tools were used to analyze circuit behavior and validate outputs under different input conditions. These implementations provided practical experience in FPGA-based design workflows and strengthened knowledge of digital electronics and VLSI design fundamentals.`,
    image: vivadoFpgaImg,
    tags: ["Verilog RTL", "Xilinx Vivado", "Artix-7 FPGA", "7-Segment Multiplexing", "RTL Simulation"],
    highlights: [
      "Designed multiple combinational logic circuits using Verilog HDL.",
      "Performed simulation and verification using Vivado Simulator..",
      "Applied Boolean algebra and digital logic optimization techniques."
    ]
  },
  {
    id: "Smart Forest Fire Detection System",
    title: "Smart Forest Fire Detection System",
    category: "Embedded",
    description: "Developed an IoT-based Smart Forest Fire Detection System using Arduino Nano, flame sensors, and MQ gas sensors to detect fire, smoke, and hazardous gases in real time. The system automatically activates a water pump and triggers buzzer and LED alerts for rapid fire suppression and safety monitoring..",
    detailedDescription: `The Smart Forest Fire Detection System is an IoT-enabled safety solution designed to detect and respond to potential forest fire incidents at an early stage. Built around an Arduino Nano microcontroller, the system integrates flame sensors, MQ gas sensors, and temperature monitoring components to continuously monitor environmental conditions. The sensors detect the presence of flames, smoke, harmful gases, and abnormal temperature variations, enabling early fire identification before it spreads.
When a fire-related event is detected, the system automatically activates a water pump through a relay module to suppress the fire source. Simultaneously, visual and audible alerts are generated using LEDs and a buzzer to notify nearby personnel of the emergency. The IoT functionality allows real-time monitoring and remote access to sensor data, improving response time and situational awareness.
The project involved sensor interfacing, embedded programming, relay control, and power management. Challenges such as sensor calibration, false triggering, and power stability were addressed through proper sensor tuning, regulated power supply design, and reliable relay-based switching circuits. The system demonstrates practical applications of embedded systems, IoT, automation, and environmental safety technologies in disaster prevention and monitoring..`,
    image: forestFireImg,
    tags: ["C++,NANO,ARDIOUNO IDE, IOT,Gas sensor "],
    
    highlights: [
      "Real-time detection of fire, smoke, and harmful gases.",
      "Automatic water pump activation for fire suppression..",
      "Buzzer and LED alerts for emergency notification.."
    ]
  },
  {
    id: "MY protfolio",
    title: "My protfolio website",
    category: "Software",
    description: "An interactive full-stack diagnostics dashboard and troubleshooting platform for printed circuit boards (PCBs) and electronic devices.",
    detailedDescription: "Designed and built an engineering-grade web platform that serves as a Smart Repair and diagnostic suite for electronic technicians. Users can upload schematic diagrams, select test points, and log measured voltages. The platform utilizes interactive vector schematics (SVG) linked with a local database to visualize power planes and automatically highlight likely faulty components or short circuits based on voltage differences and historical failure models.",
    image: smartRepairImg,
    tags: ["React.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "SQLite"],
    githubUrl: "https://github.com/MonojDandapat/smart-repair-platform",
    demoUrl: "https://smart-repair.demo",
    highlights: [
      "Built an interactive, zooming SVG vector visualizer for multi-layer PCBs.",
      "Implemented a responsive state engine mapping electrical nodes to specific component components.",
      "Features a searchable library of 100+ standard electronic IC pinouts and test-point references."
    ]
  },
  {
    id: "Smart Mining Safety Mask",
    title: "Smart Mining Safety Mask",
    category: "Embedded",
    description: "Developed a Smart Mining Safety Mask using ESP32, MQ-4, MQ-7, and PMSA003 sensors for real-time detection of methane, carbon monoxide, and dust particles. Implemented LED and buzzer-based warning systems to enhance worker safety in underground mining environments..",
    detailedDescription: `Designed and developed a Smart Mining Safety Mask to enhance the safety of coal mine workers by continuously monitoring hazardous environmental conditions. The system is built around an ESP32 microcontroller and integrates multiple sensors to detect methane gas (CH₄), carbon monoxide (CO), and airborne particulate matter (dust).
The MQ-4 sensor is used for methane gas detection, while the MQ-7 sensor monitors carbon monoxide concentration. A PMSA003 laser-based dust sensor measures particulate pollution levels in real time. Sensor data is processed by the ESP32, which continuously evaluates air quality and worker safety conditions.
When gas concentrations or dust levels exceed predefined safety thresholds, the system immediately activates visual and audible alerts using a high-intensity LED and buzzer. The device is powered by a rechargeable 3.7V Li-Po battery with a TP4056 charging module and MT3608 boost converter to provide a stable 5V supply.`,
    image: miningMaskImg,
    tags: ["ESP32", "C++", "sensor", "voltage regulator", "Computer Vision", "Semiconductor", "wifi", "Iot", "Mq 7 "],
   
    highlights: [
      "Real-time methane, carbon monoxide, and dust monitoring. •.",
      "Immediate LED and buzzer alerts for hazardous conditions.",
      "Portable battery-powered design for wearable applications. •."
    ]
  },
  {
    id: "vlsi-partitioning-tool",
    title: "VLSI Design & EDA Simulation Suite",
    category: "VLSI",
    description: "An advanced analysis suite using LTspice & Python to simulate BJT characteristics, logic gate netlists, and circuit optimizations.",
    detailedDescription: "This specialized VLSI and Electronic Design Automation (EDA) simulation suite features multi-stage circuit modeling. It includes LTspice Common-Base (CB) configurations plotting collector current characteristic curves (Ic vs V_C) for parameter extraction, paired with automated Python analysis and partitioning helpers to optimize transistor-level and physical layout designs.",
    image: vlsiPng,
    tags: ["LTspice", "BJT Simulation", "Python", "EDA Automation", "Circuit Analysis"],
    githubUrl: "https://github.com/MonojDandapat/vlsi-simulation-suite",
    demoUrl: "",
    highlights: [
      "Simulated BJT Common-Base characteristics across five distinct base current sweeps.",
      "Extracted semiconductor performance parameters with high precision using automated Python parsing.",
      "Integrated with netlist partitioning scripts to optimize physical cell layout and minimize wire delay."
    ]
  }
];

export const educationData: EducationItem[] = [
  {
    id: "btech-ece",
    degree: "Bachelor of Technology in Electronics and Communications Engineering",
    institution: "Dr. B.C. Roy Engineering College, Durgapur",
    period: "01/2024 - 12/2028 (Ongoing)",
    grade: "Ongoing",
    achievements: [
      "Acquired solid engineering foundation with an active focus on digital VLSI design, semiconductor devices, and smart embedded systems.",
      "Developing efficient hardware-software projects, prioritizing high performance and low power consumption."
    ],
    coursework: [
      "Digital Electronics",
      "Analog Electronics",
      "Semiconductor Devices",
      "Embedded Systems",
      "C Programming",
      "VLSI Circuits"
    ]
  },
  {
    id: "hs-science",
    degree: "Higher Secondary, Science",
    institution: "Amrai High School",
    period: "05/2022 - 02/2024",
    grade: "Completed",
    achievements: [
      "Secured strong scores in Physics, Chemistry, and Mathematics (PCM).",
      "Participated in science fairs and high school technology projects."
    ],
    coursework: [
      "Physics",
      "Chemistry",
      "Mathematics",
      "English"
    ]
  },
  {
    id: "sec-education",
    degree: "Secondary Education",
    institution: "Ramkrishna Pally Vivekananda Vidyapith",
    period: "01/2020 - 04/2022",
    grade: "Completed",
    achievements: [
      "Established a comprehensive understanding of core scientific concepts, physical sciences, and mathematics."
    ],
    coursework: [
      "Mathematics",
      "Physical Science",
      "Life Science",
      "General Studies"
    ]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "ju-icfabrication-intern",
    role: "IC Fabrication & Microelectronics Intern",
    company: "Jadavpur University",
    period: "06/07/2026 - 06/08/2026",
    location: "Jadavpur University, Kolkata, India",
    type: "Internship",
    description: [
      `Completed hands-on training and practical work in IC fabrication processes and microelectronic device manufacturing techniques. Gained exposure to cleanroom protocols, photolithography, semiconductor material characterization, and device layout verification. Enhanced knowledge of microfabrication workflows, etching processes, and foundational microelectronics fabrication principles.`
    ],
    tags: ["IC Fabrication", "Microelectronics", "Semiconductor Devices", "Cleanroom", "VLSI"]
  },
  {
    id: "cdac-intern",
    role: "3d printing Intern",
    company: "CDAC INDIA (Centre for Development of Advanced Computing)",
    period: "01/2026 - 02/2026",
    location: "Durgapur, India",
    type: "Internship",
    description: [
      `During my internship at CDAC, I received practical training in 3D Printing and Additive Manufacturing technologies. The internship focused on the complete product development cycle, from designing 3D models to fabricating physical prototypes using additive manufacturing techniques. I gained experience in CAD modeling, slicing software configuration, printer setup, material selection, and post-processing operations.
I worked with various stages of the additive manufacturing workflow, including model preparation, layer generation, print parameter optimization, and quality inspection of printed parts. The internship provided exposure to rapid prototyping methodologies, helping me understand how complex components can be manufactured efficiently with reduced material waste and shorter production times.
Additionally, I learned about different 3D printing technologies, design considerations for additive manufacturing, and industrial applications in engineering, healthcare, aerospace, and product development. This experience enhanced my skills in design thinking, problem-solving, manufacturing processes, and emerging Industry 4.0 technologies`
    ],
    tags: ["Embedded Systems", "Advanced Computing", "AI", "Electronics Research", "3d printing"]
  },
  {
    id: "iete-volunteer",
    role: "Technical Volunteer & Student Member",
    company: "Institution of Electronics and Telecommunication Engineers (IETE)",
    period: "08/2025",
    location: "Durgapur, India",
    type: "Membership",
    description: [
      "Actively engaged in discovering and learning next-generation advancements in electronics, communication systems, and embedded technology.",
      "Supported organizing committees in 2+ technical development seminars and workshops.",
      "Coordinated and engaged with 45+ participants, fostering collaboration, technical discussions, and collaborative hands-on learning experiences."
    ],
    tags: ["Embedded Technology", "Communication Systems", "Seminars & Workshops", "Leadership"]
  }
];

export const certificationsData: Certification[] = [
  {
    id: "cert-ide-bootcamp",
    title: "IDE Boot Camp 2026",
    issuer: "Ministry of Education & AICTE",
    date: "02/2026",
    badgeColor: "teal"
  },
  {
    id: "cert-vlsi-beginners",
    title: "VLSI for Beginners",
    issuer: "Industry Certified",
    date: "2025",
    badgeColor: "teal"
  },
  {
    id: "cert-vlsi-for-all",
    title: "VLSI for All",
    issuer: "Academic Specialization",
    date: "2025",
    badgeColor: "blue"
  },
  {
    id: "cert-python",
    title: "Python Programming",
    issuer: "Professional Certification",
    date: "2024",
    badgeColor: "amber"
  },
  {
    id: "cert-c-prog",
    title: "C Programming",
    issuer: "Technical Academy",
    date: "2024",
    badgeColor: "indigo"
  }
];

export const achievementsData: Achievement[] = [
  {
    id: "ach-college-sports",
    title: "Annual College Sports",
    event: "Dr. B.C. Roy Engineering College Sports Meet",
    date: "2025",
    description: "Actively participated and excelled in college sports events, demonstrating athletic prowess, robust team coordination, and healthy competitive spirit.",
    rank: "Participant & Achiever"
  }
];

export const galleryData: GalleryItem[] = [
  {
    id: "gal-ide-1",
    title: "IDE Bootcamp 2026 - Inaugural Session",
    imageUrl: "/images/ide1.jpeg",
    caption: "Opening ceremony of the IDE Bootcamp 2026 organized by Ministry of Education & AICTE.",
    category: "IDE Bootcamp 2026",
    dateAdded: "2026-07-26"
  },
  {
    id: "gal-ide-2",
    title: "IDE Bootcamp 2026 - Workshop in Progress",
    imageUrl: "/images/ide2.jpeg",
    caption: "Hands-on workshop session during the IDE Bootcamp 2026 with active participant engagement.",
    category: "IDE Bootcamp 2026",
    dateAdded: "2026-07-26"
  },
  {
    id: "gal-ide-3",
    title: "IDE Bootcamp 2026 - Team Collaboration",
    imageUrl: "/images/ide3.jpeg",
    caption: "Students collaborating on innovative project ideas during the IDE Bootcamp 2026.",
    category: "IDE Bootcamp 2026",
    dateAdded: "2026-07-26"
  },
  {
    id: "gal-ide-4",
    title: "IDE Bootcamp 2026 - Technical Session",
    imageUrl: "/images/ide4.jpeg",
    caption: "Expert-led technical session on innovation and entrepreneurship at IDE Bootcamp 2026.",
    category: "IDE Bootcamp 2026",
    dateAdded: "2026-07-26"
  },
  {
    id: "gal-ide-5",
    title: "IDE Bootcamp 2026 - Group Discussion",
    imageUrl: "/images/ide5.jpeg",
    caption: "Group discussion and brainstorming session among IDE Bootcamp 2026 participants.",
    category: "IDE Bootcamp 2026",
    dateAdded: "2026-07-26"
  },
  {
    id: "gal-ide-6",
    title: "IDE Bootcamp 2026 - Project Showcase",
    imageUrl: "/images/ide6.jpeg",
    caption: "Project showcase and evaluation during the IDE Bootcamp 2026 capstone event.",
    category: "IDE Bootcamp 2026",
    dateAdded: "2026-07-26"
  },
  {
    id: "gal-ide-7",
    title: "IDE Bootcamp 2026 - Certificate Ceremony",
    imageUrl: "/images/ide7.jpeg",
    caption: "Certificate distribution ceremony marking the successful completion of IDE Bootcamp 2026.",
    category: "IDE Bootcamp 2026",
    dateAdded: "2026-07-26"
  },
  ...Array.from({ length: 9 }, (_, index) => ({
    id: `gal-ju-${index}`,
    title: `IC Center, Jadavpur University - Photo ${index + 1}`,
    imageUrl: `/images/ju${index}.jpeg`,
    caption: "IC fabrication and microelectronics training at Jadavpur University.",
    category: "IC Center, Jadavpur University",
    dateAdded: "2026-08-04"
  }))
];
