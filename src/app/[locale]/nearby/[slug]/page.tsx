import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NearbyPlaces from '@/components/NearbyPlaces';
import siteConfig from '@/config/site';
import { newPlaces, places, visitDetails } from '@/data/kaunas-places';
import { extraQuestions, postedVisitorInfo, visitPlans } from '@/data/nearby-planning';
import type { Locale } from '@/i18n/routing';

const visitorLinkLabels: Record<string, string> = {
  "Basilica rooftop terrace": "圣殿屋顶露台",
  "Cathedral parish": "主教座堂堂区",
  "Church schedule": "教堂开放与礼拜时间",
  "Church": "教堂网站",
  "Historical Presidential Palace": "立陶宛历史总统府",
  "House of Perkūnas": "佩尔库纳斯之家",
  "Kaunas Cinema Centre Romuva": "考纳斯罗穆瓦电影中心",
  "Kaunas Buses": "考纳斯公交公司",
  "Kaunas Sports Hall": "考纳斯体育馆",
  "Sugihara House": "杉原千亩故居博物馆",
  "Kaunas City Museum": "考纳斯市博物馆",
  "Kaunas IN": "考纳斯旅游资讯",
  "Kaunas Like Bike": "考纳斯骑行指南",
  "Kaunas Ninth Fort Museum": "考纳斯第九堡博物馆",
  "Kaunas architecture guide": "考纳斯建筑指南",
  "Kaunas architecture research": "考纳斯建筑研究",
  "Kaunas modernist guide": "考纳斯现代主义建筑指南",
  "Lithuania Travel": "立陶宛旅游资讯",
  "Lithuanian Ministry of Culture": "立陶宛文化部",
  "Lithuanian Zoological Garden": "立陶宛动物园",
  "M. K. Čiurlionis National Museum of Art": "丘尔廖尼斯国家艺术博物馆",
  "National Institute of Architecture": "国家建筑研究所",
  "Pamatyk Lietuvoje": "探索立陶宛（Pamatyk Lietuvoje）",
  "Pažaislis Culture and Tourism Centre": "帕扎伊斯利斯文化与旅游中心",
  "Romuva tickets": "罗穆瓦电影院购票",
  "Science Island": "科学岛探索馆",
  "VMU Botanical Garden": "维陶塔斯大帝大学植物园",
  "Vytautas the Great War Museum": "维陶塔斯大帝战争博物馆",
  "Kaunas City Municipality": "考纳斯市政府",
  "Universal Lithuanian Encyclopedia": "立陶宛百科全书"
};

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
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
  const isNew = newPlaces.some((item) => item.slug === slug);
  const heading = 'mb-3 font-display text-2xl font-semibold';
  const photo = place.photo;
  const licenseUrl = photo?.license === 'CC0'
    ? 'https://creativecommons.org/publicdomain/zero/1.0/'
    : `https://creativecommons.org/licenses/by-sa/${photo?.license}/`;
  const details = visitDetails[slug]?.[locale];
  if (!details) notFound();
  const posted = postedVisitorInfo[slug]?.[locale];
  const hoursLabel = posted?.hoursLabel ?? details.hoursLabel;
  const hours = posted?.hours ?? details.hours;
  const admission = posted?.admission ?? details.admission;
  const extraQuestion = extraQuestions[slug]?.[locale];
  const questions = [...guide.faq, ...details.faq, ...(extraQuestion ? [extraQuestion] : [])];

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
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={map} className="font-semibold underline">{en ? 'Google Maps ratings and reviews' : '查看 Google 地图评分与评价'}</a>
              <span>{hoursLabel}</span>
              <a href={map} className="font-semibold underline">{en ? 'Open location in Google Maps' : '在 Google 地图查看位置'}</a>
            </div>
            <p className="mt-4">{place.area}</p>
          </div>
        </section>
        <article className="section-padding">
          <div className="mx-auto max-w-4xl space-y-8 leading-relaxed">
            {isNew && (
              <section className="rounded-xl p-5" style={{ background: 'var(--bg-tertiary)' }}>
                <h2 className={heading}>{en ? `About ${guide.name}` : `关于${guide.name}`}</h2>
                <p>{guide.management}</p>
              </section>
            )}
            <section>
              <h2 className={heading}>{en ? `Discover ${guide.name}` : `探索${guide.name}`}</h2>
              <p>{details.introduction}</p>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Visit tips' : '游览建议'}</h2>
              <p>{guide.visit}</p>
              {visitPlans[slug] && <p className="mt-3">{visitPlans[slug][locale]}</p>}
            </section>
            <section>
              <h2 className={heading}>{en ? 'Highlights' : '景区特色'}</h2>
              <ul className="list-disc space-y-2 pl-6">
                {details.highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
            {!isNew && (
              <section>
                <h2 className={heading}>{en ? `About ${guide.name}` : `关于${guide.name}`}</h2>
                <p>{guide.management}</p>
              </section>
            )}
            <section>
              <h2 className={heading}>{en ? 'Basic information' : '基本资料'}</h2>
              <table className="w-full text-left" style={{ background: 'var(--bg-tertiary)' }}>
                <tbody>
                  {[
                    [en ? 'Local name' : '当地名称', place.localName],
                    [en ? 'Attraction type' : '景点类型', details.kind],
                    [en ? 'Address or approach' : '地址或入口', place.area],
                    [en ? 'Opening or visiting window' : '开放或游览时段', hoursLabel],
                    [en ? 'Admission' : '入场与门票', admission],
                    [en ? 'Suggested visit duration' : '建议停留', details.duration],
                  ].map(([label, value]) => (
                    <tr key={label} className="border-b" style={{ borderColor: 'var(--border-color)' }}>
                      <th scope="row" className="p-3 align-top sm:w-1/3">{label}</th>
                      <td className="p-3">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Opening hours and visiting times' : '开放时间与游览时段'}</h2>
              <p>{hours}</p>
              {posted && (
                <a className="mt-2 inline-block underline" href="https://www.zoosodas.lt/en/contacts/">{en ? "Zoo opening times" : "园方开放时间"}</a>
              )}
            </section>
            <section>
              <h2 className={heading}>{en ? 'Admission and ticket prices' : '门票价格'}</h2>
              <p>{admission}</p>
              {posted && (
                <a className="mt-2 inline-block underline" href="https://www.zoosodas.lt/kainos/">{en ? "Zoo ticket prices and discounts" : "园方票价与优惠"}</a>
              )}
            </section>
            <section>
              <h2 className={heading}>{en ? 'Getting there' : '交通方式'}</h2>
              <p>{guide.access}</p>
              <a className="mt-2 mr-4 inline-block underline" href={directions}>{en ? 'Route to this entrance' : '导航至该入口'}</a>
              <a className="mt-2 inline-block underline" href="https://www.stops.lt/kaunas/">{en ? 'Kaunas public transport timetables' : '考纳斯公共交通时刻表'}</a>
            </section>
            <section>
              <h2 className={heading}>{en ? 'History and what to look for' : '发现魅力'}</h2>
              <p>{guide.highlights}</p>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Walk through the site' : '游览路线'}</h2>
              <ol className="list-decimal space-y-2 pl-6">
                {guide.route.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Before you go' : '游览须知'}</h2>
              <p>{details.care}</p>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Photo stop' : '拍照机位'}</h2>
              <p>{guide.photo}</p>
              {photo && (
                <figure className="mt-5">
                  <img
                    src={`/nearby/${slug}.${photo.extension ?? 'jpg'}`}
                    alt={photo.caption[locale]}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className="h-auto max-h-[34rem] w-auto max-w-full rounded-xl"
                  />
                  <figcaption className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {photo.caption[locale]} · <a className="underline" href={photo.source}>{photo.author}</a>
                    {photo.license !== 'attribution' && (
                      <>
                        {' · '}
                        <a className="underline" href={licenseUrl}>
                          {photo.license === 'CC0' ? 'CC0' : `CC BY-SA ${photo.license}`}
                        </a>
                      </>
                    )}
                  </figcaption>
                </figure>
              )}
            </section>
            <section>
              <h2 className={heading}>{en ? 'Where to stay' : '住宿建议'}</h2>
              <p>{details.stay}</p>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Visitor reviews' : '游客评价'}</h2>
              <a href={map} className="underline">{en ? `Read reviews for ${guide.name} on Google Maps` : `在 Google 地图查看${guide.name}的游客评价`}</a>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Address and navigation' : '交通指南'}</h2>
              <p>{place.localName} · {place.area}</p>
              <a href={directions} className="mt-2 inline-block underline">{en ? 'Directions in Google Maps' : '在 Google 地图规划路线'}</a>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Frequently asked questions' : '常见问题'}</h2>
              <dl className="space-y-4">
                {questions.map(([question, answer]) => (
                  <div key={question}>
                    <dt className="font-semibold">{question}</dt>
                    <dd>{answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h2 className={heading}>{en ? 'Visitor information links' : '景点网站与游览资讯'}</h2>
              <ul className="list-disc space-y-1 pl-6">
                {place.sources.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} className="underline">
                      {en ? label : (visitorLinkLabels[label] ?? label)}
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
