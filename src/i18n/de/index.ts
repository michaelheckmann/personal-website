import type { Translation } from "../i18n-types";

const de = {
  layout: {
    back: "Zurück",
  },
  home: {
    metaTitle: "Michael Heckmann",
    metaDescription:
      "Ich entwickle digitale Lösungen, die funktionieren und sich gut anfühlen.",
    description:
      "Ich entwickle digitale Lösungen, die funktionieren und sich gut anfühlen. Mein Hintergrund liegt in der Full-Stack-Entwicklung, mit besonderem Interesse daran, neue und interessante Wege der Mensch-KI-Interaktion zu gestalten.",
    work: "Ich habe zuvor bei {0|atag} und {1|atag} in den Bereichen Datenanalyse and Automatisierung gearbeitet. Aktuell widme ich mich eigenen Projekten und entwickle Websites und Webapps für ausgewählte Kunden. Mich fasziniert besonders, wie Technologie Prozesse vereinfachen und neuartige Erlebnisse schaffen kann.",
    building: {
      title: "Entwicklung",
      github: "Open-Source-Projekte und Experimente.",
      writing: "Texte",
      blog: "Artikel über Technologie und Design.",
    },
    projects: {
      title: "Projekte",
      memoryMachine:
        "Automatische Bildschirmaufnahme. Finde alles wieder, was du gesehen hast.",
      stanford:
        "Studien ohne technische Vorkenntnisse erstellen und verwalten.",
      amay: "Psychische Gesundheit durch KI unterstützen.",
      qart: "E-Commerce einfacher zugänglich machen.",
    },
    connect: {
      title: "Kontakt",
      email: "E-Mail",
    },
  },
  blog: {
    metaTitle: "Blog | Michael Heckmann",
    metaDescription:
      "Ich schreibe über Technologie, Design und den Schnittpunkt beider Disziplinen. Mein Ziel ist es, Wissen zu teilen und Gespräche anzuregen.",
    viewAll: "Alle Beiträge anzeigen",
    relatedPosts: "Ähnliche Beiträge",
    copy: "In Zwischenablage kopieren",
    copied: "Kopiert!",
    autoTranslated: "KI Übersetzung aus dem",
    english: "Englischen",
    german: "Deutschen",
    newsletterTitle: "Soll ich dir bei neuen Beiträgen *mailen*?",
    newsletterShort: "*Mail* bei neuen Beiträgen?",
    emailPlaceholder: "Deine E-Mail",
    subscribe: "Abonnieren",
    newsletterMissing: "Wie lautet deine E-Mail-Adresse?",
    newsletterCheck: "Bitte im Format name@example.com.",
    newsletterRateLimit: "Bitte warte einen Moment.",
    newsletterError: "Bitte versuch es noch einmal.",
    newsletterSuccess: "Bitte bestätige das Abo per E-Mail.",
    colorSwatches: {
      orange: "Orange",
      lilac: "Flieder",
      defaultLabel: "{0} · Standard",
      p3Label: "{0} · Display P3",
      caption:
        "Auf Bildschirmen mit Standardfarbraum zeigen die Display-P3-Farbfelder die Standardfarben.",
    },
  },
} satisfies Translation;

export default de;
