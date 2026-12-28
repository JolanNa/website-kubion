import type { Locale } from '../config';
import { localizedPath, type PageKey } from '../i18n/routes';
import { useTranslations, type UIKey } from '../i18n/ui';
import { getNavMenus, type NavMenu } from './navMenu';

/**
 * What the footer shows. Services and projects are the ones from the header's
 * menus (navMenu.ts), so a page added there also appears down here.
 */
export const COMPANY = {
  name: 'kubion GmbH',
  street: 'Albert-Einstein-Str. 1',
  city: '49076 Osnabrück',
  phone: '+49 (0) 541 20280 830',
  phoneHref: 'tel:+4954120280830',
  email: 'info@kubion.io',
  emailHref: 'mailto:info@kubion.io',
  linkedin: 'https://www.linkedin.com/company/kubion-gmbh/',
};

export interface FooterLink {
  title: string;
  href: string;
  /** Leads to another site; opens in a new tab. */
  external?: boolean;
}

export interface FooterGroup {
  /** The overview page. It is the heading of the links below it. */
  overview: FooterLink;
  links: FooterLink[];
}

export async function getFooter(locale: Locale) {
  const t = useTranslations(locale);
  const menus = await getNavMenus(locale, '/');
  const menuLinks = (id: NavMenu['id']): FooterLink[] =>
    menus.find((menu) => menu.id === id)!.links.map(({ title, href }) => ({ title, href }));
  const page = (key: PageKey, label: UIKey): FooterLink => ({ title: t(label), href: localizedPath(key, locale) });

  const groups: FooterGroup[] = [
    { overview: page('leistungen', 'nav.leistungen'), links: menuLinks('leistungen') },
    {
      overview: page('projekte', 'nav.projekte'),
      // Projects without a page of their own only lead to the overview, as the heading does.
      links: menuLinks('projekte').filter((link) => !link.href.includes('#')),
    },
    {
      overview: page('ueber-uns', 'nav.ueberUns'),
      links: [
        page('karriere', 'nav.karriere'),
        page('blog', 'nav.blog'),
        { title: 'LinkedIn', href: COMPANY.linkedin, external: true },
      ],
    },
  ];

  return {
    groups,
    contact: page('kontakt', 'footer.contact'),
    // Impressum must be reachable within two clicks from every page (§5 DDG).
    legal: [page('impressum', 'nav.impressum'), page('datenschutz', 'nav.datenschutz')],
  };
}
