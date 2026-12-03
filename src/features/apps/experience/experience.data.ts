export type ExperienceItem = {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  points?: string[];
  href?: string;
  linkLabel?: string;
};

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  href?: string;
};

/** Newest first. Source: resume (Dec 2026) and LinkedIn. */
export const EXPERIENCE: ExperienceItem[] = [
  {
    year: "2026",
    title: "WiFi Captive Portal — Pickle Nomads",
    subtitle: "Commissioned client project · General Santos City",
    description: "Built a WiFi captive portal for Pickle Nomads, a coffee shop and pickleball venue.",
    points: [
      "Configured the portal on MikroTik RouterOS with RouterOS scripting.",
      "Stored access codes in a small local database on a Raspberry Pi Zero 2 W.",
      "Wrote Python to sync that data to the cloud so the manager can see usage analytics.",
    ],
  },
  {
    year: "2026",
    title: "EndoBridge — Capstone Team Lead",
    subtitle: "Cebu Institute of Technology – University",
    description: "Led a five-person capstone team building a lab result and symptom tracker for polycystic ovary syndrome (PCOS).",
    points: [
      "Delivered rules that flag out-of-range values across ten lab markers and generate follow-up questions from those flags.",
      "Delivered PDF lab-result upload with text scanning and an OCR fallback.",
      "Built a server-side Gemini proxy with validation, rate limiting and unsafe-output rejection.",
      "Used MongoDB for storage, with Vitest and Playwright for testing.",
    ],
    href: "https://endobridge.vercel.app",
    linkLabel: "Visit EndoBridge",
  },
  {
    year: "2023",
    title: "BS Information Technology",
    subtitle: "Cebu Institute of Technology – University · Expected June 2027",
    description: "Coursework in programming, object-oriented design, databases and software engineering.",
  },
  {
    year: "2021",
    title: "Senior High School, STEM Strand",
    subtitle: "PAU Excellencia Global Academy Foundation · 2021 – 2023",
    description: "Graduated with High Honors.",
  },
];

/** Newest first. */
export const CERTIFICATIONS: Certification[] = [
  { name: "AWS Academy Graduate – Generative AI Foundations", issuer: "Amazon Web Services", date: "Nov 2026" },
  { name: "AWS Academy Graduate – Cloud Foundations", issuer: "Amazon Web Services", date: "Oct 2026" },
  { name: "Cybersecurity Fundamentals", issuer: "IBM SkillsBuild", date: "Oct 2026" },
  { name: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild", date: "Aug 2026", href: "https://www.credly.com/badges/699de744-8890-44b0-96ca-d9207a1e085b" },
  { name: "React, NodeJS, Express & MongoDB – The MERN Fullstack Guide", issuer: "Udemy", date: "Feb 2026", href: "https://www.udemy.com/certificate/UC-e49cd47b-b94e-4e6f-aea2-d6f417bcdbd4/" },
  { name: "Java Object-Oriented Programming Certification Exam", issuer: "CodeChum · CIT-U", date: "May 2025", href: "https://citu.codechum.com/certificates/9900" },
  { name: "Introduction to Programming Using HTML and CSS", issuer: "Sololearn", date: "Jan 2025", href: "https://www.sololearn.com/en/certificates/CC-BXBNQZTN" },
  { name: "Graphic Design Essentials", issuer: "Canva", date: "Sep 2024", href: "https://www.canva.com/designschool/certification-award/85623fac-4b71-4e6a-aad3-2d10d1c0ce9c" },
];
