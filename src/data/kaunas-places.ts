import { places as existingPlaces, type Place } from './nearby';
import { visitDetails as existingDetails } from './visit-details';
import type { Locale } from '@/i18n/routing';

type LocalVisit = Place['guide'][Locale] & {
  introduction: string;
  kind: string;
  duration: string;
  hours: string;
  admission: string;
  sights: [string, string, string];
  care: string;
  stay: string;
};

type Addition = Omit<Place, 'guide' | 'photo'> & {
  photo: NonNullable<Place['photo']> & { extension?: 'webp' };
  guide: Record<Locale, LocalVisit>;
};

const additions: Addition[] = [
  {
    slug: 'juozas-gruodis-house',
    localName: 'Juozo Gruodžio namai',
    area: 'Salako g. 18, Kaunas',
    photo: {
      extension: 'webp', width: 560, height: 311,
      caption: { en: 'Juozas Gruodis House on the wooded slope', zh: '林坡上的尤奥扎斯·格鲁奥迪斯故居' },
      source: 'https://kaunasin.lt/en/what-to-do/kaunas-city-museum-juozas-gruodis-house-2/',
      author: 'Kaunas IN', license: 'attribution',
    },
    sources: [
      { label: 'Kaunas City Museum', href: 'https://kaunomuziejus.lt/en/plan-your-visit-to-juozas-gruodis-house/' },
    ],
    guide: {
      en: {
        name: 'Juozas Gruodis House',
        summary: 'Visit a composer’s wooden home at the foot of Eiguliai Hillfort.',
        introduction: 'Step inside from the timber porch to meet the composer through the rooms where he and Stasė lived. Leave time on the way out to look back at the house from the slope.',
        management: 'Kaunas City Museum operates this house museum, where composer, conductor and teacher Juozas Gruodis lived with his wife Stasė. Built in 1932, the timber home brings Lithuanian folk ornament into the architecture of interwar Kaunas.',
        highlights: 'Architect Feliksas Vizbaras fitted the house to the wooded slope. From the approach, look for the five wooden posts supporting the balcony, the decorated window surrounds and the changing height of the house as the ground falls away.',
        access: 'Use Salako Street 18 for the museum entrance. For a combined trip, route to the adjacent Eiguliai Hillfort separately, especially if you want to avoid making the hillside paths part of your approach.',
        visit: 'Allow 30–45 minutes, and bring cash for the ticket office. Start with the façade while you are outside, then use the exhibition to put Gruodis’s work in context.',
        route: ['Find number 18 on Salako Street and pause in front of the porch.', 'Go inside to explore the composer’s work and home life.', 'Return to the street or continue to the hillfort using its separate map pin.'],
        photo: 'Frame the porch from the approach. Include the slope along one edge of the image to show how the building sits in the landscape.',
        kind: 'House museum', duration: '30–45 minutes',
        hours: 'Tue–Fri 10:00–18:00, Sat 10:00–17:00. Closed Mon and Sun. On the last Tuesday of the month, the museum opens at noon.',
        admission: '€4 regular, €2 for eligible concessions. The ticket office accepts cash and stops selling tickets 30 minutes before closing.',
        sights: ['Timber porch and balcony', 'Folk-inspired window decoration', 'Composer’s life and work'],
        care: 'Check the museum’s holiday schedule if you are planning a visit around a public holiday.',
        stay: 'Central Kaunas is a practical base if you are pairing the house with the Old Town museums. Start in Eiguliai if you want to see the hillfort on the same outing.',
        faq: [['Can I pay by card?', 'Bring cash for this branch.'], ['Does it open on Sundays?', 'It is closed on Sundays and Mondays.'], ['When is the last admission?', 'Buy your ticket at least 30 minutes before closing.'], ['What should I look for at the entrance?', 'Look up at the five posts below the balcony and the folk motifs around the windows.'], ['What can I visit next?', 'Use the separate Eiguliai Hillfort map pin to plan a walk to the adjacent earthwork.']],
      },
      zh: {
        name: '尤奥扎斯·格鲁奥迪斯故居',
        summary: '在埃古利艾山堡脚下，走进立陶宛作曲家的木屋。',
        introduction: '从木门廊进屋，沿着格鲁奥迪斯夫妇当年的生活空间看展。出门后再从坡边回望整座房子。',
        management: '故居由考纳斯市博物馆运营。作曲家、指挥家兼教师尤奥扎斯·格鲁奥迪斯曾与妻子斯塔塞住在这里。这座木屋建于 1932 年，把立陶宛民间装饰融入了考纳斯两次世界大战之间的住宅建筑。',
        highlights: '建筑师费利克萨斯·维兹巴拉斯顺着林坡设计了这座房子。沿入口小路走，找找撑起阳台的五根木柱和窗边的装饰，再看看房子如何随着坡势显出不同高度。',
        access: '导航至 Salako 街 18 号找故居入口。连游埃古利艾山堡时，请另用山堡的地图位置规划路线，方便按自己的体力选择是否走坡地小径。',
        visit: '预留 30–45 分钟，带现金买票。先进院看看木屋外观，再从展览认识格鲁奥迪斯的创作和生活。',
        route: ['沿 Salako 街找到 18 号，在门廊前停看。', '进馆了解作曲家的创作与家庭生活。', '回到街上，或按山堡的地图位置继续步行。'],
        photo: '从入口小路取景，把门廊和一侧的山坡放进同一画面，更容易拍出木屋与坡地的关系。',
        kind: '名人故居', duration: '30–45 分钟',
        hours: '周二至周五 10:00–18:00，周六 10:00–17:00，周一和周日闭馆。每月最后一个周二中午开馆。',
        admission: '普通票 4 欧元，符合条件的优惠票 2 欧元。售票处收现金，闭馆前 30 分钟停售。',
        sights: ['木柱门廊与阳台', '带民间纹样的窗饰', '作曲家的生平与创作'],
        care: '在公共假日附近到访，可先查看博物馆公布的节日安排。',
        stay: '打算连逛老城博物馆，可住考纳斯市中心。同一天还要走山堡，可以从埃古利艾这一带开始。',
        faq: [['能刷卡吗？', '此分馆请带现金购票。'], ['周日开馆吗？', '周日和周一闭馆。'], ['最晚几点买票？', '请在闭馆前至少 30 分钟买票。'], ['入口有哪些细节值得看？', '抬头看阳台下的五根木柱，再找找窗边的民间纹样。'], ['还能顺游哪一站？', '旁边是埃古利艾山堡，按山堡自己的地图入口规划步行路线。']],
      },
    },
  },
  {
    slug: 'petrauskas-house',
    localName: 'Miko ir Kipro Petrauskų namai',
    area: 'K. Petrausko g. 31, Kaunas',
    photo: {
      width: 729, height: 820,
      caption: { en: 'Exhibition room at the Petrauskas House', zh: '彼得劳斯卡斯故居内的展室' },
      author: 'Kaunas IN', license: 'attribution',
      source: 'https://kaunasin.lt/en/what-to-do/kaunas-city-museum-mikas-and-kipras-petrauskas-house/',
    },
    sources: [
      { label: 'Kaunas City Museum', href: 'https://kaunomuziejus.lt/en/plan-your-visit-to-mikas-and-kipras-petrauskas-house/' },
    ],
    guide: {
      en: {
        name: 'Mikas and Kipras Petrauskas House',
        summary: 'Step into a recreated interwar apartment and follow two brothers into the world of Lithuanian opera.',
        introduction: 'The apartment gives you a sense of the brothers’ daily lives before the theatre exhibition takes you into the world of performers and stage productions.',
        management: 'Kaunas City Museum operates this branch at the former home of composer Mikas and opera singer Kipras Petrauskas. Alongside the recreated apartment, the museum presents the history of Lithuanian music and theatre.',
        highlights: 'A. Golovinskis designed the house in 1924. Start with the scale and arrangement of the domestic rooms, then see how the theatre displays shift the story from the family home to public stages.',
        access: 'Look for K. Petrausko Street 31 in Žaliakalnis. For a second stop outdoors, use the separate Ąžuolynas Oak Grove map pin.',
        visit: 'Leave 45–60 minutes for the apartment and the theatre displays. If you have a tighter schedule, begin with the reconstructed rooms.',
        route: ['Orient yourself at the house frontage on K. Petrausko Street.', 'Walk through the reconstructed apartment.', 'Continue to the theatre displays to follow the work of singers, artists and stage productions.'],
        photo: 'Step back on the public pavement for a view of the house in its street setting. Ask staff before photographing exhibition objects indoors.',
        kind: 'Music and theatre museum', duration: '45–60 minutes',
        hours: 'Tue–Fri 10:00–18:00, Sat 10:00–17:00. Closed Mon and Sun. The last Tuesday of the month opens at noon.',
        admission: '€4 regular, €2 for eligible concessions. Pay by cash or card up to 30 minutes before closing.',
        sights: ['Reconstructed interwar interior', 'Lithuanian opera and theatre', '1924 house in Žaliakalnis'],
        care: 'Check the museum calendar for current exhibitions and holiday hours.',
        stay: 'Stay in central Kaunas if you plan to see this house and the city’s other music or art museums.',
        faq: [['Does the ticket office take cards?', 'Yes, it also accepts cash.'], ['What should I see with only half an hour?', 'Focus on the reconstructed apartment.'], ['Can I visit on a Monday?', 'The branch is closed on Mondays and Sundays.'], ['What is the latest time to buy a ticket?', 'Ticket sales end 30 minutes before closing.'], ['Where can I walk afterwards?', 'Continue to Ąžuolynas Oak Grove using its own map pin.']],
      },
      zh: {
        name: '米卡斯与基普拉斯·彼得劳斯卡斯故居',
        summary: '从复原的战间期公寓走进两兄弟的音乐生涯，认识立陶宛歌剧。',
        introduction: '先从公寓里的家具和陈设认识两兄弟的日常，再到戏剧展区看演员与舞台制作。',
        management: '故居由考纳斯市博物馆运营，曾是作曲家米卡斯和歌剧演唱家基普拉斯·彼得劳斯卡斯的家。馆内既保留了复原的公寓，也设有介绍立陶宛音乐与戏剧史的展览。',
        highlights: '房屋由 A. 戈洛温斯基斯设计，建于 1924 年。先看看日常居室的尺度和布局，再去剧场展区，沿着展陈从两兄弟的家庭生活走到他们熟悉的舞台。',
        access: '前往 Žaliakalnis 街区的 K. Petrausko 街 31 号。想再安排一站户外游览，可用 Ąžuolynas 橡树林的独立地图位置导航。',
        visit: '为居室和剧场展陈留 45–60 分钟。时间紧时，先看复原后的公寓。',
        route: ['先在 K. Petrausko 街认清故居门面。', '进馆看复原的公寓。', '继续到剧场展区，看歌唱家、艺术家和舞台制作的故事。'],
        photo: '站在公共人行道上退后一点，把房子和街景一起拍进画面。室内拍展品前先询问工作人员。',
        kind: '音乐与戏剧博物馆', duration: '45–60 分钟',
        hours: '周二至周五 10:00–18:00，周六 10:00–17:00，周一和周日闭馆。每月最后一个周二中午开馆。',
        admission: '普通票 4 欧元，符合条件的优惠票 2 欧元。闭馆前 30 分钟停售，可付现金或刷卡。',
        sights: ['复原的战间期居室', '立陶宛歌剧与戏剧', 'Žaliakalnis 街区的 1924 年住宅'],
        care: '可先在博物馆日历查看当期展览与节日开放时间。',
        stay: '行程还包括考纳斯其他音乐或艺术博物馆时，住市中心方便串游。',
        faq: [['售票处能刷卡吗？', '可以，也收现金。'], ['只有半小时先看哪里？', '先看复原的公寓。'], ['周一能参观吗？', '周一和周日闭馆。'], ['最迟什么时候能买票？', '闭馆前 30 分钟停止售票。'], ['参观后去哪儿散步？', '可以用 Ąžuolynas 橡树林的独立地图位置安排下一站。']],
      },
    },
  },
  {
    slug: 'aleksotas-funicular',
    localName: 'Aleksoto funikulierius',
    area: 'Amerikos Lietuvių g. 6, Kaunas',
    photo: {
      width: 820, height: 615,
      caption: { en: 'Aleksotas Funicular in August 2026', zh: '2026 年 8 月的阿莱克索塔斯缆车' },
      author: 'CD', license: '4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Aleksoto_funikulierius_2026c.jpg',
    },
    sources: [
      { label: 'Kaunas Buses', href: 'https://kaunoautobusai.lt/aleksoto-funikulieriuje-patogesnis-atsiskaitymas-ir-naujos-kainos/' },
      { label: 'Kaunas IN', href: 'https://kaunasin.lt/en/what-to-see/aleksotas-funicular/' },
    ],
    guide: {
      en: {
        name: 'Aleksotas Funicular',
        summary: 'Ride the hillside railway from the Nemunas crossing to the Aleksotas overlook.',
        introduction: 'Start by the Nemunas crossing. The short climb changes the view from the riverbank to the roofs of the Old Town across the water.',
        management: 'The city bus company Kauno autobusai operates the funicular and publishes fares and payment options. The railway opened in 1935 to improve connections between central Kaunas and the growing Aleksotas neighbourhood.',
        highlights: 'The cars were made in Kaunas on Swiss frames. Watch how the track climbs the hillside from the bridge approach, then look for the observation deck beside the upper station.',
        access: 'From the Old Town, cross Vytautas the Great Bridge on foot and navigate to Amerikos Lietuvių Street 6 for the lower station.',
        visit: 'Plan 20–40 minutes including the viewpoint. Arrive before noon or after 13:00 to avoid the scheduled midday break.',
        route: ['Start at the lower station near the bridge.', 'Ride uphill and look back along the tracks from the passenger area.', 'Walk to the Aleksotas Observation Deck, then decide whether to ride down.'],
        photo: 'Frame the incline from the passenger area. At the viewpoint, include the river bend below the Old Town roofline.',
        kind: 'Historic hillside railway', duration: '20–40 minutes including the viewpoint',
        hours: 'Daily 07:00–19:00 with a break from 12:00 to 13:00. Kaunas IN lists departures every 10 minutes.',
        admission: '€1.50 for a regular single ride. Bank cards, NFC devices and Žiogas are accepted.',
        sights: ['1935 hillside railway', 'Lower station by the river crossing', 'Upper station beside the lookout'],
        care: 'Stay in the marked passenger areas while you wait or take photos.',
        stay: 'Stay near the Old Town if you want to walk to the lower station across the river.',
        faq: [['When is the midday break?', 'The scheduled break runs from 12:00 to 13:00.'], ['Can I pay with a bank card?', 'Yes, or use an NFC device or Žiogas.'], ['How much is a regular single ride?', '€1.50.'], ['Where is the Old Town view?', 'At the observation deck beside the upper station.'], ['Where do I board from the Old Town?', 'Cross Vytautas the Great Bridge and use the lower station at Amerikos Lietuvių Street 6.']],
      },
      zh: {
        name: '阿莱克索塔斯缆车',
        summary: '从内穆纳斯河桥边乘上斜坡缆车，到阿莱克索塔斯山顶看老城。',
        introduction: '从内穆纳斯河桥边上车，一段短短的上坡路，就把视线从河岸带到了对面老城的屋顶。',
        management: '缆车由考纳斯公交公司 Kauno autobusai 运营，票价与支付方式由运营方公布。这条斜坡铁路于 1935 年启用，方便发展中的阿莱克索塔斯街区往返考纳斯市中心。',
        highlights: '车厢在考纳斯制造，采用瑞士车架。从桥边看轨道如何贴着山坡上升，上山后再找山顶站旁的观景台。',
        access: '从老城步行过维陶塔斯大桥，到 Amerikos Lietuvių 街 6 号的山脚站。',
        visit: '连同观景台留 20–40 分钟。可在中午前或 13:00 后乘车，避开午间停运时段。',
        route: ['从桥附近的山脚站出发。', '乘车上坡，在有标识的乘客区回望轨道。', '步行前往阿莱克索塔斯观景台，再决定是否乘车下山。'],
        photo: '在乘客区拍斜坡轨道。到观景台后，把河湾放在老城屋顶下方，能拍出两岸的层次。',
        kind: '历史斜坡铁路', duration: '含观景台 20–40 分钟',
        hours: '每天 07:00–19:00，12:00–13:00 暂停运营。考纳斯旅游资讯列出的班距为 10 分钟。',
        admission: '普通单程 1.50 欧元，支持银行卡、NFC 设备和 Žiogas。',
        sights: ['1935 年启用的斜坡铁路', '紧邻过河桥梁的山脚站', '观景台旁的山顶站'],
        care: '候车和拍照时留在有标识的乘客区域。',
        stay: '想步行过河去山脚站，可以住在考纳斯老城一带。',
        faq: [['中午几点停运？', '安排的停运时段为 12:00–13:00。'], ['可以刷银行卡吗？', '可以，也可用 NFC 设备或 Žiogas。'], ['普通单程多少钱？', '1.50 欧元。'], ['从哪里能俯瞰老城？', '到山顶站旁的观景台。'], ['从老城到哪里上车？', '过维陶塔斯大桥，到 Amerikos Lietuvių 街 6 号的山脚站。']],
      },
    },
  },
];

type NearbyPlace = Omit<Place, 'photo'> & {
  photo?: NonNullable<Place['photo']> & { extension?: 'webp' };
};

export const newPlaces: NearbyPlace[] = additions;
export const places: NearbyPlace[] = [...existingPlaces, ...newPlaces];
export const visitDetails = { ...existingDetails };

for (const { slug, guide } of additions) {
  const toDetails = (locale: Locale) => {
    const visit = guide[locale];
    const { kind, duration, hours, admission, care, stay } = visit;
    return {
      kind, duration, hours, admission, care, stay,
      introduction: visit.introduction,
      highlights: visit.sights,
      hoursLabel: hours.split('. ')[0],
      faq: [],
    };
  };
  visitDetails[slug] = { en: toDetails('en'), zh: toDetails('zh') };
}
