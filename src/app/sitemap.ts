import type { MetadataRoute } from 'next';
import siteConfig from '@/config/site';
import { places } from '@/data/kaunas-places';
import { routing } from '@/i18n/routing';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/nearby', ...places.map(({ slug }) => `/nearby/${slug}`)];
  const { baseUrl } = siteConfig;

  return paths.flatMap((path) => routing.locales.map((locale) => ({
    url: `${baseUrl}/${locale}${path}`,
    alternates: {
      languages: {
        en: `${baseUrl}/en${path}`,
        zh: `${baseUrl}/zh${path}`,
        'x-default': `${baseUrl}/en${path}`,
      },
    },
  })));
}
