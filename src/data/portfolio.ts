/**
 * All portfolio content lives here, so updating the site never means touching components.
 * Sources: Divya's resume, her brief, and the READMEs of her public GitHub repositories.
 * Nothing is invented: no metrics, no proficiency levels, no links that don't exist.
 */

export type Profile = {
  name: string
  location: string
  email: string
  linkedin: string
  github: string
  resume: string
  roles: string[]
  university: string
  degree: string
  graduation: string
  cgpa: string
}

export const profile: Profile = {
  name: 'Divya Sree Gedela',
  location: 'Hyderabad, India',
  email: 'divyasreegedela99@gmail.com',
  linkedin: 'https://linkedin.com/in/divyasreegedela99',
  github: 'https://github.com/DiVYA1136',
  resume: '/Divya_Sree_Gedela_Resume.pdf',
  roles: ['Java Developer', 'Backend Developer', 'Full Stack Developer'],
  university: 'Malla Reddy University',
  degree: 'B.Tech, Computer Science & Engineering',
  graduation: '2027',
  cgpa: '8.73',
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const

export type SkillIcon = 'code' | 'server' | 'layout' | 'database' | 'wrench' | 'brain'

export const skillGroups: { group: string; icon: SkillIcon; items: string[] }[] = [
  { group: 'Programming', icon: 'code', items: ['Java', 'Kotlin', 'JavaScript', 'TypeScript'] },
  { group: 'Backend', icon: 'server', items: ['Spring Boot', 'Node.js', 'REST APIs'] },
  { group: 'Frontend', icon: 'layout', items: ['React.js', 'HTML', 'CSS'] },
  { group: 'Database', icon: 'database', items: ['MySQL', 'SQL', 'DynamoDB', 'Redis'] },
  { group: 'Tools & technologies', icon: 'wrench', items: ['Git', 'GitHub', 'AWS', 'Docker', 'CI/CD'] },
  { group: 'Core concepts', icon: 'brain', items: ['OOP', 'DSA', 'DBMS', 'Operating Systems'] },
]

export const marqueeSkills = ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'React.js', 'TypeScript', 'Node.js', 'DynamoDB', 'Redis', 'AWS', 'Git', 'Docker']

export type ProjectId = 'spotsense' | 'outpass' | 'aiimage'

export type Project = {
  id: ProjectId
  name: string
  tagline: string
  period?: string
  description: string
  stack: string[]
  features: string[]
  github?: string
  demo?: string
  note?: string
}

export const projects: Project[] = [
  {
    id: 'spotsense',
    name: 'SpotSense',
    tagline: 'Smart parking management system',
    period: 'Jul 2026 – Oct 2026',
    description:
      'An AI-powered parking occupancy system. It detects vehicles with YOLOv8, checks each one against hand-drawn parking slots, and shows how many spaces are free or taken in real time.',
    stack: ['Python', 'YOLOv8 (Ultralytics)', 'OpenCV', 'cvzone', 'NumPy', 'Pandas'],
    features: [
      'Vehicle detection with a YOLOv8 model',
      'Polygon-based parking slots, drawn with the mouse',
      'Point-in-polygon tests to mark each slot available or occupied',
      'Colour-coded slots and a live HUD with available and occupied counts',
      'Frame-stride optimisation that processes every third frame',
      'Slot layouts saved and reloaded between runs',
      'One entry point with separate annotate and detect modes',
    ],
    github: 'https://github.com/DiVYA1136/Spot-Sense',
  },
  {
    id: 'outpass',
    name: 'Hostel OutPass',
    tagline: 'Outpass management system',
    description:
      'A full-stack web application that automates hostel outpass applications: students request, wardens approve, and administrators see the whole picture.',
    stack: ['Java 17', 'Servlets (Jakarta)', 'JSP', 'MVC', 'MySQL', 'JDBC', 'Apache Tomcat', 'HTML / CSS / JS'],
    features: [
      'Student dashboard with total, pending, approved and rejected counts',
      'Outpass requests with validation for dates, phone numbers and destination',
      'Status tracking: Pending, Approved, Rejected, Cancelled',
      'Printable pass with an embedded QR verification code on approval',
      'Warden action queue to approve or reject with remarks',
      'Student directory search by ID, name, room number or department',
      'Daily, weekly and monthly reports for wardens',
      'Admin management of blocks, floor capacity, room allocations, students and wardens',
      'System logs, login history and monthly statistics',
    ],
    github: 'https://github.com/DiVYA1136/Hostel-OutPass',
  },
  {
    id: 'aiimage',
    name: 'AI Image Automation',
    tagline: 'Internship project at Student Tribe',
    period: 'Apr 2026',
    description:
      'Practical work from my AI Image Automation internship: building and evaluating AI-driven image-processing pipelines on image samples.',
    stack: ['AI image processing', 'Automation', 'Workflow optimisation'],
    features: [
      'Built AI-driven image-processing pipelines',
      'Evaluated the pipelines using image samples',
      'Identified bottlenecks in the workflow',
      'Improved workflow efficiency through automation and optimisation',
    ],
    note: 'Internship work, so the source is not public.',
  },
]

export type Role = {
  role: string
  company: string
  alias?: string
  dates?: string
  place?: string
  current?: boolean
  points: string[]
  tech: string[]
}

export const workExperience: Role[] = [
  {
    role: 'Associate SDE Apprentice',
    company: 'TENXPLUS CREATIONS PVT LTD',
    alias: 'ZeroMobIt',
    dates: 'Aug 2026 – Oct 2026',
    place: 'Hyderabad · On-site',
    points: [
      'Improved backend features for a student transportation platform using Java, TypeScript, Redis, S3, DynamoDB and React.',
      'Enhanced and integrated an AI-powered chatbot with AI-based support workflows and knowledge base search, for intelligent query handling and faster issue resolution.',
    ],
    tech: ['Java', 'TypeScript', 'Redis', 'AWS S3', 'DynamoDB', 'React'],
  },
  {
    role: 'Onboarding Team Member',
    company: 'TutoLink',
    points: [],
    tech: [],
  },
]

export const internships: Role[] = [
  {
    role: 'Java Full Stack Intern',
    company: 'QSpiders',
    dates: 'Nov 2026 – Present',
    place: 'Hyderabad · On-site',
    current: true,
    points: [
      'Hands-on Java full stack development across Core Java, Advanced Java, Spring Boot, HTML, CSS, JavaScript and SQL.',
      'Developing web application features and integrating backend services with databases.',
      'Practising debugging and problem-solving through practical assignments.',
    ],
    tech: ['Core Java', 'Advanced Java', 'Spring Boot', 'JavaScript', 'SQL'],
  },
  {
    role: 'AI Image Automation Intern',
    company: 'Student Tribe',
    dates: 'Apr 2026',
    place: 'Hyderabad · On-site',
    points: [
      'Built and evaluated AI-driven image-processing pipelines using image samples.',
      'Identified bottlenecks and improved workflow efficiency through automation and optimisation.',
    ],
    tech: ['AI pipelines', 'Image processing', 'Automation'],
  },
]

export const certifications = [
  { name: 'Software Project Management', issuer: 'NPTEL' },
  { name: 'Advanced SQL', issuer: 'HackerRank' },
  { name: 'AWS Fundamentals', issuer: 'AWS' },
  { name: 'Java Full Stack Development', issuer: 'EduSkills' },
  { name: 'DBMS', issuer: 'Scaler' },
  { name: 'Core Java', issuer: 'Certification' },
]

export const education = [
  { title: 'B.Tech, Computer Science & Engineering', school: 'Malla Reddy University, Telangana', period: '2023 – 2027 (expected)', score: '8.73 / 10 CGPA' },
  { title: 'Intermediate (State Board)', school: 'Narayana Junior College, Telangana', period: '2023', score: '94.4%' },
  { title: 'CBSE (Central Board)', school: "St. Martin's High School, Telangana", period: '2021', score: '74.8%' },
]
