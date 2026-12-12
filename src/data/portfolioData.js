export const PROFILE = {
  name: 'Anandha Lakshmi RM',
  shortName: 'Anandha.RM',
  role: 'AI & Automation Engineer • Health Informatics',
  tagline:
    'I build intelligent AI workflows, healthcare systems, and data-driven products that turn complex problems into reliable, scalable software.',
  availability: 'Available for Freelance & Consulting',
  location: 'Hyderabad, India',
  email: 'anandhalakshmi005@gmail.com',
  github: 'https://github.com/anandha-3679',
  linkedin: 'https://www.linkedin.com/in/anandha-lakshmi-rm-29b249361',
  cvUrl: '/Anandha_CV.pdf',
  stats: [
    { value: '4×', label: 'Gold Medalist (9.31 GPA)' },
    { value: '20+', label: 'Community & Tech Initiatives' },
    { value: '500+', label: 'Lives Impacted via Health Camps' },
    { value: '4', label: 'Languages Spoken' },
  ],
};

export const SERVICES = [
  {
    id: 'web-building',
    title: 'Website Building, SEO & Security',
    description:
      'Fast, responsive, and search-optimized websites engineered for real-world traffic—complete with technical SEO, API rate limiting, and security best practices.',
    deliverables: ['Responsive Websites', 'Technical SEO & Meta', 'Rate Limiting & Security'],
    accent: 'emerald',
  },
  {
    id: 'testing-qa',
    title: 'Automated Testing & QA',
    description:
      'End-to-end quality assurance, API/backend validation, and automated test suites to ensure your web apps and AI workflows run reliably in production.',
    deliverables: ['PyTest & Unit Testing', 'API & Integration Tests', 'Debugging & Optimization'],
    accent: 'cyan',
  },
  {
    id: 'ai-automation',
    title: 'AI & Voice/Chat Automation',
    description:
      'End-to-end conversational AI systems, multilingual voice assistants (STT/TTS + LLMs), and FastAPI backend workflows for appointment booking and customer support.',
    deliverables: ['LLM & Prompt Pipelines', 'FastAPI Microservices', 'Multilingual Voice/Chat'],
    accent: 'violet',
  },
  {
    id: 'ml-analytics',
    title: 'Data Science & Predictive ML',
    description:
      'Exploratory data analysis, feature engineering, and predictive modeling (regression, classification) with clear visualizations and actionable business insights.',
    deliverables: ['Predictive Modeling', 'EDA & Data Cleaning', 'Interactive Dashboards'],
    accent: 'emerald',
  },
];

export const PROJECTS = [
  {
    id: 'chia-app',
    title: 'Chía — AI Nutrition & Health App',
    category: 'Health Tech',
    badge: 'Deployed / Ongoing',
    summary:
      'AI-powered nutrition application delivering personalized food recommendations, healthy swaps, recipes, and gamification.',
    problem:
      'Generic diet apps fail to adapt to individual nutritional needs and cultural food preferences.',
    solution:
      'Built a cross-platform experience with React Native/Expo, Firebase, and Gemini AI APIs to generate tailored meal swaps and habit-forming gamification.',
    tech: ['React Native', 'Expo', 'Firebase', 'Gemini AI', 'Nutrition Science'],
    impact: 'Bridges clinical nutrition knowledge with everyday AI-guided habit building.',
    repoUrl: 'https://github.com/anandha-3679',
    liveUrl: 'https://chia-nutrition.vercel.app/',
    featured: true,
  },
  {
    id: 'voice-agent',
    title: 'Voice Agent — Healthcare AI Assistant',
    category: 'AI & Automation',
    badge: 'Deployed',
    summary:
      'AI-powered multilingual healthcare voice workflow using Python, FastAPI, STT/TTS, and LLMs for automated appointment booking and patient support.',
    problem:
      'Patients needed accessible, multilingual voice support for scheduling appointments without long call-center wait times.',
    solution:
      'Built and tested conversational AI pipelines combining Speech-to-Text, LLM intent handling, and Text-to-Speech, backed by FastAPI endpoints and automated response optimization.',
    tech: ['Python', 'FastAPI', 'LLMs', 'STT / TTS', 'Automation Testing'],
    impact: 'Streamlined multilingual patient onboarding and reduced manual booking friction.',
    repoUrl: 'https://github.com/anandha-3679',
    liveUrl: 'https://hospital-voice-agent-4ssy.vercel.app/',
    featured: true,
  },
  {
    id: 'annotation-platform',
    title: 'Chest X-Ray Annotation Platform',
    category: 'AI & Automation',
    badge: 'Team of 3 • DL + Active Learning',
    summary:
      'Collaborative chest X-ray annotation platform built as a team of 3, integrating Deep Learning inference with an Active Learning loop.',
    problem:
      'Radiology dataset labeling is time-intensive, and standard annotation tools lack intelligent prioritization of uncertain samples.',
    solution:
      'Built a team-of-3 chest X-ray annotation workflow powered by Deep Learning models and Active Learning to surface high-uncertainty scans for human-in-the-loop review.',
    tech: ['Deep Learning', 'Active Learning', 'Python', 'Medical Imaging', 'Web App'],
    impact: 'Reduces manual labeling effort while continuously improving model accuracy on chest X-rays.',
    repoUrl: 'https://github.com/anandha-3679',
    liveUrl: 'https://annotation-platform-zeta.vercel.app/',
    featured: true,
  },
];

export const EXPERIENCE = [
  {
    role: 'SDE Intern — AI & Automation',
    org: 'Healthcare AI & Automation',
    period: 'Completed Dec 2026',
    points: [
      'Built and tested AI-powered healthcare voice assistant workflows using Python, FastAPI, STT/TTS, and LLMs.',
      'Developed multilingual conversational AI systems for appointment booking and healthcare support.',
      'Worked on backend APIs, automation testing, debugging, and response optimization.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'M.Sc. Health Informatics and Analytics',
    school: 'The Apollo University',
    period: '2025 – 2027',
    highlight: 'Focus on Machine Learning, Deep Learning, and Public Health Analytics',
  },
  {
    degree: 'B.Sc. Applied Nutrition, Botany and Chemistry',
    school: "St. Ann's College, Osmania University",
    period: '2022 – 2025',
    highlight: '9.31 GPA • 4× Gold Medalist (Overall Biological Sciences & Subject Topper)',
  },
];

export const LEADERSHIP = [
  {
    role: 'President, Community Service Director & Immediate Past President',
    org: "Rotaract Club of St. Ann's (District 3150)",
    period: '2022 – 2025',
    highlight: 'Executed 20+ flagship projects including Health Camp for 500 women, Brushes for Hope, and BiblioHub. Named Best Rotaractor in District 3150 (2024).',
  },
  {
    role: 'Co-Founder & Vice President',
    org: 'Vangmayee Club',
    period: '2024 – 2025',
    highlight: 'Co-founded a student-led literary and communication club; organized interdepartmental debate and public speaking events.',
  },
  {
    role: 'Vice Chair',
    org: 'Hyderabad Youth Assembly',
    period: '2022 – 2023',
    highlight: 'Led UN SDG youth engagement programs and solely raised ₹14.3K for Zero Hunger projects.',
  },
  {
    role: 'Elected Class Representative',
    org: "St. Ann's College",
    period: '2022 – 2025',
    highlight: 'Served 3 consecutive years mediating between faculty and students and coordinating academic events.',
  },
];

export const CERTIFICATIONS = [
  'CS50 Python (CS50P) — Harvard University',
  'CADD — IIT Kharagpur',
  'Best Rotaractor in District 3150 (2024)',
  'Certificate of Appreciation — RYLA (2024)',
  'Botany Research Article Publication in Newsletter (2024)',
  '2nd Place — College Photography & Budget Plating Competitions',
];

export const SKILLS = {
  'AI & Backend': ['Python', 'FastAPI', 'LLMs', 'STT / TTS', 'Gemini AI', 'PyTest'],
  'Data & ML': ['Pandas', 'NumPy', 'Matplotlib', 'Linear & Logistic Regression', 'EDA'],
  'Frontend & Mobile': ['React Native', 'Expo', 'Streamlit', 'HTML / CSS', 'Firebase'],
  'Tools & Domain': ['Git / GitHub', 'Linux', 'VS Code', 'Jupyter / Colab', 'Health Informatics', 'Nutrition'],
};
