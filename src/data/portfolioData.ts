export type ProjectCategory = 'All Projects' | 'HTML & CSS' | 'Python' | 'Other';

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  status: 'Currently Pursuing' | 'Completed';
  achievement?: string;
  details: string;
}

export interface SkillItem {
  name: string;
  level: 'Beginner' | 'Intermediate';
  steps: 1 | 2 | 3;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  description: string;
  highlights: string[];
  tags: string[];
  previewType: 'calculator' | 'shopping' | 'guessing' | 'atm' | 'dice' | 'upcoming';
  imageUrl?: string | null;
  githubUrl?: string | null;
  demoUrl?: string | null;
  isUpcoming?: boolean;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  levelNote: string;
  description: string;
  highlights: string[];
}

export const PROFILE_CONFIG = {
  displayName: 'Vishal',
  location: 'Mangolpuri, Delhi, India',
  tagline: 'Student · Aspiring Developer · Technology Enthusiast',
  availability: 'Open to Internship Opportunities',
  heroDescription:
    "I'm passionate about technology, coding, and business. I enjoy learning new skills and building practical projects that help me grow as a developer.",
  // Replace with your own photo path inside /public/assets/ when updating
  profileImageUrl: `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-12-14_at_10.01.51_PM_a4fd8dcd.jpeg`,
  // Set to `${import.meta.env.BASE_URL}assets/Vishal_Resume.pdf` once you place a PDF file in /public/assets/
  resumePdfUrl: '',
};

export const ABOUT_CONTENT = {
  heading: 'About Me',
  subheading: 'A little introduction',
  paragraphs: [
    "Hello! I'm Vishal, a student from Mangolpuri, Delhi, with a strong interest in technology, coding, and business.",
    'Currently, I am pursuing a Bachelor of Commerce from Delhi University School of Open Learning (DU SOL), along with a Diploma in Computer Engineering (AI Tools).',
    'I have also completed my COPA course from Government ITI Mangolpuri with 86.67% marks.',
    'I have basic knowledge of web development and programming, along with practical experience using MS Office applications.',
    'I enjoy exploring new technologies, learning new things, and working on practical projects to improve my skills.',
    'I consider myself a quick learner, hardworking, and positive-minded person. I am continuously working on improving my technical and communication skills.',
  ],
  highlights: [
    {
      title: 'Quick Learner',
      detail: 'Adapts steadily to new tools, languages, and workflows.',
    },
    {
      title: 'Hardworking',
      detail: 'Consistent daily practice across coding and coursework.',
    },
    {
      title: 'Positive Attitude',
      detail: 'Constructive mindset toward feedback and problem-solving.',
    },
    {
      title: 'Continuous Learner',
      detail: 'Actively bridging commerce, software, and AI fundamentals.',
    },
  ],
};

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'diploma-ai',
    degree: 'Diploma in Computer Engineering (AI Tools)',
    institution: 'Computer Engineering & AI Tools Track',
    duration: '2026–2029',
    status: 'Currently Pursuing',
    details:
      'Building a structured foundation in computer engineering principles, programming logic, and modern AI productivity tools.',
  },
  {
    id: 'copa-iti',
    degree: 'COPA (Computer Operator and Programming Assistant)',
    institution: 'Government ITI Mangolpuri',
    duration: '2025–2026',
    achievement: '86.67% Marks',
    status: 'Completed',
    details:
      'Hands-on vocational training covering computer fundamentals, office automation suites, web basics, and introductory programming.',
  },
  {
    id: 'bcom-dusol',
    degree: 'Bachelor of Commerce (B.Com)',
    institution: 'Delhi University School of Open Learning (DU SOL)',
    duration: '2024–2027',
    status: 'Currently Pursuing',
    details:
      'Studying commerce, accounting, and business fundamentals alongside technical coursework to connect technology with entrepreneurship.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Web Development',
    description: 'Structuring pages, layouts, and foundational browser interactivity.',
    items: [
      { name: 'HTML', level: 'Intermediate', steps: 2 },
      { name: 'CSS', level: 'Beginner', steps: 1 },
      { name: 'JavaScript', level: 'Beginner', steps: 1 },
    ],
  },
  {
    category: 'Programming',
    description: 'Writing clear beginner-level logic, loops, and console programs.',
    items: [{ name: 'Python', level: 'Beginner', steps: 1 }],
  },
  {
    category: 'Productivity Tools',
    description: 'Document formatting, spreadsheets, and structured presentations.',
    items: [
      { name: 'MS Word', level: 'Intermediate', steps: 2 },
      { name: 'MS Excel', level: 'Intermediate', steps: 2 },
      { name: 'MS PowerPoint', level: 'Intermediate', steps: 2 },
    ],
  },
  {
    category: 'Computer Knowledge',
    description: 'Operating systems, file management, and core computing concepts.',
    items: [{ name: 'Computer Fundamentals', level: 'Intermediate', steps: 2 }],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'HTML & CSS',
  'Python',
  'Other',
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'calculator-interface',
    title: 'Simple Calculator Interface',
    category: 'HTML & CSS',
    description: 'A basic calculator interface designed using HTML and CSS.',
    highlights: [
      'Structured button grid with clear numeric and operator hierarchy',
      'Clean spacing and readable display area styling',
      'Built to practice CSS grid layout and visual alignment',
    ],
    tags: ['HTML5', 'CSS3', 'UI Layout'],
    previewType: 'calculator',
    imageUrl: null,
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'shopping-website-interface',
    title: 'Shopping Website Interface',
    category: 'HTML & CSS',
    description: 'A simple shopping website interface demonstrating basic web layout and styling.',
    highlights: [
      'Product showcase grid with structured pricing and titles',
      'Header navigation bar and section spacing practice',
      'Clean responsive layout foundations using HTML and CSS',
    ],
    tags: ['HTML5', 'CSS3', 'Page Layout'],
    previewType: 'shopping',
    imageUrl: null,
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'number-guessing-game',
    title: 'Number Guessing Game',
    category: 'Python',
    description: 'A simple interactive Python game where users guess a randomly generated number.',
    highlights: [
      'Random target number generation using Python standard library',
      'Loop-based user input validation and higher/lower hints',
      'Tracks number of attempts until the correct match',
    ],
    tags: ['Python', 'Conditionals', 'Loops'],
    previewType: 'guessing',
    imageUrl: null,
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'simple-atm-system',
    title: 'Simple ATM System',
    category: 'Python',
    description:
      'A Python-based ATM simulation demonstrating basic banking operations and programming logic.',
    highlights: [
      'Balance inquiry, deposit, and withdrawal menu flow',
      'Insufficient-balance checks and input validation',
      'Structured functions and control flow practice',
    ],
    tags: ['Python', 'Control Flow', 'Console App'],
    previewType: 'atm',
    imageUrl: null,
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'dice-rolling-game',
    title: 'Dice Rolling Game',
    category: 'Python',
    description: 'A simple Python project that simulates dice rolling.',
    highlights: [
      'Generates randomized dice outcomes on each roll',
      'Interactive play-again prompt in the terminal',
      'Focused practice with random module and loops',
    ],
    tags: ['Python', 'Random Module', 'CLI'],
    previewType: 'dice',
    imageUrl: null,
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'upcoming-projects',
    title: 'Upcoming Web & AI Tool Projects',
    category: 'Other',
    description:
      'Reserved space for upcoming JavaScript, responsive web, and AI-assisted student projects currently in progress.',
    highlights: [
      'Interactive JavaScript mini-applications in development',
      'Practical projects combining B.Com and Computer Engineering studies',
      'Repository links and live previews will be added as each build completes',
    ],
    tags: ['JavaScript', 'AI Tools', 'In Progress'],
    previewType: 'upcoming',
    imageUrl: null,
    githubUrl: null,
    demoUrl: null,
    isUpcoming: true,
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'basic-web-dev',
    number: '01',
    title: 'Basic Website Development',
    levelNote: 'HTML & CSS',
    description: 'Building clean, responsive static pages using semantic HTML and modern CSS.',
    highlights: [
      'Semantic HTML5 page structure',
      'Responsive Flexbox & Grid',
      'Mobile-friendly spacing',
    ],
  },
  {
    id: 'basic-python',
    number: '02',
    title: 'Basic Python Programming',
    levelNote: 'Core Logic',
    description: 'Writing beginner-friendly Python scripts, console tools, and logic programs.',
    highlights: [
      'Loops & conditional flows',
      'Interactive CLI mini-apps',
      'Readable, structured scripts',
    ],
  },
  {
    id: 'ms-office',
    number: '03',
    title: 'MS Office Services',
    levelNote: 'Office Suite',
    description: 'Preparing structured documents, spreadsheets, and slides for everyday office tasks.',
    highlights: [
      'Formatted Word documents',
      'Excel sheets & basic formulas',
      'Clean PowerPoint decks',
    ],
  },
  {
    id: 'basic-web-design',
    number: '04',
    title: 'Basic Website Design',
    levelNote: 'UI Layout',
    description: 'Designing tidy, user-friendly layouts with clear hierarchy and visual balance.',
    highlights: [
      'Clear typographic hierarchy',
      'Simple navigation flow',
      'Consistent section styling',
    ],
  },
];

export const CAREER_GOALS = {
  shortTerm: [
    'Improve technical knowledge.',
    'Gain practical experience.',
    'Secure an internship opportunity.',
    'Build more real-world projects.',
    'Improve communication skills.',
  ],
  longTerm: [
    'Build a successful career.',
    'Become technically skilled.',
    'Start my own business.',
    'Achieve financial independence.',
  ],
};

export const CONTACT_INFO = {
  email: 'vishalkoli805@gmail.com',
  phoneDisplay: '+91 7838122023',
  phoneHref: 'tel:+917838122023',
  instagramHandle: '@codefusion_',
  instagramUrl: 'https://instagram.com/codefusion_',
  githubHandle: 'vishalkoli6',
  githubUrl: 'https://github.com/vishalkoli6',
  linkedinLabel: 'linkedin.com/in/vishal-koli-61178534a',
  linkedinUrl: 'https://linkedin.com/in/vishal-koli-61178534a',
};

// Optional: Add a Formspree or Web3Forms endpoint for direct form submissions on GitHub Pages
// Example: 'https://formspree.io/f/your-form-id'
export const CONTACT_FORM_CONFIG = {
  endpoint: '',
};
