/**
 * ALL site content lives here. Edit this file; the components just render it.
 */

export const site = {
  name: "Syed Muzammil Ali Shah",
  shortName: "Muzammil",
  logo: "MUZAMMIL.",
  role: "Full Stack Developer",
  title: "Syed Muzammil Ali Shah — Full Stack Developer",
  description:
    "Portfolio of Syed Muzammil Ali Shah, a Full Stack Developer building real-time and payment-enabled apps with React, Next.js, Node.js and MongoDB.",
  location: "PK / RAWALPINDI",
  coordinates: "33.5651° N, 73.0169° E",
  timeZone: "Asia/Karachi",
  availability: "AVAILABLE FOR WORK",
  version: "v1.0",
  year: 2026,
};

export const links = {
  email: "muzammil.uiit@gmail.com",
  github: "https://github.com/muzammil-gitdev",
  linkedin: "https://linkedin.com/in/muzammil-gitdev",
  // TODO: drop your PDF at public/resume.pdf (the button 404s until you do).
  resume: "/resume.pdf",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  // Each entry is one line of the giant headline.
  nameLines: ["SYED", "MUZAMMIL", "ALI SHAH"],
  tagline: "i build things that feel alive.",
  primaryCta: "VIEW PROJECTS",
  secondaryCta: "DOWNLOAD RESUME",
};

export const about = {
  label: "[ 01 / ABOUT ]",
  heading: "trust, compiled.",
  paragraphs: [
    "i'm a full stack developer. react and next.js on the surface; node.js, express.js and mongodb underneath. postgresql, supabase, docker and stripe when the job calls for them.",
    "i've built apps that move money and talk in real time: SkillVerse, a freelance marketplace with stripe, socket.io live chat and an ai chatbot. Karakoram Express, e-ticketing with stripe checkout. DriveX, car rental run from an admin dashboard.",
    "below the frameworks: oop, data structures and algorithms, system design. the parts that stay when the libraries change.",
  ],
  closing: "signal over noise.",
  // `position` picks which part of the photo stays inside the 4:5 frame.
  portrait: { src: "/me.jpg", alt: "Syed Muzammil Ali Shah seated on a stone wall, with pine trees behind", position: "55% 50%" },
  // Callouts around the portrait. x/y are percentages inside the frame.
  nodes: [
    { label: "REACT / NEXT", x: 5, y: 12, toX: 34, toY: 23 },
    { label: "NODE / EXPRESS", x: 95, y: 22, toX: 50, toY: 33 },
    { label: "MONGO / SQL", x: 5, y: 54, toX: 22, toY: 50 },
    { label: "STRIPE / DOCKER", x: 95, y: 58, toX: 50, toY: 69 },
  ],
  stats: [
    { value: "03", label: "PRODUCTS SHIPPED" },
    { value: "02", label: "REMOTE ROLES" },
    { value: "3.41", label: "GPA" },
    { value: "2026", label: "GRADUATE" },
  ],
  timeline: [
    {
      period: "NOV 2026 — PRESENT",
      title: "Supporting Technical Developer Intern",
      org: "Devoric",
      detail: "Supporting the team under senior guidance: building and maintaining software, debugging, testing, API integrations and technical documentation.",
    },
    {
      period: "DEC 2025 — FEB 2026",
      title: "MERN Stack Developer",
      org: "DevelopersHub Corp · remote",
      detail: "Full stack sites with Next.js and React: dynamic routing, reusable components and Tailwind performance work.",
    },
    {
      period: "JUL 2025 — SEP 2025",
      title: "Front-End Developer",
      org: "Digital Empowerment Network · remote",
      detail: "Built 6 mini projects in HTML, CSS and JavaScript.",
    },
    {
      period: "OCT 2022 — MAY 2026",
      title: "BS Computer Science",
      org: "PMAS – Arid Agricultural University, Rawalpindi",
      detail: "GPA 3.41 / 4.00.",
    },
  ],
};

export const projects = {
  label: "[ 02 / SELECTED WORK ]",
  heading: "selected work.",
  // Screenshots live in public/. To change one, replace the file (or change the
  // path). Use 2:1 images, e.g. 1920x960. `wireframe` is the hover image:
  //   /KE1.png  +  /KE2.png (Karakoram Express, in public/)
  //   /DX1.png  +  /DX2.png (DriveX, in public/)
  //   /SW1.png  +  /SW2.png (SkillVerse, in public/)
  //   /KW1.png  +  /KW2.png (Kasana Watches, in public/)
  items: [
    {
      title: "Karakoram Express",
      kind: "E-Ticketing Service",
      stack: ["React.js", "Express.js", "Node.js", "MongoDB", "Stripe"],
      points: [
        "Full-stack bus booking platform for inter-city routes in Northern Pakistan, with a 4-step booking wizard, an interactive seat grid and Stripe Checkout.",
        "Admin portal with SHA-256 auth, full CRUD for routes, passenger lookup, and Cloudinary uploads with auto cleanup.",
      ],
      image: "/KE1.png",
      wireframe: "/KE2.png", // second image, revealed on hover
      href: "https://karakoram-express.vercel.app/",
    },
    {
      title: "DriveX",
      kind: "Car Rental Service",
      stack: ["Next.js", "Express.js", "MongoDB", "Node.js", "Tailwind CSS"],
      points: [
        "Full-stack car rental platform with a dynamic fleet catalog, a booking modal with real-time price estimation, and client-side validation with toast notifications.",
        "Admin dashboard with auto-refreshing KPI cards (cars, bookings, revenue, requests), full CRUD for fleet management with image uploads, and status tracking.",
      ],
      image: "/DX1.png",
      wireframe: "/DX2.png", // second image, revealed on hover
      href: "https://drive-x-git.vercel.app/",
    },
    {
      title: "SkillVerse",
      kind: "Freelancing Website",
      stack: ["Next.js", "Express.js", "Node.js", "Tailwind CSS", "Stripe", "Socket.IO"],
      points: [
        "Freelance marketplace connecting clients with skilled freelancers, solving the lack of secure payment handling and real-time communication in existing platforms through Stripe checkout and Socket.IO live messaging.",
        "AI-powered chatbot and a role-based admin dashboard that improve engagement and moderation, cut manual support overhead, and give real-time monitoring of orders, revenue and user activity.",
      ],
      image: "/SW1.png",
      wireframe: "/SW2.png", // second image, revealed on hover
      href: "https://skillverse-frontend-three.vercel.app/",
    },
    {
      title: "Kasana Watches",
      kind: "E-Commerce Marketplace",
      stack: ["Next.js", "Tailwind CSS", "Node.js", "Firebase"],
      points: [
        "Modern, full-stack e-commerce marketplace for showcasing and selling luxury timepieces.",
        "Built for high-end visual presentation, fast page loads and seamless user flows, with a responsive storefront from product discovery to checkout.",
      ],
      image: "/KW1.png",
      wireframe: "/KW2.png", // second image, revealed on hover
      href: "https://kasana-watches-git.vercel.app/",
    },
  ],
};

// `mark` is the monogram shown on each tile.
export const stack = {
  label: "[ 03 / STACK ]",
  heading: "the toolkit.",
  groups: [
    {
      title: "Languages",
      items: [
        { name: "JavaScript", mark: "JS" },
        { name: "Python", mark: "PY" },
        { name: "C++", mark: "C+" },
        { name: "Java", mark: "JV" },
        { name: "SQL", mark: "SQ" },
      ],
    },
    {
      title: "Technologies",
      items: [
        { name: "React.js", mark: "Re" },
        { name: "Next.js", mark: "Nx" },
        { name: "Node.js", mark: "No" },
        { name: "Express.js", mark: "Ex" },
        { name: "MongoDB", mark: "Mg" },
        { name: "PostgreSQL", mark: "Pg" },
        { name: "Supabase", mark: "Sb" },
        { name: "Tailwind CSS", mark: "Tw" },
        { name: "Stripe", mark: "St" },
        { name: "Git", mark: "Gt" },
        { name: "GitHub", mark: "Gh" },
        { name: "Docker", mark: "Dk" },
        { name: "AWS", mark: "Aw" },
        { name: "Linux", mark: "Lx" },
      ],
    },
    {
      title: "Concepts",
      items: [
        { name: "OOP", mark: "{}" },
        { name: "System Design", mark: "SD" },
        { name: "Operating Systems", mark: "OS" },
        { name: "Virtual Memory", mark: "VM" },
        { name: "Cache Memory", mark: "L1" },
        { name: "Encryption/Decryption", mark: "#!" },
        { name: "Artificial Intelligence", mark: "AI" },
        { name: "APIs", mark: "<>" },
      ],
    },
  ],
};

export const cta = {
  label: "[ 04 / CONTACT ]",
  headlineLines: ["HAVE AN IDEA?", "LET'S BUILD IT."],
  copy: "open to full-stack roles and freelance work.",
  primary: "EMAIL ME",
};
