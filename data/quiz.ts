export type Category = "Security" | "Network" | "Data" | "Devices" | "Online" | "Support";

export const quizQuestions: { category: Category; text: string }[] = [
  { category: "Security", text: "Do your CCTV cameras record all the time, with footage you can review and view remotely?" },
  { category: "Security", text: "Do you control and log who can enter sensitive areas (access control, visitor log)?" },
  { category: "Network", text: "Is your office Wi-Fi fast and reliable in every room you work in?" },
  { category: "Network", text: "Are your router and network passwords managed by someone responsible and changed when staff leave?" },
  { category: "Data", text: "Do you back up important business data at least weekly, and have you tested restoring it?" },
  { category: "Devices", text: "Are all your computers licensed, updated and protected by antivirus?" },
  { category: "Online", text: "Does your business have a mobile-friendly website and email on your own domain?" },
  { category: "Support", text: "Do you have a named person or company you can call when IT fails, with a quick response?" },
];

export const answerOptions = [
  { label: "Yes", value: 2 },
  { label: "Partly", value: 1 },
  { label: "No", value: 0 },
] as const;

export const categoryTips: Record<Category, { division: string; tip: string }> = {
  Security: { division: "G-Secure", tip: "Review how your cameras record and who can access sensitive areas. A site assessment can show gaps." },
  Network: { division: "G-IT", tip: "Check coverage, router settings and who manages passwords. Unmanaged networks often cause slow and unreliable work." },
  Data: { division: "G-IT", tip: "Set up a regular backup and test restoring a file. A backup you have never tested may not work when needed." },
  Devices: { division: "G-IT", tip: "Keep computers updated, protected and properly licensed. Genuine software reduces risk." },
  Online: { division: "G-Digital", tip: "A simple mobile-friendly website and email on your own domain helps customers find and trust you." },
  Support: { division: "G-IT", tip: "Agree who customers and staff call when something breaks, so problems do not wait." },
};
