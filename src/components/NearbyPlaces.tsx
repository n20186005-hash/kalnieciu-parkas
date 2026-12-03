import Link from 'next/link';
import type { Locale } from '@/i18n/routing';
import { newPlaces, places } from '@/data/kaunas-places';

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

  const featured = current ? list.slice(0, 6) : [...list.slice(0, 6), ...newPlaces];

  return (
    <section className="section-padding" id="nearby">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-6 font-display text-3xl font-semibold">
          {en ? 'Explore nearby places' : '周边游览'}
        </h2>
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
