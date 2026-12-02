import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NearbyPlaces from '@/components/NearbyPlaces';
import siteConfig from '@/config/site';
import { places } from '@/data/nearby';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = places.find((item) => item.slug === slug);
  if (!place) notFound();

  const { name, summary } = place.guide[locale];
  const url = `${siteConfig.baseUrl}/${locale}/nearby/${slug}`;
  const title = locale === 'en' ? `${name} | Kaunas visitor guide` : `${name} | 考纳斯游览指南`;

  return {
    title,
    description: summary,
    alternates: {
      canonical: url,
      languages: {
        en: `${siteConfig.baseUrl}/en/nearby/${slug}`,
        zh: `${siteConfig.baseUrl}/zh/nearby/${slug}`,
        'x-default': `${siteConfig.baseUrl}/en/nearby/${slug}`,
      },
    },
    openGraph: { title, description: summary, url },
  };
}

export default async function NearbyDetail({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find((item) => item.slug === slug);
  if (!place) notFound();

  setRequestLocale(locale);
  const guide = place.guide[locale];
  const en = locale === 'en';
  const query = encodeURIComponent(`${place.localName}, ${place.area}, Lithuania`);
  const map = `https://www.google.com/maps/search/?api=1&query=${query}`;
  const heading = 'mb-3 font-display text-2xl font-semibold';
  const photo = place.photo;

  return (
    <>
      <Header subpage />
      <main className="pt-24">
        <section className="section-padding" style={{ background: 'var(--bg-tertiary)' }}>
          <div className="mx-auto max-w-4xl">
            <nav className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-label={en ? 'Page links' : '页面链接'}>
              <Link href={`/${locale}`} className="underline">Kalniečių parkas</Link>
              <Link href={`/${locale}/nearby`} className="underline">{en ? 'Nearby places' : '周边景点'}</Link>
            </nav>
            <h1 className="mt-5 font-display text-4xl font-semibold sm:text-5xl">{guide.name}</h1>
            <p className="mt-4 text-xl" style={{ color: 'var(--text-secondary)' }}>{guide.summary}</p>
            <p className="mt-4">{place.area}</p>
            <a href={map} className="mt-3 inline-block font-semibold underline">{en ? 'Open in Google Maps' : '在 Google 地图查看'}</a>
          </div>
        </section>
        <article className="section-padding">
          <div className="mx-auto max-w-4xl space-y-8 leading-relaxed">
            <section>
              <h2 className={heading}>{en ? `About ${guide.name}` : `关于${guide.name}`}</h2>
              <p>{guide.management}</p>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Plan your visit' : '游览建议'}</h2>
              <p>{guide.visit}</p>
              <dl className="mt-4 grid gap-1 rounded-xl p-5 sm:grid-cols-[auto_1fr] sm:gap-x-8" style={{ background: 'var(--bg-tertiary)' }}>
                <dt className="font-semibold">{en ? 'Local name' : '当地名称'}</dt><dd>{place.localName}</dd>
                <dt className="font-semibold">{en ? 'Location' : '地点'}</dt><dd>{place.area}</dd>
              </dl>
            </section>
            <section>
              <h2 className={heading}>{en ? 'What to look for' : '景点特色'}</h2>
              <p>{guide.highlights}</p>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Getting there' : '交通方式'}</h2>
              <p>{guide.access}</p>
              <a className="mt-2 inline-block underline" href="https://www.stops.lt/kaunas/">{en ? 'Kaunas public transport timetables' : '考纳斯公共交通时刻表'}</a>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Walk through the site' : '游览路线'}</h2>
              <ol className="list-decimal space-y-2 pl-6">
                {guide.route.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Photo stop' : '拍照机位'}</h2>
              <p>{guide.photo}</p>
              {photo && (
                <figure className="mt-5">
                  <img
                    src={`/nearby/${slug}.jpg`}
                    alt={photo.caption[locale]}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className="h-auto max-h-[34rem] w-auto max-w-full rounded-xl"
                  />
                  <figcaption className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {photo.caption[locale]} · <a className="underline" href={photo.source}>{photo.author}</a>
                    {' · '}
                    <a className="underline" href={`https://creativecommons.org/licenses/by-sa/${photo.license}/`}>CC BY-SA {photo.license}</a>
                  </figcaption>
                </figure>
              )}
            </section>
            <section>
              <h2 className={heading}>{en ? 'Frequently asked questions' : '常见问题'}</h2>
              <dl className="space-y-4">
                {guide.faq.map(([question, answer]) => (
                  <div key={question}>
                    <dt className="font-semibold">{question}</dt>
                    <dd>{answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Visitor reviews and directions' : '游客评价与导航'}</h2>
              <a href={map} className="underline">{en ? `${guide.name} on Google Maps` : `在 Google 地图查看${guide.name}`}</a>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Sources' : '资料来源'}</h2>
              <ul className="list-disc space-y-1 pl-6">
                {place.sources.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} className="underline">
                      {locale === 'zh' && label === 'Kaunas City Municipality' ? '考纳斯市政府' : label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
        <NearbyPlaces locale={locale} current={slug} />
      </main>
      <Footer />
    </>
  );
}
