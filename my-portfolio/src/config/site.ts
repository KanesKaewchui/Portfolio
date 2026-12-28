/* =========================================================
   SITE CONFIG
========================================================= */

export const siteConfig = {
  /* =======================================================
     PROFILE
  ======================================================= */

  name: "Kanes Kaewchui",

  role: "UX/UI Designer & Frontend Developer",

  email: "kaneskaewchui1@gmail.com",

  location: "Bangkok, Thailand",

  portfolioYear: 2026,

  /* =======================================================
     PROFESSIONAL FOCUS
  ======================================================= */

  focus: [
    "React",
    "Next.js",
    "TypeScript",
    "UX/UI Design",
  ],

  /* =======================================================
     BACKGROUND
  ======================================================= */

  background: "Full Stack Development",

  /* =======================================================
     DOCUMENTS
  ======================================================= */

  /* One CV in both views for now. The two role versions stay in
     public/documents: CV-Kanes-Kaewchui-UX-UI-Designer.pdf and
     CV-Kanes-Kaewchui-Frontend-Developer.pdf. */
  resumes: {
    design: "/documents/CV%20-%20Kanes%20Kaewchui.pdf",

    frontend: "/documents/CV%20-%20Kanes%20Kaewchui.pdf",
  },

  /* =======================================================
     SOCIAL LINKS
  ======================================================= */

  social: {
    linkedin: "https://www.linkedin.com/in/kanes-kaewchui-131851235/",

    github: "https://github.com/KanesKaewchui",
  },
} as const;
