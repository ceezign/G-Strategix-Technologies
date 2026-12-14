export type DivisionSlug = "g-it" | "g-digital" | "g-secure" | "g-supply" | "g-power";

export type Project = {
  slug: string;
  title: string;
  /** A project can appear under more than one division. */
  divisions: DivisionSlug[];
  /** "project" = a built, demonstrable piece of work. "typical" = a description of the kind of work we do (no client details). */
  type: "project" | "typical";
  summary: string;
  role?: string;
  problem: string;
  solution: string;
  technologies?: string[];
  features: string[];
  /**
   * SCREENSHOTS: leave empty to show the icon placeholder.
   * To use a screenshot: put the image in /public/images/projects/ and set, for example:
   *   screenshots: [{ src: "/images/projects/b2b-sales-platform.png", alt: "B2B Sales Platform home page" }]
   * The first screenshot is shown on the card.
   */
  screenshots?: { src: string; alt: string }[];
  /** Live demo link (projects only). Leave undefined to hide the button. */
  link?: string;
  /** Show on the home page (maximum 3 are used). */
  featured?: boolean;
};

export const divisionIntros: Record<DivisionSlug, { title: string; intro: string }> = {
  "g-digital": {
    title: "G-Digital: software and web projects",
    intro: "Web applications, business tools and automation built by G-Strategix. Each one has a live demo you can open.",
  },
  "g-it": {
    title: "G-IT: support and maintenance",
    intro: "The kind of IT support and maintenance work we handle for organisations and individuals.",
  },
  "g-secure": {
    title: "G-Secure: CCTV, access control and security software",
    intro: "Security work delivered with authorised installation partners, plus security-focused software.",
  },
  "g-supply": {
    title: "G-Supply: equipment and repairs",
    intro: "Laptops, accessories and repairs supplied to individuals. Available on enquiry.",
  },
  "g-power": {
    title: "G-Power: power enquiries",
    intro: "Solar, inverter and backup power requests are handled on enquiry, with qualified specialist partners.",
  },
};

const BUILT = "Developed by G-Strategix";

export const projects: Project[] = [
  /* ---------------- G-DIGITAL (projects) ---------------- */
  {
    slug: "b2b-sales-platform",
    title: "B2B Sales Platform",
    divisions: ["g-digital"],
    type: "project",
    summary: "A professional business-to-business sales channel for product browsing and quote requests.",
    role: BUILT,
    problem: "Businesses selling to other businesses need a clear way for buyers to browse products and ask for quotes, without long email chains.",
    solution: "A web platform where buyers browse the product range and submit quote requests.",
    technologies: ["Django", "Python", "HTML/CSS"],
    features: ["Product browsing", "Quote requests", "Web-based and responsive"],
    link: "https://b2b-sales-platform.onrender.com/",
    featured: true,
  },
  {
    slug: "visitor-registration-system",
    title: "Visitor Registration System",
    divisions: ["g-digital"],
    type: "project",
    summary: "A mobile-friendly visitor registration system built for office front-desk use.",
    role: BUILT,
    problem: "Paper visitor logs are slow to fill in and hard to search later.",
    solution: "A simple web application for registering visitors at the front desk, with records stored in a database.",
    technologies: ["Python", "Flask", "SQLite"],
    features: ["Front-desk visitor registration", "Mobile-friendly screens", "Records stored in a database"],
    // The live demo address contains the name of a client organisation, so it is left off until you have permission.
  },
  {
    slug: "jiggymart-marketplace",
    title: "JiggyMart Marketplace",
    divisions: ["g-digital"],
    type: "project",
    summary: "A full-stack marketplace supporting listings and transactions between users.",
    role: BUILT,
    problem: "Sellers and buyers need one place to list items and complete transactions.",
    solution: "A Laravel marketplace where users create listings and transact with each other.",
    technologies: ["PHP", "Laravel", "Supabase"],
    features: ["User listings", "Transactions between users", "Database-backed"],
    link: "https://jiggymart.onrender.com/",
    featured: true,
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    divisions: ["g-digital"],
    type: "project",
    summary: "A web app for logging and categorising expenses, viewing summaries and downloading reports.",
    role: BUILT,
    problem: "Spending recorded in notebooks or scattered files is hard to summarise.",
    solution: "A simple tracker that records expenses by category, summarises them and exports reports.",
    technologies: ["Node.js", "Express"],
    features: ["Log expenses", "Categories", "Summaries", "Downloadable reports"],
    link: "https://expense-tracker-vvsr.onrender.com/",
  },
  {
    slug: "fittrack-app",
    title: "FitTrack",
    divisions: ["g-digital"],
    type: "project",
    summary: "A fitness tracker for logging workouts, setting goals and visualising training trends over time.",
    role: BUILT,
    problem: "Keeping workouts and progress in one place makes it easier to stay consistent.",
    solution: "A full-stack MERN application with workout logging, goal setting and progress charts.",
    technologies: ["MongoDB", "Express", "React", "Node.js"],
    features: ["Workout logging", "Goal setting", "Training trend charts"],
    link: "https://fit-track-app-vert.vercel.app",
  },
  {
    slug: "recipe-genie",
    title: "Recipe Genie",
    divisions: ["g-digital"],
    type: "project",
    summary: "An AI recipe generator: enter ingredients, cuisine and dietary preferences, and get recipe ideas.",
    role: BUILT,
    problem: "Deciding what to cook from the ingredients you already have takes time.",
    solution: "An AI-powered web app that generates recipes from the ingredients and preferences you enter.",
    technologies: ["React", "Python", "LangChain", "Streamlit"],
    features: ["Ingredient input", "Cuisine and dietary preferences", "AI-generated recipes"],
    link: "https://recipe-genie-llm.streamlit.app/",
    featured: true,
  },

  /* ---------------- G-SECURE ---------------- */
  {
    slug: "webcam-presence-detector",
    title: "Webcam Presence Detector",
    divisions: ["g-secure", "g-digital"],
    type: "project",
    summary: "A desktop application that uses a webcam to detect people in a designated area and sends email notifications.",
    role: BUILT,
    problem: "Knowing when someone enters an area usually needs someone watching a screen.",
    solution: "A Python application that watches a webcam feed, detects presence, records events and sends an email alert.",
    technologies: ["Python", "OpenCV", "SQLite", "SMTP email"],
    features: ["Presence detection from a webcam", "Email notifications", "Events stored in a database"],
  },
  {
    slug: "home-cctv-installation",
    title: "Home CCTV installation",
    divisions: ["g-secure"],
    type: "typical",
    summary: "Camera systems for homes and small premises, using Hikvision equipment and installed with authorised installation partners.",
    problem: "A home or small premises needs cameras that actually cover the right areas and can be watched from a phone.",
    solution: "We assess the site, recommend camera positions and equipment, and arrange installation with authorised installation partners. We help set up remote viewing and walk you through using it.",
    features: ["Site check and camera placement advice", "Hikvision equipment", "Installation with authorised partners", "Remote viewing setup", "Handover and walkthrough"],
  },
  {
    slug: "access-control-individuals",
    title: "Access control for homes and small premises",
    divisions: ["g-secure"],
    type: "typical",
    summary: "Controlled entry for doors and gates, set up with authorised installation partners.",
    problem: "Keys are easy to copy and hard to track, and you want to control who gets in.",
    solution: "We recommend a suitable access control setup for the premises and assist with its installation together with authorised installation partners.",
    features: ["Entry control for doors and gates", "Installation with authorised partners", "Setup and handover support"],
  },

  /* ---------------- G-IT (typical work) ---------------- */
  {
    slug: "it-troubleshooting",
    title: "Hardware and software troubleshooting",
    divisions: ["g-it"],
    type: "typical",
    summary: "Finding and fixing computer, printer and software problems that stop people working.",
    problem: "A computer, printer or application stops working and work stalls.",
    solution: "We diagnose the cause, fix it or explain what needs replacing, and check that it works before we leave it.",
    features: ["Diagnosis of the real cause", "Repair or clear replacement advice", "Check after the fix"],
  },
  {
    slug: "network-connectivity-issues",
    title: "Network and connectivity issues",
    divisions: ["g-it"],
    type: "typical",
    summary: "Slow, dropping or missing connections in an office or home.",
    problem: "Wi-Fi drops in some rooms, internet is slow, or devices cannot reach each other or the printer.",
    solution: "We check the router, cabling and settings, find the cause and fix or recommend equipment changes.",
    features: ["Router and cabling checks", "Wi-Fi coverage problems", "Printer and device connectivity"],
  },
  {
    slug: "user-access-email-support",
    title: "User access and email support",
    divisions: ["g-it"],
    type: "typical",
    summary: "Accounts, passwords and email for the people who need them.",
    problem: "New staff need accounts, someone is locked out, or email will not set up on a device.",
    solution: "We create and manage user accounts, reset access and set up email, including Microsoft 365 and Active Directory environments.",
    features: ["User accounts and access", "Password and lock-out help", "Email setup", "Microsoft 365 and Active Directory support"],
  },
  {
    slug: "equipment-setup",
    title: "Computer and equipment setup",
    divisions: ["g-it"],
    type: "typical",
    summary: "Getting new computers and office equipment installed and ready to use.",
    problem: "New equipment arrives and needs to be installed, configured and connected properly.",
    solution: "We install and configure computers and office IT equipment so they are ready for the user.",
    features: ["Installing and configuring computers", "Connecting printers and peripherals", "Ready-to-use handover"],
  },
  {
    slug: "preventive-maintenance",
    title: "Preventive maintenance",
    divisions: ["g-it"],
    type: "typical",
    summary: "Regular checks that reduce breakdowns.",
    problem: "Small issues grow into breakdowns when nobody looks after the equipment.",
    solution: "We carry out routine checks, updates and clean-ups to keep systems dependable.",
    features: ["Updates and clean-ups", "Equipment checks", "Notes on what needs attention"],
  },
  {
    slug: "individual-it-help",
    title: "IT help for individuals",
    divisions: ["g-it"],
    type: "typical",
    summary: "Practical help with personal computers and everyday technology problems.",
    problem: "Your own laptop or computer misbehaves and you need it sorted without the jargon.",
    solution: "We look at the problem, explain it plainly and fix what can be fixed.",
    features: ["Personal laptop and computer problems", "Plain-language explanations", "Clear advice on what is worth repairing"],
  },

  /* ---------------- G-SUPPLY ---------------- */
  {
    slug: "laptop-supply",
    title: "Laptop supply",
    divisions: ["g-supply"],
    type: "typical",
    summary: "Laptops supplied to individuals, matched to how they will be used.",
    problem: "Choosing between models and suppliers is confusing, and the wrong laptop is an expensive mistake.",
    solution: "We ask what the laptop is for, source suitable options and give you a clear written quotation.",
    features: ["Needs-based recommendation", "Sourcing suitable options", "Written quotation"],
  },
  {
    slug: "accessories-supply",
    title: "Laptop accessories",
    divisions: ["g-supply"],
    type: "typical",
    summary: "Accessories for laptops and computers, sourced on request.",
    problem: "You need a specific accessory and do not know where to find the right one.",
    solution: "Tell us what you need and we source it and quote you.",
    features: ["Sourced on request", "Quoted individually"],
  },
  {
    slug: "laptop-repairs",
    title: "Laptop repairs",
    divisions: ["g-supply"],
    type: "typical",
    summary: "Diagnosing and repairing laptops for individuals.",
    problem: "A laptop is slow, will not start, or has a damaged part.",
    solution: "We diagnose the fault, explain the options and repair what is worth repairing.",
    features: ["Fault diagnosis", "Clear repair options", "Repairs where worthwhile"],
  },

  /* ---------------- G-POWER (on enquiry) ---------------- */
  {
    slug: "solar-inverter-enquiries",
    title: "Solar and inverter enquiries",
    divisions: ["g-power"],
    type: "typical",
    summary: "Requests for solar and inverter systems are handled on enquiry.",
    problem: "You want reliable power at home or at work but do not know what size or type of system makes sense.",
    solution: "We understand what you need to power, bring in qualified specialist partners to assess and install, and send you a written quotation first.",
    features: ["Needs assessment", "Delivered with qualified specialist partners", "Written quotation before any work"],
  },
  {
    slug: "backup-power-enquiries",
    title: "Backup power enquiries",
    divisions: ["g-power"],
    type: "typical",
    summary: "Backup power for keeping essential equipment running.",
    problem: "Power cuts stop work, or switch off equipment that must stay on.",
    solution: "We work out what must keep running, then arrange suitable options with qualified specialist partners.",
    features: ["Identify essential equipment", "Options through qualified partners", "Written quotation"],
  },
];

export const projectsFor = (d: DivisionSlug) => projects.filter((p) => p.divisions.includes(d));
export const featuredProjects = () => projects.filter((p) => p.featured).slice(0, 3);
