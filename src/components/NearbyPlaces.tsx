import Link from 'next/link';
import type { Locale } from '@/i18n/routing';
import { newPlaces, places } from '@/data/kaunas-places';

const nearbyRouteStops: Record<string, string[]> = {
  'eiguliai-hillfort': ['juozas-gruodis-house', 'petrauskas-house'],
  'juozas-gruodis-house': ['eiguliai-hillfort', 'petrauskas-house'],
  'petrauskas-house': ['juozas-gruodis-house', 'oak-grove', 'kaunas-sports-hall', 'sugihara-house'],
  'oak-grove': ['petrauskas-house', 'kaunas-sports-hall'],
  'kaunas-sports-hall': ['oak-grove', 'petrauskas-house', 'sugihara-house'],
  'sugihara-house': ['kaunas-sports-hall', 'petrauskas-house', 'garrison-church', 'pienocentras'],
  'garrison-church': ['sugihara-house', 'pienocentras'],
  'pienocentras': ['sugihara-house', 'garrison-church', 'romuva-cinema', 'kaunas-central-post-office'],
  'romuva-cinema': ['pienocentras', 'kaunas-central-post-office'],
  'kaunas-central-post-office': ['pienocentras', 'romuva-cinema'],
};

export default function NearbyPlaces({
  locale,
  current,
  full = false,
}: {
  locale: Locale;
  current?: string;
  full?: boolean;
}) {
  const en = locale === 'en';
  const list = places.filter(({ slug }) => slug !== current);

  const routeStops = current ? (nearbyRouteStops[current] ?? []) : [];
  const featured = current ? list.slice(0, 6) : [...list.slice(0, 6), ...newPlaces];

  return (
    <section className="section-padding" id="nearby">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-6 font-display text-3xl font-semibold">
          {en ? 'Explore nearby places' : '周边游览'}
        </h2>
        {routeStops.length > 0 && (
          <nav className="mb-6" aria-label={en ? 'Continue your walk' : '顺游路线'}>
            <h3 className="mb-2 font-semibold">{en ? 'Continue your walk' : '顺游路线'}</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {routeStops.map((slug) => {
                const stop = places.find((place) => place.slug === slug);
                return stop && (
                  <li key={slug}>
                    <Link href={`/${locale}/nearby/${slug}`} className="underline">{stop.guide[locale].name}</Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
        <ul className="grid gap-4 sm:grid-cols-2">
          {(full ? list : featured).map(({ slug, guide }) => (
            <li key={slug}>
              <Link
                className="block h-full rounded-xl p-5 hover:underline"
                style={{ background: 'var(--bg-tertiary)' }}
                href={`/${locale}/nearby/${slug}`}
              >
                <span className="font-display text-xl font-semibold">{guide[locale].name}</span>
                <p className="mt-2" style={{ color: 'var(--text-secondary)' }}>{guide[locale].summary}</p>
              </Link>
            </li>
          ))}
        </ul>
        {!full && (
          <Link className="mt-5 inline-block font-semibold underline" href={`/${locale}/nearby`}>
            {en ? 'See the full Kaunas guide' : '查看考纳斯景点目录'}
          </Link>
        )}
      </div>
    </section>
  );
}
