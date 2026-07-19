import portraitAsset from "@/assets/shashank-portrait.asset.json";
import resumeAsset from "@/assets/resume.asset.json";

export const profile = {
  name: "Shashank Gowda G S",
  shortName: "Shashank Gowda",
  initials: "SG",
  title: "React Frontend Developer & AI-Integrated Application Developer",
  location: "Hassan, Karnataka, India",
  email: "shashankgowdags23082003@gmail.com",
  phone: "+91 7975026414",
  github: "https://github.com/ShashankGowdaGS1",
  linkedin: "https://www.linkedin.com/in/shashank-gowda-g-s-7925722a5",
  portrait: portraitAsset.url,
  resume: resumeAsset.url,
  degree: "Information Science & Engineering",
  cgpa: "8.6",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const heroTechnologies = [
  "React",
  "TypeScript",
  "JavaScript",
  "Python",
  "Tailwind CSS",
  "Git",
];

export const aboutHighlights = [
  {
    id: "01",
    title: "Engineering",
    body: "Information Science and Engineering graduate with a CGPA of 8.6.",
  },
  {
    id: "02",
    title: "Development",
    body: "Hands-on experience building responsive React and MERN applications.",
  },
  {
    id: "03",
    title: "AI Integration",
    body: "Experience using AI tools, prompt engineering and multimodal APIs.",
  },
];

export type SkillCategory = {
  title: string;
  items: { label: string; note?: string }[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    items: [
      { label: "JavaScript" },
      { label: "TypeScript" },
      { label: "Python" },
      { label: "SQL" },
    ],
  },
  {
    title: "Frontend Development",
    items: [
      { label: "React.js" },
      { label: "Next.js", note: "Currently Learning" },
      { label: "HTML5" },
      { label: "CSS3" },
      { label: "Tailwind CSS" },
      { label: "Responsive Web Design" },
      { label: "DOM Manipulation" },
      { label: "API Integration" },
    ],
  },
  {
    title: "Backend & Databases",
    items: [
      { label: "Node.js" },
      { label: "Express.js" },
      { label: "MongoDB" },
      { label: "SQL" },
      { label: "CRUD Operations" },
      { label: "Schema Design" },
      { label: "MVC Architecture" },
    ],
  },
  {
    title: "AI & Productivity",
    items: [
      { label: "ChatGPT" },
      { label: "Prompt Engineering" },
      { label: "AI Debugging" },
      { label: "AI Presentation Creation" },
      { label: "AI Data Analysis" },
      { label: "OpenAI API" },
      { label: "Replicate API" },
      { label: "AI-assisted Development" },
    ],
  },
  {
    title: "Tools & Workflow",
    items: [
      { label: "Git" },
      { label: "GitHub" },
      { label: "Vite" },
      { label: "Agile Methodology" },
      { label: "VS Code" },
      { label: "REST APIs" },
    ],
  },
  {
    title: "Soft Skills",
    items: [
      { label: "Communication" },
      { label: "Teamwork" },
      { label: "Leadership" },
      { label: "Quick Learning" },
      { label: "Professional Behaviour" },
      { label: "Problem Solving" },
    ],
  },
];

export type Project = {
  number: string;
  name: string;
  tagline: string;
  description: string;
  contributions: string[];
  tech: string[];
  github?: string;
  demo?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    number: "01",
    name: "PDFly",
    tagline: "AI Utility Web Application",
    description:
      "A responsive web application that brings multiple file and image utilities into one accessible platform.",
    contributions: [
      "Developed the frontend using React and Tailwind CSS",
      "Created reusable components across utility tools",
      "Integrated AI-assisted interface workflows",
      "Designed intuitive experiences for multiple utility tools",
      "Improved frontend responsiveness and usability",
    ],
    tech: ["React", "JavaScript", "Tailwind CSS", "AI Tools", "Vite"],
    github: "https://github.com/ShashankGowdaGS1",
    accent: "from-indigo-500/20 via-violet-500/10 to-transparent",
  },
  {
    number: "02",
    name: "Multimodal AI SaaS Platform",
    tagline: "Text · Image · Video · Audio · Code",
    description:
      "A full-stack AI platform supporting text, image, video, audio and code generation through a unified user experience.",
    contributions: [
      "Integrated OpenAI and Replicate APIs",
      "Designed a scalable application structure",
      "Built a user-friendly generation dashboard",
      "Supported multiple AI-generation workflows",
      "Focused on reusable UI components and clear navigation",
    ],
    tech: ["React", "JavaScript", "Node.js", "OpenAI", "Replicate", "Tailwind CSS"],
    github: "https://github.com/ShashankGowdaGS1",
    accent: "from-blue-500/20 via-sky-500/10 to-transparent",
  },
  {
    number: "03",
    name: "Instagram Automation",
    tagline: "Python Automation",
    description:
      "A Python-based automation project developed to perform controlled Instagram actions based on targeting and filtering rules.",
    contributions: [
      "Automated login, follow and comment workflows",
      "Added hashtag-based targeting",
      "Implemented user-filtering logic",
      "Practised Python automation and structured scripting",
    ],
    tech: ["Python", "Automation", "Data Filtering"],
    github: "https://github.com/ShashankGowdaGS1",
    accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
  },
  {
    number: "04",
    name: "Real-Time MERN Chat Application",
    tagline: "MERN + Socket.io",
    description:
      "A real-time communication application with authentication, notifications and responsive messaging interfaces.",
    contributions: [
      "Real-time messaging with Socket.io",
      "User authentication and session handling",
      "Responsive, accessible messaging UI",
    ],
    tech: ["MongoDB", "Express.js", "React", "Node.js", "Socket.io"],
    github: "https://github.com/ShashankGowdaGS1",
    accent: "from-fuchsia-500/20 via-pink-500/10 to-transparent",
  },
];

export type Experience = {
  company: string;
  role: string;
  date: string;
  location: string;
  details: string[];
};

export const experiences: Experience[] = [
  {
    company: "Pixela Media",
    role: "Web Developer Trainee",
    date: "February 2026",
    location: "Hassan, Karnataka",
    details: [
      "Developed responsive web applications using React, Vite and Tailwind CSS",
      "Worked on Hoysala Prime Properties, a real-estate listing platform",
      "Worked on Chaithanya Hospital, a healthcare website",
      "Built and improved PDFly, a utility-based SaaS application",
      "Practised responsive layouts, component design and deployment workflows",
    ],
  },
  {
    company: "Rooman Technologies",
    role: "Full-Stack Web Developer Intern",
    date: "September 2024 – February 2025",
    location: "Virtual",
    details: [
      "Developed a real-time chat application using the MERN stack",
      "Used Socket.io for instant messaging",
      "Implemented user authentication",
      "Added real-time notifications",
      "Built a responsive user interface",
    ],
  },
  {
    company: "Drop Solutions",
    role: "Python Intern",
    date: "October 2023 – November 2023",
    location: "Bengaluru, Karnataka",
    details: [
      "Improved a Python-based Library Management System",
      "Managed more than 100 book records",
      "Reduced manual record handling through structured data management",
      "Used Excel-based data storage",
      "Added text-to-speech accessibility support",
    ],
  },
];

export type Education = {
  institution: string;
  qualification: string;
  date: string;
  score: string;
  location: string;
};

export const education: Education[] = [
  {
    institution: "Bahubali College of Engineering",
    qualification: "Bachelor of Engineering in Information Science and Engineering",
    date: "August 2021 – June 2025",
    score: "CGPA: 8.6",
    location: "Shravanabelagola, Karnataka",
  },
  {
    institution: "Sri Aurobindo Mahesh PU College",
    qualification: "Pre-University",
    date: "May 2019 – July 2021",
    score: "Percentage: 84%",
    location: "Kuvempunagar, Karnataka",
  },
  {
    institution: "Sri Adichunchanagiri English Medium School",
    qualification: "Secondary School Leaving Certificate",
    date: "June 2018 – April 2019",
    score: "Percentage: 78.40%",
    location: "Hassan, Karnataka",
  },
];

export const capabilities = [
  {
    title: "Responsive React interfaces",
    body: "Build accessible, responsive UIs with modern React and hooks.",
  },
  {
    title: "Design to components",
    body: "Convert designs into reusable, well-structured components.",
  },
  {
    title: "REST API integration",
    body: "Consume REST APIs and handle async data cleanly.",
  },
  {
    title: "JavaScript & TypeScript",
    body: "Write typed, maintainable code across the frontend stack.",
  },
  {
    title: "MERN applications",
    body: "Build basic full-stack MERN applications end-to-end.",
  },
  {
    title: "Git & GitHub workflow",
    body: "Manage code, branches and collaboration on GitHub.",
  },
  {
    title: "Tailwind CSS layouts",
    body: "Create responsive layouts using Tailwind CSS utility classes.",
  },
  {
    title: "Browser & AI debugging",
    body: "Debug using browser devtools and AI-assisted tooling.",
  },
  {
    title: "SQL & MongoDB",
    body: "Work with relational and document databases confidently.",
  },
  {
    title: "Frontend deployment",
    body: "Deploy production frontends to modern hosting platforms.",
  },
  {
    title: "Project documentation",
    body: "Document projects with clear, developer-friendly READMEs.",
  },
  {
    title: "Responsible AI usage",
    body: "Use AI tools thoughtfully and productively during development.",
  },
];
