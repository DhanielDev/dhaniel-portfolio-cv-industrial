export type ProjectCategory =
  | 'All'
  | 'Robotics & AUV'
  | 'Automation & ESD'
  | 'Web Systems'
  | 'Electrical & PCB'
  | 'Publication';

export interface ProjectDocSection {
  title: string;
  body: string;
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectGalleryItem {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  clientOrContext: string;
  role: string;
  duration: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string;
  stack: string[];
  image?: string;
  imageAlt: string;
  imagePosition?: 'top' | 'center';
  gallery?: ProjectGalleryItem[];
  repoUrl?: string;
  demoUrl?: string;
  externalUrl?: string;
  externalLabel?: string;
  schematicType: 'edge' | 'warehouse' | 'infra' | 'cnc' | 'erp';
  specs: ProjectSpec[];
  documentation: ProjectDocSection[];
  architectureSteps: string[];
  architecturePhases?: ProjectDocSection[];
  contributions?: ProjectDocSection[];
  featured?: boolean;
  videoUrl?: string;
}

export interface VideoDemoItem {
  id: string;
  code: string;
  title: string;
  year: string;
  category: string;
  description: string;
  youtubeUrl: string;
  fallbackImage?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
}

export interface OrganizationItem {
  id: string;
  period: string;
  name: string;
  role: string;
  division: string;
  description: string;
  highlights?: string[];
}

export interface PublicationItem {
  id: string;
  year: string;
  title: string;
  journal: string;
  volume: string;
  authors: string;
  doiUrl: string;
  doiLabel: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  gpa: string;
  thesis: string;
  coursework: string[];
  achievements: string[];
}

export interface CertificationItem {
  id: string;
  year: string;
  dateLabel: string;
  title: string;
  issuer: string;
  credentialId: string;
  image?: string;
  verifyUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProfileData {
  wordmark: string;
  fullName: string;
  headline: string;
  roleTitle: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  website: string;
  githubUrl?: string;
  linkedinUrl: string;
  instagramUrl: string;
  instagramHandle: string;
  cvPdfUrl: string;
  cvDocumentPdfUrl: string;
  heroImage: string;
  formalPhoto: string;
  introParagraph: string;
  aboutSummary: string;
  aboutHighlights: { tag: string; title: string; summary: string }[];
  aboutParagraphs: string[];
  cvProfileParagraphs: string[];
  cvCompetencies: { label: string; detail: string }[];
  principles: { index: string; title: string; detail: string }[];
  metrics: { label: string; value: string; unit: string }[];
}

export interface PortfolioStore {
  profile: ProfileData;
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  organizations: OrganizationItem[];
  publications: PublicationItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  skills: SkillGroup[];
  languages: { name: string; level: string }[];
  videos: VideoDemoItem[];
}

export const STORAGE_KEY = 'robotics_portfolio_cv_store_en_v17';

export const DEFAULT_PORTFOLIO_DATA: PortfolioStore = {
  profile: {
    wordmark: 'Dhaniel BW',
    fullName: 'Dhaniel Beny Wardhana',
    headline: 'Dhaniel Beny Wardhana.',
    roleTitle: 'Robotics Engineering Technology',
    location: 'Batam, Riau Islands, Indonesia',
    availability: 'Open to engineering & manufacturing roles',
    email: 'aingdhaniel@gmail.com',
    phone: '+6287821136665',
    whatsappUrl: 'https://wa.me/6287821136665',
    website: 'https://dhaniel.pages.dev',
    linkedinUrl: 'https://www.linkedin.com/in/dhanielbenywardhana',
    instagramUrl: 'https://www.instagram.com/dhanielbenywardhanaa_',
    instagramHandle: '@dhanielbenywardhanaa_',
    cvPdfUrl: '/assets/aistudio/CV_Dhaniel_BW_2ae16b45.pdf',
    cvDocumentPdfUrl: '/assets/aistudio/CV_DHANIEL_BENY_WARDHANA_BARU__13c538aa.pdf',
    heroImage: '/assets/aistudio/Polished_Blue_Uniform_ID_Portrait_a65736a6.png',
    formalPhoto: '/assets/aistudio/Polished_Blue_Uniform_ID_Portrait_a65736a6.png',
    introParagraph:
      'Robotics Engineering Technology graduate from Politeknik Negeri Batam (GPA 3.77/4.00). Experienced in Testing Engineering, industrial electrical troubleshooting, SolidWorks 3D CAD, KiCad PCB layout, embedded control systems, Machine Learning, C#, C, C++, Python programming, and Schneider PLC.',
    aboutSummary:
      'Engineering graduate focused on systematic design, testing, root-cause analysis, and end-to-end hardware–software integration across industrial automation and marine robotics.',
    aboutHighlights: [
      {
        tag: 'Testing Engineering',
        title: 'PT SIIX Electronics Indonesia',
        summary: 'PCBA, FCT & ICT verification, tester maintenance, Digital Work Instruction UI, and ESD wrist-strap monitoring.'
      },
      {
        tag: 'Electrical Systems',
        title: 'PT Wira Penta Kencana',
        summary: 'Heavy equipment electrical troubleshooting and 3-phase motor control panel maintenance for conveyor lines.'
      },
      {
        tag: 'Marine Robotics',
        title: 'Barelang Marine Robotic Team',
        summary: 'Led AUV & ROV electrical architecture, thruster control, and underwater field trials at KKCTBN, KRBAI & SAUVC.'
      },
      {
        tag: 'Design, PLC & AI',
        title: 'CAD · PCB · PLC · ML',
        summary: '3D SolidWorks CAD, KiCad PCBs, Schneider PLC automation, Machine Learning, and C#, C, C++ & Python systems.'
      }
    ],
    aboutParagraphs: [
      'I am a Robotics Engineering Technology graduate from Politeknik Negeri Batam with a 3.77/4.00 GPA and practical background across Testing Engineering and Electrical Engineering. Through my experience in electronics manufacturing at PT SIIX Electronics Indonesia, I contributed to electronic device testing and troubleshooting, preventive maintenance, tester inspection, and monitoring solutions aimed at improving production line efficiency.',
      'I also completed an electrical engineering internship (PKL) at PT Wira Penta Kencana within the Electrical Division. My work involved inspecting, maintaining, and troubleshooting heavy equipment electrical systems as well as three-phase electric motor control systems for granite processing and conveyor operations. This included control panel inspection, electrical wiring, three-phase induction motor maintenance, and motor rewinding.',
      'In engineering design and development, I create 3D mechanical models and component assemblies using SolidWorks, alongside schematic capture and PCB layouts using KiCad. I also program in C, C++, C#, and Python—focusing on microcontroller-based systems, sensor and actuator integration, control loops, and Internet of Things (IoT) monitoring applications.',
      'In robotics, I have developed Autonomous Underwater Vehicles (AUV) and Remotely Operated Vehicles (ROV) with the Barelang Marine Robotic Team (BMRT). As Team Leader, I was directly involved in electrical system architecture, motion control, sensor acquisition, hardware-software integration, and underwater testing across KKCTBN 2023, KRBAI 2024, and SAUVC 2025 in Singapore.',
      'I work systematically—from understanding technical requirements, designing, installing, testing, root-cause analysis, and troubleshooting through to documentation and performance evaluation. I am eager to continue growing across Testing Engineering, Product Development, Electrical Engineering, Mechanical Design, Embedded Systems, and Industrial Automation.'
    ],
    cvProfileParagraphs: [
      'I am a fresh graduate in Robotics Engineering Technology from Politeknik Negeri Batam with a strong interest in robotics, control systems, automation, and industrial technology. I have hands-on experience in robotic system development, electrical systems, testing engineering, troubleshooting, and continuous improvement.',
      'I have led the Barelang Marine Robotic Team (BMRT) in national and international robotics competitions, including KKCTBN 2023 at Universitas Indonesia, KRBAI 2024 at Universitas Muhammadiyah Surakarta, where the team achieved 2nd Place Regional and became National Finalists, and SAUVC 2025, where we represented Indonesia and achieved 6th Place Overall.',
      'I also gained industrial experience through an internship at PT SIIX Electronics Indonesia in Testing Engineering, performing testing, verification, and daily, weekly, and monthly maintenance of testing equipment. I contributed to improving a Digital Work Instruction (DWI) system and developed a wrist strap detection system with visual and audible indicators to support ESD safety.',
      'With experience in leadership, project management, teamwork, problem-solving, and technical development, I am eager to contribute to an engineering environment and develop reliable, practical, and innovative technology solutions.'
    ],
    cvCompetencies: [
      {
        label: 'Electrical Engineering',
        detail: 'Proficient in reading, interpreting, and analyzing electrical wiring diagrams, schematics, and technical documentation.'
      },
      {
        label: 'Electrical Troubleshooting',
        detail: 'Skilled in diagnosing, troubleshooting, and repairing electrical circuits, DC power systems, and AC single-phase and three-phase installations.'
      },
      {
        label: 'Motor Control Systems',
        detail: 'Familiar with three-phase induction motors, motor wiring, basic control circuits, and electrical motor troubleshooting.'
      },
      {
        label: 'Industrial Maintenance',
        detail: 'Knowledgeable in preventive maintenance, corrective maintenance, equipment inspection, fault diagnosis, and root cause analysis.'
      },
      {
        label: 'Electronics & Circuit Testing',
        detail: 'Experienced in electronic circuit inspection, PCBA testing, functional testing (FCT), in-circuit testing (ICT), and electronic troubleshooting. Creative and innovative in developing robotics and artificial intelligence (AI) project implementations.'
      },
      {
        label: 'Programming & Embedded Systems',
        detail: 'Proficient in C#, C, C++, and Python for embedded systems, robotics, automation, and control applications.'
      },
      {
        label: 'Microcontroller & IoT Development',
        detail: 'Experienced in Arduino IDE, ESP32, sensor integration, relay control, and IoT-based monitoring and control systems.'
      },
      {
        label: 'Automation & Control Systems',
        detail: 'Knowledgeable in Schneider PLC programming, PID control, sensor/actuator integration, data acquisition, signal processing, and real-time control systems.'
      },
      {
        label: 'Communication & Data Processing',
        detail: 'Skilled in processing, validating, parsing, and monitoring sensor and actuator data through communication protocols.'
      },
      {
        label: 'Robotics Engineering',
        detail: 'Experienced in robot electrical systems, wiring, motion control, hardware-software integration, and troubleshooting robotic systems.'
      },
      {
        label: 'CAD & Mechanical Design',
        detail: 'Proficient in SolidWorks for 3D modeling, part design, assembly modeling, and 2D engineering drawings.'
      },
      {
        label: 'Machine Learning & AI Engineering',
        detail: 'Capable of developing and implementing Machine Learning, robotics, automation, and artificial intelligence (AI) projects.'
      },
      {
        label: 'PCB Design & Schematic Development',
        detail: 'Experienced in designing PCB layouts, developing electronic circuit schematics, component selection, and PCB design using KiCad.'
      }
    ],
    principles: [
      {
        index: '01',
        title: 'Testing & Troubleshooting',
        detail: 'PCBA testing, fault root-cause analysis, and preventive maintenance to keep production testers reliable.'
      },
      {
        index: '02',
        title: 'Mechanical & PCB Design',
        detail: '3D SolidWorks assemblies alongside schematic capture and multi-layer PCB layouts in KiCad.'
      },
      {
        index: '03',
        title: 'Embedded, PLC & Machine Learning',
        detail: 'C#, C, C++ & Python programming, Schneider PLC automation, PID control, Machine Learning, and IoT monitoring.'
      }
    ],
    metrics: [
      { value: '6th', label: 'SAUVC 2025 Finish', unit: 'Singapore · 13 countries' },
      { value: '2nd', label: 'KRBAI Regional', unit: 'KRI 2024 & National Finalist' },
      { value: '3.77', label: 'GPA (Polibatam)', unit: 'Out of 4.00 · Robotics Eng.' },
      { value: '8', label: 'Verified Credentials', unit: 'UR, AWS, IBM, Onshape, BPTI' }
    ]
  },
  projects: [
    {
      id: 'sauvc-2025-auv',
      code: 'PRJ-01',
      title: 'Autonomous Underwater Vehicle (AUV) Development – SAUVC 2025',
      category: 'Robotics & AUV',
      year: '2025',
      clientOrContext: 'Barelang Marine Robotic Team (BMRT) · Indonesia',
      role: 'Team Leader · Electrical Engineering · Motion Control · Sensor Integration',
      duration: 'Competition · Mar 2025',
      summary:
        'Development, electrical system integration, mechanical CAD design, and underwater testing of an Autonomous Underwater Vehicle (AUV) for the Singapore Autonomous Underwater Vehicle Challenge (SAUVC) 2025, representing Indonesia as part of the Barelang Marine Robotic Team.',
      problem:
        'Developing an autonomous underwater vehicle capable of performing reliable underwater navigation and completing competition missions requires precise motion control, stable sensor feedback, reliable electrical architecture, and robust mechanical construction.\n\nThe main engineering challenges involved integrating multiple electronic components, maintaining waterproof protection, achieving balanced thruster performance, and ensuring stable vehicle movement during underwater operations.',
      solution:
        'Contributed to the development and integration of the AUV system, focusing on electrical engineering, motion control, sensor integration, and mechanical design.\n\nDesigned and refined mechanical frame components using SolidWorks, supported electrical wiring and electronic component integration, and participated in sensor calibration, thruster testing, and motion control tuning.\n\nConducted iterative poolside testing to evaluate vehicle stability, depth control, orientation, and maneuverability under actual competition conditions.',
      impact:
        'Achieved 6th Place Overall at SAUVC 2025 in Singapore, competing internationally as part of the Indonesian delegation.\n\nContributed to the development, integration, and validation of an autonomous underwater robotic system through mechanical design, electrical integration, sensor acquisition, and motion control testing.',
      stack: [
        'SolidWorks',
        'Embedded Systems',
        'Electrical Wiring',
        'Motion Control',
        'Sensor Acquisition',
        'AUV Systems',
        'Waterproof Electronics'
      ],
      image: '/assets/portfolio/sauvc_poolside.jpeg',
      imageAlt: 'Barelang Marine Robotic Team AUV beside the pool prior to SAUVC 2025 trials',
      imagePosition: 'center',
      gallery: [
        { src: '/assets/portfolio/sauvc_poolside.jpeg', caption: 'BMRT AUV prepared for poolside deployment' },
        { src: '/assets/portfolio/sauvc_closeup.png', caption: 'Structural frame and sealed electronics enclosures' },
        { src: '/assets/portfolio/sauvc_underwater.jpeg', caption: 'Autonomous navigation testing underwater' },
        { src: '/assets/portfolio/sauvc_tuning.jpeg', caption: 'Field control tuning and inspection with the team' },
        { src: '/assets/portfolio/sauvc_cad.jpeg', caption: 'Ceremony SAUVC 2025' }
        
      ],
      schematicType: 'edge',
      featured: true,
      videoUrl: 'https://youtu.be/K5H8hG99U-Q?si=sCpWhOGRwqnfGI5C',
      specs: [
        { label: 'Competition', value: 'Singapore Autonomous Underwater Vehicle Challenge (SAUVC) 2025' },
        { label: 'Achievement', value: '6th Place Overall' },
        { label: 'Participation', value: '52 Teams · 13 Countries' },
        { label: 'Mechanical Design', value: 'SolidWorks 3D CAD & Mechanical Assembly' }
      ],
      architectureSteps: [
        'Developed and refined the AUV mechanical frame using SolidWorks, including structural components, thruster mounting arrangements, and electronic enclosure positioning.',
        'Integrated electrical components, organized internal wiring, and supported the installation of electronic modules and waterproof cable connections within the vehicle.',
        'Worked on sensor integration, depth measurement, orientation monitoring, and thruster control to support stable autonomous underwater movement.',
        'Performed functional testing, sensor calibration, thruster evaluation, and iterative motion control adjustments through poolside underwater trials in Singapore.'
      ],
      architecturePhases: [
        {
          title: 'Mechanical Design & CAD Modeling',
          body: 'Developed and refined the AUV mechanical frame using SolidWorks, including structural components, thruster mounting arrangements, and electronic enclosure positioning.'
        },
        {
          title: 'Electrical System Integration',
          body: 'Integrated electrical components, organized internal wiring, and supported the installation of electronic modules and waterproof cable connections within the vehicle.'
        },
        {
          title: 'Sensor Acquisition & Motion Control',
          body: 'Worked on sensor integration, depth measurement, orientation monitoring, and thruster control to support stable autonomous underwater movement.'
        },
        {
          title: 'System Testing & Field Validation',
          body: 'Performed functional testing, sensor calibration, thruster evaluation, and iterative motion control adjustments through poolside underwater trials in Singapore.'
        }
      ],
      contributions: [
        {
          title: 'Electrical Engineering & Hardware Integration',
          body: 'Focused on electrical wiring, electronic module integration, power distribution, and waterproof connection arrangements to support reliable underwater operation.'
        },
        {
          title: 'Mechanical Design & System Assembly',
          body: 'Contributed to 3D mechanical modeling, frame assembly, component positioning, and integration between mechanical and electrical subsystems.'
        },
        {
          title: 'Motion Control & Sensor Integration',
          body: 'Participated in sensor acquisition, depth and orientation monitoring, thruster response evaluation, and motion control tuning to improve underwater stability.'
        },
        {
          title: 'Competition Testing & Validation',
          body: 'Supported system preparation, troubleshooting, and underwater performance evaluation during SAUVC 2025 competition activities.'
        }
      ],
      documentation: [
        {
          title: 'Engineering Scope',
          body: 'The project involved multidisciplinary engineering activities covering mechanical design, electrical integration, sensor systems, and motion control for an autonomous underwater vehicle.'
        },
        {
          title: 'Field Validation',
          body: 'The developed AUV underwent testing and performance evaluation in the competition pool in Singapore as part of the Barelang Marine Robotic Team\'s participation in SAUVC 2025.'
        },
        {
          title: 'Competition Achievement',
          body: 'Secured 6th Place Overall at SAUVC 2025, representing Indonesia in an international autonomous underwater robotics competition.'
        }
      ]
    },
    {
      id: 'esd-wrist-strap-monitoring',
      code: 'PRJ-02',
      title: 'IoT-Based ESD Wrist Strap Monitoring System Development',
      category: 'Automation & ESD',
      year: '2026',
      clientOrContext: 'PT SIIX Electronics Indonesia · Testing Engineering Internship',
      role: 'Testing Engineering Intern · Hardware Development · IoT Integration',
      duration: 'Jan — Aug 2026',
      summary:
        'Designed and developed an IoT-based Electrostatic Discharge (ESD) Wrist Strap monitoring system to monitor operator grounding conditions in an electronics manufacturing environment. The project integrates electrical control circuits, ESP32 microcontrollers, relay modules, 24V DC tower lights, warning buzzers, SolidWorks 3D enclosure design, and a web-based monitoring dashboard using MQTT and WebSocket communication.',
      problem:
        'Electrostatic Discharge (ESD) is a critical risk in electronics manufacturing, as static electricity can damage sensitive electronic components during production processes.\n\nOne of the potential causes is improper grounding through an operator\'s ESD wrist strap. Therefore, a monitoring system is required to detect grounding status changes in real time and provide immediate alerts to operators while allowing supervisors to monitor ESD compliance across production lines.',
      solution:
        'Developed an ESD monitoring device integrating electrical control hardware and an ESP32 microcontroller as the main processing unit.\n\nThe system uses a 220V AC power source converted to 24V DC to supply the tower indicator and control circuits. An LM2596 step-down converter provides additional voltage regulation, while a 4-channel relay module controls the indicator lights and warning system.\n\nThe device features a three-color tower lamp and buzzer with Green (OK), Yellow (Standby), and Red (NG) status logic. Production line telemetry is transmitted through MQTT and WebSocket communication to a web-based monitoring dashboard, enabling supervisors to monitor ESD conditions from a centralized interface.\n\nIn addition to hardware development, I designed the device enclosure using SolidWorks, considering component dimensions, ventilation, switch access, and cable routing to support installation and maintenance.',
      impact:
        'Delivered an ESD Wrist Strap monitoring prototype integrating visual indicators, audible warnings, and real-time web-based monitoring.\n\nThe system was designed to monitor 12 production lines using 6 ESP32 units, displaying individual line statuses through a centralized web dashboard.\n\nThis development provides faster ESD status visibility, supports supervisor monitoring, and delivers immediate operator alerts when abnormal grounding conditions are detected.',
      stack: [
        'ESP32',
        '4-Channel Relay Module',
        '24V DC Tower Lamp',
        'Warning Buzzer',
        'LM2596',
        'MQTT',
        'WebSocket',
        'SolidWorks',
        'Web Dashboard'
      ],
      image: '/assets/portfolio/esd_wiring.jpeg',
      imageAlt: 'Internal wiring and 4-channel relay module inside the ESD Wrist Strap monitoring unit',
      imagePosition: 'center',
      gallery: [
        { src: '/assets/portfolio/esd_wiring.png', caption: 'Module ESD' },
        { src: '/assets/portfolio/esd_lamp.jpeg', caption: 'Production tower lamp indicating NG / Running / Standby' },
        { src: '/assets/portfolio/esd_module.jpeg', caption: 'Wiring Electrical' },
        { src: '/assets/portfolio/esd_dash_running.jpeg', caption: 'Web ESD Monitor — Green Running state' },
        { src: '/assets/portfolio/esd_dash_standby.jpeg', caption: 'Web ESD Monitor — Yellow Standby state' },
        { src: '/assets/portfolio/esd_dash_ng.jpeg', caption: 'Web ESD Monitor — Red NG Alarm state' },
        { src: '/assets/portfolio/esd_schematic.png', caption: '220V AC–24V DC wiring schematic and CAD concept' },
        { src: '/assets/portfolio/esd_cad.jpeg', caption: 'Setup ESD' }
      ],
      schematicType: 'edge',
      specs: [
        { label: 'Power Supply', value: '220V AC → 24V DC · LM2596 Step-Down Converter' },
        { label: 'Monitoring Scale', value: '12 Production Lines · 6 ESP32 Units' },
        { label: 'Communication Protocol', value: 'MQTT Broker · WebSocket' },
        { label: 'Enclosure Design', value: 'SolidWorks 3D CAD · Dimensions: 144 × 122 mm' }
      ],
      architectureSteps: [
        'Detects changes in operator wrist strap grounding conditions through an input sensor module to obtain real-time antistatic wrist strap status information.',
        'Processes status changes using the ESP32 microcontroller integrated with a 4-channel relay module to control the indicator and warning devices.',
        'Activates the 24V DC tower lamp and buzzer according to Green (OK), Yellow (Standby), and Red (NG) status logic.',
        'Transmits production line status data through an MQTT Broker and WebSocket connection to a web-based dashboard for real-time monitoring.'
      ],
      architecturePhases: [
        {
          title: 'ESD Wrist Strap Status Detection',
          body: 'Detects changes in operator wrist strap grounding conditions through an input sensor module to obtain real-time antistatic wrist strap status information.'
        },
        {
          title: 'Signal Processing & Hardware Control',
          body: 'Processes status changes using the ESP32 microcontroller integrated with a 4-channel relay module to control the indicator and warning devices.'
        },
        {
          title: 'Visual Indicators & Audible Alarm',
          body: 'Activates the 24V DC tower lamp and buzzer according to the system status:\n• Green (OK): Proper grounding condition and normal system operation.\n• Yellow (Standby): Standby condition or operator not detected.\n• Red (NG): Grounding fault or abnormal grounding condition detected, accompanied by an audible warning.'
        },
        {
          title: 'MQTT Integration & Web Monitoring',
          body: 'Transmits production line status data through an MQTT Broker and WebSocket connection to a web-based dashboard for real-time monitoring.'
        }
      ],
      contributions: [
        {
          title: 'Hardware & Electrical Development',
          body: 'Designed and assembled electrical control circuits integrating the power supply, step-down converter, relay modules, ESP32, tower indicators, and warning buzzer.'
        },
        {
          title: 'Embedded Systems & IoT Integration',
          body: 'Developed ESP32 firmware to read input signals, process ESD status, control relay outputs, and transmit monitoring data through MQTT communication.'
        },
        {
          title: 'Mechanical Design & Enclosure Development',
          body: 'Designed the hardware enclosure using SolidWorks, considering component placement, switch cutouts, power supply ventilation, and cable routing.'
        },
        {
          title: 'Web Dashboard & Real-Time Monitoring',
          body: 'Developed MQTT/WebSocket communication integration with a web dashboard to display ESD status across 12 production lines through a centralized monitoring interface.'
        }
      ],
      documentation: [
        {
          title: 'Three-State Indicator Logic',
          body: 'The system uses three primary indicators: Green for OK, Yellow for Standby, and Red for NG. The red indicator is accompanied by a buzzer to provide an audible warning when a grounding fault is detected.'
        },
        {
          title: 'Hardware Design & Construction',
          body: 'The enclosure was modeled in SolidWorks with dimensions of 144 × 122 mm, including component mounting space, power supply ventilation, switch access, and ferrule-terminated cable connections to support organized installation and easier maintenance.'
        },
        {
          title: 'Monitoring System Integration',
          body: 'Integrated ESP32 hardware with MQTT/WebSocket communication and a web-based dashboard to support centralized ESD condition monitoring in an electronics manufacturing environment.'
        }
      ]
    },
    {
      id: 'digital-work-instruction',
      code: 'PRJ-03',
      title: 'Web-Based Digital Work Instruction (DWI) System Development',
      category: 'Web Systems',
      year: '2026',
      clientOrContext: 'PT SIIX Electronics Indonesia · Testing Engineering Internship',
      role: 'Web Developer · Digital Work Instruction Development · Testing Engineering Intern',
      duration: 'Jan — Aug 2026',
      summary:
        'Developed a web-based Digital Work Instruction (DWI) system to centralize the management, storage, and accessibility of PDF work instruction documents across multiple electronic manufacturing production lines. The system was designed to help operators access work procedures through a single centralized digital platform.',
      problem:
        'The use of printed work instructions in manufacturing environments presents several limitations, particularly in document updates, information distribution, and maintaining consistent work instruction versions across production stations.\n\nManual procedure updates require time and may lead to the use of outdated documents. Additionally, documents stored separately across different workstations make it difficult for operators to find the appropriate work instructions based on production requirements.\n\nA centralized digital platform was therefore needed to provide more structured document management and faster access to approved work instructions.',
      solution:
        'Developed a web-based Digital Work Instruction application featuring user authentication, a monitoring dashboard, and PDF document management organized by work instruction categories.\n\nThe system includes a login page for operators and administrators, along with a main dashboard displaying the number of work instruction categories, total available PDF documents, current date, and active user information.\n\nWork instruction documents are organized into folder structures based on production process categories. Operators can select the required category and open PDF documents directly through a web browser without searching for or relying on physical copies.\n\nThe platform was developed as a centralized document repository, allowing work instruction updates to be managed from a single location.',
      impact:
        'Successfully developed a Digital Work Instruction platform providing centralized access to 9 PDF work instruction documents across multiple production categories.\n\nThe system helps operators find and access work instructions more efficiently, simplifies document update management, and reduces dependency on printed work instruction documents.\n\nThis development supports the digitalization of production documentation and improves consistency in work procedure accessibility within an electronic manufacturing environment.',
      stack: [
        'Web Development',
        'PDF Document Management',
        'User Authentication',
        'Dashboard Monitoring',
        'Folder-Based Document Organization',
        'Industrial User Interface'
      ],
      image: '/assets/portfolio/dwi_dashboard.jpg',
      imageAlt: 'Web-Based Digital Work Instruction (DWI) monitoring dashboard',
      imagePosition: 'center',
      gallery: [
        { src: '/assets/portfolio/dwi_dashboard.jpg', caption: 'DWI dashboard displaying production categories and 9 PDF documents' },
        { src: '/assets/portfolio/dwi_login.jpg', caption: 'User authentication page for operators and administrators' }
      ],
      schematicType: 'erp',
      specs: [
        { label: 'Work Instruction Categories', value: 'Multiple Production Process Categories' },
        { label: 'Total Documents', value: '9 PDF Work Instruction Documents' },
        { label: 'Document Distribution', value: 'Organized by category & production process requirements' },
        { label: 'Implementation', value: 'PT SIIX Electronics Indonesia Production Area' }
      ],
      architectureSteps: [
        'Developed an authentication page as the access gateway for operators and administrators before using the Digital Work Instruction system.',
        'Built the main dashboard to display an overview of work instruction categories, total PDF documents, current date, and active user information.',
        'Designed a document storage structure based on production process categories, allowing operators to find the required work instructions in a more organized manner.',
        'Integrated a PDF Viewer feature that allows work instruction documents to be opened and viewed directly through a web browser without the need for reprinting physical documents.'
      ],
      architecturePhases: [
        {
          title: 'User Authentication',
          body: 'Developed an authentication page as the access gateway for operators and administrators before using the Digital Work Instruction system.'
        },
        {
          title: 'Monitoring Dashboard',
          body: 'Built the main dashboard to display an overview of work instruction categories, total PDF documents, current date, and active user information.'
        },
        {
          title: 'Work Instruction Document Organization',
          body: 'Designed a document storage structure based on production process categories, allowing operators to find the required work instructions in a more organized manner.'
        },
        {
          title: 'PDF Document Access & Viewer',
          body: 'Integrated a PDF Viewer feature that allows work instruction documents to be opened and viewed directly through a web browser without the need for reprinting physical documents.'
        }
      ],
      contributions: [
        {
          title: 'Web Application Development',
          body: 'Developed the application interface and navigation structure to support system usability for operators and administrators in the production environment.'
        },
        {
          title: 'Document Management System',
          body: 'Built a PDF document management system with category-based organization to make work instructions more structured and easier to locate.'
        },
        {
          title: 'User Authentication & Dashboard',
          body: 'Integrated user authentication and dashboard features to support system access and provide an overview of available documents.'
        },
        {
          title: 'Production Process Digitalization',
          body: 'Implemented a digital work instruction system to reduce dependency on printed documents and simplify the distribution of updated work procedures.'
        }
      ],
      documentation: [
        {
          title: 'Development Contributions',
          body: 'Developed the system from interface design, folder organization, and PDF document integration to user authentication and implementation within the manufacturing production environment.'
        },
        {
          title: 'Digitalization Impact',
          body: 'Work instruction updates can be managed through a centralized repository, allowing users to access updated procedures without redistributing printed copies to every production workstation.'
        },
        {
          title: 'Industrial Application',
          body: 'The system was developed to support the operational needs of electronic manufacturing production lines, focusing on usability, document accessibility, and consistency of work instructions.'
        }
      ]
    },
    {
      id: 'kri-2024-krbai',
      code: 'PRJ-04',
      title: 'KRI 2024 - Division KRBAI Underwater Robot Competition',
      category: 'Robotics & AUV',
      year: '2024',
      clientOrContext: 'Barelang Marine Robotic Team (BMRT) · UMS Surakarta',
      role: 'Team Leader · Electrical System Integration · Motion Control',
      duration: 'Jun — Jul 2024',
      summary:
        'Led the Barelang Marine Robotic Team (BMRT) in the development of a modular yellow Autonomous Underwater Vehicle (AUV), named Bumblebee, for the Kontes Robot Bawah Air Indonesia (KRBAI) 2024, held at Universitas Muhammadiyah Surakarta (UMS), Surakarta, Central Java, Indonesia.\n\nAs Team Leader, I coordinated the mechanical, electrical, and software development teams, while contributing directly to the robot\'s electrical wiring, underwater motion control integration, and system testing to prepare for the competition.',
      problem:
        'The AUV was required to perform autonomous underwater missions with reliable movement, stable operation, and accurate responses to mission commands.\n\nThe development process also required effective coordination between mechanical, electrical, and software teams to ensure system integration, resolve technical issues, and complete development within the competition timeline.',
      solution:
        'Led project planning, task coordination, and technical integration across the BMRT development team.\n\nContributed to thruster electrical wiring, power distribution, and underwater motion control integration. Coordinated sensor integration and system testing to improve the robot\'s movement and operational stability.\n\nOrganized iterative pool trials to evaluate system performance, identify technical issues, and implement improvements before the regional and national competition stages.',
      impact:
        'Achieved 2nd Place at the Regional Level (Wilayah I) and advanced as a National Finalist in the KRBAI Division at Kontes Robot Indonesia (KRI) 2024.\n\nThe achievement demonstrated the team\'s capability in underwater robotics development, multidisciplinary engineering integration, and autonomous robot system testing.\n\nCertificate No.: 18754/BPTI/DIKTI/2024',
      stack: [
        'Underwater Robotics',
        'Autonomous Control',
        'Electrical Wiring',
        'Thruster Integration',
        'Motion Control',
        'Sensor Integration',
        'System Testing',
        'Project Management',
        'Team Leadership'
      ],
      image: '/assets/portfolio/juara2.jpeg',
      imageAlt: 'BMRT team holding the 2nd Place Regional award at KRI 2024 KRBAI',
      imagePosition: 'top',
      gallery: [
        { src: '/assets/portfolio/juara2.jpeg', caption: 'BMRT awarded 2nd Place Regional at KRI 2024' },
        { src: '/assets/portfolio/krbai_winner.jpeg', caption: 'Dhaniel with the KRBAI 2nd Place plaque at UMS Surakarta' },
        { src: '/assets/portfolio/krbai_robot.jpeg', caption: 'Modular yellow underwater robot canary evo beside the competition pool' },
        { src: '/assets/portfolio/krbai_underwater.jpeg', caption: 'Robot Canary EVO' },
        { src: '/assets/portfolio/krbai.jpeg', caption: 'Presentation to company' },
        { src: '/assets/portfolio/krbai_team.jpeg', caption: 'Design use Solidworks' },
        { src: '/assets/portfolio/meeting.jpeg', caption: 'Discussion with team' },
        { src: '/assets/portfolio/research.jpeg', caption: 'research' },
      ],
      schematicType: 'edge',
      videoUrl: 'https://youtu.be/SqlAWlNXsFw?si=xmFkjfaJHVGgp4c5',
      specs: [
        { label: 'Competition', value: 'Kontes Robot Indonesia (KRI) 2024 · KRBAI Division' },
        { label: 'Location', value: 'Universitas Muhammadiyah Surakarta (UMS) · Surakarta, Central Java' },
        { label: 'Achievement', value: '2nd Place – Regional Level (Wilayah I) · National Finalist' },
        { label: 'Certificate ID', value: '18754/BPTI/DIKTI/2024' }
      ],
      architectureSteps: [
        'Coordinated and contributed to the design and implementation of the electrical power distribution system, including wiring connections between batteries, controllers, and thrusters.',
        'Supported the integration of underwater motion control systems and onboard sensors to enable the AUV to execute movement commands and maintain operational stability.',
        'Led the testing process through progressive pool trials to evaluate underwater movement, electrical performance, and overall system reliability.',
        'Coordinated technical evaluations and troubleshooting between competition stages to improve system performance and ensure the robot was ready for official missions.'
      ],
      architecturePhases: [
        {
          title: 'Power Distribution & Electrical Integration',
          body: 'Coordinated and contributed to the design and implementation of the electrical power distribution system, including wiring connections between batteries, controllers, and thrusters.'
        },
        {
          title: 'Underwater Motion Control Integration',
          body: 'Supported the integration of underwater motion control systems and onboard sensors to enable the AUV to execute movement commands and maintain operational stability.'
        },
        {
          title: 'System Testing & Pool Trials',
          body: 'Led the testing process through progressive pool trials to evaluate underwater movement, electrical performance, and overall system reliability.'
        },
        {
          title: 'Performance Evaluation & Optimization',
          body: 'Coordinated technical evaluations and troubleshooting between competition stages to improve system performance and ensure the robot was ready for official missions.'
        }
      ],
      contributions: [
        {
          title: 'Team Leadership & Project Coordination',
          body: 'Served as Team Leader of BMRT, coordinating mechanical, electrical, and software teams throughout the development process, from planning and fabrication to system integration and competition preparation.'
        },
        {
          title: 'Electrical System Development',
          body: 'Contributed to electrical wiring, power distribution, and thruster integration to ensure reliable power delivery across the underwater robotic system.'
        },
        {
          title: 'Motion Control & System Integration',
          body: 'Contributed to underwater motion control integration and sensor coordination to support autonomous movement and robot stability.'
        },
        {
          title: 'Testing & Technical Evaluation',
          body: 'Coordinated pool testing, troubleshooting, and performance evaluations to identify technical issues and improve system readiness before competition.'
        }
      ],
      documentation: [
        {
          title: 'Leadership & Multidisciplinary Integration',
          body: 'As Team Leader of Barelang Marine Robotic Team, I coordinated mechanical fabrication, electrical development, and autonomous control integration to ensure that each development milestone was completed according to the competition schedule.'
        },
        {
          title: 'Competition Achievement',
          body: 'Successfully led BMRT to achieve 2nd Place at the Regional Level (Wilayah I) and qualify as a National Finalist in the KRBAI Division at KRI 2024, held at Universitas Muhammadiyah Surakarta.'
        },
        {
          title: 'Engineering Experience',
          body: 'This project strengthened my experience in underwater robotics, electrical system integration, motion control, technical troubleshooting, project coordination, and multidisciplinary team leadership.'
        }
      ]
    },
    {
      id: 'kkctbn-2023-atsv',
      code: 'PRJ-05',
      title: 'Autonomous Tourism Surface Vehicle (ATSV) Development – KKCTBN 2023',
      category: 'Robotics & AUV',
      year: '2023',
      clientOrContext: 'Barelang Marine Robotic Team (BMRT) · Universitas Indonesia',
      role: 'Manufacturing & Performance Team Member · Mechanical Development · Electrical System Integration',
      duration: 'Oct 2023',
      summary:
        'Developed an Autonomous Tourism Surface Vehicle (ATSV) prototype designed to support autonomous water transportation for tourism applications using marine robotics technology. The project was developed for the 2023 National Unmanned Fast Boat Competition (KKCTBN), under the Manufacturing & Performance of ATSV Prototype Division.\n\nThe prototype utilized an Azimuth Drive propulsion system powered by a T500 Thruster and featured a camera-based Computer Vision system using the YOLOv5 algorithm for object detection and obstacle avoidance. The vehicle was also equipped with an IMU, GPS Neo-6, and Waterflow Sensor to support navigation, orientation monitoring, and operational data acquisition.',
      problem:
        'Developing an autonomous tourism surface vehicle requires a system capable of stable movement, waypoint navigation, and obstacle detection while operating in open-water environments.\n\nThe main engineering challenges involved designing a hull structure capable of supporting the propulsion system and electronic components, integrating multiple navigation sensors, and implementing camera-based object detection to identify obstacles along the vehicle\'s navigation path.\n\nFurthermore, integration between the Computer Vision system, vehicle controller, and propulsion components was necessary to enable detected object information to support navigation decision-making.',
      solution:
        'Developed the ATSV prototype through mechanical design, hull fabrication, electrical system integration, Computer Vision implementation, and vehicle performance testing.\n\nContributed to hull assembly, Azimuth Drive propulsion mounting, and the integration of electrical components, including battery packs, Electronic Speed Controllers (ESCs), a microcontroller, and a Mini PC.\n\nIntegrated a camera with the YOLOv5 (You Only Look Once) algorithm as an object detection system to identify obstacles within the vehicle\'s navigation environment. The detection results served as input information to support the development of the obstacle avoidance system.\n\nThe navigation system was also supported by GPS Neo-6 for position and waypoint information, while the IMU provided vehicle orientation and motion data. A Waterflow Sensor was incorporated as part of the operational monitoring and data acquisition system.\n\nNavigation and vehicle performance trials were conducted at the Universitas Indonesia lake to evaluate propulsion response, vehicle movement, sensor readings, and object detection functionality.',
      impact:
        'Successfully developed an Autonomous Tourism Surface Vehicle (ATSV) prototype integrating a propulsion system, navigation sensors, and YOLOv5-based Computer Vision to support object detection and obstacle avoidance development.\n\nAchieved National Finalist status in the 2023 KKCTBN under the Manufacturing & Performance of ATSV Prototype category, held at Universitas Indonesia, Depok.\n\nThis project provided hands-on experience in autonomous surface vehicle development, propulsion integration, Computer Vision implementation, object detection, marine electronics, and vehicle performance testing in a real water environment.\n\nCertificate No.: 29841/BPTI/DIKTI/2023',
      stack: [
        'Autonomous Surface Vehicle',
        'Marine Robotics',
        'ATSV Prototype Development',
        'Azimuth Thruster',
        'Computer Vision',
        'YOLOv5',
        'Object Detection',
        'Obstacle Avoidance',
        'Electrical Integration',
        'GPS Navigation',
        'Sensor Integration',
        'Marine Electronics',
        'System Testing'
      ],
      image: '/assets/portfolio/juara1.jpeg',
      imageAlt: 'Dhaniel alongside the Autonomous Tourism Surface Vehicle prototype at KKCTBN 2023',
      imagePosition: 'top',
      gallery: [
        { src: '/assets/portfolio/kkctbn_boat1.jpeg', caption: 'Autonomous Tourism Surface Vehicle (ATSV) prototype at KKCTBN 2023' },
        { src: '/assets/portfolio/kkctbn_boat2.jpeg', caption: 'Ship Barelang Madani' },
        { src: '/assets/portfolio/kkctbn_boat3.jpeg', caption: 'Barelang Marine Robotic Team on site at Universitas Indonesia' },
        { src: '/assets/portfolio/robotics.jpeg', caption: 'second place achievments' }
      ],
      schematicType: 'warehouse',
      videoUrl: 'https://youtu.be/TOe6uROhx-0?si=LC0qHVZpLbSZrmyk',
      specs: [
        { label: 'Competition', value: '2023 National Unmanned Fast Boat Competition (KKCTBN)' },
        { label: 'Division', value: 'Manufacturing & Performance of ATSV Prototype' },
        { label: 'Location', value: 'Universitas Indonesia · Depok, West Java' },
        { label: 'Achievement', value: 'National Finalist – KKCTBN 2023' },
        { label: 'Propulsion System', value: 'Azimuth Drive · T500 Thruster' },
        { label: 'Computer Vision', value: 'Camera · YOLOv5 · Object Detection & Obstacle Avoidance' },
        { label: 'Sensors & Instrumentation', value: 'IMU · GPS Neo-6 · Waterflow Sensor' },
        { label: 'Electrical Components', value: 'Battery Pack · ESC · Microcontroller · Mini PC · Step-Down' },
        { label: 'Certificate ID', value: '29841/BPTI/DIKTI/2023' }
      ],
      architectureSteps: [
        'Contributed to hull assembly, Azimuth Drive propulsion mounting, and mechanical structure adjustments to support the installation of the T500 Thruster.',
        'Integrated battery packs, step-down converters, ESCs, a microcontroller, and a Mini PC as part of the vehicle\'s power distribution and control system.',
        'Integrated a camera with the YOLOv5 algorithm to detect and identify objects along the ATSV navigation path for obstacle avoidance.',
        'Integrated GPS Neo-6, IMU, and Waterflow Sensor for position, orientation, and operational monitoring.',
        'Conducted vehicle trials at the Universitas Indonesia lake to evaluate propulsion, movement, sensor readings, and object detection.'
      ],
      architecturePhases: [
        {
          title: 'Hull Fabrication & Propulsion System',
          body: 'Contributed to hull assembly, Azimuth Drive propulsion mounting, and mechanical structure adjustments to support the installation of the T500 Thruster.'
        },
        {
          title: 'Electrical System Integration',
          body: 'Integrated battery packs, step-down converters, ESCs, a microcontroller, and a Mini PC as part of the vehicle\'s power distribution and control system.'
        },
        {
          title: 'Computer Vision & Obstacle Detection Integration',
          body: 'Integrated a camera with the YOLOv5 algorithm to detect and identify objects along the ATSV navigation path. Detection results were used as supporting input for the development of the vehicle\'s obstacle avoidance system.'
        },
        {
          title: 'Sensor & Navigation Integration',
          body: 'Integrated GPS Neo-6 for position and waypoint information, along with an IMU for vehicle orientation and motion measurement. The Waterflow Sensor was incorporated for operational monitoring and data acquisition.'
        },
        {
          title: 'Performance Testing & Navigation Trials',
          body: 'Conducted vehicle trials at the Universitas Indonesia lake to evaluate propulsion performance, movement response, sensor readings, object detection, and navigation functionality during operation.'
        }
      ],
      contributions: [
        {
          title: 'Mechanical Manufacturing',
          body: 'Contributed to hull assembly, propulsion mounting fabrication, and mechanical structure adjustments to support ATSV component integration.'
        },
        {
          title: 'Electrical System Integration',
          body: 'Contributed to electrical installation and system integration, including battery packs, ESCs, voltage converters, microcontrollers, and Mini PC components.'
        },
        {
          title: 'Computer Vision & Obstacle Avoidance',
          body: 'Supported camera integration and YOLOv5 implementation for object detection as part of the autonomous surface vehicle\'s obstacle avoidance development.'
        },
        {
          title: 'Sensor & Navigation Integration',
          body: 'Supported the integration of camera, IMU, GPS Neo-6, and Waterflow Sensor systems for navigation and vehicle condition monitoring.'
        },
        {
          title: 'Testing & Performance Evaluation',
          body: 'Participated in on-water testing to evaluate system functionality, propulsion performance, object detection, and vehicle response throughout the development process.'
        }
      ],
      documentation: [
        {
          title: 'Prototype Development',
          body: 'The project covered the ATSV development process, including hull fabrication, propulsion installation, electronic system integration, Computer Vision implementation, and vehicle performance testing.'
        },
        {
          title: 'Innovation Focus',
          body: 'Developed a battery-powered autonomous tourism surface vehicle prototype featuring autonomous navigation and camera-based YOLOv5 obstacle detection to support safer and more effective navigation.'
        },
        {
          title: 'Competition Experience',
          body: 'Participated in KKCTBN 2023 under the ATSV Division and successfully qualified as a National Finalist. The project strengthened practical experience in marine robotics, mechanical manufacturing, electrical integration, Computer Vision, object detection, sensor systems, and autonomous surface vehicle development.'
        }
      ]
    },
    {
      id: 'auv-rov-wiring-history',
      code: 'PRJ-06',
      title: 'Remotely Operated Underwater Vehicle (ROV) System Development',
      category: 'Robotics & AUV',
      year: '2024',
      clientOrContext: 'BRAIL Robotics Lab · Politeknik Negeri Batam',
      role: 'Electrical & Motion Control Engineer',
      duration: 'Lab Development Project',
      summary:
        'Developed an underwater Remotely Operated Vehicle (ROV) system designed for underwater inspection and observation through real-time remote control operated from the surface.\n\nThe system was developed to support underwater inspection activities in environments that are difficult or unsafe for direct human access. The ROV utilizes multiple brushless thrusters to provide underwater maneuverability and is equipped with an integrated electrical and control system housed inside sealed acrylic cylinders.\n\nMy contributions focused on electrical system development, internal wiring configuration, waterproof penetrator installation, thruster integration, and motion control setup to ensure reliable underwater operation.',
      problem:
        'Underwater inspection requires a remotely operated system capable of maneuvering in multiple directions while maintaining stable communication and reliable control from the surface.\n\nThe main engineering challenges involved organizing high-density electrical wiring inside limited enclosure space, protecting electronic components from water ingress, managing high-current power lines and low-voltage control signals, and ensuring reliable thruster responses during underwater operation.\n\nProper waterproofing, electrical isolation, and system integration were essential to maintaining operational reliability during underwater testing.',
      solution:
        'Developed and integrated the electrical and motion control systems of an ROV designed for remote underwater inspection.\n\nStructured the internal electronics using modular wiring arrangements inside sealed acrylic cylinder housings, separating high-current power distribution from low-voltage control and signal connections to improve organization and reduce potential electrical interference.\n\nIntegrated waterproof penetrators and electrical connections to maintain enclosure sealing while allowing power and control signals to pass between internal electronics and external thrusters.\n\nConfigured the brushless thruster control system using Electronic Speed Controllers (ESCs) and microcontroller-based control interfaces. The system enables an operator to remotely control the ROV\'s underwater movement through multiple thrusters.\n\nConducted electrical continuity checks, dry-run diagnostics, thruster response testing, and underwater leak inspections to verify system functionality before operational deployment.',
      impact:
        'Successfully developed and integrated the electrical and motion control systems for a remotely operated underwater vehicle designed for inspection applications.\n\nImproved internal wiring organization, waterproof electrical integration, and thruster control configuration to support reliable underwater maneuverability.\n\nThe modular electrical arrangement also simplified maintenance, troubleshooting, and component replacement during underwater testing and development.\n\nThis project strengthened practical experience in ROV development, underwater electrical systems, remote vehicle operation, waterproof integration, and multi-thruster motion control.',
      stack: [
        'ROV System Development',
        'Underwater Inspection',
        'Electrical Wiring',
        'Power Distribution',
        'Waterproof Penetrator Integration',
        'ESC Configuration',
        'PWM Control',
        'Thruster Integration',
        'Motion Control',
        'Electrical Testing',
        'Troubleshooting'
      ],
      image: '/assets/portfolio/sauvc263.jpeg',
      imageAlt: 'Remotely Operated Underwater Vehicle (ROV) assembled with aluminum frame and brushless thrusters',
      imagePosition: 'center',
      gallery: [
        { src: '/assets/portfolio/sauvc26.jpeg', caption: 'Completed underwater ROV unit with frame and thrusters' },
        { src: '/assets/portfolio/sauvc262.jpeg', caption: 'Testing ROV' }
      ],
      schematicType: 'infra',
      specs: [
        { label: 'Project Application', value: 'Remotely Operated Underwater Inspection & Observation' },
        { label: 'Vehicle Type', value: 'Remotely Operated Vehicle (ROV)' },
        { label: 'Enclosure', value: 'Sealed Acrylic Cylinder Housing' },
        { label: 'Core Hardware', value: 'ESCs · Microcontrollers · Waterproof Penetrators · Distribution' },
        { label: 'Propulsion System', value: 'Multi-Thruster Brushless Motor Configuration' },
        { label: 'Control System', value: 'Remote-Controlled Thruster Operation · PWM Control' },
        { label: 'Laboratory', value: 'BRAIL – Politeknik Negeri Batam' }
      ],
      architectureSteps: [
        'Designed and organized the internal electrical wiring configuration, separating high-current power distribution from low-voltage control and signal connections inside the limited enclosure space.',
        'Installed and organized waterproof penetrators and electrical connectors to maintain sealed enclosure integrity while providing electrical connections between internal control systems and external thrusters.',
        'Integrated ESCs, microcontrollers, and brushless thrusters to enable remotely controlled underwater movement with PWM-based control mapping.',
        'Performed continuity verification, dry-run diagnostics, thruster response checks, and underwater leak inspections to evaluate electrical integrity and operational readiness.'
      ],
      architecturePhases: [
        {
          title: 'Electrical Power Distribution & Wiring',
          body: 'Designed and organized the internal electrical wiring configuration, separating high-current power distribution from low-voltage control and signal connections inside the limited enclosure space.'
        },
        {
          title: 'Waterproof Electrical Integration',
          body: 'Installed and organized waterproof penetrators and electrical connectors to maintain sealed enclosure integrity while providing electrical connections between internal control systems and external thrusters.'
        },
        {
          title: 'Remote Control & Thruster Motion Configuration',
          body: 'Integrated ESCs, microcontrollers, and brushless thrusters to enable remotely controlled underwater movement. Configured PWM-based control mapping for thruster responses across the vehicle\'s movement axes.'
        },
        {
          title: 'Electrical Verification & Underwater Testing',
          body: 'Performed continuity verification, dry-run diagnostics, thruster response checks, and underwater leak inspections to evaluate electrical integrity and operational readiness.'
        }
      ],
      contributions: [
        {
          title: 'Electrical System Development',
          body: 'Designed and organized internal electrical wiring, power distribution, and component connections within the ROV\'s sealed acrylic enclosure.'
        },
        {
          title: 'Waterproof System Integration',
          body: 'Integrated waterproof penetrators and electrical connectors to support reliable power and signal connections while protecting internal electronics from water ingress.'
        },
        {
          title: 'Thruster & Motion Control Integration',
          body: 'Configured ESCs and brushless thrusters, supporting remote movement control and multi-directional underwater maneuverability.'
        },
        {
          title: 'Testing & Troubleshooting',
          body: 'Performed electrical continuity checks, system diagnostics, thruster testing, and waterproof inspections to identify potential issues and improve system reliability.'
        }
      ],
      documentation: [
        {
          title: 'Modular Wiring & Serviceability',
          body: 'Implemented a structured and modular internal wiring arrangement to simplify electronic component access, maintenance, replacement, and troubleshooting during development and underwater testing.'
        },
        {
          title: 'Underwater Inspection Application',
          body: 'Developed the ROV system as a remotely operated platform for underwater inspection and observation, allowing operators to control vehicle movement from the surface without requiring direct underwater access.'
        },
        {
          title: 'Engineering Experience',
          body: 'This project provided practical experience in underwater robotics, ROV electrical architecture, waterproof electrical integration, remote-controlled propulsion, multi-thruster motion control, and underwater system testing.'
        }
      ]
    },
    {
      id: 'kicad-pcb-dnl01',
      code: 'PRJ-07',
      title: 'PCB Design & Schematics KiCad',
      category: 'Electrical & PCB',
      year: '2024',
      clientOrContext: 'Independent Hardware Engineering Project',
      role: 'Hardware & PCB Designer',
      duration: 'Engineering Project',
      summary:
        'Schematic capture, component selection, copper routing layout, and 3D visualization of custom printed circuit boards labeled DNL01 & DNL02 using KiCad EDA.',
      problem:
        'Power conditioning circuits wired with loose jumper cables are prone to intermittent faults and difficult to integrate inside compact robotic enclosures.',
      solution:
        'Designed a unified PCB integrating screw terminal blocks, transformer, power resistors, filter capacitors, trimmers, and optimized trace clearances in KiCad.',
      impact:
        'Delivered a manufacturing-ready board with clear silkscreen labeling and accessible test points for straightforward soldering and validation.',
      stack: ['KiCad', 'Schematic Capture', 'PCB Layout', '3D PCB Viewer', 'Power Electronics'],
      image: '/assets/portfolio/PCB_3d.jpeg',
      imageAlt: '3D render of custom DNL01 printed circuit board designed in KiCad',
      imagePosition: 'center',
      gallery: [
        { src: '/assets/portfolio/PCB_3d.jpeg', caption: '3D board PCB view of DNL01 ' },
        { src: '/assets/portfolio/footprint.png', caption: 'Design Schematic Footprint' },
        { src: '/assets/portfolio/aktual_PCB.jpeg', caption: 'Aktual Design PCB' },
      ],
      schematicType: 'cnc',
      specs: [
        { label: 'EDA Tool', value: 'KiCad' },
        { label: 'Board Revision', value: 'DNL01 (3D) & DNL02 (Layout)' },
        { label: 'Mounting', value: '4 Mounting Holes (H1–H4)' },
        { label: 'Interconnects', value: 'PCB Screw Terminal Blocks' }
      ],
      architectureSteps: [
        'Captured electrical schematic and verified pin-to-pin net integrity.',
        'Assigned accurate physical footprints with mechanical clearance checks.',
        'Routed power and signal traces followed by Design Rules Check (DRC).',
        'Reviewed 3D model fit to eliminate component interference prior to fabrication.'
      ],
      documentation: [
        {
          title: 'Layout Discipline',
          body: 'High-energy input and transformer stages are isolated away from sensitive signal traces to reduce noise and simplify multimeter probing.'
        }
      ]
    },
    {
      id: 'robot-hockey-wiring',
      code: 'PRJ-08',
      title: 'Autonomous Hockey Robot Development Based on Differential Drive System',
      category: 'Robotics & AUV',
      year: '2024',
      clientOrContext: 'Robotics Project · Politeknik Negeri Batam',
      role: 'Electrical Wiring & Motion Control',
      duration: 'Team Project',
      summary:
        'Performed mechanical modeling using CAD, custom acrylic chassis design and assembly, electrical wiring installation, and motion control configuration for an autonomous Hockey Robot prototype.\n\nThis project focused on developing an autonomous robot capable of performing hockey gameplay tasks, including detecting the ball, pursuing and approaching its position, maneuvering to control the ball\'s direction, and guiding the ball into the goal.\n\nThe robot utilizes a differential drive propulsion system, enabling forward, backward, and turning movements through independent control of each drive motor\'s speed and rotational direction. Mechanical design, electrical systems, and motion control were integrated to develop a compact robotic platform with responsive maneuverability and reliable component placement for autonomous gameplay operations.',
      problem:
        'An autonomous Hockey Robot requires the ability to detect the ball\'s position, pursue its movement, determine the appropriate direction of travel, and guide the ball toward the goal. These capabilities require integration between object detection, motion control, and the robot\'s propulsion system.\n\nThe main engineering challenges involved designing a compact chassis with proper mechanical and electronic component placement, maintaining organized electrical wiring, and ensuring that the drive system could deliver responsive maneuverability to support ball chasing and directional control.\n\nFurthermore, coordination between the control system and drive motors was essential to enable the robot to adjust its direction and positioning according to gameplay requirements.',
      solution:
        'Developed an autonomous Hockey Robot prototype by integrating CAD-based mechanical design, electrical systems, and a differential drive wheel configuration.\n\nThe chassis was designed using custom-cut acrylic plates, fabricated and assembled according to the CAD model dimensions and mechanical configuration. Mechanical and electronic component layouts were planned to support structural stability, ease of installation, and accessibility during inspection and maintenance.\n\nThe propulsion system utilized DC motors integrated with motor driver modules and a battery power supply. Electrical wiring was organized by considering power distribution paths, motor connections, and interfaces between the control board and electronic components.\n\nMotion control configuration involved adjusting the rotational direction and speed of each motor to achieve forward, backward, and turning movements. This drive configuration supported the robot\'s ability to pursue the ball, adjust its orientation, and approach the goal area.\n\nThe gameplay control system was integrated to support the robot\'s autonomous functions, including ball detection, movement control during ball pursuit, and directing the ball toward the goal.',
      impact:
        'Successfully developed an autonomous Hockey Robot prototype integrating mechanical design, electrical systems, and a differential drive propulsion system.\n\nThe prototype was designed to support autonomous gameplay functions, including ball detection, ball chasing, maneuvering, and directing the ball toward the goal.\n\nThe integration of mechanical and electrical systems provided a robotic platform that supported control component installation and integrated movement testing.\n\nOrganized electronic component placement and electrical wiring also improved accessibility for system inspection, maintenance, and troubleshooting throughout the robot development and testing process.',
      stack: [
        'Autonomous Robotics',
        'Motion Control',
        'Electrical Wiring',
        'Mechanical CAD',
        '3D Modeling',
        'Chassis Assembly',
        'DC Motor Integration',
        'Differential Drive'
      ],
      image: '/assets/portfolio/robot_hockey.jpeg',
      imageAlt: 'Dhaniel inspecting the controller board mounted on the autonomous Hockey Robot chassis',
      imagePosition: 'top',
      gallery: [
        { src: '/assets/portfolio/robot_hockey.jpeg', caption: 'Controller board inspection on the autonomous Hockey Robot unit' },
        { src: '/assets/portfolio/robot_hockey1.jpeg', caption: 'Assembled physical autonomous Hockey Robot prototype' },
        { src: '/assets/portfolio/robot_hockey2.jpeg', caption: 'Robot Hockey' }
      ],
      schematicType: 'cnc',
      videoUrl: 'https://youtu.be/96r9oRbHEBs',
      specs: [
        { label: 'Drive System', value: 'Wheeled Differential Drive' },
        { label: 'Chassis', value: 'Custom-Cut Acrylic Plate Assembly' },
        { label: 'Robot Functions', value: 'Ball Detection · Chasing · Maneuvering · Goal Scoring' },
        { label: 'Development Output', value: '3D CAD Model & Functional Prototype' },
        { label: 'Engineering Focus', value: 'Wiring Installation · DC Motor · Motion Control' }
      ],
      architectureSteps: [
        'Developed a 3D CAD model to define chassis dimensions, control board mounting positions, and mechanical and electrical component layouts.',
        'Assembled the robot chassis using acrylic plates cut according to the CAD design and mounted DC motors, motor drivers, batteries, and control board.',
        'Established electrical connections and verified motor polarity and rotational direction for differential drive operation.',
        'Integrated the gameplay control system with the drive system for ball detection and directional movement control.',
        'Conducted wheel movement and steering response tests on a flat playing surface and tuned motor speed and direction.'
      ],
      architecturePhases: [
        {
          title: 'CAD Modeling & Mechanical Planning',
          body: 'Developed a 3D CAD model to define chassis dimensions, control board mounting positions, and mechanical and electrical component layouts. Verified mounting hole positions and structural configurations against the chassis geometry before fabrication and assembly.'
        },
        {
          title: 'Chassis Assembly & Electrical Integration',
          body: 'Assembled the robot chassis using acrylic plates cut according to the CAD design. Integrated DC motors, motor driver modules, batteries, and the control board into the robotic structure while considering component positioning and accessibility.'
        },
        {
          title: 'Electrical Wiring & Motor Configuration',
          body: 'Established electrical connections between the power supply, motor driver, DC motors, and control system. Performed motor polarity and rotational direction checks to ensure each wheel operated according to the differential drive configuration.'
        },
        {
          title: 'Control System Integration & Ball Detection',
          body: 'Integrated the gameplay control system with the robot\'s drive system to support ball detection and movement direction determination. This integration enabled coordination between ball position information and the robot\'s motion response.'
        },
        {
          title: 'Motion Control Testing & Adjustment',
          body: 'Conducted wheel movement and steering response tests on a flat playing surface. Adjusted motor direction and speed to achieve suitable maneuverability for ball chasing, positional adjustment, and directing the ball toward the goal.'
        }
      ],
      contributions: [
        {
          title: 'Mechanical CAD Design',
          body: 'Performed 3D mechanical modeling to define chassis dimensions, component mounting positions, and robotic assembly configurations. Ensured that the mechanical design supported component integration and drive system requirements.'
        },
        {
          title: 'Chassis Assembly',
          body: 'Assembled the acrylic chassis structure based on the CAD model and ensured that mechanical and electronic components were properly mounted to support prototype operation.'
        },
        {
          title: 'Electrical Wiring & Integration',
          body: 'Integrated DC motors, motor drivers, batteries, and the control board through organized electrical wiring installation. Inspected power and control connections to ensure proper system integration.'
        },
        {
          title: 'Motion Control & Testing',
          body: 'Configured the differential drive propulsion system, verified motor rotational directions, and evaluated movement response and maneuverability to support ball chasing and directional control.'
        },
        {
          title: 'Autonomous Robot Integration',
          body: 'Supported the integration of motion control with autonomous gameplay functions, enabling the robot to respond to ball position information and execute movements according to Hockey Robot operational requirements.'
        }
      ],
      documentation: [
        {
          title: 'CAD Design-to-Prototype Validation',
          body: 'Validated component mounting positions, center of gravity, and connector spacing through CAD modeling before physical assembly. This planning process helped achieve a more organized installation and minimize structural modifications during assembly.'
        },
        {
          title: 'Electrical System Organization',
          body: 'Organized power cables and control connections to improve accessibility for inspection, measurement, and maintenance. Verified connections between the battery, motor driver, motors, and control board according to the system configuration.'
        },
        {
          title: 'Robot Movement Testing',
          body: 'Conducted motor response and maneuverability tests on the playing surface to evaluate the drive system\'s performance against the operational requirements of the Hockey Robot.'
        },
        {
          title: 'Autonomous Gameplay Evaluation',
          body: 'Tested the integration of robot movement with ball detection and chasing functions. Evaluations focused on the robot\'s ability to adjust its position, control its movement direction, and support the process of guiding the ball into the goal.'
        }
      ]
    },
    {
      id: 'motor-rewinding-branco',
      code: 'PRJ-09',
      title: '3-Phase Branco Induction Motor (2.2 kW) Rewinding',
      category: 'Electrical & PCB',
      year: '2021',
      clientOrContext: 'Industrial Electrical Maintenance Practice',
      role: 'Electrical Technician',
      duration: 'Overhaul & Testing',
      summary:
        'Complete stator rewinding of a 2.2 kW 3-phase Branco induction motor covering fault inspection, coil turn logging, wire gauge selection, winding installation, and final testing.',
      problem:
        'Degraded stator coil insulation prevented normal motor operation and posed short-circuit hazards under load.',
      solution:
        'Disassembled the stator, recorded original coil pitch and turn counts, matched enameled copper wire gauge, rewound and insulated slots, and ran final operational checks.',
      impact:
        'Successfully restored the 2.2 kW 3-phase induction motor to safe, stable, and normal operating performance.',
      stack: ['3-Phase Induction Motor', 'Motor Rewinding', 'Fault Inspection', 'Electrical Testing'],
      image: '/assets/portfolio/dinamo_1.jpg',
      imageAlt: 'Copper stator coils of the 2.2 kW 3-phase Branco induction motor during rewinding',
      imagePosition: 'center',
      gallery: [
        { src: '/assets/portfolio/dinamo_2.jpeg', caption: 'Copper coil arrangement inside stator slots' },
        { src: '/assets/portfolio/dinamo_3.jpeg', caption: 'Completed stator winding and end-turn lacing' },
        { src: '/assets/portfolio/dinamo_4.jpeg', caption: 'Copper coil arrangement inside stator slots' },
        { src: '/assets/portfolio/dinamo_5.jpeg', caption: 'Copper coil arrangement inside stator slots' },
        { src: '/assets/portfolio/dinamo_1.jpeg', caption: 'Copper coil arrangement inside stator slots' },
      ],
      schematicType: 'infra',
      specs: [
        { label: 'Motor Type', value: '3-Phase Branco Induction Motor' },
        { label: 'Rated Power', value: '2.2 kW' },
        { label: 'Process', value: 'Inspect · Log Turns · Rewind · Test' },
        { label: 'Outcome', value: 'Restored to Normal Operation' }
      ],
      architectureSteps: [
        'Visual inspection and resistance checks to confirm damaged winding phases.',
        'Logged connection scheme, slot pitch, coil turns, and original wire gauge.',
        'Cleaned slots, installed insulation liners, and wound replacement copper coils.',
        'Verified insulation resistance and performed final energized run test.'
      ],
      documentation: [
        {
          title: 'Quality & Safety Standards',
          body: 'Accurate wire gauge selection and tight end-turn lacing govern thermal efficiency and long-term durability under continuous industrial duty.'
        }
      ]
    }
  ],
  experiences: [
    {
      id: 'exp-siix',
      period: 'January 2026 — August 2026',
      role: 'Internship at PT SIIX Electronics Indonesia',
      company: 'PT SIIX Electronics Indonesia',
      location: 'Batam, Riau Islands',
      type: 'Testing Engineering',
      summary: '',
      highlights: [
        'Performed daily, weekly, and monthly maintenance on testing machines to ensure equipment reliability.',
        'Conducted testing, verification, and troubleshooting of production units and testing equipment.',
        'Developed and improved a Digital Work Instruction (DWI) system to simplify and accelerate Work Instruction updates.',
        'Developed a wrist strap detection system with indicator lamps and a buzzer to improve ESD monitoring and operator awareness.',
        'Supported continuous improvement initiatives to enhance testing processes and equipment reliability.'
      ]
    },
    {
      id: 'exp-sauvc',
      period: 'March 2025',
      role: 'SAUVC (Singapore AUV Challenge) 2025',
      company: 'Participant, SAUVC 2025 (Singapore AUV Challenge)',
      location: 'Singapore',
      type: 'Achievements',
      summary: 'Participant, SAUVC 2025 (Singapore AUV Challenge) Achievements:',
      highlights: [
        'Achieved 6th place out of 52 teams from 13 countries in this international competition, demonstrating strong competitiveness and capability in underwater robotics at the global level.'
      ]
    },
    {
      id: 'exp-kri',
      period: 'June 2024 — July 2024',
      role: 'KRI (Kontes Robot Indonesia) 2024 — KRBAI Division',
      company: 'Participant, KRBAI Division (Kontes Robot Indonesia)',
      location: 'UMS Surakarta',
      type: 'Achievements',
      summary: 'Participant, KRBAI Division (Kontes Robot Indonesia) Achievements:',
      highlights: [
        '2nd place in the regional Indonesian Underwater Robot Contest (KRBAI), KRI 2024.',
        'Finalist in the Indonesian Underwater Robot Contest Division at the 2024 Indonesian Robot Contest (KRI).'
      ]
    },
    {
      id: 'exp-kkctbn',
      period: 'October 2023',
      role: 'KKCTBN 2023 (Kontes Kapal Cepat Tak Berawak)',
      company: 'Participant, KKCTBN 2023',
      location: 'Universitas Indonesia',
      type: 'Achievement',
      summary: 'Participant, KKCTBN 2023 Achievement:',
      highlights: [
        'Finalist in the manufacturing and performance division for an Autonomous Tourism Surface Vessel (ATSV) prototype.'
      ]
    },
    {
      id: 'exp-wpk',
      period: 'April 2021 — June 2021',
      role: 'Internship at PT WPK (Wira Penta Kencana)',
      company: 'PT Wira Penta Kencana (WPK)',
      location: 'Mining Sector · Electrical Division',
      type: 'Industrial Internship',
      summary:
        'Assigned to the electrical division at PT WPK, a company operating in the mining sector. Main tasks and responsibilities included:',
      highlights: [
        'Troubleshooting electrical problems in heavy equipment vehicles.',
        'Performing electrical system inspections on heavy equipment before operation to ensure proper functionality and safety.',
        'Assembling three-phase motor control panels for granite conveyor systems.',
        'Performing rewinding, servicing, and maintenance of three-phase electric motors.',
        'Troubleshooting conveyor motor control systems, including inspection of control circuits, contactors, relays, overload devices, and motor protection systems.',
        'Performing inspection, maintenance, and repair of welding machines (welders), including troubleshooting electrical components and power supply circuits.',
        'Diagnosing electrical faults and conducting corrective maintenance to restore equipment functionality.'
      ]
    }
  ],
  organizations: [
    {
      id: 'org-genbi',
      period: 'August 2024 — August 2025',
      name: 'Generasi Bank Indonesia — Education Division',
      role: 'Member',
      division: 'Environment Division',
      description:
        'Active Bank Indonesia scholarship community member contributing to educational outreach and environmental sustainability initiatives.',
      highlights: [
        'Member of Bank Indonesia Scholarship Community, consisting of top university students across Indonesia.',
        'Actively involved in the Environment Division, contributing to the planning and implementation of environmental awareness and sustainability programs on campus and in the local community.'
      ]
    },
    {
      id: 'org-brail',
      period: 'December 2022 — November 2025',
      name: 'BRAIL Community (Barelang Robotics and Artificial Intelligence Lab)',
      role: 'BMRT Team Leader (2023–2024)',
      division: 'Polibatam Robotics Community',
      description: 'BRAIL (Barelang Robotics and Artificial Intelligence Lab) robotics community at Politeknik Negeri Batam.',
      highlights: [
        'Team Leader of BMRT (Barelang Marine Robotics Team) 2023–2024.',
        'Responsible for electrical wiring installation on the robots in the BMRT team.',
        'Contributed to developing and configuring the movement and motion control of the BMRT robots.'
      ]
    },
    {
      id: 'org-ikpar',
      period: 'January 2023 — December 2023',
      name: 'IKPAR (Ikatan Kekeluargaan Pemuda Pongkar)',
      role: 'Member',
      division: 'Social & Humanitarian',
      description:
        'Member, youth community focusing on social and humanitarian activities in the local neighborhood.',
      highlights: [
        'Actively participated in weekly social and community activities organized by IKPAR.',
        'Carried out assigned tasks in line with the targets and deadlines that had been set.'
      ]
    }
  ],
  publications: [
    {
      id: 'pub-ijece-2026',
      year: 'October 2026',
      title: 'Real-time Depth Measurement and Stability Control of AUV using Regression Approximation and Filtered Pressure Data',
      journal: 'International Journal of Electrical and Computer Engineering (IJECE)',
      volume: 'Vol. 16, No. 5, pp. 2417–2430 · October 2026',
      authors: 'Senanjung Prayoga, Dhaniel Beny Wardhana, Ryan Satria Wijaya',
      doiUrl: 'https://doi.org/10.11591/ijece.v16i5.pp2417-2430',
      doiLabel: 'doi.org/10.11591/ijece.v16i5.pp2417-2430',
      summary:
        'Prototype-scale AUV depth control utilizing a PID loop fed by a SEN0257 water-pressure sensor calibrated with filtering and linear regression (reducing RMSE from 1.88 cm to 0.63 cm).',
      highlights: [
        'Developed and implemented an AUV depth measurement and control system using pressure sensor feedback.',
        'Applied data filtering and regression approximation to improve real-time depth measurement accuracy.',
        'Implemented PID-based depth control for AUV stability and setpoint tracking.',
        'Integrated pressure sensor data with an embedded control system for real-time operation.',
        'Conducted experimental testing and performance analysis to evaluate depth measurement and control performance.'
      ]
    }
  ],
  education: [
    {
      id: 'edu-polibatam',
      period: '2022 – 2026',
      institution: 'Politeknik Negeri Batam',
      degree: 'Bachelor of Applied Science (D4)',
      field: 'Robotics Engineering Technology',
      location: 'Batam, Riau Islands',
      gpa: 'GPA 3.77 / 4.00',
      thesis:
        'Real-time Depth Measurement and Stability Control of AUV using Regression Approximation and Filtered Pressure Data (Published in IJECE Vol. 16 No. 5, October 2026)',
      coursework: [
        'Underwater Robotics (AUV/ROV)',
        'Control Systems & PID',
        'Electrical & Power Electronics',
        'Microcontrollers & IoT (ESP32/Arduino)',
        'SolidWorks CAD Design',
        'KiCad PCB Design'
      ],
      achievements: [
        '6th Place Overall at SAUVC 2025 (Singapore) with Barelang Marine Robotic Team.',
        '2nd Place Regional & National Finalist at KRI 2024 KRBAI Division as BMRT Team Leader.',
        'National Finalist at KKCTBN 2023 (Universitas Indonesia) & GenBI (Bank Indonesia) Scholarship Recipient.'
      ]
    },
    {
      id: 'edu-smkn1',
      period: '2019 – 2022',
      institution: 'SMK Negeri 1 Karimun',
      degree: 'Vocational High School (SMK)',
      field: 'Electrical Installation Engineering (TITL)',
      location: 'Karimun, Riau Islands',
      gpa: '',
      thesis: '1-Phase and 3-Phase Electrical Installation Systems & 3-Phase Motor Control Panel Circuits',
      coursework: [
        '1-Phase Electrical Installation Systems',
        '3-Phase Electrical Installation Systems',
        '3-Phase Motor Control Panel Circuits (Contactor, Relay, Overload)'
      ],
      achievements: [
        'Completed electrical engineering internship (PKL) at PT Wira Penta Kencana (Apr–Jun 2021).'
      ]
    },
    {
      id: 'edu-smpn2',
      period: '2016 – 2019',
      institution: 'SMP Negeri 2 Tebing Binaan',
      degree: 'Junior High School (SMP)',
      field: '',
      location: 'Karimun, Riau Islands',
      gpa: '',
      thesis: '',
      coursework: [],
      achievements: []
    },
    {
      id: 'edu-sdn005',
      period: '2010 – 2016',
      institution: 'SD Negeri 005 Pongkar',
      degree: 'Elementary School (SD)',
      field: '',
      location: 'Karimun, Riau Islands',
      gpa: '',
      thesis: '',
      coursework: [],
      achievements: []
    }
  ],
  certifications: [
    {
      id: 'cert-ibm-granite',
      year: '2025',
      dateLabel: 'Aug 7, 2025',
      title: 'Data Classification and Summarization Using IBM Granite',
      issuer: 'IBM SkillsBuild',
      credentialId: 'Credly · 564dab10-3044-47e6-87a9-35706b16599f',
      image: '/assets/portfolio/certs/cert_ibm_granite.jpg',
      verifyUrl: 'https://www.credly.com/badges/564dab10-3044-47e6-87a9-35706b16599f'
    },
    {
      id: 'cert-sauvc-2025',
      year: '2025',
      dateLabel: 'Mar 17, 2025',
      title: 'Certificate of Participation — Singapore AUV Challenge (SAUVC) 2025',
      issuer: 'IEEE / OES Singapore Chapter',
      credentialId: 'Team Barelang Marine Robotics',
      image: '/assets/portfolio/certs/cert_sauvc_2025.jpg'
    },
    {
      id: 'cert-ur-cb3',
      year: '2024',
      dateLabel: 'Oct 21, 2024',
      title: 'Universal Robots Academy — CB3 e-Learning',
      issuer: 'Universal Robots Academy',
      credentialId: 'Martin Woersaa Abildgaard',
      image: '/assets/portfolio/certs/cert_ur_cb3.jpg'
    },
    {
      id: 'cert-pbl-expo',
      year: '2024',
      dateLabel: 'Aug 5–7, 2024',
      title: 'PBL Expo Certificate — Robotics & AI Category',
      issuer: 'Politeknik Negeri Batam',
      credentialId: 'Director Ir. Bambang Hendrawan',
      image: '/assets/portfolio/certs/cert_pbl_expo.jpg'
    },
    {
      id: 'cert-aws-robotics',
      year: '2024',
      dateLabel: 'Jul 21, 2024',
      title: 'Introduction to Robotics on AWS',
      issuer: 'AWS Training and Certification',
      credentialId: 'Certificate of Completion',
      image: '/assets/portfolio/certs/cert_aws_robotics.jpg'
    },
    {
      id: 'cert-kri-2024',
      year: '2024',
      dateLabel: 'Jul 5, 2024',
      title: 'KRI 2024 National Finalist — KRBAI Division (BMRT Team Leader)',
      issuer: 'Puspresnas / BPTI Kemendikbudristek',
      credentialId: '18754/BPTI/DIKTI/2024',
      image: '/assets/portfolio/certs/cert_kri_2024.jpg'
    },
    {
      id: 'cert-onshape',
      year: '2023',
      dateLabel: 'Nov 1, 2023',
      title: 'Introduction to Onshape Simulation',
      issuer: 'Onshape',
      credentialId: 'Certificate of Completion',
      image: '/assets/portfolio/certs/cert_onshape.jpg'
    },
    {
      id: 'cert-kkctbn-2023',
      year: '2023',
      dateLabel: 'Oct 25, 2023',
      title: 'KKCTBN 2023 National Finalist — ATSV Manufacturing & Performance',
      issuer: 'Puspresnas / BPTI Kemendikbudristek',
      credentialId: '29841/BPTI/DIKTI/2023',
      image: '/assets/portfolio/certs/cert_kkctbn_2023.jpg'
    }
  ],
  skills: [
    {
      category: 'Electrical & Motor Control',
      items: [
        'AC 1φ / 3φ & DC Systems',
        '3-Phase Motor Control Panels',
        'Contactors, Relays & Overloads',
        'Induction Motor Rewinding',
        'Electrical Troubleshooting'
      ]
    },
    {
      category: 'Robotics, Embedded & PLC',
      items: [
        'AUV & ROV Systems',
        'Schneider PLC',
        'ESP32 & Arduino IDE',
        'PID Control & Sensors/Actuators',
        'MQTT, WebSocket & DAQ'
      ]
    },
    {
      category: 'Testing & Industrial Maintenance',
      items: [
        'Preventive & Corrective Maintenance',
        'PCBA, ICT & FCT Testing',
        'Cable Light & Motor Tester',
        'Root Cause Analysis',
        'ESD Monitoring Systems'
      ]
    },
    {
      category: 'CAD, PCB, Programming & ML',
      items: [
        'SolidWorks (3D / 2D)',
        'KiCad PCB & Schematic',
        'C#, C, C++, Python',
        'Machine Learning & Computer Vision',
        'Web Development (DWI) & Onshape'
      ]
    }
  ],
  languages: [
    { name: 'Indonesian', level: 'Native proficiency (spoken and written)' },
    { name: 'English', level: 'Upper-intermediate proficiency (spoken and written)' }
  ],
  videos: [
    {
      id: 'vid-sauvc-2025',
      code: 'VID-01',
      title: 'Project SAUVC 2025',
      year: '2025',
      category: 'AUV · Singapore',
      description:
        'Autonomous Underwater Vehicle (AUV) poolside trials and underwater mission testing at SAUVC 2025 in Singapore.',
      youtubeUrl: 'https://youtu.be/K5H8hG99U-Q?si=sCpWhOGRwqnfGI5C',
      fallbackImage: '/assets/portfolio/sauvc_underwater.jpg'
    },
    {
      id: 'vid-roboboat-mrt',
      code: 'VID-02',
      title: 'Project Roboboat MRT Purvi Evo Polibatam',
      year: '2026',
      category: 'Roboboat · Polibatam',
      description: '',
      youtubeUrl: 'https://youtu.be/hmPTkD-8OLM?si=BSrswkf4sUJz11xn'
    },
    {
      id: 'vid-kri-2024',
      code: 'VID-03',
      title: 'Project KRI 2024 KRBAI',
      year: '2024',
      category: 'KRBAI · UMS Surakarta',
      description:
        'Bumblebee AUV pool runs and autonomous underwater competition performance at KRI 2024 KRBAI Division.',
      youtubeUrl: 'https://youtu.be/SqlAWlNXsFw?si=xmFkjfaJHVGgp4c5',
      fallbackImage: '/assets/portfolio/krbai_underwater.jpg'
    },
    {
      id: 'vid-kkctbn-2023',
      code: 'VID-04',
      title: 'Project KKCTBN 2023',
      year: '2023',
      category: 'ATSV · Universitas Indonesia',
      description:
        'Autonomous Tourism Surface Vehicle (ATSV) lake trials, T500 azimuth propulsion, and YOLOv5 obstacle avoidance.',
      youtubeUrl: 'https://youtu.be/TOe6uROhx-0?si=LC0qHVZpLbSZrmyk',
      fallbackImage: '/assets/portfolio/kkctbn_lake.jpg'
    },
    {
      id: 'vid-kri-2023',
      code: 'VID-05',
      title: 'Project KRI 2023 KRBAI',
      year: '2023',
      category: 'KRBAI · Underwater Robotics',
      description:
        'Autonomous underwater robot testing and mission execution during Kontes Robot Bawah Air Indonesia (KRBAI) 2023.',
      youtubeUrl: 'https://youtu.be/XixrXhVBHMU?si=7F160JDw6rbUbFZr',
      fallbackImage: '/assets/portfolio/krbai_robot.jpg'
    },
    {
      id: 'vid-ur-manipulator',
      code: 'VID-06',
      title: 'Robot Manipulator Universal Robots',
      year: '2024',
      category: 'Industrial Manipulator',
      description:
        'Collaborative 6-axis industrial robotic arm programming, kinematics control, and automated motion demonstration.',
      youtubeUrl: 'https://youtu.be/gBGO1WkhKbI?si=Zdrk3UfjlmaX3i2r'
    },
    {
      id: 'vid-Robot_Hockey',
      code: 'VID-07',
      title: 'Robot Hockey',
      year: '2022',
      category: 'Robotics',
      description:
        'Robots Hockey Football',
      youtubeUrl: 'https://youtu.be/96r9oRbHEBs'
    }
  ]
};

export function loadPortfolioData(): PortfolioStore {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioStore>;
    if (!parsed || !parsed.profile || !Array.isArray(parsed.projects)) {
      return DEFAULT_PORTFOLIO_DATA;
    }
    return {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      profile: {
        ...DEFAULT_PORTFOLIO_DATA.profile,
        ...parsed.profile
      }
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export function savePortfolioData(data: PortfolioStore): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearPortfolioData(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
