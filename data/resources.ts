export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  body: { h?: string; p: string }[];
};

export const articles: Article[] = [
  {
    slug: "signs-your-office-network-is-costing-you-money",
    title: "5 signs your office network is costing you money",
    excerpt: "Slow pages, dropped Wi-Fi and unmanaged passwords quietly waste time every day.",
    date: "2026-11-01",
    readTime: "3 min read",
    body: [
      { p: "A poor office network rarely fails dramatically. It slows people down a little every day, and that adds up. Here are five signs it may be costing your business." },
      { h: "1. Staff wait for pages and files to load", p: "If people regularly wait on shared files, email or web tools, the connection or the equipment may need attention." },
      { h: "2. Wi-Fi drops in some rooms", p: "Dead spots usually come from router placement or equipment that no longer suits the building." },
      { h: "3. Nobody knows who manages the router and passwords", p: "Unmanaged networks are harder to fix and easier to misuse. Someone should be responsible, and passwords should change when staff leave." },
      { h: "4. Computers are slow because no one maintains them", p: "Updates, clean-ups and basic maintenance prevent many everyday problems." },
      { h: "5. A problem fixes itself, then returns", p: "Recurring faults usually have a cause that has not been found. Fixing the cause is cheaper than fixing the symptom repeatedly." },
      { p: "If two or more sound familiar, a network review is a sensible next step. Our Tech Health Check is a quick way to see where to start." },
    ],
  },
  {
    slug: "what-to-look-for-when-buying-a-cctv-system",
    title: "What to look for when buying a CCTV system",
    excerpt: "Good CCTV is a system, not just cameras. Five things to check before you buy.",
    date: "2026-11-08",
    readTime: "3 min read",
    body: [
      { p: "Buying cameras is the easy part. Making them useful is harder. Before you buy, consider these points." },
      { h: "Camera quality and night vision", p: "Choose resolution and night performance that suit the areas you are covering, such as entrances, parking or stockrooms." },
      { h: "Storage", p: "Decide how many days of footage you need and make sure the recorder has enough storage." },
      { h: "Remote viewing", p: "If you need to check the premises from a phone, confirm that remote access is included and set up securely." },
      { h: "Installation and cabling", p: "Many problems start with poor cabling, placement or configuration. Installation quality matters as much as the equipment." },
      { h: "Maintenance", p: "Cameras need cleaning, checks and occasional upgrades. Ask who looks after the system after installation." },
      { p: "A short site assessment before buying helps you avoid paying for cameras you do not need or missing areas you do." },
    ],
  },
  {
    slug: "why-your-business-needs-a-website-and-business-email",
    title: "Why your business needs a website and business email",
    excerpt: "Customers check you online before they call. A clear website and your own email help them trust you.",
    date: "2026-11-15",
    readTime: "3 min read",
    body: [
      { p: "Many customers look for a business online before they contact it. What they find shapes their first impression." },
      { h: "A website explains what you do", p: "A simple, fast, mobile-friendly site answers common questions and gives people an easy way to contact you." },
      { h: "Business email builds trust", p: "An address on your own domain looks more professional than a free email account and keeps your communication in one place." },
      { h: "Keep it simple at first", p: "You do not need a large website to start. A clear home page, your services, how to contact you and, later, examples of your work is a good beginning." },
      { h: "Look after it", p: "Domains and hosting need to be renewed, and websites need updates. Plan for maintenance as well as the initial build." },
      { p: "If you would like help choosing a domain, setting up business email or building a website, get in touch." },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
