export interface StatMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export interface EducationMilestone {
  id: string;
  degree: string;
  shortTitle: string;
  university: string;
  location: string;
  year: string;
  specialization: string;
  dissertationTitle: string;
  researchInterests: string[];
  summary: string;
  highlights: string[];
}

export interface ExperienceRole {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  phase: string;
  category:
    | 'Institutional Leadership'
    | 'Department Leadership'
    | 'Research & Development'
    | 'Faculty Mentorship'
    | 'Industry Collaboration'
    | 'Academic Administration';
  summary: string;
  keyInitiatives: string[];
  impactMetric: string;
}

export type ResearchCategory =
  | 'Robotics and Automation'
  | 'Artificial Intelligence in Manufacturing'
  | 'Industrial IoT'
  | 'Smart Manufacturing'
  | 'Sustainable Engineering';

export interface ResearchPaper {
  id: string;
  title: string;
  year: number;
  category: ResearchCategory;
  journal: string;
  authors: string;
  doi: string;
  citations: number;
  abstract: string;
  methodology: string;
  keyFindings: string[];
}

export interface EngineeringProject {
  id: string;
  title: string;
  category: string;
  year: string;
  partner: string;
  image?: string;
  diagramType?: 'robotics' | 'iiot' | 'digital-twin' | 'sustainable';
  shortDescription: string;
  technologies: string[];
  fullDescription: string;
  outcomes: string[];
}

export type AchievementCategory =
  | 'Academic Excellence Awards'
  | 'Research Recognition'
  | 'Leadership Awards'
  | 'Professional Memberships'
  | 'Conference Participation'
  | 'Institutional Achievements';

export interface AchievementItem {
  id: string;
  title: string;
  category: AchievementCategory;
  year: string;
  conferringBody: string;
  location: string;
  description: string;
}

export type GalleryCategory =
  | 'Academic Events'
  | 'International Conferences'
  | 'Student Interaction'
  | 'Workshops'
  | 'Institutional Activities';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  date: string;
  location: string;
  image: string;
  caption: string;
  aspectClass: string;
}

export const IMAGES = {
  portrait: '/src/assets/images/prof_rohan_portrait_1796310442663.jpg',
  campus: '/src/assets/images/meridian_campus_atrium_1796310443535.jpg',
  roboticsLab: '/src/assets/images/robotics_automation_lab_1796310442791.jpg',
  smartManufacturing: '/src/assets/images/smart_manufacturing_iot_1796310443125.jpg',
  keynote: '/src/assets/images/academic_keynote_conference_1796310444163.jpg',
  mentorship: '/src/assets/images/student_engineering_mentorship_1796310444402.jpg',
};

export const PROFILE = {
  brandLogo: 'RK | ACADEMIC LEADERSHIP',
  name: 'Prof. Rohan Kulkarni',
  designation: 'Principal & Professor of Mechanical Engineering',
  shortDesignation: 'Principal & Professor',
  institution: 'Meridian College of Engineering, Pune',
  location: 'Pune, Maharashtra, India',
  experienceYears: '20+ Years',
  specialization:
    'Robotics, Automation, Advanced Manufacturing and Engineering Education',
  email: 'rohan.kulkarni@example.com',
  linkedin: 'https://www.linkedin.com/in/your-profile/',
  officeAddress:
    'Office of the Principal, Meridian College of Engineering, Academic Enclave, Pune 411045',
  demoNotice:
    'Illustrative Demonstration Profile: Academic credentials, institutional metrics, publications, and project records presented across this website are curated sample content created for executive portfolio demonstration.',
  hero: {
    kicker: 'ACADEMIC LEADERSHIP | ENGINEERING EXCELLENCE',
    intro:
      'Advancing outcome-driven engineering education, translational robotics research, and global industry-academia partnerships across two decades of institutional stewardship.',
    floatingCredentials: [
      {
        title: 'Ph.D. in Mechanical Engineering',
        subtitle: 'Autonomous Robotics & Precision Systems',
      },
      {
        title: 'Meridian College of Engineering',
        subtitle: 'Principal · Pune Campus',
      },
    ],
  },
  stats: [
    {
      id: 'exp',
      value: 20,
      suffix: '+',
      label: 'Years Experience',
      context: 'Academic governance & teaching',
    },
    {
      id: 'pub',
      value: 40,
      suffix: '+',
      label: 'Research Publications',
      context: 'Peer-reviewed journals & proceedings',
    },
    {
      id: 'proj',
      value: 25,
      suffix: '+',
      label: 'Academic Projects',
      context: 'Funded labs & industry testbeds',
    },
    {
      id: 'awards',
      value: 15,
      suffix: '+',
      label: 'Awards & Recognitions',
      context: 'National & international honors',
    },
  ] as StatMetric[],
};

export const ABOUT_CONTENT = {
  leadQuote:
    'Engineering institutions thrive when rigorous fundamental inquiry meets purposeful industrial application and compassionate faculty mentorship.',
  introduction: [
    'Prof. Rohan Kulkarni serves as Principal and Professor of Mechanical Engineering at Meridian College of Engineering, Pune. Over a distinguished academic career spanning more than twenty years, he has led curricular transformation, established interdisciplinary robotics and smart manufacturing centers, and mentored generations of engineering scholars and faculty leaders.',
    'His scholarly work bridges classical mechanical design with autonomous cyber-physical production systems, equipping engineering graduates to architect resilient, sustainable industrial infrastructure.',
  ],
  leadershipPhilosophy: [
    {
      title: '01. Shared Academic Governance',
      description:
        'Empowering department chairs, research leads, and student councils with transparent decision frameworks that reward scholarly rigor and pedagogical creativity.',
    },
    {
      title: '02. Research-Informed Teaching',
      description:
        'Integrating active laboratory experimentation, open-ended design studios, and real manufacturing telemetry directly into undergraduate and postgraduate curricula.',
    },
    {
      title: '03. Ethical & Sustainable Stewardship',
      description:
        'Embedding lifecycle energy accounting, circular material design, and responsible automation governance as core engineering competencies.',
    },
  ],
  vision:
    'To cultivate globally benchmarked engineering institutions in India where curiosity-driven research, collaborative robotics innovation, and inclusive student mentorship accelerate national technological self-reliance.',
  missionValues: [
    {
      title: 'Intellectual Rigor',
      detail:
        'Upholding exacting analytical standards across foundational mechanics, computational modeling, and empirical validation.',
    },
    {
      title: 'Translational Relevance',
      detail:
        'Building enduring two-way co-development bridges between campus research laboratories and regional manufacturing enterprises.',
    },
    {
      title: 'Faculty Enablement',
      detail:
        'Investing in early-career faculty fellowships, seed research grants, and international visiting scholar exchanges.',
    },
    {
      title: 'Student Agency',
      detail:
        'Providing multidisciplinary makerspaces, patent facilitation cells, and structured design-build-test competitions.',
    },
  ],
  personalJourney:
    'Beginning his academic path as a young mechanical design lecturer in Pune, Prof. Kulkarni spent his formative research years modeling high-speed compliant mechanisms and multi-axis robotic manipulators. Recognizing the widening gap between traditional textbook curricula and Industry 4.0 factory floors, he systematically built collaborative labs, guided doctoral cohorts, and stepped into institutional leadership to scale those practices across an entire engineering college.',
};

export const ACADEMIC_JOURNEY: EducationMilestone[] = [
  {
    id: 'phd',
    degree: 'Ph.D. in Mechanical Engineering',
    shortTitle: 'Doctoral Research',
    university: 'Savitrivihar Institute of Technology (Sample University)',
    location: 'Pune, India',
    year: '2012',
    specialization: 'Autonomous Robotics, Compliant Mechanisms & Precision Control',
    dissertationTitle:
      'Adaptive Force-Impedance Control Frameworks for Collaborative Multi-Axis Manipulators in Precision Assembly',
    researchInterests: [
      'Collaborative Robotics & Haptics',
      'Adaptive Trajectory Optimization',
      'Mechatronic System Identification',
      'Precision Vibration Suppression',
    ],
    summary:
      'Completed doctoral investigation into real-time force-feedback architectures for six-degree-of-freedom robotic workcells operating alongside human technicians.',
    highlights: [
      'Published 6 peer-reviewed international journal articles from doctoral work (Illustrative)',
      'Designed an experimental compliant end-effector testbed adopted for postgraduate lab instruction',
      'Recipient of the Doctoral Research Merit Fellowship for three consecutive academic terms',
    ],
  },
  {
    id: 'mtech',
    degree: 'M.Tech in Design Engineering',
    shortTitle: 'Postgraduate Specialization',
    university: 'Western Deccan University of Engineering (Sample University)',
    location: 'Mumbai, India',
    year: '2006',
    specialization: 'Machine Design, Finite Element Analysis & Mechatronic Systems',
    dissertationTitle:
      'Structural Topology Optimization of Lightweight Articulated Links for High-Speed Pick-and-Place Robotics',
    researchInterests: [
      'Structural Topology Optimization',
      'Kinematic Synthesis',
      'CAD/CAE Multiphysics Simulation',
      'Fatigue Life Modeling',
    ],
    summary:
      'Focused on computational mechanics, dynamic load analysis, and lightweight structural design methodologies for automated manufacturing machinery.',
    highlights: [
      'Graduated First Class with Distinction among a cohort of 48 postgraduate scholars',
      'Achieved 24% mass reduction in simulated manipulator link geometry without stiffness loss',
      'Served as Graduate Teaching Assistant for Kinematics of Machinery and CAD Lab',
    ],
  },
  {
    id: 'be',
    degree: 'B.E. in Mechanical Engineering',
    shortTitle: 'Undergraduate Foundation',
    university: 'Deccan College of Engineering & Sciences (Sample University)',
    location: 'Pune, India',
    year: '2003',
    specialization: 'Mechanical Systems, Manufacturing Processes & Control Fundamentals',
    dissertationTitle:
      'Microcontroller-Assisted Automated Tool Indexing Mechanism for Benchtop CNC Retrofits',
    researchInterests: [
      'Manufacturing Automation',
      'Machine Tool Engineering',
      'Applied Thermodynamics',
      'Engineering Metrology',
    ],
    summary:
      'Built a strong analytical foundation in mechanics of materials, fluid systems, production engineering, and hands-on workshop fabrication.',
    highlights: [
      'Ranked within the top 3% of the graduating Mechanical Engineering cohort',
      'Led the 8-member student robotics fabrication team at inter-collegiate national technical meets',
      'Awarded Best Final-Year Applied Design Project for low-cost CNC indexing prototype',
    ],
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'principal',
    role: 'Principal & Professor of Mechanical Engineering',
    organization: 'Meridian College of Engineering, Pune',
    location: 'Pune, India',
    period: '2020 – Present',
    phase: 'Executive Stewardship',
    category: 'Institutional Leadership',
    summary:
      'Providing strategic academic, administrative, and research leadership for an autonomous multi-disciplinary engineering campus serving over 3,200 undergraduate and doctoral students.',
    keyInitiatives: [
      'Spearheaded outcome-based curriculum reform integrating AI, robotics, and sustainable design tracks across six engineering departments.',
      'Established the Center for Smart Manufacturing & Robotics in partnership with regional automotive and precision tooling enterprises.',
      'Instituted structured academic audits, faculty research seed grants, and international visiting scholar lecture series.',
    ],
    impactMetric: '38% increase in funded R&D & student patent filings over four academic cycles (Illustrative)',
  },
  {
    id: 'dean-rd',
    role: 'Dean – Research, Innovation & Industry Relations',
    organization: 'Meridian College of Engineering, Pune',
    location: 'Pune, India',
    period: '2017 – 2020',
    phase: 'Research Architecture',
    category: 'Research & Development',
    summary:
      'Directed institutional grant acquisition, intellectual property facilitation, sponsored laboratories, and industry-sponsored capstone programs.',
    keyInitiatives: [
      'Designed the institutional IPR & Incubation Charter supporting 18 student-led engineering prototypes.',
      'Secured multi-year sponsored research instrumentation grants for Industrial IoT and predictive maintenance testbeds.',
      'Coordinated annual international engineering research colloquia hosting academic delegates across Asia and Europe.',
    ],
    impactMetric: '14 active industry MoUs & 22 funded faculty-student research projects established (Illustrative)',
  },
  {
    id: 'hod-mech',
    role: 'Professor & Head, Department of Mechanical Engineering',
    organization: 'Meridian College of Engineering, Pune',
    location: 'Pune, India',
    period: '2014 – 2017',
    phase: 'Departmental Transformation',
    category: 'Department Leadership',
    summary:
      'Led 42 faculty members and technical staff in modernizing mechanical engineering laboratories, accreditation documentation, and postgraduate research supervision.',
    keyInitiatives: [
      'Modernized CAD/CAM, Mechatronics, and CNC Automation laboratories with real-time telemetry stations.',
      'Mentored 12 junior faculty members toward doctoral completion and peer-reviewed journal publishing.',
      'Guided departmental accreditation self-assessment and continuous quality improvement workflows.',
    ],
    impactMetric: '100% laboratory digitization & 4 Ph.D. scholars supervised to completion (Illustrative)',
  },
  {
    id: 'faculty-mentor',
    role: 'Associate Professor & Faculty Mentorship Chair',
    organization: 'Sahyadri Institute of Engineering & Technology (Sample)',
    location: 'Pune, India',
    period: '2010 – 2014',
    phase: 'Pedagogy & Mentorship',
    category: 'Faculty Mentorship',
    summary:
      'Chaired the Teaching-Learning Innovation Cell while delivering core courses in Robotics, Machine Design, and Finite Element Methods.',
    keyInitiatives: [
      'Conducted 20+ faculty development workshops on project-based learning and rubrics-driven laboratory assessment.',
      'Introduced peer-observation teaching cohorts and structured mentoring for newly inducted assistant professors.',
      'Supervised 30+ undergraduate capstone design groups in precision automation and assistive devices.',
    ],
    impactMetric: 'Mentored 35+ early-career engineering educators across regional technical workshops (Illustrative)',
  },
  {
    id: 'industry-liaison',
    role: 'Faculty Lead – Industry Automation Cell & Consultancy',
    organization: 'Sahyadri Institute of Engineering & Technology (Sample)',
    location: 'Pune, India',
    period: '2007 – 2010',
    phase: 'Industry Bridge',
    category: 'Industry Collaboration',
    summary:
      'Coordinated applied mechanical testing, fixture optimization, and automation feasibility studies with mid-sized Pune manufacturing clusters.',
    keyInitiatives: [
      'Executed 11 technical consultancy assignments covering assembly jig automation and vibration diagnostics.',
      'Organized semester-long industrial immersion internships for senior mechanical engineering students.',
      'Co-authored standardized testing protocols with regional quality engineering teams.',
    ],
    impactMetric: '11 completed industrial automation consultancy audits (Illustrative)',
  },
  {
    id: 'academic-admin',
    role: 'Chair – Academic Standards & Accreditation Steering Committee',
    organization: 'Regional Engineering Academic Consortium (Sample)',
    location: 'Maharashtra, India',
    period: '2018 – Present',
    phase: 'Academic Governance',
    category: 'Academic Administration',
    summary:
      'Contributing to outcome-based education frameworks, credit mobility policies, and institutional quality assurance panels.',
    keyInitiatives: [
      'Co-developed interdisciplinary minor degree guidelines in Robotics and Smart Systems.',
      'Reviewed institutional self-study benchmarks for peer engineering colleges across western India.',
      'Advocated transparent academic audit dashboards linking course outcomes to alumni career readiness.',
    ],
    impactMetric: 'Adopted across 6 partner engineering degree programs (Illustrative)',
  },
];

export const RESEARCH_AREAS: ResearchCategory[] = [
  'Robotics and Automation',
  'Artificial Intelligence in Manufacturing',
  'Industrial IoT',
  'Smart Manufacturing',
  'Sustainable Engineering',
];

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: 'pub-1',
    title:
      'Adaptive Impedance Control for Collaborative Six-Axis Manipulators in Variable-Load Precision Assembly',
    year: 2025,
    category: 'Robotics and Automation',
    journal: 'Journal of Intelligent Mechatronics & Robotics (Illustrative)',
    authors: 'R. Kulkarni, A. Deshmukh, S. Patwardhan',
    doi: '10.1000/jimr.2025.0418',
    citations: 28,
    abstract:
      'Presents a real-time variable impedance control architecture enabling collaborative robotic manipulators to compensate dynamically for workpiece mass variations and human operator contact forces during delicate electromechanical assembly.',
    methodology:
      'Formulated a Lyapunov-stable adaptive stiffness estimator coupled with six-axis wrist force-torque sensing at a 1 kHz control loop rate on a physical benchtop cobot testbed.',
    keyFindings: [
      'Reduced peak contact overshoot by 41% during blind peg-in-hole insertion tasks.',
      'Maintained sub-0.08 mm repeatability across payload transitions between 0.5 kg and 3.8 kg.',
      'Demonstrated seamless hand-guiding ergonomics without offline trajectory re-programming.',
    ],
  },
  {
    id: 'pub-2',
    title:
      'Physics-Informed Vision Transformers for Real-Time Surface Defect Detection in High-Speed CNC Turning',
    year: 2024,
    category: 'Artificial Intelligence in Manufacturing',
    journal: 'International Journal of Advanced Production Intelligence (Illustrative)',
    authors: 'R. Kulkarni, N. Joshi, M. Gokhale',
    doi: '10.1000/ijapi.2024.1109',
    citations: 34,
    abstract:
      'Proposes a lightweight vision transformer architecture constrained by cutting-dynamics priors to classify micro-chatter marks and flank wear anomalies directly from spindle-mounted optical feeds.',
    methodology:
      'Trained on 14,500 synchronized high-shutter alloy surface frames paired with accelerometer vibration signatures across varied feed rates and coolant regimes.',
    keyFindings: [
      'Achieved 97.4% defect classification F1-score with 11.2 ms inference latency on edge GPU hardware.',
      'Outperformed pure convolutional baselines under variable shop-floor illumination conditions.',
      'Reduced false-positive tool-change interruptions by 29% in simulated batch runs.',
    ],
  },
  {
    id: 'pub-3',
    title:
      'Edge-Synchronized Industrial IoT Telemetry Framework for Predictive Bearing Diagnostics in Rotary Machinery',
    year: 2024,
    category: 'Industrial IoT',
    journal: 'IEEE Transactions on Industrial Cyber-Physical Systems (Illustrative)',
    authors: 'P. Nair, R. Kulkarni, V. Kulkarni',
    doi: '10.1000/ticps.2024.0872',
    citations: 42,
    abstract:
      'Details a low-bandwidth MQTT and time-series compression protocol allowing distributed triaxial MEMS accelerometers to perform spectral envelope fault extraction directly at the machine edge.',
    methodology:
      'Deployed 16 wireless sensor nodes across an academic CNC and compressor test cell over 1,200 operational hours, benchmarking packet loss, battery longevity, and early spall detection.',
    keyFindings: [
      'Reduced cloud uplink bandwidth consumption by 78% via edge wavelet packet thresholding.',
      'Identified inner-race bearing degradation 36 operational hours prior to audible threshold breach.',
      'Maintained deterministic synchronization within 1.4 ms across distributed machine nodes.',
    ],
  },
  {
    id: 'pub-4',
    title:
      'Digital Twin Orchestration for Reconfigurable Multi-Cell Automotive Component Lines',
    year: 2023,
    category: 'Smart Manufacturing',
    journal: 'Smart Systems & Factory Engineering Quarterly (Illustrative)',
    authors: 'R. Kulkarni, S. Bhosale',
    doi: '10.1000/ssfeq.2023.0291',
    citations: 31,
    abstract:
      'Establishes a bi-directional digital twin synchronization model linking discrete-event factory simulation with PLC cycle telemetry to evaluate bottleneck shifts during rapid product changeover.',
    methodology:
      'Constructed a modular three-station automated assembly twin synchronized via OPC-UA gateways to validate heuristic scheduling policies before physical deployment.',
    keyFindings: [
      'Shortened simulated changeover validation cycle time by 33% across mixed-model batches.',
      'Captured energy-per-part fluctuations with under 3.2% variance against physical meter logs.',
      'Provided an open academic reference architecture for postgraduate smart factory coursework.',
    ],
  },
  {
    id: 'pub-5',
    title:
      'Minimum Quantity Bio-Lubrication Optimization in Precision Grinding Using Multi-Objective Evolutionary Search',
    year: 2023,
    category: 'Sustainable Engineering',
    journal: 'Cleaner Manufacturing & Sustainable Systems (Illustrative)',
    authors: 'R. Kulkarni, K. Shinde, D. Rao',
    doi: '10.1000/cmss.2023.0614',
    citations: 25,
    abstract:
      'Evaluates biodegradable ester-based mist lubrication parameters to minimize thermal surface damage, aerosol particulate emissions, and cutting energy in hardened steel cylindrical grinding.',
    methodology:
      'Applied Taguchi orthogonal arrays combined with NSGA-II Pareto optimization across nozzle angle, air-mist pressure, and bio-oil flow rate.',
    keyFindings: [
      'Decreased cutting fluid volume by 86% compared to conventional flood cooling baselines.',
      'Improved surface roughness Ra by 18% while cutting spindle specific energy by 14.5%.',
      'Eliminated hazardous synthetic mist residue in enclosed laboratory grinding cells.',
    ],
  },
  {
    id: 'pub-6',
    title:
      'Outcome-Based Capstone Studio Frameworks for Industry 4.0 Readiness in Mechanical Engineering Curricula',
    year: 2022,
    category: 'Robotics and Automation',
    journal: 'International Journal of Engineering Pedagogy & Leadership (Illustrative)',
    authors: 'R. Kulkarni',
    doi: '10.1000/ijepl.2022.0195',
    citations: 39,
    abstract:
      'Analyzes a four-semester longitudinal curriculum intervention pairing mechanical design theory with mechatronic prototyping, system safety reviews, and industry jury evaluations.',
    methodology:
      'Evaluated 240 undergraduate capstone participants using standardized rubric matrices, employer readiness surveys, and patent disclosure tracking over three cohorts.',
    keyFindings: [
      'Increased cross-disciplinary hardware-software project completion rate from 64% to 92%.',
      'Demonstrated measurable gains in systems troubleshooting and technical documentation clarity.',
      'Produced a replicable academic governance blueprint adopted by partner autonomous institutes.',
    ],
  },
  {
    id: 'pub-7',
    title:
      'Federated Anomaly Modeling Across Heterogeneous CNC Machining Centers Without Proprietary Data Exposure',
    year: 2022,
    category: 'Artificial Intelligence in Manufacturing',
    journal: 'Journal of Manufacturing Data Analytics (Illustrative)',
    authors: 'M. Gokhale, R. Kulkarni',
    doi: '10.1000/jmda.2022.0740',
    citations: 22,
    abstract:
      'Investigates privacy-preserving federated learning rounds across independent SME machine shops to detect spindle thermal drift while keeping proprietary CAD geometry local.',
    methodology:
      'Simulated four heterogeneous CNC nodes exchanging encrypted gradient updates over 40 communication rounds using normalized spindle current and acoustic embeddings.',
    keyFindings: [
      'Achieved 94.1% generalized drift detection accuracy across unseen machine tool brands.',
      'Preserved complete confidentiality of proprietary part programs and batch schedules.',
    ],
  },
  {
    id: 'pub-8',
    title:
      'Closed-Loop Energy Metering and Idle-State Robotics Scheduling for Net-Zero Campus Workshops',
    year: 2021,
    category: 'Sustainable Engineering',
    journal: 'Sustainable Industrial Operations Review (Illustrative)',
    authors: 'R. Kulkarni, T. More',
    doi: '10.1000/sior.2021.0503',
    citations: 19,
    abstract:
      'Presents an automated power-state orchestration protocol for teaching laboratories and flexible robotic cells that transitions peripheral compressors and servo drives during idle intervals.',
    methodology:
      'Integrated smart sub-metering across 9 academic workshop bays with automated PLC sleep-wake scheduling.',
    keyFindings: [
      'Reduced non-productive workshop base-load electricity consumption by 31% per semester.',
      'Delivered an academic payback model within 14 months of laboratory retrofitting.',
    ],
  },
];

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: 'proj-cobot',
    title: '6-DOF Collaborative Assembly & Force-Feedback Workcell',
    category: 'Robotics & Automation',
    year: '2024 – 2025',
    partner: 'Meridian Robotics Center & Regional Precision Tooling Partner (Sample)',
    image: IMAGES.roboticsLab,
    shortDescription:
      'Modular vision-guided collaborative robotic workcell engineered for safe human-robot co-assembly of precision automotive sub-components.',
    technologies: ['ROS 2', '6-Axis Force/Torque Sensing', 'Compliant Grippers', 'Real-Time Kinematics'],
    fullDescription:
      'Designed as both a translational research platform and a flagship postgraduate teaching bench, this workcell pairs an articulated six-axis arm with real-time impedance control and optical fiducial alignment. Undergraduate and doctoral teams use the cell to test collision-avoidance trajectories and automated quality verification.',
    outcomes: [
      'Trained 180+ senior mechanical and mechatronics students in ROS 2 industrial control.',
      'Demonstrated 22% faster batch re-tooling compared to rigid fixture assemblies.',
      'Generated two illustrative utility patent filings in compliant gripper actuation.',
    ],
  },
  {
    id: 'proj-iiot',
    title: 'Smart Manufacturing IIoT & Predictive Spindle Diagnostics Testbed',
    category: 'Industrial IoT & Smart Manufacturing',
    year: '2023 – 2024',
    partner: 'Industry-Academia Innovation Consortium, Pune (Sample)',
    image: IMAGES.smartManufacturing,
    shortDescription:
      'Edge-connected multi-sensor CNC monitoring rig capturing triaxial vibration, acoustic emission, and thermal drift telemetry in real time.',
    technologies: ['Edge MQTT Telemetry', 'MEMS Accelerometers', 'Digital Twin Dashboard', 'OPC-UA'],
    fullDescription:
      'Built to bridge classroom machine diagnostics with real shop-floor predictive maintenance, the testbed instruments precision linear stages and rotary spindles with non-intrusive optical and vibration sensors feeding an interactive process analytics monitor.',
    outcomes: [
      'Deployed as a live benchmark dataset for 14 postgraduate AI-in-manufacturing theses.',
      'Enabled SME manufacturing engineers to benchmark low-cost retrofit sensor kits.',
      'Showcased at the Regional Smart Factory Leadership Conclave.',
    ],
  },
  {
    id: 'proj-student-hub',
    title: 'Student Mechatronics Prototyping & Innovation Studio',
    category: 'Student Innovation Initiative',
    year: '2022 – Present',
    partner: 'Meridian Student Engineering Council & Alumni Guild (Sample)',
    image: IMAGES.mentorship,
    shortDescription:
      'Cross-departmental design-build-test studio mentoring student cohorts from CAD concepting through functional hardware competition prototypes.',
    technologies: ['Parametric CAD/CAE', 'Additive Manufacturing', 'Embedded Controllers', 'Rapid Prototyping'],
    fullDescription:
      'Under Prof. Kulkarni’s principalship, the campus established an open-access student prototyping studio with dedicated faculty mentorship hours, machining bays, and competitive seed micro-grants for interdisciplinary rover, assistive robotics, and clean-tech teams.',
    outcomes: [
      'Supported 28 interdisciplinary capstone and national competition hardware builds.',
      'Mentored student teams winning top technical design citations at national robotics meets.',
      'Fostered peer-to-peer CAD and CNC safety certification led by senior scholars.',
    ],
  },
  {
    id: 'proj-digital-twin',
    title: 'Campus Microgrid & Sustainable Workshop Energy Twin',
    category: 'Sustainable Engineering',
    year: '2023',
    partner: 'Meridian Green Campus Taskforce (Sample)',
    diagramType: 'sustainable',
    shortDescription:
      'Closed-loop digital twin modeling solar generation, CNC load scheduling, and bio-lubrication recovery across engineering bays.',
    technologies: ['Energy Telemetry', 'Discrete-Event Simulation', 'Solar Load Balancing', 'ISO 50001 Metrics'],
    fullDescription:
      'A campus-wide living laboratory initiative converting mechanical workshop power consumption into an interactive engineering analytics curriculum while cutting peak kVA demand.',
    outcomes: [
      'Cut workshop idle power draw by 31% through automated bay scheduling.',
      'Integrated live energy-intensity case studies into 3rd-year Thermodynamics & Manufacturing courses.',
    ],
  },
  {
    id: 'proj-autonomous-agv',
    title: 'Autonomous LiDAR Intralogistics Rover for Campus Labs',
    category: 'Robotics & Automation',
    year: '2024',
    partner: 'Pune Industrial Automation Alliance (Sample)',
    diagramType: 'robotics',
    shortDescription:
      'Omnidirectional mobile payload platform utilizing 2D LiDAR SLAM and ultrasonic obstacle avoidance for lab-to-lab component transfer.',
    technologies: ['LiDAR SLAM', 'BLDC Motor Control', 'Sensor Fusion', 'Autonomous Navigation'],
    fullDescription:
      'Co-developed by a six-student engineering cohort under Prof. Kulkarni’s supervision, this mobile robot navigates narrow corridor environments safely while logging battery discharge and payload stability.',
    outcomes: [
      'Successfully completed 500+ autonomous corridor delivery trials during lab hours.',
      'Adopted as the flagship reference chassis for the annual Robotics Workshop.',
    ],
  },
];

export const ACHIEVEMENT_CATEGORIES: AchievementCategory[] = [
  'Academic Excellence Awards',
  'Research Recognition',
  'Leadership Awards',
  'Professional Memberships',
  'Conference Participation',
  'Institutional Achievements',
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'Distinguished Engineering Educator & Principal Honor',
    category: 'Leadership Awards',
    year: '2025',
    conferringBody: 'Western Region Council for Technical Education (Illustrative)',
    location: 'Mumbai, India',
    description:
      'Recognized for exemplary institutional governance, outcome-based curriculum modernization, and industry-integrated laboratory expansion.',
  },
  {
    id: 'ach-2',
    title: 'Best Paper Award – Collaborative Robotics & Force Control',
    category: 'Research Recognition',
    year: '2024',
    conferringBody: 'International Conference on Smart Automation & Mechatronics (Illustrative)',
    location: 'Bengaluru, India',
    description:
      'Awarded top citation among 140 peer-reviewed submissions for real-time adaptive impedance control on collaborative assembly manipulators.',
  },
  {
    id: 'ach-3',
    title: 'Academic Excellence Citation in Mechanical Design Pedagogy',
    category: 'Academic Excellence Awards',
    year: '2023',
    conferringBody: 'National Association of Mechanical Engineering Educators (Illustrative)',
    location: 'New Delhi, India',
    description:
      'Honored for designing open-ended multidisciplinary studio modules bridging finite element modeling with physical prototype validation.',
  },
  {
    id: 'ach-4',
    title: 'Senior Member & Chartered Mechanical Fellow (Illustrative)',
    category: 'Professional Memberships',
    year: '2019 – Present',
    conferringBody: 'Institution of Mechanical & Automation Engineers (Sample)',
    location: 'National Chapter',
    description:
      'Active technical reviewer, accreditation panelist, and regional executive committee contributor on smart manufacturing standards.',
  },
  {
    id: 'ach-5',
    title: 'Keynote Speaker – Shaping Future-Ready Engineering Campuses',
    category: 'Conference Participation',
    year: '2024',
    conferringBody: 'International Engineering Education Symposium (IEES)',
    location: 'Pune, India',
    description:
      'Delivered the plenary address on balancing deep analytical engineering fundamentals with AI-augmented industrial apprenticeships.',
  },
  {
    id: 'ach-6',
    title: 'Campus Excellence Citation for Sustainable & Smart Labs',
    category: 'Institutional Achievements',
    year: '2024',
    conferringBody: 'Meridian Governing Trust & Academic Advisory Board (Illustrative)',
    location: 'Pune, India',
    description:
      'Led Meridian College of Engineering to achieve premier institutional grading and launch the Center for Smart Manufacturing.',
  },
  {
    id: 'ach-7',
    title: 'Research Grant Leadership Commendation',
    category: 'Research Recognition',
    year: '2022',
    conferringBody: 'State Science & Technology Innovation Directorate (Illustrative)',
    location: 'Maharashtra, India',
    description:
      'Commended for successful multi-laboratory execution of Industrial IoT predictive diagnostics instrumentation grants.',
  },
  {
    id: 'ach-8',
    title: 'Visiting Symposium Chair – Industry 4.0 Curriculum Track',
    category: 'Conference Participation',
    year: '2023',
    conferringBody: 'Asia-Pacific Manufacturing Systems Colloquium (Illustrative)',
    location: 'Singapore (Virtual & In-Person Track)',
    description:
      'Chaired technical sessions on university-industry co-teaching models and digital twin laboratory pedagogies.',
  },
  {
    id: 'ach-9',
    title: 'Life Member – Robotics & Automation Society Chapter',
    category: 'Professional Memberships',
    year: '2016 – Present',
    conferringBody: 'Global Robotics & Control Engineering Forum (Sample)',
    location: 'Pune Subsection',
    description:
      'Mentoring student robotics chapters, reviewing conference manuscripts, and organizing annual autonomous systems design challenges.',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Academic Events',
  'International Conferences',
  'Student Interaction',
  'Workshops',
  'Institutional Activities',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Plenary Keynote at International Engineering Education Symposium',
    category: 'International Conferences',
    date: 'November 2024',
    location: 'Main Auditorium, Pune',
    image: IMAGES.keynote,
    caption:
      'Delivering the opening keynote address on transforming mechanical engineering pedagogy for Industry 4.0 and sustainable manufacturing.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-2',
    title: 'Meridian College of Engineering – Innovation Hub Atrium',
    category: 'Institutional Activities',
    date: 'September 2024',
    location: 'Meridian Campus, Pune',
    image: IMAGES.campus,
    caption:
      'The newly commissioned Innovation Hub and sunlit academic atrium hosting interdisciplinary engineering research groups.',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-3',
    title: 'Capstone Design Review with Student Robotics Cohort',
    category: 'Student Interaction',
    date: 'February 2025',
    location: 'Student Innovation Studio',
    image: IMAGES.mentorship,
    caption:
      'Reviewing kinematic tolerances, CAD schematics, and embedded control wiring with final-year engineering teams.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'Six-Axis Collaborative Robotics Calibration Workshop',
    category: 'Workshops',
    date: 'August 2024',
    location: 'Robotics & Automation Lab',
    image: IMAGES.roboticsLab,
    caption:
      'Hands-on faculty and postgraduate workshop demonstrating compliant trajectory programming on the six-axis robotic bench.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    title: 'Smart Manufacturing & IIoT Telemetry Commissioning',
    category: 'Academic Events',
    date: 'January 2025',
    location: 'Center for Smart Manufacturing',
    image: IMAGES.smartManufacturing,
    caption:
      'Official commissioning of the optical inspection and real-time vibration diagnostics testbed for industry-sponsored research.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-6',
    title: 'Academic Leadership Address – Annual Convocation Briefing',
    category: 'Academic Events',
    date: 'May 2024',
    location: 'Faculty of Engineering Atrium',
    image: IMAGES.portrait,
    caption:
      'Welcoming graduating cohorts, academic council members, and industry mentors at the annual convocation gathering.',
    aspectClass: 'aspect-[3/4]',
  },
];

export const CV_SKILLS = {
  leadership: [
    'Institutional Strategic Planning',
    'Outcome-Based Education (OBE) & Accreditation',
    'Academic Council & Board Governance',
    'Industry-Academia MoU Structuring',
    'Faculty Mentorship & Seed Grant Administration',
    'R&D Center Commissioning',
  ],
  technical: [
    'Autonomous & Collaborative Robotics',
    'Mechatronic System Design & Kinematics',
    'Smart Manufacturing & Digital Twins',
    'Industrial IoT & Predictive Maintenance',
    'Finite Element Analysis (FEA) & Topology Optimization',
    'Sustainable & Bio-Lubricated Machining',
  ],
};
