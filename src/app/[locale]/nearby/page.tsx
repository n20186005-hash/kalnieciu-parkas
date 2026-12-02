import type { Metadata } from 'next';
import Link from 'next/link';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NearbyPlaces from '@/components/NearbyPlaces';
import siteConfig from '@/config/site';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const title = locale === 'en' ? 'Places to visit near Kalniečių Park | Kaunas' : '卡尔涅丘公园周边景点 | 考纳斯';
  const description = locale === 'en'
    ? 'Plan a visit to the parks and landmarks of Kaunas from Kalniečių Park.'
    : '从卡尔涅丘公园出发，查找考纳斯的城市公园和景点。';
  const url = `${siteConfig.baseUrl}/${locale}/nearby`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${siteConfig.baseUrl}/en/nearby`,
        zh: `${siteConfig.baseUrl}/zh/nearby`,
        'x-default': `${siteConfig.baseUrl}/en/nearby`,
      },
    },
    openGraph: { title, description, url },
  };
}

export default async function NearbyIndex({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const en = locale === 'en';

  return (
    <>
      <Header subpage />
      <main className="pt-24">
        <section className="section-padding" style={{ background: 'var(--bg-tertiary)' }}>
          <div className="mx-auto max-w-4xl">
            <Link href={`/${locale}`} className="underline">Kalniečių parkas</Link>
            <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
              {en ? 'A guide to Kaunas from Kalniečių Park' : '从卡尔涅丘公园出发游考纳斯'}
            </h1>
            <p className="mt-5 text-lg" style={{ color: 'var(--text-secondary)' }}>
              {en ? 'Find a place for your next walk and check where to arrive before you set out.' : '挑选下一站，出发前查好入口和步行路线。'}
            </p>
          </div>
        </section>
        <NearbyPlaces locale={locale} full />
      </main>
      <Footer />
    </>
  );
}
