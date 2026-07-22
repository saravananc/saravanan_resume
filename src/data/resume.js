/**
 * Single source of truth for all résumé content.
 * Every value here is preserved verbatim from the original resume so that
 * UI components stay presentational and content can be updated in one place.
 */

export const profile = {
  name: 'C. Saravanan',
  title: 'Full-Stack Developer',
  initials: 'CS',
  location: 'Chennai, India',
  email: 'csaravananit@gmail.com',
  phone: '+91 90951 15566',
  phoneHref: '+919095115566',
  linkedin: {
    label: 'linkedin.com/in/saravananc',
    url: 'https://linkedin.com/in/saravananc',
  },
  tagline:
    'Full-stack developer with 4.9 years of experience building scalable web and mobile applications.',
  summary:
    'Deep expertise across the React.js frontend stack, Node.js (Express.js) REST APIs, and PostgreSQL data modeling. Proven record delivering enterprise LIMS platforms and AI-integrated systems — with a focus on secure authentication, clean architecture, performance, and production-ready delivery in Agile teams.',
};

/** Quick stats surfaced in the hero / about section. */
export const stats = [
  { value: '4.9', label: 'Years experience', suffix: 'yrs' },
  { value: '2', label: 'Companies', suffix: '' },
  { value: '10', label: 'Enterprise systems', suffix: '+' },
  { value: '1', label: 'Published npm package', suffix: '' },
];

export const skills = [
  {
    group: 'Frontend / Web',
    items: [
      'React.js',
      'JavaScript (ES6+)',
      'Redux',
      'Context API',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Material UI',
      'Ant Design',
      'Bootstrap',
      'ECharts',
      'DevExtreme',
    ],
  },
  {
    group: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'RESTful API design',
      'JWT auth',
      'RBAC',
      'Audit logging',
    ],
  },
  {
    group: 'Database',
    items: ['PostgreSQL', 'MS SQL'],
  },
  {
    group: 'Tools & Practices',
    items: [
      'Git',
      'npm publishing',
      'Postman',
      'JIRA',
      'TFS',
      'Performance optimization',
      'CI-ready workflows',
    ],
  },
];

/** Flat, de-duplicated list used by the interactive 3D skills globe. */
export const skillCloud = [
  'React.js',
  'JavaScript',
  'Redux',
  'Context API',
  'HTML5',
  'CSS3',
  'Tailwind',
  'Material UI',
  'Ant Design',
  'Bootstrap',
  'ECharts',
  'DevExtreme',
  'Node.js',
  'Express.js',
  'REST APIs',
  'JWT',
  'RBAC',
  'PostgreSQL',
  'MS SQL',
  'Git',
  'npm',
  'Postman',
  'JIRA',
];

export const experience = [
  {
    role: 'Software Developer',
    company: 'Sukraa Software Solutions',
    location: 'Chennai',
    period: 'Sept 2023 – Present',
    current: true,
    highlights: [
      'Built and shipped scalable enterprise web applications in React.js with Redux/Context state management and reusable component architectures.',
      'Built a logistics system for medical laboratory sample transfer as two React.js applications — a PWA for logistics field staff and an admin portal for operations.',
      'Designed and built Node.js (Express.js) RESTful APIs powering both web and mobile clients, with JWT authentication, RBAC, and audit mechanisms.',
      'Modeled and optimized PostgreSQL schemas, queries, and indexes for high-volume laboratory data.',
      'Core contributor to SLIMS (Laboratory Information Management System), SAIL (AI for Laboratory), and EQAS (External Quality Assessment System) for CMC Vellore.',
      'Built AI-integrated features including a Prescription Reader and a "Chat with User Manual" assistant.',
    ],
  },
  {
    role: 'UI Developer',
    company: 'Fyndus Private Limited',
    location: 'Chennai',
    period: 'Oct 2021 – Aug 2023',
    current: false,
    highlights: [
      'Built responsive, cross-browser web interfaces in React.js with modern CSS frameworks.',
      'Integrated REST APIs in close collaboration with backend teams.',
      'Improved UI performance and delivered features in an Agile development environment.',
    ],
  },
];

export const projects = [
  {
    name: 'secure-crypto-lib',
    tag: 'Published npm package',
    link: {
      label: 'npmjs.com/package/@itissaravanan/secure-crypto-lib',
      url: 'https://npmjs.com/package/@itissaravanan/secure-crypto-lib',
    },
    description:
      'Lightweight Node.js library exposing a simple encryption/decryption API for securing sensitive data in transit and at rest.',
    stack: ['Node.js', 'Cryptography', 'npm'],
  },
  {
    name: 'AI Full-Stack Community',
    tag: 'Active member — Digital Dreamers Den',
    link: {
      label: 'digitaldreamersden.in',
      url: 'https://digitaldreamersden.in',
    },
    description:
      'Active contributor in a community of full-stack & AI engineers — knowledge sharing, code reviews, and collaborative builds.',
    stack: ['Full-Stack', 'AI', 'Community'],
  },
];

export const education = [
  {
    degree: 'B.E., Computer Science and Engineering',
    institution: 'VELS University',
    location: 'Chennai',
  },
];

/** Navigation model — drives both the dot-nav and section rendering order. */
export const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
