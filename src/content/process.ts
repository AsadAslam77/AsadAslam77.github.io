import type { ProcessStep } from "@/types/service";

export const processIntro = {
  eyebrow: "Process",
  title: "How I work",
  text: "A simple, clear process, so you always know what happens next.",
} as const;

export const processSteps: ProcessStep[] = [
  {
    title: "Talk",
    text: "You tell me what you need, who it is for and when you need it. I ask questions until the scope is clear.",
    gets: "A clear brief",
  },
  {
    title: "Quote",
    text: "I send a plan with the scope, timeline and price. We start once you approve it.",
    gets: "Scope, timeline and price",
  },
  {
    title: "Build",
    text: "I build in stages and show you progress along the way, so there are no surprises at the end.",
    gets: "Regular progress updates",
  },
  {
    title: "Launch and support",
    text: "I put your project live, walk you through it, and stay available for fixes and improvements after launch.",
    gets: "A live product and a handover",
  },
];