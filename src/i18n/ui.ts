import type { Locale } from '../config';
import type { PageKey } from './routes';

/**
 * Chrome only — navigation, footer, buttons, form labels, aria text.
 *
 * DECISIONS.md §3: page prose does NOT go here. Marketing copy lives in
 * src/content/pages/<page>/<locale>.mdx, where it can be edited as prose rather
 * than as a flattened key/value tree.
 *
 * Rule of thumb: if a translator would need to see the page to translate it, it
 * belongs in the content collection, not in this file.
 */
export const UI = {
  de: {
    'nav.home': 'Home',
    'nav.leistungen': 'Leistungen',
    'nav.projekte': 'Projekte',
    'nav.ueberUns': 'Über uns',
    'nav.karriere': 'Karriere',
    'nav.blog': 'Blog',
    'nav.primary': 'Hauptnavigation',
    'nav.primaryMobile': 'Hauptnavigation (mobil)',
    'nav.contactCta': 'Kontakt aufnehmen',
    'nav.team.title': 'Das treibt uns an.',
    'nav.team.text': 'Maschinen, die sehen. Prozesse, die rundlaufen.',
    'nav.impressum': 'Impressum',
    'nav.datenschutz': 'Datenschutz',

    'nav.menu.open': 'Menü öffnen',
    'nav.menu.close': 'Menü schließen',
    'nav.skipToContent': 'Zum Inhalt springen',

    'lang.switchTo': 'Switch to English',
    'lang.label': 'Sprache',

    'blog.title': 'Blog',
    'blog.readMore': 'Weiterlesen',
    'blog.publishedOn': 'Veröffentlicht am',
    'blog.by': 'von',
    'blog.empty': 'Noch keine Beiträge vorhanden.',
    'blog.latest': 'Neuester Beitrag',
    'blog.filter': 'Nach Thema filtern',
    'blog.allTopics': 'Alle Themen',
    'blog.back': 'Alle Beiträge',
    'blog.minRead': 'Min. Lesezeit',
    'blog.toc': 'In diesem Beitrag',
    'blog.contributors': 'Im Projekt dabei',
    'blog.related': 'Weitere Beiträge',
    'blog.contact': 'Kontakt aufnehmen',
    'blog.search': 'Beiträge durchsuchen',
    'blog.author': 'Geschrieben von',
    'blog.summary': 'Kurz gefasst',
    'blog.cta.kicker': 'Kontakt',
    'blog.cta.heading': 'Ein ähnliches Thema bei Ihnen?',
    'blog.cta.text': 'Schreiben Sie uns – wir schauen gemeinsam, was sich daraus machen lässt.',
    'blog.cta.primary': 'Kontakt aufnehmen',
    'blog.cta.secondary': 'Weitere Beiträge',

    'projekte.title': 'Projekte',
    'projekte.client': 'Kunde',
    'projekte.year': 'Jahr',
    'projekte.services': 'Leistungen',
    'projekte.viewProject': 'Projekt ansehen',
    'projekte.back': 'Alle Projekte',
    'projekte.featured': 'Im Einsatz',
    'projekte.research': 'Forschungsprojekt',
    'projekte.customer': 'Kundenprojekt',
    'projekte.technology': 'Technologie',
    'projekte.industry': 'Branche',
    'projekte.facts': 'Auf einen Blick',
    'projekte.toc': 'In diesem Projekt',
    'projekte.related': 'Weitere Projekte',
    'projekte.faq': 'FAQ',
    'projekte.faqHeading': 'Häufig gestellte Fragen',
    'projekte.howItWorks': 'So funktioniert’s',
    'projekte.cta.kicker': 'Kontakt',
    'projekte.cta.heading': 'Sie haben ähnliche Herausforderungen?',
    'projekte.cta.text': 'Nehmen Sie Kontakt zu uns auf, und wir prüfen gemeinsam das Potenzial, Ihre Geschäftsprozesse durch maßgeschneiderte KI-Lösungen auf das nächste Level zu heben.',
    'projekte.cta.primary': 'Kontakt aufnehmen',
    'projekte.cta.secondary': 'Alle Projekte',
    'jobs.featured': 'Aktuell gesucht',
    'jobs.view': 'Stelle ansehen',
    'jobs.apply': 'Jetzt bewerben',
    'jobs.back': 'Alle Stellen',
    'jobs.glance': 'Auf einen Blick',
    'jobs.more': 'Weitere Stellen',
    'jobs.applyTo': 'Bewerbung an',
    'jobs.subject': 'Bewerbung',

    'team.title': 'Unser Team',

    'form.name': 'Name',
    'form.email': 'E-Mail',
    'form.company': 'Unternehmen',
    'form.message': 'Nachricht',
    'form.submit': 'Nachricht senden',
    'form.sending': 'Wird gesendet …',
    'form.success': 'Vielen Dank! Wir melden uns in Kürze bei Ihnen.',
    'form.error': 'Da ist etwas schiefgelaufen. Bitte versuchen Sie es erneut.',
    'form.required': 'Pflichtfeld',
    'form.privacyConsent':
      'Ich habe die Datenschutzerklärung gelesen und stimme der Verarbeitung meiner Daten zu.',

    'draft.label': 'Entwurf',
    'draft.hint': 'Dieser Abschnitt ist ein Entwurf – Text und Inhalt sind noch nicht final.',
    'common.more': 'Mehr erfahren',

    'flow.alt':
      'Isometrische Produktionslinie mit drei Stationen. Darunter die Qualität über die Zeit: Alle Messpunkte liegen in einem verengten Toleranzkorridor.',
    'flow.time': 'Zeit',
    'flow.quality': 'Qualität',
    'flow.tolerance': 'Toleranz',
    'flow.scrap': 'Ausschuss',
    'placeholder.image': 'Bild',
    'placeholder.logo': 'Logo',
    'carousel.prev': 'Zurück',
    'carousel.next': 'Weiter',
    'slider.prev': 'Zurück',
    'slider.next': 'Weiter',

    'footer.rights': 'Alle Rechte vorbehalten.',
    'footer.cta': 'Kontakt aufnehmen',
    'footer.projects': 'Unsere Projekte',
    'footer.company': 'Unternehmen',
    'footer.contact': 'Kontakt',
    'footer.social': 'Social Media',
    'footer.info': 'Info',
    'footer.legal': 'Rechtliches',

    '404.title': 'Seite nicht gefunden',
    '404.body': 'Diese Seite existiert nicht (mehr).',
    '404.home': 'Zur Startseite',
  },

  en: {
    'nav.home': 'Home',
    'nav.leistungen': 'Services',
    'nav.projekte': 'Projects',
    'nav.ueberUns': 'About us',
    'nav.karriere': 'Careers',
    'nav.blog': 'Blog',
    'nav.primary': 'Main navigation',
    'nav.primaryMobile': 'Main navigation (mobile)',
    'nav.contactCta': 'Get in touch',
    'nav.team.title': 'What drives us.',
    'nav.team.text': 'Machines that see. Processes that run smoothly.',
    'nav.impressum': 'Imprint',
    'nav.datenschutz': 'Privacy',

    'nav.menu.open': 'Open menu',
    'nav.menu.close': 'Close menu',
    'nav.skipToContent': 'Skip to content',

    'lang.switchTo': 'Auf Deutsch wechseln',
    'lang.label': 'Language',

    'blog.title': 'Blog',
    'blog.readMore': 'Read more',
    'blog.publishedOn': 'Published on',
    'blog.by': 'by',
    'blog.empty': 'No posts yet.',
    'blog.latest': 'Latest post',
    'blog.filter': 'Filter by topic',
    'blog.allTopics': 'All topics',
    'blog.back': 'All posts',
    'blog.minRead': 'min read',
    'blog.toc': 'In this post',
    'blog.contributors': 'Also on the project',
    'blog.related': 'More posts',
    'blog.contact': 'Get in touch',
    'blog.search': 'Search posts',
    'blog.author': 'Written by',
    'blog.summary': 'In short',
    'blog.cta.kicker': 'Contact',
    'blog.cta.heading': 'Facing something similar?',
    'blog.cta.text': 'Drop us a line – we will work out together what can be done.',
    'blog.cta.primary': 'Get in touch',
    'blog.cta.secondary': 'More posts',

    'projekte.title': 'Projects',
    'projekte.client': 'Client',
    'projekte.year': 'Year',
    'projekte.services': 'Services',
    'projekte.viewProject': 'View project',
    'projekte.back': 'All projects',
    'projekte.featured': 'In operation',
    'projekte.research': 'Research project',
    'projekte.customer': 'Client project',
    'projekte.technology': 'Technology',
    'projekte.industry': 'Industry',
    'projekte.facts': 'At a glance',
    'projekte.toc': 'In this project',
    'projekte.related': 'More projects',
    'projekte.faq': 'FAQ',
    'projekte.faqHeading': 'Frequently asked questions',
    'projekte.howItWorks': 'How it works',
    'projekte.cta.kicker': 'Contact',
    'projekte.cta.heading': 'Facing similar challenges?',
    'projekte.cta.text': 'Get in touch and we will look together at how tailored AI solutions can take your business processes to the next level.',
    'projekte.cta.primary': 'Get in touch',
    'projekte.cta.secondary': 'All projects',
    'jobs.featured': 'Now hiring',
    'jobs.view': 'View role',
    'jobs.apply': 'Apply now',
    'jobs.back': 'All roles',
    'jobs.glance': 'At a glance',
    'jobs.more': 'More roles',
    'jobs.applyTo': 'Send your application to',
    'jobs.subject': 'Application',

    'team.title': 'Our team',

    'form.name': 'Name',
    'form.email': 'Email',
    'form.company': 'Company',
    'form.message': 'Message',
    'form.submit': 'Send message',
    'form.sending': 'Sending …',
    'form.success': 'Thank you! We will get back to you shortly.',
    'form.error': 'Something went wrong. Please try again.',
    'form.required': 'Required',
    'form.privacyConsent':
      'I have read the privacy policy and consent to the processing of my data.',

    'draft.label': 'Draft',
    'draft.hint': 'This section is a draft – copy and content are not final yet.',
    'common.more': 'Learn more',

    'flow.alt':
      'Isometric production line with three stations. Beneath it, quality over time: every measurement lies inside a narrowed tolerance corridor.',
    'flow.time': 'Time',
    'flow.quality': 'Quality',
    'flow.tolerance': 'Tolerance',
    'flow.scrap': 'Scrap',
    'placeholder.image': 'Image',
    'placeholder.logo': 'Logo',
    'carousel.prev': 'Previous',
    'carousel.next': 'Next',
    'slider.prev': 'Previous',
    'slider.next': 'Next',

    'footer.rights': 'All rights reserved.',
    'footer.cta': 'Get in touch',
    'footer.projects': 'Our projects',
    'footer.company': 'Company',
    'footer.contact': 'Contact',
    'footer.social': 'Social media',
    'footer.info': 'Info',
    'footer.legal': 'Legal',

    '404.title': 'Page not found',
    '404.body': 'This page does not exist (any more).',
    '404.home': 'Go to homepage',
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UIKey = keyof (typeof UI)['de'];

/**
 * Returns a translation function for a locale.
 *
 * Typed against the German dictionary, so a key that exists in one locale but not
 * the other is a compile-time error rather than a missing string in production.
 */
export function useTranslations(locale: Locale) {
  return function t(key: UIKey): string {
    return UI[locale][key];
  };
}

/**
 * The mega-menus — one panel per nav item that opens one (Header.astro).
 *
 * Navigation chrome rather than page prose, so it lives here alongside the other
 * nav strings rather than in a content collection (DECISIONS.md §3). If these
 * grow into real marketing copy, move them into src/content/pages/.
 *
 * `page` is a page key, so every link resolves to the right localised slug.
 */
export type MegaId = 'leistungen' | 'projekte' | 'about';

export interface MegaItem {
  title: string;
  description: string;
  page: PageKey;
  /** Points at a section of the page, e.g. the industries on Leistungen. */
  anchor?: string;
}

export interface MegaPanel {
  /** One sentence in two shades: `start` in Marine, `rest` in grey. */
  heading: { start: string; rest: string };
  /** Empty for `projekte`: src/lib/navMenu.ts fills it from the projekte collection. */
  items: readonly MegaItem[];
  /** The Marine card on the right. It links to the page the menu belongs to. */
  card: { text: string; cta: string };
}

export const MEGA_MENU: Record<Locale, Record<MegaId, MegaPanel>> = {
  de: {
    leistungen: {
      heading: {
        start: 'Unsere Expertise',
        rest: 'für Ihre Produktion, vom Kamerabild bis zum laufenden System.',
      },
      items: [
        {
          title: 'Computer Vision',
          description: 'Vision-Systeme von der Kamera bis zum Dashboard',
          page: 'computer-vision',
        },
        {
          title: 'Prozessoptimierung',
          description: 'Produktionsprozesse mit Daten verbessern',
          page: 'prozessoptimierung',
        },
        {
          title: 'Individuelle Datenprojekte',
          description: 'Für Probleme, die in kein Raster passen',
          page: 'datenprojekte',
        },
        {
          title: 'Branchen',
          description: 'Ein breites Spektrum an Anwendungsmöglichkeiten',
          page: 'leistungen',
          anchor: 'branchen',
        },
      ],
      card: {
        text: 'Wir lösen Probleme in der Produktion mit Kameras, Daten und KI — von der ersten Analyse bis zum laufenden Betrieb.',
        cta: 'Alle Leistungen',
      },
    },
    projekte: {
      heading: { start: 'Projekte,', rest: 'die wir mit Kunden und in der Forschung umgesetzt haben.' },
      items: [],
      card: {
        text: 'Echte Projekte aus Produktion, Logistik und Forschung — was wir gebaut haben, wie es funktioniert und was es gebracht hat.',
        cta: 'Zur Projektübersicht',
      },
    },
    about: {
      heading: { start: 'Wer wir sind', rest: 'und wie\u00a0es\u00a0ist, bei uns zu arbeiten.' },
      items: [
        { title: 'Über uns', description: 'Team, Standort und Zusammenarbeit', page: 'ueber-uns' },
        { title: 'Karriere', description: 'Mit uns an KI-Systemen arbeiten', page: 'karriere' },
      ],
      card: { text: 'Wir entwickeln KI aus Osnabrück und Berlin.', cta: 'Team kennenlernen' },
    },
  },
  en: {
    leistungen: {
      heading: {
        start: 'Our expertise',
        rest: 'for your production, from the camera image to the running system.',
      },
      items: [
        {
          title: 'Computer vision',
          description: 'Vision systems from camera to dashboard',
          page: 'computer-vision',
        },
        {
          title: 'Process optimisation',
          description: 'Improving production processes with data',
          page: 'prozessoptimierung',
        },
        {
          title: 'Custom data projects',
          description: 'For problems that fit no template',
          page: 'datenprojekte',
        },
        {
          title: 'Industries',
          description: 'A broad range of applications',
          page: 'leistungen',
          anchor: 'industries',
        },
      ],
      card: {
        text: 'We solve problems in production with cameras, data and AI — from the first analysis through to day-to-day operation.',
        cta: 'All services',
      },
    },
    projekte: {
      heading: { start: 'Projects', rest: 'we have built with customers and in research.' },
      items: [],
      card: {
        text: 'Real projects from production, logistics and research — what we built, how it works and what it achieved.',
        cta: 'To the project overview',
      },
    },
    about: {
      heading: { start: 'Who we are', rest: 'and what it is like to work here.' },
      items: [
        { title: 'About us', description: 'Team, location and how we work', page: 'ueber-uns' },
        { title: 'Careers', description: 'Work on AI systems with us', page: 'karriere' },
      ],
      card: { text: 'We build AI from Osnabrück and Berlin.', cta: 'Meet the team' },
    },
  },
};
