export const coreStack = [
  { icon: "☕", label: "Java" },
  { icon: "🍃", label: "Spring Boot" },
  { icon: "🐍", label: "Python (ML)" },
  { icon: "🌐", label: "WordPress" },
  { icon: "🐘", label: "PHP" },
];

export const backendSkillGroups = [
  {
    name: "Core Backend",
    skills: [
      { name: "Java", level: "Advanced" },
      { name: "Spring Boot", level: "Advanced" },
      { name: "Spring MVC", level: "Proficient" },
      { name: "Spring Security", level: "Proficient" },
      { name: "REST API design", level: "Advanced" },
    ],
  },
  {
    name: "AI / Data",
    skills: [
      { name: "Python (ML integration)", level: "Proficient" },
      { name: "JSON / data interchange", level: "Advanced" },
      { name: "Database Management (DBMS)", level: "Proficient" },
    ],
  },
  {
    name: "Infra & Tools",
    skills: [
      { name: "AWS Cloud Foundations", level: "Certified" },
      { name: "Computer Networking", level: "Coursework" },
      { name: "Git / GitHub", level: "Advanced" },
    ],
  },
];

export const wordpressSkillGroups = [
  {
    name: "CMS & Build",
    skills: [
      { name: "WordPress", level: "Advanced" },
      { name: "PHP", level: "Proficient" },
      { name: "cPanel", level: "Advanced" },
      { name: "Page builders (Elementor)", level: "Advanced" },
    ],
  },
  {
    name: "Growth & Optimization",
    skills: [
      { name: "On-page SEO", level: "Proficient" },
      { name: "Site performance tuning", level: "Proficient" },
      { name: "Conversion-focused UX", level: "Proficient" },
    ],
  },
  {
    name: "Client Delivery",
    skills: [
      { name: "Client communication", level: "Advanced" },
      { name: "Cross-browser / device QA", level: "Advanced" },
      { name: "Content & branding", level: "Proficient" },
    ],
  },
];

// Legacy 4-column grid data (used on the general Skills overview page)
export const skillCategories = [
  {
    icon: "⚙️",
    title: "Backend",
    skills: ["Java", "Spring Boot", "Spring MVC", "Spring Security", "REST APIs"],
  },
  {
    icon: "🧠",
    title: "AI & Data",
    skills: ["Python (ML integration)", "JSON / data interchange", "Database Management (DBMS)"],
  },
  {
    icon: "🌐",
    title: "Web & CMS",
    skills: ["WordPress", "PHP", "cPanel", "SEO & site building"],
  },
  {
    icon: "☁️",
    title: "Cloud & Tools",
    skills: ["AWS Cloud Foundations", "Computer Networking", "Git / GitHub"],
  },
];
