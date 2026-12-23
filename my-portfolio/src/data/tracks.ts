import { siteConfig } from "@/config/site";
import { getWorkProjectContent } from "@/data/work";

import type { LocalizedWorkProject } from "@/types/work";

/* =========================================================
   TRACKS
   One page, three ways in. "/" shows both disciplines, and
   /design and /frontend lead with the one a visitor came for.
========================================================= */

export type TrackId = "design" | "frontend";

export type ViewId = "all" | TrackId;

export const disciplineLabels: Record<TrackId, string> = {
  design: "UX/UI",
  frontend: "Frontend",
};

/* Role-specific copy laid over the shared project in data/work.ts */
type TrackProject = Pick<
  LocalizedWorkProject,
  "slug" | "subtitle" | "summary" | "highlights" | "cover"
> & {
  /* A real excerpt from the project's source, shown on demand */
  snippet?: { file: string; code: string };
  /* One line on the result, shown only when filled in with a real outcome */
  outcome?: string;
};

export type TrackWorkProject = LocalizedWorkProject &
  Pick<TrackProject, "snippet" | "outcome"> & {
    disciplines: readonly TrackId[];
  };

export type MoreWorkProject = {
  title: string;
  type: string;
  image: string;
  href: string;
  disciplines: readonly TrackId[];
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
    /* The steps shown under the headline */
    process?: readonly string[];
    /* Where the design/code divider starts: 100 is all design, 0 is all code */
    split: number;
  };

  projects: readonly TrackProject[];

  /* Points to the work this view leaves out */
  also?: { title: string; body: string };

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
   SHARED PROJECT DATA
========================================================= */

/* What Kanes did on each featured project */
const projectDisciplines: Record<string, readonly TrackId[]> = {
  "kachen-corporate-website": ["design", "frontend"],
  "solarpole-plus": ["design"],
  "anti-human-trafficking-risk-platform": ["design"],
  "prompt-design": ["frontend"],
  portfolio: ["design", "frontend"],
};

/* Copied from getViewProjects at the end of this file */
const portfolioSnippet = {
  file: "src/data/tracks.ts",
  code: `export function getViewProjects(view: ViewId): TrackWorkProject[] {
  return tracks[view].projects.map((viewProject) => {
    const project = getWorkProjectContent(viewProject.slug);

    if (!project) {
      throw new Error(\`Unknown project "\${viewProject.slug}" in \${view} view\`);
    }

    return {
      ...project,
      ...viewProject,
      disciplines: projectDisciplines[viewProject.slug] ?? [],
    };
  });
}`,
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
    split: 70,
  },

  projects: [
    {
      slug: "solarpole-plus",
      cover: "/images/work/solarpole-plus/case-cover.jpg",
      subtitle: "Back office for CCTV on solar-powered safety poles",
      summary:
        "Operators look after many cameras across many poles. I organized the platform around camera status, so they see what is online or offline first, then open one camera for its details, storage, and recorded video.",
      highlights: ["Information Architecture", "User Flow", "Back-office UI"],
    },
    {
      slug: "anti-human-trafficking-risk-platform",
      cover: "/images/work/anti-human/dashboard-cover.webp",
      subtitle: "Risk monitoring and investigation support",
      summary:
        "Risk data was spread across many records and locations. I designed a dashboard that shows priority areas first, then leads from province to district to investigation record.",
      highlights: ["Dashboard", "Risk Map", "Data-heavy UI"],
    },
    {
      slug: "kachen-corporate-website",
      cover: "/images/work/kachen/case-cover.png",
      subtitle: "Enterprise software and AI company",
      summary:
        "Kachen offers several software and AI products of different complexity. I reorganized the site into seven clear sections and gave its pages shared layout patterns. I also built it in Next.js.",
      highlights: ["Content Structure", "Visual System", "Responsive Design"],
    },
    {
      slug: "portfolio",
      subtitle: "The site you are looking at",
      summary:
        "Recruiters for design and frontend roles look for different things. I designed one page that leads with the work each of them came for and keeps the rest one click away, then built it in Next.js.",
      highlights: ["Content Structure", "Interaction Design", "Light and Dark Themes"],
    },
  ],

  also: {
    title: "I also build what I design",
    body: "Frontend work in React and Next.js, for when a design needs to become a working page.",
  },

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
    split: 30,
  },

  projects: [
    {
      slug: "kachen-corporate-website",
      cover: "/images/work/kachen/case-cover.png",
      subtitle: "Enterprise software and AI company",
      summary:
        "I redesigned and rebuilt Kachen's corporate site in Next.js. Shared headers, heroes, solution cards, and footers keep its pages consistent, and new pages can reuse the same parts.",
      highlights: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
    {
      slug: "prompt-design",
      subtitle: "Packaging and branding design studio",
      summary:
        "A website for a packaging and branding design studio, with sections for work, services, awards, and news, and a language switcher.",
      highlights: ["Responsive UI", "Language Switcher"],
    },
    {
      slug: "portfolio",
      subtitle: "The site you are looking at",
      summary:
        "Built with Next.js, React, and TypeScript. The theme follows your system setting and remembers your choice, case study pages are generated from typed data, and animations switch off for visitors who prefer reduced motion.",
      highlights: ["Next.js 15", "React 19", "TypeScript"],
      snippet: portfolioSnippet,
    },
  ],

  also: {
    title: "I also design",
    body: "UX/UI work on data-heavy systems, which is why I ask about states and flows before I write code.",
  },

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
   ALL
   The home page, for visitors who want both
========================================================= */

const all: Track = {
  metadata: {
    title: "Kanes Kaewchui: UX/UI Designer & Frontend Developer",
    description:
      "UX/UI designer and frontend developer in Bangkok. One page of design case studies and frontend projects.",
  },

  hero: {
    eyebrow: "UX/UI DESIGNER & FRONTEND DEVELOPER",
    headline: ["I design", "interfaces, then", "build them."],
    description:
      "I'm Kanes. I started in graphic design, moved into full-stack development, and now work on both sides of the handoff.",
    focus: "UX/UI Design · Frontend Development",
    background: "Graphic Design · Full-stack Experience",
    actions: [
      { label: "View work", href: "#work" },
      { label: "Design CV", href: siteConfig.resumes.design },
      { label: "Frontend CV", href: siteConfig.resumes.frontend },
    ],
    split: 50,
  },

  /* Work that covers both disciplines comes first */
  projects: [
    {
      slug: "kachen-corporate-website",
      cover: "/images/work/kachen/case-cover.png",
      subtitle: "Enterprise software and AI company",
      summary:
        "I reorganized Kachen's site into seven clear sections, designed shared layout patterns for its pages, then built it in Next.js with components that new pages can reuse.",
      highlights: ["Content Structure", "Visual System", "Next.js"],
    },
    design.projects[0],
    design.projects[1],
    frontend.projects[2],
    frontend.projects[1],
  ],

  about: {
    text: "I started in design, grew into full-stack development, and now design and build web interfaces that are clear and practical.",
    strengths: [
      {
        number: "01",
        title: "UX/UI DESIGN",
        body: "I map the information and the main flow before I draw screens.",
      },
      {
        number: "02",
        title: "FRONTEND DEVELOPMENT",
        body: "I build responsive interfaces from reusable components.",
      },
      {
        number: "03",
        title: "NO LOST HANDOFF",
        body: "I carry spacing, states, and responsive behavior from the design into the code.",
      },
    ],
  },

  contact: {
    title: ["Need someone who", "can design it", "and build it?"],
    note: "I'm open to UX/UI, frontend, and combined roles.",
  },
};

/* =========================================================
   MORE WORK
========================================================= */

const moreWork: readonly MoreWorkProject[] = [
  {
    title: "Farm Mae Jard",
    type: "Responsive website, designed and prototyped in Figma",
    image: "/images/work/more/FARMMAEJARD.svg",
    href: "https://www.figma.com/proto/lMXPjSmSPGafZ7c9dxaGSQ/Mae-Jard-Farm?node-id=7-58&p=f&t=ZZDOyn1uKh8lRXkL-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=7%3A58&show-proto-sidebar=1",
    disciplines: ["design"],
    tone: "mango",
  },
  {
    title: "Hardware House LINE CRM",
    type: "Customer management and campaign workflows on LINE",
    image: "/images/work/more/hardwarehouse.svg",
    href: "https://page.line.me/xdx1131v?openQrModal=true",
    disciplines: ["design"],
    tone: "green",
  },
  {
    title: "ACDelco LINE CRM",
    type: "CRM workflow design on LINE",
    image: "/images/work/more/ACDelco.svg",
    href: "https://page.line.me/964qjojv?openQrModal=true",
    disciplines: ["design"],
    tone: "green",
  },
  {
    title: "TSPlus Thailand",
    type: "Corporate website",
    image: "/images/work/more/tsplus-thailand.svg",
    href: "https://www.thaitsplus.com/",
    disciplines: ["frontend"],
    tone: "indigo",
  },
  {
    title: "Siripen School",
    type: "Education website",
    image: "/images/work/more/siripenschool.svg",
    href: "https://zhilerpattana.ac.th/",
    disciplines: ["frontend"],
    tone: "mango",
  },
];

/* =========================================================
   SELECTORS
========================================================= */

export const tracks: Record<ViewId, Track> = { all, design, frontend };

export function isTrackId(value: string | null): value is TrackId {
  return value === "design" || value === "frontend";
}

export function getViewProjects(view: ViewId): TrackWorkProject[] {
  return tracks[view].projects.map((viewProject) => {
    const project = getWorkProjectContent(viewProject.slug);

    if (!project) {
      throw new Error(`Unknown project "${viewProject.slug}" in ${view} view`);
    }

    return {
      ...project,
      ...viewProject,
      disciplines: projectDisciplines[viewProject.slug] ?? [],
    };
  });
}

/* Featured projects that a view leaves out */
export function getOtherProjects(view: ViewId): TrackWorkProject[] {
  const shown = new Set(tracks[view].projects.map((project) => project.slug));

  return getViewProjects("all").filter((project) => !shown.has(project.slug));
}

export function getMoreWork(view: ViewId): readonly MoreWorkProject[] {
  return view === "all"
    ? moreWork
    : moreWork.filter((project) => project.disciplines.includes(view));
}
