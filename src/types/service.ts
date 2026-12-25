export type Service = {
  slug: string;
  title: string;
  group: string;
  description: string;
  delivers: string;
  gets: string[];
  stack: string[];
  cta: { label: string; href: string };
  image?: string; // screenshot shown in the showcase and on /services/<slug>/, e.g. "/images/services/web-development.webp"
  imageAlt: string;
};

export type ProcessStep = {
  title: string;
  text: string;
  gets: string;
};