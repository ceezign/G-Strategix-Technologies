export type IconKey = "laptop" | "code" | "shield" | "package" | "zap";

export type Division = {
  slug: string;
  code: string;
  name: string;
  status: "available" | "future";
  icon: IconKey;
  description: string;
  services: string[];
  cardCta: string;
  waMessage: string;
  badge?: string;
  hero: { eyebrow: string; headline: string; intro: string };
  sectionsTitle: string;
  sections: { title: string; text: string }[];
  benefitsTitle: string;
  benefits: { title: string; text: string }[];
  processTitle: string;
  process: { title: string; text: string }[];
  cta: { title: string; text: string; button: string };
  note?: string;
};

export const divisions: Division[] = [
  {
    slug: "g-it",
    code: "G-IT",
    name: "IT Support & Infrastructure",
    status: "available",
    icon: "laptop",
    description: "Reliable IT support, infrastructure and technology management to help businesses keep their systems running.",
    services: [
      "IT support and troubleshooting",
      "Computer maintenance and repairs",
      "IT infrastructure setup",
      "Networking and connectivity",
      "Network troubleshooting",
      "Printer installation and support",
      "Microsoft Windows support",
      "Microsoft 365 support",
      "Active Directory and user administration",
      "Business IT consultancy",
      "Preventive maintenance",
      "IT support arrangements for businesses",
    ],
    cardCta: "Explore G-IT",
    waMessage: "Hello G-Strategix, I need IT support and would like to discuss my requirements.",
    hero: {
      eyebrow: "G-IT | IT SUPPORT & INFRASTRUCTURE",
      headline: "Reliable IT. Better business operations.",
      intro: "When computers, networks and accounts work properly, your team can focus on the business. G-IT provides support, infrastructure and maintenance built around how your organisation actually works.",
    },
    sectionsTitle: "What G-IT covers",
    sections: [
      { title: "IT support", text: "Help when computers, printers, accounts or software stop working, with clear communication about what is wrong and what happens next." },
      { title: "Infrastructure", text: "Planning and setting up the computers, cabling, servers and user accounts a business depends on." },
      { title: "Networking", text: "Wired and wireless networks, connectivity setup and troubleshooting so your team stays connected." },
      { title: "Microsoft solutions", text: "Support for Windows and Microsoft 365, plus Active Directory and user administration for growing teams." },
      { title: "Computer maintenance", text: "Repairs, upgrades and preventive maintenance to keep devices dependable." },
      { title: "Business IT support", text: "Support arrangements for organisations that want a dependable point of contact for IT." },
    ],
    benefitsTitle: "Our approach",
    benefits: [
      { title: "Understand first", text: "We look at how your business works before recommending changes." },
      { title: "Practical fixes", text: "Recommendations that match your needs and budget, not the biggest option." },
      { title: "Prevent repeat problems", text: "Maintenance and documentation that reduce the same issues coming back." },
    ],
    processTitle: "How a G-IT engagement works",
    process: [
      { title: "Assess", text: "We learn about your setup, people and the problem." },
      { title: "Recommend", text: "We explain the practical options and agree the scope." },
      { title: "Implement", text: "We fix, set up or configure the agreed solution." },
      { title: "Support", text: "We provide ongoing support where agreed." },
    ],
    cta: { title: "Need IT support?", text: "Let's discuss your requirements.", button: "Discuss IT support" },
  },
  {
    slug: "g-digital",
    code: "G-Digital",
    name: "Digital & Software Solutions",
    status: "available",
    icon: "code",
    description: "Digital products and software solutions designed to improve business processes, customer experiences and productivity.",
    services: [
      "Website design and development",
      "Business websites",
      "Web applications",
      "Custom software development",
      "Business automation",
      "Database development",
      "API development and integration",
      "Digital process improvement",
      "Website maintenance",
      "Domain and hosting assistance",
      "Business email setup assistance",
      "Software support",
    ],
    cardCta: "Explore G-Digital",
    waMessage: "Hello G-Strategix, I am interested in your digital and software development services. I would like to discuss a project.",
    hero: {
      eyebrow: "G-DIGITAL | DIGITAL & SOFTWARE SOLUTIONS",
      headline: "Digital solutions built around your business.",
      intro: "From a clear business website to a custom application, G-Digital designs and develops digital tools that fit the way your organisation works.",
    },
    sectionsTitle: "What G-Digital builds",
    sections: [
      { title: "Website development", text: "Fast, clear, mobile-friendly websites that explain what you do and make it easy to get in touch." },
      { title: "Web applications", text: "Browser-based tools for managing customers, orders, records or internal processes." },
      { title: "Custom software", text: "Software designed around a specific business requirement instead of forcing a process into a generic tool." },
      { title: "Business automation", text: "Reduce repetitive manual work by connecting forms, data and routine tasks." },
      { title: "API integration", text: "Connect your systems and services so information moves where it should." },
      { title: "Database solutions", text: "Structured, secure data storage designed for how you will use the information." },
      { title: "Maintenance and support", text: "Updates, fixes and improvements after launch, including domain, hosting and business email assistance." },
    ],
    benefitsTitle: "Why build with G-Digital",
    benefits: [
      { title: "Built around the requirement", text: "We start with the problem you need solved." },
      { title: "Modern, maintainable code", text: "Clean structure so the work can grow and be supported." },
      { title: "Clear communication", text: "You understand what is being built, why, and what comes next." },
    ],
    processTitle: "Development process",
    process: [
      { title: "Understand", text: "We understand the requirement and who will use it." },
      { title: "Plan", text: "We plan the solution, scope and priorities." },
      { title: "Design and develop", text: "We design the experience and build it." },
      { title: "Test", text: "We test it with realistic use before release." },
      { title: "Deploy", text: "We launch it and make sure it works in the real environment." },
      { title: "Maintain", text: "We support and improve it where agreed." },
    ],
    cta: { title: "Have a digital project in mind?", text: "Let's build it.", button: "Discuss a digital project" },
  },
  {
    slug: "g-secure",
    code: "G-Secure",
    name: "Security Solutions",
    status: "available",
    icon: "shield",
    description: "Technology-driven security solutions designed to help businesses and individuals protect their properties, assets and operations.",
    services: [
      "CCTV systems",
      "IP camera systems",
      "Security camera installation",
      "Remote camera monitoring setup",
      "Access control",
      "Biometric systems",
      "Security system maintenance",
      "Security system upgrades",
      "Site assessment and recommendations",
    ],
    cardCta: "Explore G-Secure",
    waMessage: "Hello G-Strategix, I would like to discuss CCTV or access control for my premises.",
    hero: {
      eyebrow: "G-SECURE | SECURITY SOLUTIONS",
      headline: "Security technology you can rely on.",
      intro: "Cameras, access control and biometric systems work best when they are planned for the premises and installed properly. G-Secure helps you choose, set up and maintain them.",
    },
    sectionsTitle: "Security solutions",
    sections: [
      { title: "CCTV", text: "Camera systems planned around the areas you need to see and how long you need to keep recordings." },
      { title: "IP cameras", text: "Network cameras suited to businesses that want flexible viewing and expansion." },
      { title: "Remote access", text: "Setup that lets authorised people view cameras from a phone or computer." },
      { title: "Access control", text: "Control and record who can enter doors and sensitive areas." },
      { title: "Biometric systems", text: "Fingerprint and similar systems for entry and attendance needs." },
      { title: "Installation and maintenance", text: "Proper installation, cabling and routine maintenance, plus upgrades as your needs change." },
      { title: "Security consultation", text: "A site assessment with practical recommendations before you spend on equipment." },
    ],
    benefitsTitle: "What to expect",
    benefits: [
      { title: "Needs first", text: "We recommend what fits the premises, not just more cameras." },
      { title: "Installed properly", text: "Good cabling, placement and configuration matter as much as the equipment." },
      { title: "Maintained", text: "Systems checked and upgraded so they keep working." },
    ],
    processTitle: "How a security project works",
    process: [
      { title: "Site assessment", text: "We review the premises, risks and requirements." },
      { title: "Recommendation", text: "We propose a practical system and scope." },
      { title: "Installation", text: "The system is installed and configured." },
      { title: "Handover and maintenance", text: "We test, explain the system and support it where agreed." },
    ],
    cta: { title: "Let's discuss your security requirements.", text: "Tell us about your premises and what you want to protect.", button: "Discuss security" },
    note: "Where specialised installation or equipment is required, projects may be delivered together with qualified specialist installation partners, coordinated by G-Strategix.",
  },
  {
    slug: "g-supply",
    code: "G-Supply",
    name: "Technology Products & Equipment",
    status: "available",
    icon: "package",
    description: "Technology products and equipment for businesses, offices, organisations and individuals.",
    services: [
      "Laptops",
      "Desktop computers",
      "Computer accessories",
      "Printers",
      "Networking equipment",
      "Routers",
      "Switches",
      "Storage devices",
      "IT equipment",
      "Office technology",
      "Technology procurement assistance",
      "Hardware sourcing",
    ],
    badge: "AVAILABLE ON ENQUIRY",
    cardCta: "Explore G-Supply",
    waMessage: "Hello G-Strategix, I am looking for technology equipment and would like to request a quote.",
    hero: {
      eyebrow: "G-SUPPLY | TECHNOLOGY PRODUCTS & EQUIPMENT",
      headline: "The technology your business needs.",
      intro: "G-Supply is available on enquiry. Tell us what you need and we source suitable equipment and send you a written quotation, so you are not left guessing between models and suppliers.",
    },
    sectionsTitle: "What we can source",
    sections: [
      { title: "Computers and laptops", text: "Laptops and desktops matched to the work they need to do." },
      { title: "Printers", text: "Printers and related supplies suitable for your office." },
      { title: "Accessories", text: "Keyboards, mice, monitors, cables and other computer accessories." },
      { title: "Networking equipment", text: "Routers, switches and related equipment for reliable connectivity." },
      { title: "Office technology", text: "Storage devices and other IT equipment for offices and organisations." },
      { title: "Hardware sourcing", text: "We search for the item you describe and report back with options." },
      { title: "Procurement assistance", text: "Help organisations specify, compare and buy technology for teams." },
    ],
    benefitsTitle: "How we help",
    benefits: [
      { title: "Right fit", text: "We ask what the equipment is for before suggesting anything." },
      { title: "No guesswork", text: "We help you compare practical options." },
      { title: "Connected to support", text: "Equipment can be set up and supported through G-IT where needed." },
    ],
    processTitle: "How supply requests work",
    process: [
      { title: "Requirements", text: "You tell us what you need and your budget." },
      { title: "Sourcing", text: "We source suitable options." },
      { title: "Quote", text: "You receive a clear written quotation." },
      { title: "Delivery", text: "We supply the agreed equipment and can arrange setup." },
    ],
    cta: { title: "Looking for technology equipment?", text: "Request a quote.", button: "Request a quote" },
    note: "Available on enquiry: we do not publish a product catalogue or prices. Every request is sourced and quoted individually.",
  },
  {
    slug: "g-power",
    code: "G-Power",
    name: "Power Solutions",
    status: "available",
    icon: "zap",
    description: "Alternative power and backup solutions for homes and businesses, handled on enquiry and delivered with qualified specialist partners.",
    services: ["Solar power systems", "Inverters", "Backup power", "Battery systems", "Power assessments", "Energy solutions for homes and businesses"],
    badge: "AVAILABLE ON ENQUIRY",
    cardCta: "Explore G-Power",
    waMessage: "Hello G-Strategix, I would like to enquire about solar, inverter or backup power for my home or business.",
    hero: {
      eyebrow: "G-POWER | POWER SOLUTIONS",
      headline: "Power solutions, on enquiry.",
      intro: "Tell us what you need to keep running. We assess the requirement, bring in qualified specialist partners and send you a written quotation before any work starts.",
    },
    sectionsTitle: "What we can help with",
    sections: [
      { title: "Solar power systems", text: "Enquiries for solar systems for homes and businesses, assessed and quoted individually." },
      { title: "Inverters and backup power", text: "Backup power to keep important equipment running when the supply fails." },
      { title: "Battery systems", text: "Storage options that support inverter and solar setups." },
      { title: "Power assessments", text: "Working out what needs to run, and what size of system makes sense." },
    ],
    benefitsTitle: "How power enquiries are handled",
    benefits: [
      { title: "Qualified specialists", text: "Power work needs properly qualified people and the right standards, so installations are delivered with specialist partners." },
      { title: "Needs first", text: "We start with what you need to power, not with equipment." },
      { title: "Written quotation", text: "You see the scope and price in writing before work begins." },
    ],
    processTitle: "How a power enquiry works",
    process: [
      { title: "Tell us what you need", text: "What you want to run, and for how long." },
      { title: "Assessment", text: "We review the requirement and the site." },
      { title: "Specialist partners", text: "We bring in qualified partners for the work." },
      { title: "Quotation", text: "You receive a clear written quotation." },
    ],
    cta: { title: "Interested in solar or backup power?", text: "Make an enquiry and we will come back to you.", button: "Make an enquiry" },
    note: "Available on enquiry: power installations are delivered with qualified specialist partners and quoted individually.",
  },
];

export const getDivision = (slug: string) => divisions.find((d) => d.slug === slug);

export const needs = [
  { label: "I need IT support.", service: "G-IT", message: "I need IT support." },
  { label: "I need a website.", service: "G-Digital", message: "I need a website." },
  { label: "I need custom software.", service: "G-Digital", message: "I need custom software." },
  { label: "I need networking.", service: "G-IT", message: "I need networking." },
  { label: "I need CCTV.", service: "G-Secure", message: "I need CCTV." },
  { label: "I need access control.", service: "G-Secure", message: "I need access control." },
  { label: "I need computers or technology equipment.", service: "G-Supply", message: "I need computers or technology equipment." },
  { label: "I need business automation.", service: "G-Digital", message: "I need business automation." },
  { label: "I need solar or backup power.", service: "G-Power", message: "I need solar or backup power." },
  { label: "I need technology consultancy.", service: "G-IT", message: "I need technology consultancy." },
  { label: "I have a different technology requirement.", service: "General enquiry", message: "I have a different technology requirement." },
];

export const packages = [
  { name: "Starter Office", text: "IT support arrangement, antivirus, Microsoft 365 setup and basic CCTV." },
  { name: "Business Shield", text: "CCTV, access control, network setup and maintenance." },
  { name: "Digital Presence", text: "Website, hosting, business email and Google Business Profile." },
  { name: "Monthly Care", text: "Ongoing IT support under an agreed arrangement." },
];
