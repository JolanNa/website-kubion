import type { ImageMetadata } from 'astro';
import type { Locale } from '../config';
import { localizedPath, type PageKey } from '../i18n/routes';
import { MEGA_MENU, useTranslations, type MegaId, type MegaPanel } from '../i18n/ui';
import { getProjekte, getTeam, projektPath } from './content';
import { requireImage, resolveImage } from './images';

/**
 * What the header's menus show (Header.astro): copy from MEGA_MENU, the projects
 * from the projekte collection, and the team for Über uns.
 */
export interface NavLink {
  title: string;
  description: string;
  href: string;
}

export interface NavMenu {
  id: MegaId;
  label: string;
  /** The current page belongs to this menu. */
  active: boolean;
  heading: MegaPanel['heading'];
  links: NavLink[];
  card: MegaPanel['card'] & { href: string };
}

export interface NavTeam {
  photo: ImageMetadata;
  faces: ImageMetadata[];
  /** The faces taking turns in the contact button: the first four of the team. */
  contactFaces: ImageMetadata[];
}

/** `covers` lists further pages a menu links to, so its item stays marked on them. */
const SECTIONS: { id: MegaId; label: 'nav.leistungen' | 'nav.projekte' | 'nav.ueberUns'; page: PageKey; covers: PageKey[] }[] = [
  { id: 'leistungen', label: 'nav.leistungen', page: 'leistungen', covers: [] },
  { id: 'projekte', label: 'nav.projekte', page: 'projekte', covers: [] },
  { id: 'about', label: 'nav.ueberUns', page: 'ueber-uns', covers: ['karriere'] },
];

/** The current path without `.html` or a trailing slash. */
export function cleanPathname(pathname: string): string {
  return pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/\/+$/, '') || '/';
}

export async function getNavTeam(locale: Locale): Promise<NavTeam> {
  const team = await getTeam(locale);
  const faces = team.map((member) => resolveImage(member.data.photo)).filter((image) => !!image);
  return {
    photo: requireImage('/src/assets/uploads/ueber-uns/gruendungsteam-eckig.jpg', 'src/lib/navMenu.ts'),
    faces,
    contactFaces: faces.slice(0, 4),
  };
}

export async function getNavMenus(locale: Locale, pathname: string): Promise<NavMenu[]> {
  const t = useTranslations(locale);
  const current = cleanPathname(pathname);
  const isActive = (key: PageKey) => {
    const href = localizedPath(key, locale);
    return current === href || current.startsWith(`${href}/`);
  };

  const projekte: NavLink[] = (await getProjekte(locale)).map((project) => {
    const { navTitle, title, technology, industry, kind, detail } = project.data;
    return {
      title: navTitle ?? title,
      description: [technology, industry ?? (kind === 'forschung' ? t('projekte.research') : undefined)]
        .filter(Boolean)
        .join(' · '),
      href: detail
        ? projektPath(project, locale)
        : `${localizedPath('projekte', locale)}${kind === 'forschung' ? '#forschung' : ''}`,
    };
  });

  return SECTIONS.map(({ id, label, page, covers }) => {
    const mega = MEGA_MENU[locale][id];
    return {
      id,
      label: t(label),
      heading: mega.heading,
      active: [page, ...covers].some(isActive),
      links:
        id === 'projekte'
          ? projekte
          : mega.items.map((item) => ({
              title: item.title,
              description: item.description,
              href: `${localizedPath(item.page, locale)}${item.anchor ? `#${item.anchor}` : ''}`,
            })),
      card: { ...mega.card, href: localizedPath(page, locale) },
    };
  });
}
