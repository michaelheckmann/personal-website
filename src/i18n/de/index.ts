import type { Translation } from "../i18n-types";

const de = {
  images: {},
  layout: {
    back: "Zurück",
    click: "Klicke",
    tap: "Tippe",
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
      blog: "Artikel über Technologie und Design.",
      gallery: "KI-generierte Bilder und visuelle Experimente.",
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
      linkedIn: "Berufliches Netzwerk und Lebenslauf.",
      twitter: "Gedanken, Ideen und Updates.",
      letterboxd: "Filmtagebuch und Rezensionen.",
      email: "Direkte Anfragen und Zusammenarbeit.",
    },
  },
  gallery: {
    metaTitle: "Galerie | Michael Heckmann",
    metaDescription:
      "Eine Sammlung von KI-generierten Bildern und visuellen Experimenten.",
    title: "Galerie",
  },
  blog: {
    metaTitle: "Blog | Michael Heckmann",
    metaDescription:
      "Ich schreibe über Technologie, Design und den Schnittpunkt beider Disziplinen. Mein Ziel ist es, Wissen zu teilen und Gespräche anzuregen.",
    paginationMetaTitle: "Blog – Seite {0} | Michael Heckmann",
    paginationMetaDescription:
      "Seite {0} mit Artikeln von Michael Heckmann über Technologie, Design, Softwareentwicklung und digitale Produkte.",
    viewAll: "Alle Beiträge anzeigen",
    relatedPosts: "Ähnliche Beiträge",
    copy: "In Zwischenablage kopieren",
    copied: "Kopiert!",
    autoTranslated: "KI Übersetzung aus dem {0}",
    english: "Englischen",
    german: "Deutschen",
    newsletter:
      "Möchtest du informiert werden, wenn ich neue Inhalte veröffentliche? Gib deine Email ein, um meinen kostenlosen Newsletter zu abonnieren.",
    enterEmail: "Email eingeben",
    newsletterSuccess:
      "Klicke auf den Link in deiner Email, um dein Abonnement zu bestätigen",
    pagination: "Seitennavigation",
    previous: "Zurück",
    next: "Weiter",
    previousPage: "Zur vorherigen Seite",
    nextPage: "Zur nächsten Seite",
    colorSwatches: {
      orange: "Orange",
      lilac: "Flieder",
      defaultLabel: "{0:string} · Standard",
      p3Label: "{0:string} · Display P3",
      caption:
        "Auf Bildschirmen mit Standardfarbraum zeigen die Display-P3-Farbfelder die Standardfarben.",
    },
  },
} satisfies Translation;

export default de;
