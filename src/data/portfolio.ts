// ===== PORTFOLIO DATA =====
// Edit this file to update all content across the portfolio.

export const personalInfo = {
  name: "Vedant Parate",
  firstName: "Vedant",
  lastName: "Parate",
  title: "MERN Stack Developer",
  roles: [
    "MERN Stack Developer",
    "Full Stack Developer",
    "React Developer",
    "Problem Solver",
  ],
  bio: "I'm a passionate Full Stack Developer specializing in the MERN stack, building scalable and performant web applications. With hands-on experience in React, Node.js, Express, and MongoDB, I craft digital experiences that are both beautiful and functional.",
  shortBio:
    "Full Stack Developer specializing in React, Node.js, and modern web technologies.",
  location: "Nagpur, Maharashtra, India",
  email: "paratevedant1403@gmail.com",
  phone: "+91 8552967786",
  links: {
    github: "https://github.com/VedantParate/",
    linkedin: "https://www.linkedin.com/in/vedant-parate/",
    portfolio: "https://my-portfolio-vedantparates-projects.vercel.app/",
  },
  resumeUrl: "/resume.pdf",
  profileImage: "/images/profile.jpg",
};

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  bullets: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: "contiguvenzaa",
    company: "Contiguvenzaa Pvt. Ltd.",
    role: "Web Developer Intern",
    period: "December 2025 — May 2026",
    location: "Nagpur, Maharashtra, India",
    description:
      "Contributed to web development projects and built a full-stack online course platform during a 6-month internship.",
    bullets: [
      "Developed StudyNotion, a full-stack online course platform using the MERN stack (MongoDB, Express.js, React, Node.js)",
      "Implemented user authentication, course management, and interactive learning modules",
      "Built responsive UI components with React and modern CSS frameworks",
      "Collaborated with the team on various web development projects and assignments",
      "Received commendation for performance, dedication, and commitment to learning",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JavaScript",
      "CSS",
    ],
  },
];

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  location: string;
  board?: string;
  grade?: string;
  description?: string;
}

export const education: Education[] = [
  {
    id: "mca",
    institution: "G. H. Raisoni College of Engineering and Management (Autonomous)",
    degree: "Master of Computer Applications (MCA)",
    field: "Computer Applications",
    period: "2024 — 2026",
    location: "Nagpur, Maharashtra, India",
    board: "RTMNU",
    grade: "7.35 CGPA",
    description:
      "Pursuing advanced studies in software engineering, web technologies, and modern application development.",
  },
  {
    id: "bca",
    institution: "Shri Shivaji Science College, Congress Nagar",
    degree: "Bachelor of Computer Applications (BCA)",
    field: "Computer Applications",
    period: "2021 — 2024",
    location: "Nagpur, Maharashtra, India",
    board: "RTMNU",
    grade: "69.14%",
    description:
      "Studied core computer science subjects including programming, databases, networking, and software development.",
  },
  {
    id: "12th",
    institution: "ST Paul Junior & Senior College",
    degree: "Higher Secondary Certificate (12th)",
    field: "Science",
    period: "2019 — 2021",
    location: "Nagpur, Maharashtra, India",
    board: "Maharashtra State Board",
    grade: "88.83%",
  },
  {
    id: "10th",
    institution: "South Point School, Omkar Nagar",
    degree: "Secondary School Certificate (10th)",
    field: "General",
    period: "Passed 2019",
    location: "Nagpur, Maharashtra, India",
    board: "Maharashtra State Board",
    grade: "72.40%",
  },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  image: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "studynotion",
    title: "StudyNotion",
    description:
      "A full-stack online course platform built with the MERN stack, featuring user authentication, course management, and interactive learning.",
    longDescription:
      "StudyNotion is an EdTech platform where instructors can create and publish courses, and students can browse, purchase, and learn. Features include user authentication with JWT, course CRUD operations, payment integration, progress tracking, and responsive design.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
      "Cloudinary",
    ],
    githubUrl: "https://github.com/VedantParate/StudyNotion",
    liveUrl:
      "https://study-notion-git-master-vedantparates-projects.vercel.app/",
    image: "/images/projects/studynotion.png",
    featured: true,
  },
];

export interface SkillCategory {
  title: string;
  skills: { name: string; level: number; icon?: string }[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React", level: 90 },
      { name: "TypeScript", level: 80 },
      { name: "JavaScript", level: 90 },
      { name: "HTML5", level: 95 },
      { name: "CSS3 / Tailwind", level: 88 },
      { name: "Next.js", level: 70 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "REST APIs", level: 88 },
      { name: "Supabase", level: 70 },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git & GitHub", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "Vite", level: 80 },
      { name: "Vercel", level: 85 },
      { name: "Postman", level: 80 },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 80 },
      { name: "Python", level: 75 },
      { name: "C++", level: 70 },
      { name: "Java", level: 65 },
    ],
  },
];

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  credentialId?: string;
}

export const certificates: Certificate[] = [
  {
    id: "contiguvenzaa-internship",
    title: "Web Developer Internship Certificate",
    issuer: "Contiguvenzaa Pvt. Ltd.",
    date: "May 2026",
    image: "/images/certificates/contiguvenzaa-internship.png",
    credentialId: "CO26-005033",
  },
  {
    id: "codedex-python",
    title: "The Legend of Python",
    issuer: "Codédex",
    date: "August 2025",
    image: "/images/certificates/codedex-python.png",
    credentialId: "158213846",
  },
];

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: "trophy" | "star" | "code" | "rocket" | "target" | "award";
}

export const achievements: Achievement[] = [
  {
    id: "internship",
    title: "6-Month Web Development Internship",
    description:
      "Successfully completed a 6-month internship at Contiguvenzaa Pvt. Ltd., building production-ready web applications.",
    icon: "award",
  },
  {
    id: "mern",
    title: "MERN Stack Proficiency",
    description:
      "Achieved proficiency across the full MERN stack (MongoDB, Express, React, Node.js) with TypeScript integration.",
    icon: "code",
  },
  {
    id: "python-cert",
    title: "Python Certification — Codédex",
    description:
      "Completed The Legend of Python course with 50+ hours of hands-on coding experience and two expert-reviewed projects.",
    icon: "trophy",
  },
  {
    id: "deployment",
    title: "Multiple Projects Deployed",
    description:
      "Successfully deployed multiple full-stack applications on Vercel with CI/CD pipelines.",
    icon: "target",
  },
];

export const stats = [
  { label: "Projects Built", value: 1, suffix: "+" },
  { label: "Months Experience", value: 6, suffix: "" },
  { label: "Technologies", value: 15, suffix: "+" },
  { label: "Certifications", value: 2, suffix: "" },
];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
