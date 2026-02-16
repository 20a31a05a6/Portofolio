const toYearFraction = (date) => date.getFullYear() + date.getMonth() / 12;

const calculateYearsExperience = (startDate) => {
  const years = toYearFraction(new Date()) - toYearFraction(startDate);
  return Math.max(1, Number(years.toFixed(1)));
};

const experienceStartDate = new Date('2024-08-01');

export const profile = {
  name: 'Durga Prasad Ganta',
  role: 'Freelance Full-Stack Developer | AI Engineer | Mobile App Builder',
  tagline: 'I build intelligent web and mobile systems with AI and modern designs.',
  yearsExperience: calculateYearsExperience(experienceStartDate),
  projectsCompleted: 12,
  aiToolsUsed: 14,
  location: 'Kakinada, Andhra Pradesh, India',
  availability: 'Open for freelance work and product collaborations',
  bio: 'Computer Science graduate with hands-on experience building production-ready Laravel, Flutter, Firebase, and React applications with strong backend and API design focus.',
  email: 'gantadurgaprasad.1@gmail.com',
  phone: '+91 7731991618',
  profileImage: '/assets/profile.jpeg',
  profileImageAlt: 'Durga Prasad Ganta profile photo',
};

export const impactStats = [
  {
    label: 'Performance Gains',
    value: '30%',
    detail: 'MySQL query optimization and backend performance tuning',
  },
  {
    label: 'Revision Reduction',
    value: '25%',
    detail: 'Improved client delivery cycles through proactive architecture',
  },
  {
    label: 'Production Uptime',
    value: '99%',
    detail: 'Stable web deployments and reliable rollout practices',
  },
  {
    label: 'Apps Shipped',
    value: '5+',
    detail: 'Flutter mobile apps delivered for production usage',
  },
];

export const heroImages = [
  {
    id: 'hero-1',
    src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
    alt: 'Developer workspace with laptop and code editor',
  },
  {
    id: 'hero-2',
    src: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=80',
    alt: 'Mobile and web app development setup',
  },
  {
    id: 'hero-3',
    src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Backend and API engineering concept',
  },
];

export const skills = [
  { name: 'React', level: 88, category: 'Frontend' },
  { name: 'HTML5 / CSS3 / JavaScript', level: 92, category: 'Frontend' },
  { name: 'Laravel (PHP)', level: 90, category: 'Backend' },
  { name: 'Node.js + REST APIs', level: 86, category: 'Backend' },
  { name: 'Flutter (Android & iOS)', level: 89, category: 'Mobile' },
  { name: 'MySQL + Query Optimization', level: 91, category: 'Database' },
  { name: 'Firebase Auth + Realtime DB', level: 88, category: 'Cloud' },
  { name: 'Python + Data Analytics', level: 80, category: 'Analytics' },
];

export const techStack = {
  frontend: ['React', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
  backend: ['Laravel', 'Node.js', 'REST APIs', 'MVC Architecture', 'Postman'],
  mobile: ['Flutter', 'Firebase Auth', 'Firebase Realtime Database'],
  databases: ['MySQL', 'Firebase Realtime Database'],
  tools: ['Git', 'VS Code', 'Cursor', 'API Integration', 'Power BI Basics'],
};

export const certifications = [
  'Salesforce Certified Associate',
  'Associate Cloud Engineer - Google Cloud',
  'Python for Data Science - NPTEL',
  'Data Analytics with Python - NPTEL',
];



export const projects = [
  {
    id: 'weapon-detection-alert',
    name: 'AI-Enhanced Weapon Detection & Alert System',
    category: 'AI',
    tags: ['Amazon Rekognition', 'AI', 'Surveillance'],
    summary: 'AI-powered surveillance solution to detect weapons in live CCTV feeds.',
    problem: 'Public surveillance systems lacked automated real-time threat identification.',
    solution: 'Integrated Rekognition-based detection and instant authority alerting workflows.',
    impact: 'Improved response speed with real-time threat notifications.',
    image:
      'https://images.unsplash.com/photo-1510511233900-1982d92bd835?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'vcims',
    name: 'VCIMS - Vigilance Complaint Management',
    category: 'Web',
    tags: ['Flutter', 'Government', 'REST APIs'],
    summary: 'Cross-platform complaint registration and tracking app for Delhi citizens and officials.',
    problem: 'Complaint workflows needed transparent status tracking and secure citizen access.',
    solution: 'Built complaint lifecycle modules with secure authentication and status sync.',
    impact: 'Increased transparency and user engagement for complaint resolution.',
    image:
      'https://images.unsplash.com/photo-1573164574511-73c773193279?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'mr-circuit-flipbooks',
    name: 'Mr. Circuit Flipbooks - E-Learning Platform',
    category: 'SaaS',
    tags: ['E-Learning', 'UI/UX', 'Web'],
    summary: 'Interactive flipbook platform for immersive educational content delivery.',
    problem: 'Digital learning experiences lacked engaging book-style presentation.',
    solution: 'Designed responsive flipbook interactions and smooth UI transitions.',
    impact: 'Improved learner engagement across academic and technical content.',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'money-manager-app',
    name: 'Money Manager - Personal Finance App',
    category: 'Mobile',
    tags: ['Flutter', 'Firebase', 'FinTech'],
    summary: 'Secure budgeting and expense app with biometric login and real-time analytics.',
    problem: 'Users needed simple yet secure personal finance planning tools.',
    solution: 'Delivered recurring transactions, multi-currency tracking, and smart budgeting.',
    impact: 'Enabled better spending visibility through categorized analytics.',
    image:
      'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&w=1200&q=80',
  },
];

export const services = [
  {
    title: 'Full-Stack Web Development',
    description: 'Laravel + React based applications with secure APIs and scalable architecture.',
    price: 'From $900',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Flutter App Development',
    description: 'Cross-platform Android and iOS apps with Firebase and REST API integrations.',
    price: 'From $1,200',
    image:
      'https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Backend API Engineering',
    description: 'Clean Laravel/Node backend modules with authentication, payments, and admin flows.',
    price: 'From $700',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'AI + Automation Integration',
    description: 'AI-assisted workflows, detection systems, and operational automation pipelines.',
    price: 'From $1,000',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
  },
];

export const social = {
  links: {
    youtube: 'https://www.youtube.com/@sinnihc',
    instagram: 'https://www.instagram.com/sinnihc/',
    linkedin: 'https://www.linkedin.com/in/dpprasad/',
  },
  youtubeHighlights: [
    {
      title: 'Tech builds and coding workflows',
      focus: 'Developer productivity and implementation walkthroughs',
    },
    {
      title: 'AI tools and practical use-cases',
      focus: 'Real-world automation and engineering applications',
    },
    {
      title: 'Freelance project development journey',
      focus: 'Client projects, architecture decisions, and deployment',
    },
  ],
  instagramHighlights: [
    { id: 'insta-1', title: 'Build snippets and dev updates' },
    { id: 'insta-2', title: 'Project showcases and reels' },
    { id: 'insta-3', title: 'AI + web engineering highlights' },
  ],
};

export const experiences = [
  {
    year: 'Mar 2025 - Present',
    title: 'Freelancer - Web & Mobile Application Development',
    details:
      'Delivered production-ready Flutter and web applications, integrated Firebase/Auth/APIs, and managed full client delivery lifecycle.',
  },
  {
    year: 'Aug 2024 - Feb 2025',
    title: 'Backend Developer Intern - GenieHost Private Limited',
    details:
      'Optimized MySQL queries by 30%, built secure Laravel APIs for auth/payments, and collaborated across agile development and QA teams.',
  },
];

export const aiSummary =
  'Durga Prasad shares tech builds, AI-powered workflows, and practical freelancing engineering insights across YouTube and Instagram.';

export const portfolioContext = {
  profile,
  impactStats,
  heroImages,
  skills,
  techStack,
  certifications,
  
  projects,
  services,
  social,
  experiences,
  aiSummary,
};
