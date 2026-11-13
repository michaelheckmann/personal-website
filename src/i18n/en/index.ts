import type { BaseTranslation } from "../i18n-types";

const en = {
  images: {},
  layout: {
    back: "Back",
    click: "Click",
    tap: "Tap",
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
      blog: "Articles on technology and design.",
      gallery: "AI-generated images and visual experiments.",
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
      linkedIn: "Professional network and resume.",
      twitter: "Thoughts, ideas, and updates.",
      letterboxd: "Movie diary and reviews.",
      email: "Direct inquiries and collaborations.",
    },
  },
  gallery: {
    metaTitle: "Gallery | Michael Heckmann",
    metaDescription:
      "A collection of AI-generated images and visual experiments.",
    title: "Gallery",
  },
  blog: {
    metaTitle: "Blog | Michael Heckmann",
    metaDescription:
      "I write about technology, design, and the intersection of the two. My goal is to share knowledge and spark conversations.",
    paginationMetaTitle: "Blog – Page {0} | Michael Heckmann",
    paginationMetaDescription:
      "Page {0} with articles by Michael Heckmann about technology, design, software development, and digital products.",
    viewAll: "View all posts",
    relatedPosts: "Related posts",
    copy: "Copy",
    copied: "Copied",
    autoTranslated: "AI translation from {0}",
    english: "English",
    german: "German",
    newsletter:
      "Want to know when I publish new content? Enter your email to join my free newsletter.",
    enterEmail: "Enter your email",
    newsletterSuccess:
      "Click the link in your email to confirm your subscription",
    pagination: "Pagination",
    previous: "Previous",
    next: "Next",
    previousPage: "Go to previous page",
    nextPage: "Go to next page",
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
