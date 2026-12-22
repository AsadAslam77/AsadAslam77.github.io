import { site } from "./site";

export const resume = {
  title: { before: "My ", accent: "rés", after: "umé" },
  card: {
    name: "Muhammad Asad Aslam",
    headline: "Full-Stack Developer building modern web, eCommerce, and mobile experiences",
    download: { label: "Download CV", href: site.cvUrl },
    view: { label: "View online", href: "/experience/" },
    meta: ["PDF", "Software Development", "Pakistan"],
  },
  rows: [
    {
      label: "Now",
      live: true,
      title: "Full Stack Developer, EastWhiz",
      badge: "2025 – present",
      text: "Building modern web applications and contributing to client projects.",
    },
    {
      label: "Before",
      title: "Developer Intern, EastWhiz",
      badge: "2024",
      text: "Worked on web projects and learned modern development workflows.",
    },
    {
      label: "Education",
      title: "BS Computer Science",
      text: "University of Sahiwal",
    },
  ],
  toolsLabel: "Tools",
  tools: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "Firebase",
    "Git",
    "Figma",
    "VS Code",
  ],
} as const;