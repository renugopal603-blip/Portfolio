import {
  AI_AGRI_SHOWCASE_SCREENS,
  AI_INTERIOR_SHOWCASE_SCREENS,
  AI_STARTUP_SHOWCASE_SCREENS,
  GYMORA_SHOWCASE_SCREENS,
} from './showcaseData';

export const SITE_CONFIG = {
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
  // Paste your Web3Forms Access Key below (or set VITE_WEB3FORMS_ACCESS_KEY in .env / Vercel).
  // Get a free key at https://web3forms.com using renugopal603@gmail.com
  web3formsAccessKey: '717c7f85-5305-4389-9d4f-7aa1c7e588d5',
  // Optional Formspree or custom POST endpoint URL.
  // When both web3formsAccessKey and contactEndpoint are empty, the form opens mailto:.
  contactEndpoint: null,
};

export const PERSONAL_INFO = {
  name: 'Renugopal Y',
  initials: 'RY',
  designation: 'Junior Full-Stack Developer',
  location: 'Tirupattur, Tamil Nadu',
  workLocation: 'Krishnagiri, Tamil Nadu',
  phone: '9361565457',
  email: 'renugopal603@gmail.com',
  linkedin: 'https://www.linkedin.com/in/renugopal-y-815535246',
  github: 'https://github.com/renugopal603-blip',
  // Place an image at public/images/profile.jpg and set '/images/profile.jpg' below to display a photo.
  profileImage: '/images/profile.jpg',
  resumePath: '/resume/Renugopal_Y_Resume.pdf',
  resumeFileName: 'Renugopal_Y_Resume.pdf',
  heroIntro:
    'Building responsive React.js interfaces, scalable Node.js and Express.js REST APIs, and MongoDB backend for full-stack web applications with clean, maintainable code.',
  summary:
    'Motivated Junior Full-Stack Developer with hands-on experience building responsive, user-friendly web applications using React.js, JavaScript, Node.js, Express.js, and MongoDB. Skilled in developing reusable UI components, designing REST APIs, integrating databases, and implementing end-to-end application workflows.',
  languages: ['Tamil', 'English'],
  interests: ['Learning new skills and languages'],
};

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am a Junior Full-Stack Developer currently working at Forge India Connect Pvt. Ltd. in Krishnagiri, Tamil Nadu. With a Master of Science in Physics (80%) and practical full-stack engineering experience, I bring structured analytical thinking and methodical problem-solving to software development.',
    'Across my professional role and full-stack projects, I focus on creating reusable React.js component architectures, developing reliable Node.js and Express.js REST APIs, and managing application data with MongoDB and Mongoose.',
    'In addition to full-stack development using HTML5, CSS3, JavaScript, TypeScript, Tailwind CSS, and SQL, I have foundational knowledge in Core Java, manual testing, and debugging—allowing me to build and verify dependable end-to-end web applications.',
  ],
  highlights: [
    {
      title: 'Full-Stack Application Delivery',
      description:
        'Connecting responsive React.js frontends with Node.js, Express.js, and MongoDB backends to deliver complete user workflows.',
    },
    {
      title: 'Structured Problem Solving',
      description:
        'Applying analytical reasoning, manual testing, and systematic debugging to maintain application reliability and clean functionality.',
    },
    {
      title: 'Continuous Technical Growth',
      description:
        'Expanding expertise across modern React ecosystems, RESTful architecture, authentication with JWT, and AI API integrations.',
    },
  ],
  // Strictly derived from verified resume entries
  stats: [
    { label: 'Full-Stack Projects Deployed', value: '4' },
    { label: 'Live Vercel Deployments', value: '4' },
    { label: 'M.Sc. Physics Score', value: '80%' },
    { label: 'Core Tech Stack', value: 'MERN' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Building responsive, accessible interfaces and reusable component systems.',
    skills: [
      { name: 'React.js', tag: 'UI Library' },
      { name: 'React Native (Expo)', tag: 'Mobile' },
      { name: 'HTML5', tag: 'Markup' },
      { name: 'CSS3', tag: 'Styling' },
      { name: 'Tailwind CSS', tag: 'Utility CSS' },
      { name: 'Redux Toolkit', tag: 'State' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Developing server-side business logic, authentication, and RESTful APIs.',
    skills: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'Framework' },
      { name: 'REST APIs', tag: 'Architecture' },
      { name: 'JWT', tag: 'Authentication' },
    ],
  },
  {
    id: 'database',
    title: 'Database Management',
    description: 'Structuring application schemas, queries, and persistent data workflows.',
    skills: [
      { name: 'MongoDB', tag: 'NoSQL' },
      { name: 'Mongoose', tag: 'ODM' },
      { name: 'SQL', tag: 'Relational' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used across web applications and foundational engineering.',
    skills: [
      { name: 'JavaScript', tag: 'Primary' },
      { name: 'TypeScript (Basic)', tag: 'Typed JS' },
      { name: 'Core Java', tag: 'OOP' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    description: 'Verifying application behavior, edge cases, and release reliability.',
    skills: [
      { name: 'Manual Testing', tag: 'QA' },
      { name: 'Debugging', tag: 'Diagnostics' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    description: 'Integrating AI APIs and managing source repositories.',
    skills: [
      { name: 'Gemini API', tag: 'AI Integration' },
      { name: 'AI APIs', tag: 'Intelligent Features' },
      { name: 'GitHub', tag: 'Source Control' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Deployment',
    description: 'Hosting production web applications and managing cloud media assets.',
    skills: [
      { name: 'Vercel', tag: 'Hosting' },
      { name: 'Cloudinary', tag: 'Media Cloud' },
    ],
  },
];

export const EXPERIENCES = [
  {
    id: 'forge-india-connect',
    company: 'Forge India Connect Pvt. Ltd.',
    role: 'Junior Full-Stack Developer',
    duration: 'January 21, 2026 – Present',
    location: 'Krishnagiri, Tamil Nadu',
    type: 'Full-Time',
    responsibilities: [
      'Developed responsive and user-friendly web application interfaces using React.js, JavaScript, HTML, and CSS.',
      'Built reusable React components and implemented frontend functionality to enhance user experience.',
      'Developed backend services and REST APIs using Node.js and Express.js.',
      'Integrated MongoDB databases to manage application data and support core application workflows.',
      'Connected frontend and backend components to deliver end-to-end full-stack web applications.',
      'Performed manual testing, debugging, and troubleshooting to ensure application functionality and reliability.',
      'Contributed to feature development, application maintenance, and continuous project improvements.',
    ],
    technologies: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Node.js',
      'Express.js',
      'REST APIs',
      'MongoDB',
      'Manual Testing',
      'Debugging',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'ai-gym-management-saas',
    title: 'AI Gym Management SaaS Platform',
    category: 'Multi-Role SaaS Web & Mobile Platform',
    shortDescription:
      'A four-dashboard gym management SaaS supporting Super Admins, Gym Owners, Trainers, and Customers with AI fitness analysis, personalized workout and diet plans, and subscription workflows.',
    techStack: [
      'React.js',
      'React Native (Expo)',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    features: [
      'Four dedicated role dashboards for Super Admins, Gym Owners, Trainers, and Customers',
      'Subscription administration, trainer hiring, and customer approval workflows',
      'AI fitness analysis with personalized workout and diet plan generation',
      'Direct trainer communication and cross-platform web + mobile support',
    ],
    githubUrl: 'https://github.com/renugopal603-blip/GYM-SAAS',
    liveUrl: 'https://gym-saas-drab.vercel.app',
    thumbnail: '/images/projects/gym-saas/screen-3.jpg',
    screenshots: GYMORA_SHOWCASE_SCREENS,
    caseStudy: {
      overview:
        'Contributed to a full-stack SaaS platform designed to unify gym operations, member onboarding, trainer management, and AI-assisted fitness guidance across web and mobile interfaces.',
      problemStatement:
        'Gym operations often split administrative billing, trainer coordination, member approvals, and workout tracking across disconnected tools, creating friction for owners, trainers, and members.',
      proposedSolution:
        'Built an integrated full-stack platform powered by React.js, React Native (Expo), Node.js, Express.js, and MongoDB with dedicated dashboards tailored to each user role.',
      keyFunctionalities: [
        'Subscription management and platform-wide oversight for Super Admins',
        'Gym Owner controls for trainer hiring and customer registration approvals',
        'AI fitness analysis generating personalized workout routines and diet plans',
        'Trainer-to-customer communication workflows',
      ],
      userRoles: [
        {
          role: 'Super Admin',
          scope: 'Oversees platform-level subscriptions and multi-gym administration.',
        },
        {
          role: 'Gym Owner',
          scope: 'Manages trainer hiring, gym operations, and customer approvals.',
        },
        {
          role: 'Trainer',
          scope: 'Delivers workout and diet guidance and communicates with assigned members.',
        },
        {
          role: 'Customer',
          scope: 'Accesses AI fitness analysis, personalized workout plans, diet plans, and trainer messaging.',
        },
      ],
      contributions: [
        'Implemented responsive frontend interfaces and reusable components using React.js, TypeScript, JavaScript, and Tailwind CSS.',
        'Contributed to cross-platform workflows with React Native (Expo) and backend REST APIs in Node.js, Express.js, and MongoDB.',
        'Connected multi-dashboard workflows across user roles and validated end-to-end behavior.',
      ],
    },
  },
  {
    id: 'ai-startup-development-platform',
    title: 'AI-Powered Startup Development Platform',
    category: 'AI Advisory & Collaboration Platform',
    shortDescription:
      'A multi-dashboard startup ecosystem for Customers, Mentors, Investors, and Admins enabling AI-driven idea analysis, mentor conversations, video meetings, and idea refinement for funding readiness.',
    techStack: [
      'React 19',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'AI APIs',
    ],
    features: [
      'Dedicated dashboards for Customers, Mentors, Investors, and Admins',
      'AI-driven startup idea submission, evaluation, and structured recommendations',
      'Mentor collaboration through conversations and integrated video meetings',
      'Iterative idea refinement workflows to explore funding opportunities',
    ],
    githubUrl: 'https://github.com/renugopal603-blip/AI-STARTUP-FINAL',
    liveUrl: 'https://ai-startup-final.vercel.app',
    thumbnail: '/images/projects/ai-startup/screen-1.jpg',
    screenshots: AI_STARTUP_SHOWCASE_SCREENS,
    caseStudy: {
      overview:
        'Contributed to a collaborative startup development platform connecting founders with AI-assisted evaluation, mentor guidance, and investor visibility.',
      problemStatement:
        'Early-stage founders often lack structured feedback on startup concepts and face fragmented channels when seeking mentorship and preparing ideas for investor review.',
      proposedSolution:
        'Developed a React 19, Node.js, Express.js, and MongoDB platform with JWT authentication and AI API integration that guides ideas from initial analysis through mentor review to funding exploration.',
      keyFunctionalities: [
        'AI-powered startup idea analysis and actionable recommendation output',
        'Role-based JWT authentication and protected dashboard routing',
        'Mentor-customer conversation threads and video meeting support',
        'Structured idea refinement pipeline for investor exploration',
      ],
      userRoles: [
        {
          role: 'Customer (Founder)',
          scope: 'Submits startup ideas, reviews AI recommendations, meets mentors, and refines proposals.',
        },
        {
          role: 'Mentor',
          scope: 'Engages with founders via conversations and video meetings to guide execution.',
        },
        {
          role: 'Investor',
          scope: 'Reviews refined startup concepts and explores funding opportunities.',
        },
        {
          role: 'Admin',
          scope: 'Monitors platform users, startup submissions, and operational workflows.',
        },
      ],
      contributions: [
        'Contributed to frontend modules across Customer, Mentor, Investor, and Admin dashboards with React 19, TypeScript, and Tailwind CSS.',
        'Worked on Node.js, Express.js, Mongoose, and JWT-secured backend APIs integrating AI analysis workflows.',
      ],
    },
  },
  {
    id: 'ai-smart-agriculture-platform',
    title: 'AI-Powered Smart Agriculture Platform',
    category: 'AgriTech Decision-Support Application',
    shortDescription:
      'A farmer and admin platform delivering AI-based crop recommendations from soil, land, weather, temperature, and location data along with cultivation, irrigation, fertilizer, and pesticide guidance.',
    techStack: [
      'React.js',
      'Redux Toolkit',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'REST APIs',
    ],
    features: [
      'Farmer and Admin dashboards with JWT-authenticated access',
      'AI crop recommendations based on soil, land, weather, temperature, and location inputs',
      'Cultivation duration, irrigation scheduling, fertilizer, and pesticide guidance',
      'Centralized state management with Redux Toolkit and weather-aware insights',
    ],
    githubUrl: 'https://github.com/renugopal603-blip/AI-Agri-final',
    liveUrl: 'https://ai-agri-final.vercel.app',
    thumbnail: '/images/projects/ai-agri/screen-1.jpg',
    screenshots: AI_AGRI_SHOWCASE_SCREENS,
    caseStudy: {
      overview:
        'Worked on an agricultural decision-support web platform built to help farmers select suitable crops and plan cultivation steps using environmental and soil parameters.',
      problemStatement:
        'Farmers often rely on fragmented advisories when deciding which crops match local soil, temperature, and weather conditions, or how to manage irrigation and nutrient schedules.',
      proposedSolution:
        'Engineered a React.js and Redux Toolkit frontend paired with Node.js, Express.js, MongoDB, and REST APIs to deliver structured AI crop recommendations and end-to-end cultivation guidance.',
      keyFunctionalities: [
        'Multi-parameter agricultural input form (soil, land, weather, temperature, location)',
        'AI-generated crop recommendations with expected cultivation duration',
        'Actionable irrigation, fertilizer, pesticide, and weather guidance',
        'Admin oversight tools and JWT-protected REST API endpoints',
      ],
      userRoles: [
        {
          role: 'Farmer',
          scope: 'Enters field and environmental parameters to receive crop and cultivation guidance.',
        },
        {
          role: 'Admin',
          scope: 'Manages platform data, user records, and advisory oversight.',
        },
      ],
      contributions: [
        'Built responsive React.js UI views styled with Tailwind CSS and integrated Redux Toolkit for predictable state updates.',
        'Developed and connected JWT-secured REST APIs using Node.js, Express.js, and MongoDB.',
      ],
    },
  },
  {
    id: 'ai-interior-design-platform',
    title: 'AI-Based Interior Design Platform',
    category: 'Generative AI Visualization Web App',
    shortDescription:
      'An AI-based interior design application using Gemini API and Cloudinary to generate design concepts from uploaded room images, recommend furniture placement, and support interior visualization.',
    techStack: [
      'React.js',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Gemini API',
      'Cloudinary',
    ],
    features: [
      'Room image upload and cloud media handling powered by Cloudinary',
      'AI-generated interior design ideas via Gemini API integration',
      'Furniture placement suggestions tailored to uploaded room layouts',
      'Interior visualization workflow powered by JWT authentication and MongoDB',
    ],
    githubUrl: 'https://github.com/renugopal603-blip/AI-Interior-final',
    liveUrl: 'https://ai-interior-final.vercel.app',
    thumbnail: '/images/projects/ai-interior/screen-1.png',
    screenshots: AI_INTERIOR_SHOWCASE_SCREENS,
    caseStudy: {
      overview:
        'Worked on an AI-driven interior design web application enabling users to upload room photos and explore tailored design concepts, furniture arrangements, and visual inspiration.',
      problemStatement:
        'Visualizing how furniture layouts and interior styles fit an existing room is challenging without professional 3D tools or expensive consultations.',
      proposedSolution:
        'Combined React.js, Tailwind CSS, Node.js, Express.js, MongoDB, Cloudinary, and the Gemini API to process room images and generate practical design and furniture placement recommendations.',
      keyFunctionalities: [
        'Secure room image upload and asset management with Cloudinary',
        'Gemini API integration for context-aware interior design ideas',
        'Furniture placement recommendations and visualization support',
        'Persistent user projects stored in MongoDB via Mongoose with JWT auth',
      ],
      userRoles: [
        {
          role: 'End User',
          scope: 'Uploads room images, generates AI design concepts, and reviews furniture placement suggestions.',
        },
      ],
      contributions: [
        'Developed responsive React.js interfaces for room uploads and interior design visualization.',
        'Integrated Gemini API, Cloudinary media storage, JWT authentication, and Mongoose schemas in Node.js and Express.js.',
      ],
    },
  },
];

export const EDUCATION = [
  {
    id: 'msc-physics',
    degree: 'M.Sc. Physics',
    institution: 'Thiruvalluvar University',
    year: '2022',
    score: '80%',
    level: 'Postgraduate Degree',
  },
  {
    id: 'bsc-physics',
    degree: 'B.Sc. Physics',
    institution: 'Thiruvalluvar University',
    year: '2020',
    score: '71%',
    level: 'Undergraduate Degree',
  },
  {
    id: 'hsc',
    degree: 'HSC (Higher Secondary Certificate)',
    institution: 'Indian Matriculation Higher Secondary School, Harur',
    year: '2017',
    score: '68%',
    level: 'Higher Secondary',
  },
  {
    id: 'sslc',
    degree: 'SSLC (Secondary School Leaving Certificate)',
    institution: 'Lions Matriculation Higher Secondary School, Tirupattur',
    year: '2015',
    score: '76%',
    level: 'Secondary School',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'qspiders-testing',
    title: 'Software Testing Training',
    credential: 'Software Testing',
    issuer: 'QSpiders | Software Testing Training Institute',
    date: '15 Mar 2024',
    skillsCovered: ['Software Testing Fundamentals', 'Manual Testing'],
    // Set to an actual file path (e.g., '/certificates/qspiders-certificate.pdf') when available
    certificateUrl: null,
  },
];
