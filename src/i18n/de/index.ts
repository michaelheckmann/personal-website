import type { Translation } from "../i18n-types";

const de = {
  layout: {
    back: "Zurück",
  },
  privacy: {
    title: "Datenschutz",
    description:
      "Was passiert, wenn du meine Artikel liest oder meinen Newsletter abonnierst.",
    newsletter: "Der Newsletter",
    signup:
      "Wenn du von neuen Artikeln erfahren möchtest, gib deine E-Mail-Adresse ein. Loops schickt dir einen Bestätigungslink. Erst wenn du darauf klickst, schreibe ich dir bei neuen Artikeln.",
    unsubscribe:
      "Über den Abmeldelink in jedem Newsletter kannst du deine Einwilligung jederzeit widerrufen. Loops speichert deine Adresse und deinen Abostatus für die Dauer des Abos. Danach kann Loops deine Abmeldung speichern, damit du keine weiteren Newsletter bekommst.",
    reading: "Beim Lesen",
    browser:
      "Mit jedem Lesen nutzen sich die Buchkanten ein wenig ab. Dafür zählt dein Browser pro Artikel bis zu viermal mit, wenn du ihn zu Ende liest. Er merkt sich auch, ob du dich angemeldet hast, damit ich die Einladung im Archiv ausblenden kann. Wenn du die Websitedaten löschst, setzt du beides zurück.",
    hosting:
      "Cloudflare hostet diese Seite und Bunny liefert einige Videos aus. Beide erhalten deine IP-Adresse und Angaben dazu, was du aufrufst. Mein berechtigtes Interesse daran ist, dass die Seite zuverlässig lädt und sicher bleibt.",
    transfers:
      "Diese Dienste und Loops können Daten außerhalb der EU verarbeiten, auch in den USA. Eine Kopie der Schutzmaßnahmen wie der EU-Standardvertragsklauseln bekommst du auf Anfrage bei mir.",
    rights: "Deine Daten",
    contact:
      "Ich bin Michael Heckmann und für diese Seite verantwortlich. Schreib mir an",
    requests:
      "Du kannst Auskunft verlangen, deine Daten berichtigen oder löschen lassen und die Verarbeitung einschränken lassen. Du kannst ihr auch widersprechen, eine übertragbare Kopie anfordern oder dich bei einer Datenschutzbehörde beschweren.",
  },
  notFound: {
    title: "404 — Seite nicht gefunden",
    heading: "Seite nicht gefunden",
    description:
      "Die gesuchte Seite wurde möglicherweise verschoben oder gelöscht.",
    home: "Zur Startseite",
  },
  home: {
    metaTitle: "Michael Heckmann",
    metaDescription:
      "Ich entwickle digitale Lösungen, die funktionieren und sich gut anfühlen.",
    description:
      "Ich entwickle digitale Lösungen, die funktionieren und sich gut anfühlen. Mein Hintergrund liegt in der Full-Stack-Entwicklung, mit besonderem Interesse daran, neue und interessante Wege der Mensch-KI-Interaktion zu gestalten.",
    work: "Ich habe zuvor bei {0|atag} und {1|atag} in den Bereichen Datenanalyse und Automatisierung gearbeitet. Aktuell widme ich mich eigenen Projekten und entwickle Websites und Webapps für ausgewählte Kunden. Mich fasziniert besonders, wie Technologie Prozesse vereinfachen und neuartige Erlebnisse schaffen kann.",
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
    metaTitle: "Texte | Michael Heckmann",
    metaDescription:
      "Ich schreibe über Technologie, Design und den Schnittpunkt beider Disziplinen. Mein Ziel ist es, Wissen zu teilen und Gespräche anzuregen.",
    viewAll: "Alle Artikel",
    relatedPosts: "Ähnliche Artikel",
    copy: "In Zwischenablage kopieren",
    copied: "Kopiert!",
    autoTranslated: "Mit KI übersetzt",
    english: "Englisches Original",
    german: "Deutsches Original",
    newsletterTitle:
      "Soll ich dir *per Mail Bescheid geben*, wenn\u00a0Michael etwas Neues veröffentlicht?",
    newsletterShort:
      "Soll ich dir bei neuen\u00a0Artikeln *eine Mail schicken*?",
    emailPlaceholder: "Deine E-Mail",
    subscribe: "Abonnieren",
    unsubscribe: "Abmelden geht jederzeit.",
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
