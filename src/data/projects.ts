export type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  url: string;
  image?: string;
  tone: "teal" | "green" | "neutral";
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Image Format Forge",
    category: "Web Application / SaaS",
    description:
      "A browser-first image conversion platform supporting multiple formats, batch processing, resizing and compression. Built with a focus on performance, privacy and local file processing.",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    url: "https://imageformatforge.com",
    tone: "teal",
  },
  {
    number: "02",
    name: "Terraria Guide",
    category: "Game Reference Platform",
    description:
      "An interactive Terraria reference platform that makes exploring items, crafting recipes and game information easier through a structured and searchable interface.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Cloudflare Workers"],
    url: "https://terrariaguide.com",
    tone: "green",
  },
  {
    number: "03",
    name: "CloserKit",
    category: "Marketing Application",
    description:
      "A marketing-focused application combining a React frontend with a Node.js backend and AI-powered functionality to support more efficient marketing workflows.",
    stack: ["React", "Node.js", "Express", "MongoDB", "OpenAI API"],
    url: "https://closerkit.netlify.app",
    tone: "neutral",
  },
  {
    number: "04",
    name: "RareAutoWorld",
    category: "Headless WordPress",
    description:
      "An automotive content platform using WordPress as a headless CMS and Next.js as the frontend, connected through the WordPress REST API.",
    stack: ["Next.js", "WordPress", "REST API", "TypeScript"],
    url: "https://rareautoworld.com",
    tone: "teal",
  },
  {
    number: "05",
    name: "The Network",
    category: "Restaurant Website",
    description:
      "A custom WordPress restaurant website featuring a bespoke theme, frontend interactions and a custom reservation system integrated through the WordPress REST API.",
    stack: ["WordPress", "PHP", "JavaScript", "REST API", "CSS"],
    url: "https://thenetworkest.com",
    tone: "green",
  },
  {
    number: "06",
    name: "The Manor Marquee",
    category: "Events & Hospitality",
    description:
      "A website for a wedding and events destination, designed to present its venue, services and facilities through a polished and accessible digital experience.",
    stack: ["WordPress", "PHP", "JavaScript", "CSS"],
    url: "https://themanormarquee.com",
    tone: "neutral",
  },
];
