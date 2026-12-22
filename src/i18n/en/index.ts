import type { BaseTranslation } from "../i18n-types";

const en = {
  layout: {
    back: "Back",
  },
  privacy: {
    title: "Privacy policy",
    description:
      "What happens when you read my articles or sign up for my newsletter.",
    newsletter: "The newsletter",
    signup:
      "When you sign up, my email provider, Loops, sends you a confirmation link. Only after you click it will I email you about new articles.",
    unsubscribe:
      "Every newsletter has a link to unsubscribe. That withdraws your consent for future emails. Loops stores your email address while you’re subscribed and may keep it afterwards to remember your opt-out.",
    reading: "Reading here",
    browser:
      "The covers wear at the edges as you read. Your browser counts up to four reads per article. It also remembers if you’ve signed up so the archive can hide the invitation. Clear this site’s data to reset both.",
    hosting:
      "Cloudflare hosts this site and Bunny delivers some of the videos. They see your IP address and which files you request. I rely on my legitimate interest in keeping the site working and secure.",
    transfers:
      "All three services may process data outside the EU, including in the US. You can ask me for a copy of the safeguards, such as the EU’s standard contractual clauses.",
    rights: "Your data",
    contact:
      "I’m Michael Heckmann, the person responsible for this site. Write to me at",
    requests:
      "You can ask for a copy of your data, have it corrected or deleted, or ask me to limit how I use it. You can also object to how I use your data, request a portable copy or complain to a data protection authority.",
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
    unsubscribe: "Unsubscribe anytime.",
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
