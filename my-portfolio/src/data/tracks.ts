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
  /* Set when a view can also feature the project */
  slug?: string;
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
    actions: readonly TrackAction[];
  };

  projects: readonly TrackProject[];

  about: {
    /* One sentence, set large */
    statement: string;
    body: string;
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
    actions: [
      { label: "View case studies", href: "#work" },
      { label: "Download CV", href: siteConfig.resumes.design },
    ],
  },

  projects: [
    {
      slug: "kachen-corporate-website",
      cover: "/images/work/kachen/case-cover.png",
      subtitle: "Enterprise software and AI company",
      summary:
        "Kachen offers several software and AI products of different complexity. I reorganized the site into seven clear sections and gave its pages shared layout patterns. I also built it in Next.js.",
      highlights: ["Content Structure", "Visual System", "Responsive Design"],
    },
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
  ],

  about: {
    statement:
      "I started as a graphic designer, became a full-stack developer, and now design with both in mind.",
    body: "I map the information and the main flow before I draw screens. I design every state alongside the ideal screen, and hand over specs that account for responsive layouts and reusable components. Having built interfaces myself, I know why some designs are hard to build.",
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
    actions: [
      { label: "View projects", href: "#work" },
      { label: "GitHub", href: siteConfig.social.github },
      { label: "Download CV", href: siteConfig.resumes.frontend },
    ],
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
      slug: "portfolio",
      subtitle: "The site you are looking at",
      summary:
        "Built with Next.js, React, and TypeScript. The theme follows your system setting and remembers your choice, case study pages are generated from typed data, and animations switch off for visitors who prefer reduced motion.",
      highlights: ["Next.js 15", "React 19", "TypeScript"],
      snippet: portfolioSnippet,
    },
    {
      slug: "prompt-design",
      subtitle: "Packaging and branding design studio",
      summary:
        "A website for a packaging and branding design studio, with sections for work, services, awards, and news, and a language switcher.",
      highlights: ["Responsive UI", "Language Switcher"],
    },
  ],

  about: {
    statement:
      "I started in graphic design, moved into software development, and now build interfaces that stay close to the design.",
    body: "I've built responsive interfaces, connected APIs, and worked on admin and CMS tools. I turn repeated patterns into components, and plan responsive behavior with the layout, not after it. I've also worked as a UX/UI designer, so I can talk to designers in their own language.",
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
    actions: [
      { label: "View work", href: "#work" },
      { label: "Design CV", href: siteConfig.resumes.design },
      { label: "Frontend CV", href: siteConfig.resumes.frontend },
    ],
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
    design.projects[1],
    design.projects[2],
  ],

  about: {
    statement:
      "I started in design, grew into full-stack development, and now design and build web interfaces that are clear and practical.",
    body: "Doing both means less gets lost between design and code. I map the main flow before I draw screens, and design with reusable components in mind. When I build, I carry the spacing, states, and responsive behavior over from the design.",
  },

  contact: {
    title: ["Need someone", "who can design it", "and build it?"],
    note: "I'm open to UX/UI, frontend, and combined roles.",
  },
};

/* =========================================================
   MORE WORK
========================================================= */

const moreWork: readonly MoreWorkProject[] = [
  {
    slug: "portfolio",
    title: "This Portfolio",
    type: "Designed and built in Next.js, with a pixel house drawn in code",
    image: "/images/work/portfolio/cover-signature.webp",
    href: "https://github.com/KanesKaewchui/Portfolio",
    disciplines: ["design", "frontend"],
    tone: "indigo",
  },
  {
    slug: "prompt-design",
    title: "PROMPT DESIGN",
    type: "Website for a packaging and branding design studio",
    image: "/images/work/more/promptdesign.svg",
    href: "https://prompt-design.code-play.net/en",
    disciplines: ["frontend"],
    tone: "indigo",
  },
  {
    slug: "solarpole-plus",
    title: "SolarPole+",
    type: "Back office for CCTV on solar-powered safety poles",
    image: "/images/work/solarpole-plus/case-cover.jpg",
    href: "/work/solarpole-plus",
    disciplines: ["design"],
    tone: "mango",
  },
  {
    slug: "anti-human-trafficking-risk-platform",
    title: "Anti-Human Trafficking Division Platform",
    type: "Risk monitoring and investigation support",
    image: "/images/work/anti-human/dashboard-cover.webp",
    href: "/work/anti-human-trafficking-risk-platform",
    disciplines: ["design"],
    tone: "green",
  },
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

/* Every project a view does not feature, with its own discipline first.
   Choosing a view changes the order and never hides work */
export function getMoreWork(view: ViewId): readonly MoreWorkProject[] {
  const featured = new Set(tracks[view].projects.map(({ slug }) => slug));
  const rest = moreWork.filter(({ slug }) => !(slug && featured.has(slug)));

  if (view === "all") {
    return rest;
  }

  return [
    ...rest.filter(({ disciplines }) => disciplines.includes(view)),
    ...rest.filter(({ disciplines }) => !disciplines.includes(view)),
  ];
}
