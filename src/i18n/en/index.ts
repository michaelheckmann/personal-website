import type { BaseTranslation } from "../i18n-types";

const en = {
  layout: {
    back: "Back",
  },
  notFound: {
    title: "404 — Page not found",
    heading: "Page not found",
    description: "The page you’re looking for may have moved or been deleted.",
    home: "Back home",
  },
  home: {
    metaTitle: "Michael Heckmann",
    metaDescription:
      "I build digital things that work well and feel right. My background is in full-stack development, with a particular interest in exploring new ways to interact with AI.",
    description:
      "I build digital things that work well and feel right. My background is in full-stack development, with a particular interest in exploring new ways to interact with AI.",
    work: " Previously worked on analytics and automation at {0|atag} and {1|atag}. Currently working on independent projects and crafting websites and web apps for select clients. Interested in exploring how technology can simplify tasks and create meaningful digital experiences.",
    building: {
      title: "Building",
      github: "Open source work and experiments.",
      writing: "Writing",
      blog: "Articles on technology and design.",
    },
    projects: {
      title: "Projects",
      memoryMachine: "Record your screen and revisit anything you've seen.",
      stanford: "Set up and manage studies without technical expertise.",
      amay: "Preventing mental health issues through AI.",
      qart: "Making e-commerce accessible for everyone.",
    },
    connect: {
      title: "Connect",
      email: "Email",
    },
  },
  blog: {
    metaTitle: "Writing | Michael Heckmann",
    metaDescription:
      "I write about technology, design, and the intersection of the two. My goal is to share knowledge and spark conversations.",
    viewAll: "All articles",
    relatedPosts: "Related articles",
    copy: "Copy",
    copied: "Copied",
    autoTranslated: "Translated with AI",
    english: "English original",
    german: "German original",
    newsletterTitle: "Shall I *email you* when Michael publishes an article?",
    newsletterShort: "*Email you* about new articles?",
    emailPlaceholder: "Your email",
    subscribe: "Subscribe",
    newsletterMissing: "What’s your email address?",
    newsletterCheck: "Use the format name@example.com.",
    newsletterRateLimit: "Too many tries. Please wait a bit.",
    newsletterError: "Couldn’t subscribe. Please try again.",
    newsletterSuccess: "Check your inbox to confirm.",
    colorSwatches: {
      orange: "Orange",
      lilac: "Lilac",
      defaultLabel: "{0:string} · Default",
      p3Label: "{0:string} · Display P3",
      caption:
        "The Display P3 swatches use the default colors on standard-gamut screens.",
    },
  },
} satisfies BaseTranslation;

export default en;
