import { siteConfig } from "@/config/site";
import { getWorkProjectContent } from "@/data/work";

import type { LocalizedWorkProject } from "@/types/work";

/* =========================================================
   TRACKS
   One set of copy per role page: /design and /frontend
========================================================= */

export type TrackId = "design" | "frontend";

/* Role-specific copy laid over the shared project in data/work.ts */
type TrackProject = Pick<
  LocalizedWorkProject,
  "slug" | "subtitle" | "summary" | "category" | "highlights" | "cover"
> & {
  /* /frontend: a real excerpt from the project's source, shown on demand */
  snippet?: { file: string; code: string };
  /* /design: one line on the result, shown only when filled in with a real outcome */
  outcome?: string;
};

export type TrackWorkProject = LocalizedWorkProject &
  Pick<TrackProject, "snippet" | "outcome">;

export type MoreWorkProject = {
  number: string;
  title: string;
  type: string;
  image: string;
  href: string;
  tone: "green" | "indigo" | "mango";
};

type TrackAction = {
  label: string;
  href: string;
};

export type Track = {
  metadata: { title: string; description: string };

  hero: {
    eyebrow: string;
    headline: readonly string[];
    description: string;
    focus: string;
    background: string;
    actions: readonly TrackAction[];
    /* /design: the steps shown under the headline */
    process?: readonly string[];
    /* /frontend: the fields typed into the editor panel */
    code?: readonly { key: string; value: string | readonly string[] }[];
    /* /frontend: expressions the editor's Run button evaluates, in order */
    codeRuns?: readonly { input: string; output: string }[];
  };

  projects: readonly TrackProject[];

  moreWork: readonly MoreWorkProject[];

  about: {
    text: string;
    strengths: readonly { number: string; title: string; body: string }[];
  };

  contact: {
    title: readonly string[];
    note: string;
    /* When you can start, e.g. "Available from February 2027". Hidden when empty */
    availability?: string;
  };
};

/* =========================================================
   DESIGN
========================================================= */

const design: Track = {
  metadata: {
    title: "Kanes Kaewchui: UX/UI Designer",
    description:
      "UX/UI designer in Bangkok working on back-office systems, dashboards, and corporate websites, with a front-end development background.",
  },

  hero: {
    eyebrow: "UX/UI DESIGNER",
    headline: ["I make complex", "systems easier", "to work with."],
    description:
      "I design web applications for people who handle a lot of information, from camera networks to risk data. I also write front-end code, so my designs cover interface states, responsive behavior, and what developers need to build them.",
    focus: "Information Architecture · User Flows · Interface Design",
    background: "React · Next.js · Tailwind CSS",
    actions: [
      { label: "View case studies", href: "#work" },
      { label: "Download CV", href: siteConfig.resumes.design },
    ],
    process: ["Research", "Information architecture", "User flow", "Interface", "Handoff"],
  },

  projects: [
    {
      slug: "solarpole-plus",
      cover: "/images/work/solarpole-plus/case-cover.jpg",
      category: "Product Design",
      subtitle: "Back office for CCTV on solar-powered safety poles",
      summary:
        "Operators look after many cameras across many poles. I organized the platform around camera status, so they see what is online or offline first, then open one camera for its details, storage, and recorded video.",
      highlights: ["Information Architecture", "User Flow", "Back-office UI"],
    },
    {
      slug: "anti-human-trafficking-risk-platform",
      cover: "/images/work/anti-human/dashboard-cover.webp",
      category: "Product Design",
      subtitle: "Risk monitoring and investigation support",
      summary:
        "Risk data was spread across many records and locations. I designed a dashboard that shows priority areas first, then leads from province to district to investigation record.",
      highlights: ["Dashboard", "Risk Map", "Data-heavy UI"],
    },
    {
      slug: "kachen-corporate-website",
      cover: "/images/work/kachen/case-cover.png",
      category: "Website Design",
      subtitle: "Enterprise software and AI company",
      summary:
        "Kachen offers several software and AI products of different complexity. I reorganized the site into seven clear sections and gave its pages shared layout patterns. I also built it in Next.js.",
      highlights: ["Content Structure", "Visual System", "Responsive Design"],
    },
  ],

  moreWork: [
    {
      number: "01",
      title: "Farm Mae Jard",
      type: "Responsive website, designed and prototyped in Figma",
      image: "/images/work/more/FARMMAEJARD.svg",
      href: "https://www.figma.com/proto/lMXPjSmSPGafZ7c9dxaGSQ/Mae-Jard-Farm?node-id=7-58&p=f&t=ZZDOyn1uKh8lRXkL-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=7%3A58&show-proto-sidebar=1",
      tone: "mango",
    },
    {
      number: "02",
      title: "Hardware House LINE CRM",
      type: "Customer management and campaign workflows on LINE",
      image: "/images/work/more/hardwarehouse.svg",
      href: "https://page.line.me/xdx1131v?openQrModal=true",
      tone: "green",
    },
    {
      number: "03",
      title: "ACDelco LINE CRM",
      type: "CRM workflow design on LINE",
      image: "/images/work/more/ACDelco.svg",
      href: "https://page.line.me/964qjojv?openQrModal=true",
      tone: "green",
    },
  ],

  about: {
    text: "I started as a graphic designer, working on layout, typography, and product visuals. Then I became a full-stack developer and learned why some designs are hard to build. Now I design with both in mind.",
    strengths: [
      {
        number: "01",
        title: "STRUCTURE FIRST",
        body: "I map the information and the main flow before I draw screens.",
      },
      {
        number: "02",
        title: "EVERY STATE",
        body: "I design interface states alongside the ideal screen, so developers know what each one should do.",
      },
      {
        number: "03",
        title: "READY TO BUILD",
        body: "I hand over specs that account for responsive layouts and reusable components.",
      },
    ],
  },

  contact: {
    title: ["Have a complex", "system that needs", "to feel simpler?"],
    note: "I'm open to UX/UI and product design roles.",
  },
};

/* =========================================================
   FRONTEND
========================================================= */

const frontend: Track = {
  metadata: {
    title: "Kanes Kaewchui: Frontend Developer",
    description:
      "Frontend developer in Bangkok building responsive websites and web apps with React, Next.js, and TypeScript, with a UX/UI design background.",
  },

  hero: {
    eyebrow: "FRONTEND DEVELOPER",
    headline: ["I build interfaces", "that stay true", "to the design."],
    description:
      "I work with React, Next.js, and TypeScript. I came from design, so I care about spacing, hierarchy, and missing states as much as the code behind them. I've also worked full-stack, connecting APIs and building admin and CMS tools.",
    focus: "React · Next.js · TypeScript · Tailwind CSS",
    background: "UX/UI Design · PHP · Node.js",
    actions: [
      { label: "View projects", href: "#work" },
      { label: "GitHub", href: siteConfig.social.github },
      { label: "Download CV", href: siteConfig.resumes.frontend },
    ],
    code: [
      { key: "role", value: "Frontend Developer" },
      { key: "basedIn", value: "Bangkok, Thailand" },
      { key: "stack", value: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
      { key: "alsoKnows", value: ["UX/UI Design", "PHP", "Node.js"] },
      { key: "openTo", value: "Frontend and UI engineering roles" },
    ],
    codeRuns: [
      { input: "kanes.stack.length", output: "4" },
      { input: "kanes.stack.includes(\"TypeScript\")", output: "true" },
      { input: "kanes.openTo", output: "\"Frontend and UI engineering roles\"" },
    ],
  },

  projects: [
    {
      slug: "kachen-corporate-website",
      cover: "/images/work/kachen/case-cover.png",
      category: "Frontend Development",
      subtitle: "Enterprise software and AI company",
      summary:
        "I redesigned and rebuilt Kachen's corporate site in Next.js. Shared headers, heroes, solution cards, and footers keep its pages consistent, and new pages can reuse the same parts.",
      highlights: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
    {
      slug: "prompt-design",
      category: "Frontend Development",
      subtitle: "Packaging and branding design studio",
      summary:
        "A website for a packaging and branding design studio, with sections for work, services, awards, and news, and a language switcher.",
      highlights: ["Responsive UI", "Language Switcher"],
    },
    {
      slug: "portfolio",
      category: "Design and Development",
      subtitle: "The site you are looking at",
      summary:
        "Built with Next.js, React, and TypeScript. The theme follows your system setting and remembers your choice, case study pages are generated from typed data, and animations switch off for visitors who prefer reduced motion.",
      highlights: ["Next.js 15", "React 19", "TypeScript"],
      snippet: {
        file: "src/data/tracks.ts",
        code: `export function getTrackProjects(id: TrackId): TrackWorkProject[] {
  return tracks[id].projects.map((trackProject) => {
    const project = getWorkProjectContent(trackProject.slug);

    if (!project) {
      throw new Error(\`Unknown project "\${trackProject.slug}" in \${id} track\`);
    }

    return { ...project, ...trackProject };
  });
}`,
      },
    },
  ],

  moreWork: [
    {
      number: "01",
      title: "TSPlus Thailand",
      type: "Corporate website",
      image: "/images/work/more/tsplus-thailand.svg",
      href: "https://www.thaitsplus.com/",
      tone: "indigo",
    },
    {
      number: "02",
      title: "Siripen School",
      type: "Education website",
      image: "/images/work/more/siripenschool.svg",
      href: "https://zhilerpattana.ac.th/",
      tone: "mango",
    },
  ],

  about: {
    text: "I started in graphic design and moved into software development in 2024. I've built responsive interfaces, connected APIs, and worked on admin and CMS tools. Since then I've also worked as a UX/UI designer, so I can talk to designers in their own language.",
    strengths: [
      {
        number: "01",
        title: "REUSABLE PARTS",
        body: "I turn repeated patterns into components, so pages stay consistent and easier to maintain.",
      },
      {
        number: "02",
        title: "EVERY SCREEN SIZE",
        body: "I plan responsive behavior with the layout, not after it.",
      },
      {
        number: "03",
        title: "DESIGN INTO CODE",
        body: "I keep typography, spacing, and states close to the design, and raise problems early.",
      },
    ],
  },

  contact: {
    title: ["Need a developer", "who reads Figma", "as well as code?"],
    note: "I'm open to frontend and UI engineering roles.",
  },
};

/* =========================================================
   SELECTORS
========================================================= */

export const tracks: Record<TrackId, Track> = { design, frontend };

export function isTrackId(value: string | null): value is TrackId {
  return value === "design" || value === "frontend";
}

export function getTrackProjects(id: TrackId): TrackWorkProject[] {
  return tracks[id].projects.map((trackProject) => {
    const project = getWorkProjectContent(trackProject.slug);

    if (!project) {
      throw new Error(`Unknown project "${trackProject.slug}" in ${id} track`);
    }

    return { ...project, ...trackProject };
  });
}
