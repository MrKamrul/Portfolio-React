// -------------------------------------------------------------------------
// BACKEND & AI/ML ENGINEERING — Java, Spring Boot, Python, university work
// -------------------------------------------------------------------------
export const backendProjects = [
  {
    id: "orrs-rehab-system",
    title: "ORRS — AI Rehabilitation System",
    role: "Java application development",
    emoji: "🩺",
    tintA: "#E9EDFB",
    tintB: "#F3EAF6",
    thumb: "/images/orrs.jpg",
    summary:
      "A Java-based system exploring AI-assisted rehabilitation workflows — applying intelligent systems thinking to a real healthcare use case, from patient intake to progress tracking.",
    highlights: [
      "Core domain modeling in Java for patients, exercises, and recovery plans",
      "Rule-based logic layer as groundwork for an AI-assisted recommendation feature",
      "Structured for a future Spring Boot + database migration",
    ],
    tags: ["Java", "Healthcare", "OOP Design"],
    github: "https://github.com/MrKamrul",
    featured: true,
  },
  {
    id: "springboot-ml-pipeline",
    title: "Spring Boot ↔ Python ML pipeline",
    role: "Backend architecture & integration",
    emoji: "⚙️",
    tintA: "#E9EDFB",
    tintB: "#EAF6F5",
    thumb: "/images/springboot-ml.jpg",
    summary:
      "An end-to-end system where Spring Boot handles request validation and security, then hands off to a Python ML model over REST/JSON for prediction, before packaging the response back to the client.",
    highlights: [
      "Spring Boot REST controllers with request validation and layered service architecture",
      "Spring Security for authenticated, role-based access to prediction endpoints",
      "JSON contract between the Java service layer and a Python inference service",
      "Sub-200ms round trip from client request to scored response",
    ],
    tags: ["Java", "Spring Boot", "Spring Security", "REST API", "Python", "JSON"],
    github: "https://github.com/MrKamrul",
    featured: true,
  },
  {
    id: "rsa-encryption",
    title: "RSA Encryption / Decryption",
    role: "University practice project",
    emoji: "🔐",
    tintA: "#FFF1E4",
    tintB: "#F6EAE6",
    thumb: "/images/rsa.jpg",
    summary:
      "An implementation of the RSA algorithm covering key generation, encryption, and decryption — built to understand asymmetric cryptography from first principles.",
    highlights: [
      "Prime generation, modular exponentiation, and key-pair generation implemented from scratch",
      "Encrypt/decrypt flow demonstrated against sample plaintext and ciphertext",
    ],
    tags: ["JavaScript", "Cryptography", "Algorithms"],
    github: "https://github.com/MrKamrul",
    featured: false,
    academic: true,
  },
  {
    id: "restaurant-management",
    title: "Restaurant Management System",
    role: "University practice project",
    emoji: "🍽️",
    tintA: "#E6F6F5",
    tintB: "#E9EDFB",
    thumb: "/images/restaurant.jpg",
    summary:
      "A restaurant management system built in C, covering core order-taking, billing, and inventory logic — early coursework in structured programming and data handling.",
    highlights: [
      "Menu, order, and billing modules built with structs and file-based storage",
      "Inventory deduction logic tied to order placement",
    ],
    tags: ["C", "Data Structures"],
    github: "https://github.com/MrKamrul",
    featured: false,
    academic: true,
  },
  {
    id: "shop-management",
    title: "Shop Management",
    role: "University practice project",
    emoji: "🛒",
    tintA: "#EAF6E6",
    tintB: "#E6EEF6",
    thumb: "/images/shop.jpg",
    summary:
      "A shop management workflow scripted for Linux shell environments — inventory, sales logging, and reporting built entirely with shell scripting.",
    highlights: [
      "Shell scripts for stock intake, sales entry, and basic reporting",
      "Practice in Linux fundamentals ahead of AWS Cloud Foundations",
    ],
    tags: ["Shell", "Linux"],
    github: "https://github.com/MrKamrul",
    featured: false,
    academic: true,
  },
];

export const backendCourseTags = [
  "Java",
  "Spring Boot",
  "Spring MVC",
  "Spring Security",
  "REST APIs",
  "Python (ML integration)",
  "Database Management (DBMS)",
  "Computer Networking",
  "AWS Cloud Foundations",
];

// -------------------------------------------------------------------------
// WORDPRESS & WEB DEVELOPMENT — client work through Road Coderr
// -------------------------------------------------------------------------
export const wordpressProjects = [
    {
  id: "paddleboardqc",
  title: "PaddleboardQC",
  role: "Custom WordPress Development",
  emoji: "🏄",
  tintA: "#E7F8FF",
  tintB: "#F0FDFF",
  thumb: "/images/paddleboardqc.jpg",
  summary:
    "Designed and developed a feature-rich paddleboarding platform featuring interactive maps, custom post types, advanced filtering, route submissions, and a fully responsive user experience tailored for outdoor enthusiasts across Quebec.",
  highlights: [
    "Interactive Leaflet maps with markers for spots, rentals, and shops",
    "Advanced Custom Fields architecture with dynamic Elementor templates",
    "Custom REST API, AJAX functionality, and optimized performance for large datasets",
  ],
  tags: [
    "WordPress",
    "Elementor",
    "ACF",
    "Leaflet",
    "REST API",
    "Custom Development"
  ],
  featured: true,
},
  {
    id: "pro88-construction",
    title: "Pro88 Construction",
    role: "Full site build & branding",
    emoji: "🏗️",
    tintA: "#F6EFE6",
    tintB: "#F3E6E6",
    thumb: "/images/pro88.jpg",
    summary:
      "Full content and layout overhaul for a high-end renovation company — modern hero banners, trust badges, structured services, and premium branding for an upscale clientele.",
    highlights: [
      "Custom WordPress theme sections for services, project gallery, and testimonials",
      "On-page SEO structure and metadata for local search visibility",
      "Brand-consistent visual system across every page template",
    ],
    tags: ["WordPress", "SEO", "Branding"],
    featured: true,
  },
  {
    id: "espace-nickel",
    title: "Espace Nickel",
    role: "Site build & UX",
    emoji: "🏛️",
    tintA: "#F3E6F6",
    tintB: "#E6EAF6",
    thumb: "/images/espacenickel.jpg",
    summary:
      "A modern venue website highlighting events, facilities, and rentals — built for simple navigation and improved booking engagement.",
    highlights: [
      "Simplified information architecture for events, facilities, and rentals",
      "Booking-focused calls to action across key landing pages",
    ],
    tags: ["WordPress", "UX", "Content Strategy"],
    featured: false,
  },
  {
    id: "prestige-joints",
    title: "Prestige Joints",
    role: "SEO & content optimization",
    emoji: "🔍",
    tintA: "#EAF6E6",
    tintB: "#F6F3E6",
    thumb: "/images/prestigejoints.jpg",
    summary:
      "SEO-optimized service page work — sharpened keyword focus and clarity while preserving structure and word count for local search visibility.",
    highlights: [
      "Keyword research applied to existing service page copy",
      "On-page SEO cleanup without disrupting layout or word count constraints",
    ],
    tags: ["SEO", "Content", "WordPress"],
    featured: false,
  },
  {
  id: "bouffetout-traiteur",
  title: "Bouffetout Traiteur",
  role: "Custom WooCommerce Development",
  emoji: "🍽️",
  tintA: "#FFF7EC",
  tintB: "#FBEFE8",
  thumb: "/images/bouffetout-traiteur.jpg",
  summary:
    "Developed and enhanced a premium catering website with custom WooCommerce functionality, dynamic buffet pricing, advanced product customization, and an optimized ordering experience tailored for large event catering.",
  highlights: [
    "Built custom WooCommerce pricing logic for buffet packages based on guest count and menu selections",
    "Implemented advanced product fields, conditional options, delivery scheduling, and custom checkout workflow",
    "Optimized website performance, improved user experience, and customized WordPress functionality to match business requirements",
  ],
  tags: [
    "WordPress",
    "WooCommerce",
    "Custom Development",
    "PHP",
    "JavaScript",
    "Elementor",
  ],
  featured: true,
},
{
  id: "viandes-leblanc",
  title: "Viandes LeBlanc",
  role: "WooCommerce Development & Website Optimization",
  emoji: "🥩",
  tintA: "#F8F3F1",
  tintB: "#FDEDEA",
  thumb: "/images/viandes-leblanc.jpg",
  summary:
    "Customized and optimized a premium online butcher shop with tailored WooCommerce functionality, improved shopping experience, performance enhancements, and a responsive design that showcases high-quality products while streamlining the customer purchasing journey.",
  highlights: [
    "Customized WooCommerce product pages, checkout flow, and store functionality to meet specific business requirements",
    "Enhanced website performance, responsiveness, and overall user experience across desktop and mobile devices",
    "Implemented WordPress customizations, plugin integrations, and ongoing maintenance to ensure a fast, reliable, and scalable eCommerce platform",
  ],
  tags: [
    "WordPress",
    "WooCommerce",
    "PHP",
    "Custom Development",
    "Performance Optimization",
    "Elementor",
  ],
  featured: true,
},
{
  id: "solarium-hautes-laurentides",
  title: "Solarium Hautes-Laurentides",
  role: "WordPress Website Redesign & Custom Development",
  emoji: "🏡",
  tintA: "#F5F9F6",
  tintB: "#EEF7F3",
  thumb: "/images/solarium-hautes-laurentides.jpg",
  summary:
    "Designed and developed a modern WordPress website for a premium solarium and outdoor living company, creating a professional online presence with custom service pages, conversion-focused layouts, and a seamless user experience that reflects the brand's craftsmanship and expertise.",
  highlights: [
    "Built responsive WordPress pages with custom layouts to showcase solariums, patio covers, and outdoor living solutions",
    "Optimized site performance, navigation, and mobile experience to improve usability and customer engagement",
    "Implemented SEO-friendly page structure, contact forms, and business-focused content presentation to increase lead generation",
  ],
  tags: [
    "WordPress",
    "Elementor",
    "Custom Development",
    "Responsive Design",
    "SEO",
    "Performance Optimization",
  ],
  featured: true,
},
];

export const wordpressCoreTags = [
  "WordPress",
  "PHP",
  "cPanel",
  "Elementor / Page Builders",
  "On-page SEO",
  "Performance Optimization",
  "Client Communication",
  "Cross-browser Testing",
];
