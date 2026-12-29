import type { PageKey } from '../i18n/routes';

/**
 * Drafts to choose from in the "Entwürfe" panel at the top left.
 *
 * The panel exists in development, and in builds made with PUBLIC_DRAFTS=true
 * (meant for previews). The live build contains neither the panel nor the drafts.
 *
 * To put something else up for choice, such as the navigation:
 *   1. Add a group below.
 *   2. Show the chosen option. The choice stands on <html> before the page is
 *      drawn, as data-draft-<group>, so CSS can use it directly
 *      (html[data-draft-nav='…']). For whole components, see HeroDrafts.astro.
 *
 * The condition for all this (import.meta.env.DEV || …) is written out wherever
 * drafts are imported: imported from here, it would not keep them out of the
 * live build.
 */
export interface DraftGroup {
  id: string;
  name: string;
  /** The page it is seen on; choosing an option elsewhere leads there. Omit if it is on every page. */
  page?: PageKey;
  /**
   * The first one shows until another is chosen. A hidden one is kept in the code
   * only: it is neither in the panel nor in the page, and cannot be linked. To
   * bring it back, delete its `hidden: true`.
   */
  options: { id: string; name: string; hidden?: true }[];
}

const allGroups: DraftGroup[] = [
  {
    // Vanessa's changes to any page, as one draft. So far: the benefits on Karriere,
    // the steps on Leistungen.
    id: 'stand',
    name: 'Seiten',
    options: [
      { id: '0', name: 'Aktuell' },
      { id: 'V', name: 'Vanessas Änderungen' },
    ],
  },
  {
    id: 'nav',
    name: 'Navigation',
    options: [
      { id: '0', name: 'Aktuell' },
      { id: '1', name: 'Ohne Überschrift' },
      { id: '2', name: 'Nur Titel' },
    ],
  },
  {
    id: 'hero',
    name: 'Hero',
    page: 'home',
    options: [
      { id: 'alt', name: 'Alter Hero (Startseite)' },
      { id: '0', name: 'Kamera' },
      { id: '1', name: 'Linie', hidden: true },
      { id: '5', name: 'Reihen' },
      { id: '7', name: 'Glas', hidden: true },
      { id: '8', name: 'Glas mit Markenkern', hidden: true },
      { id: '8.3b', name: 'Aluminium glänzend', hidden: true },
      { id: '9.2', name: 'Flächen', hidden: true },
      { id: '9.3', name: 'Körnung', hidden: true },
      { id: '11.1', name: 'Aluminium matt', hidden: true },
      { id: '11.4', name: 'Aluminium schlicht', hidden: true },
    ],
  },
];

/** The groups, with the options that are not hidden. */
export const draftGroups = allGroups.map((group) => ({ ...group, options: group.options.filter((option) => !option.hidden) }));
