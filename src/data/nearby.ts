import type { Locale } from '@/i18n/routing';

type Guide = {
  name: string;
  summary: string;
  management: string;
  highlights: string;
  access: string;
  visit: string;
  route: [string, string, string];
  photo: string;
  faq: [string, string][];
};

export type Place = {
  slug: string;
  localName: string;
  area: string;
  photo?: {
    caption: Record<Locale, string>;
    source: string;
    author: string;
    license: '3.0' | '4.0';
    width: number;
    height: number;
  };
  sources: { label: string; href: string }[];
  guide: Record<Locale, Guide>;
};

export const places: Place[] = [
  {
    slug: 'dainava-park',
    photo: {
      caption: { en: 'Dainava Park sign in 2026', zh: '2026 年的代纳瓦公园标识' },
      source: 'https://commons.wikimedia.org/wiki/File:Dainavos_parkas_2026.jpg',
      author: 'CD',
      license: '4.0',
      width: 960,
      height: 1280,
    },
    localName: 'Dainavos parkas',
    area: 'V. Krėvės pr. / Partizanų g., Kaunas',
    sources: [
      { label: 'Kaunas City Municipality', href: 'https://www.kaunas.lt/seniunijos/dainavos-sen/' },
      { label: 'Kaunas IN', href: 'https://visit.kaunas.lt/assets/PdfPage/6516/zaliasmiestas-LT-.pdf#page=1' },
    ],
    guide: {
      en: {
        name: 'Dainava Park',
        summary: 'A neighbourhood park in eastern Kaunas with paved paths, places to sit by the pond and separate areas for play and exercise.',
        management: 'The City of Kaunas publishes information about the park through its Dainava district office. The municipality also commissioned an inventory of the park’s trees and other vegetation.',
        highlights: 'A horticultural farm once occupied this site. Works completed in 2018 upgraded lighting and paths and added space for sports and play. The seats near the pond are a good place to pause away from the activity areas.',
        access: 'The park sits between V. Krėvės prospektas and Partizanų gatvė. Choose the entrance nearest your stop so you can start on the paved main paths.',
        visit: 'Set aside 30–45 minutes for a pond walk and allow extra time if you are coming with children. The grounds are public, with no admission ticket.',
        route: ['Enter from the street closest to your arrival stop.', 'Take a main path toward the pond and pause by the seats or shelters.', 'Continue toward the play and exercise areas or return by the paved route.'],
        photo: 'Use the pond edge and planted banks to frame a quiet scene. Keep clear of the path when stopping for a photo.',
        faq: [
          ['Is Dainava Park suitable for a short walk?', 'Yes. Walk to the pond and back on the main paths for a shorter visit.'],
          ['What can children do here?', 'The park has a children’s play area. The pond edge is better for a supervised stop.'],
          ['Which street should I use?', 'V. Krėvės prospektas and Partizanų gatvė both help orient you. Choose the approach that suits your route.'],
        ],
      },
      zh: {
        name: '代纳瓦公园',
        summary: '考纳斯东部的社区公园，铺装步道通往池塘座椅，儿童游乐区和运动区各有活动空间。',
        management: '考纳斯市政府通过代纳瓦区公所发布公园资讯，也曾委托调查园内树木和其他植被。',
        highlights: '这里曾是一处园艺农场。2018 年完成的改造更新了照明和步道，并增设运动与游乐空间。想避开活动区的热闹，可以在池塘边的座椅歇脚。',
        access: '公园位于 V. Krėvės 大道和 Partizanų 街之间。选离下车站较近的一侧进园，从铺装主步道开始走。',
        visit: '只想绕池塘走走，可留 30–45 分钟。带孩子使用游乐区时，行程可以放宽。这是公共绿地，免门票。',
        route: ['从离到达站较近的一侧进园。', '沿主步道往池塘走，在座椅或凉亭附近歇脚。', '继续前往游乐区和运动区，或沿铺装步道折返。'],
        photo: '把池塘边缘和岸边的植被放进同一画面。停下拍照时给步道上的行人留出空间。',
        faq: [
          ['只想散步一会儿，合适吗？', '合适。沿主步道走到池塘再往回走，就能安排一次简短游览。'],
          ['小朋友可以玩什么？', '园内有儿童游乐区。在池塘边停留时请照看孩子。'],
          ['从哪条街过去方便？', 'V. Krėvės 大道和 Partizanų 街都可以用来定位，按自己的来路选入口。'],
        ],
      },
    },
  },
  {
    slug: 'draugyste-park',
    photo: {
      caption: { en: 'Draugystė Park before its renovation', zh: '改造前的友谊公园' },
      source: 'https://commons.wikimedia.org/wiki/File:Draugyst%C4%97s_parkas_Kaune_2010_m.jpg',
      author: 'Alvyc',
      license: '3.0',
      width: 960,
      height: 744,
    },
    localName: 'Draugystės parkas',
    area: 'Kovo 11-osios g. / V. Krėvės pr., Kaunas',
    sources: [
      { label: 'Kaunas City Municipality', href: 'https://www.kaunas.lt/2019/08/20/kaune-duris-atvere-atsinaujines-draugystes-parkas/' },
      { label: 'Kaunas IN', href: 'https://kaunasin.lt/en/what-to-see/draugystes-park/' },
      { label: 'Kaunas IN', href: 'https://visit.kaunas.lt/assets/PdfPage/6516/zaliasmiestas-LT-.pdf#page=1' },
    ],
    guide: {
      en: {
        name: 'Draugystė Park',
        summary: 'Walk across a rolling neighbourhood green, then choose between a shaded stop, children’s play or outdoor exercise.',
        management: 'Kaunas City Municipality renovated this public park and reopened it in 2019. The work included new lighting and paths for walkers, cyclists and skaters.',
        highlights: 'The park kept its historic Friendship name during the renovation of its recreation spaces. Open lawns and small wooded rises separate the more active parts of the park.',
        access: 'Search for Draugystės parkas in Kaunas and use the side nearest your route from the Kovo 11-osios street or V. Krėvės avenue area.',
        visit: 'This public green has no admission ticket. Allow 30–60 minutes and keep an eye out for cyclists and skaters on the wider paths.',
        route: ['Use a main path from the street edge and head toward the open centre.', 'Visit the play and exercise areas or detour to the shaded rises.', 'Return on the main path or continue to the next street exit.'],
        photo: 'Use the edge of a low rise to frame the open lawn with trees behind it. The shade is also useful for portraits outside midday sun.',
        faq: [
          ['Are there play areas?', 'Yes. The city tourism guide lists a playground and outdoor exercise equipment.'],
          ['Can I find a quieter spot?', 'The wooded rises offer shade away from the main sport and play areas.'],
          ['Can I pair it with another park?', 'Dainava Park is in the same part of eastern Kaunas. Use each park’s map to choose the streets between them.'],
        ],
      },
      zh: {
        name: '友谊公园',
        summary: '沿着起伏的社区绿地散步，可以去树荫下歇脚，也可以带孩子游玩或使用户外健身设施。',
        management: '考纳斯市政府改造了这座公共公园，并于 2019 年重新开放。工程更新了照明，也为步行、骑行和滑行铺设了新步道。',
        highlights: '公园更新休闲设施时保留了原来的「友谊」名称。开阔草地和长着树木的小丘把较热闹的活动区分隔开。',
        access: '在地图搜索考纳斯的 Draugystės parkas，从 Kovo 11-osios 街或 V. Krėvės 大道一带选择顺路的一侧。',
        visit: '公共绿地免门票，建议留 30–60 分钟。走在较宽的步道上时留意骑车和滑行的人。',
        route: ['从临街主步道进入，往开阔的园中心走。', '看看游乐和健身区，或绕上有树荫的小丘。', '沿主步道折返，或继续走到下一处临街出口。'],
        photo: '在小丘边缘取景，把前方的开阔草地和后面的树木放进同一画面。正午拍人像可以找树荫。',
        faq: [
          ['有儿童游乐区吗？', '有。市旅游指南也列出了户外健身器材。'],
          ['想安静坐一会儿，去哪里？', '离开较热闹的运动区，往长着树的小丘找阴凉处。'],
          ['可以和另一个公园一起玩么？', '代纳瓦公园也在考纳斯东部。用两个公园的地图位置规划中间路段。'],
        ],
      },
    },
  },
  {
    slug: 'oak-grove',
    localName: 'Ąžuolynas',
    area: 'Sporto g., Kaunas',
    sources: [
      { label: 'Kaunas IN', href: 'https://oldvisit.kaunasin.lt/en/see-and-do/sights/nature/oak-grove-azuolynas/' },
      { label: 'Kaunas City Municipality', href: 'https://www.kaunas.lt/investicijos/informacija-apie-vykdomus-es-projektus/igyvendintas-projektas-kompleksiskas-azuolyno-parke-esancios-infrastrukturos-sutvarkymas-pritaikant-ja-visuomenes-poreikiams/' },
    ],
    guide: {
      en: {
        name: 'Ąžuolynas Oak Grove',
        summary: 'Walk under old oaks in Žaliakalnis, with a choice of a quick stop by Sporto Street or a longer walk toward the valley edge.',
        management: 'Kaunas City Municipality published the completion of works on the public paths and recreation infrastructure. Its planning documents treat the oak woodland separately from those facilities.',
        highlights: 'The grove sits among the stadium, the zoo and several valley approaches. Look for the monument to the Lithuanian aviators Steponas Darius and Stasys Girėnas near the sports precinct, then go deeper into the grove for the oak canopy.',
        access: 'For a first visit, set your destination to Ąžuolynas on Sporto Street. The zoo on Radvilėnų Road has its own entrance and is a separate stop.',
        visit: 'Allow 45–75 minutes for the free public grove. If you need a simpler walk, stay on the upper public paths and skip the descents into the valleys.',
        route: ['Enter by Sporto Street and take a moment at the aviators’ monument.', 'Follow the main paths through the older oak stands.', 'Return toward the stadium or continue toward the valley when time and daylight allow.'],
        photo: 'Stand beside a main path and use two nearer oak trunks to frame the canopy. Use the monument forecourt for a wider view of the sports precinct.',
        faq: [
          ['Is the zoo included?', 'The zoo is next to the grove and has its own entrance and ticketing.'],
          ['Which side suits a short walk?', 'Start on Sporto Street and follow the main paths back to the same entrance.'],
          ['Where is the aviation memorial?', 'Start near the sports precinct on Sporto Street, before following the paths into the grove.'],
        ],
      },
      zh: {
        name: '考纳斯橡树林',
        summary: '在扎利亚卡尔尼斯区的老橡树下散步，可以在 Sporto 街附近快走一圈，也可以沿步道慢慢走向山谷边缘。',
        management: '考纳斯市政府公布了公共步道和休闲设施改造的完工资料。市府规划文件将橡树林的管护与这些公共设施分开处理。',
        highlights: '橡树林位于体育场、动物园与几处谷地之间。从体育设施一侧可先看立陶宛飞行员达留斯和吉雷纳斯的纪念碑，再往林子深处看成片的橡树树冠。',
        access: '第一次来可把地图目的地设为 Sporto 街的 Ąžuolynas。动物园另设入口，在 Radvilėnų 路一侧。',
        visit: '公共林地免门票，建议留 45–75 分钟。如果想少走坡路，可以留在上方的公共步道，略过下谷路段。',
        route: ['从 Sporto 街进园，先在飞行员纪念碑停一停。', '沿主步道穿过老橡树较集中的林段。', '从体育场方向折返，或在时间和日照允许时继续往山谷走。'],
        photo: '站在主步道边，把两株近处的树干放在画面两边，带出后方的树冠。纪念碑前的开阔处适合拍体育场一带的全景。',
        faq: [
          ['动物园包含在这段游览里吗？', '动物园就在橡树林旁，但有自己的入口和门票。'],
          ['只想走一小段，从哪里开始？', '从 Sporto 街进园，沿主步道散步，再从来时的入口回去。'],
          ['飞行员纪念碑在哪一带？', '在 Sporto 街的体育设施一侧，适合放在进林前看。'],
        ],
      },
    },
  },
  {
    slug: 'santaka-park',
    localName: 'Santakos parkas',
    area: 'Kauno pilis / Santaka, Kaunas',
    sources: [
      { label: 'Kaunas IN', href: 'https://kaunasin.lt/en/what-to-see/santakos-parkas-confluence-park/' },
      { label: 'Kaunas City Municipality', href: 'https://www.kaunas.lt/wp-content/uploads/sites/13/2015/06/Stebesena-2022-2023-ataskaita.pdf#page=275' },
    ],
    guide: {
      en: {
        name: 'Santaka Confluence Park',
        summary: 'Follow the open lawns behind Kaunas Castle to where the Nemunas and the Neris meet.',
        management: 'Santaka is a public recreation area. Kaunas City Municipality’s planning report records the reconstruction project for the park at the confluence.',
        highlights: 'The park occupies the river point beside the old town. Pass the John Paul II sculpture and turn back toward the elevated silhouette of Kaunas Castle to see how the historic centre meets the two rivers.',
        access: 'For a walk from the old town, navigate to the castle and continue west through the park. Use the park’s own pin when meeting someone directly at the confluence.',
        visit: 'The park grounds are free. Allow about 45 minutes for the walk from the castle area to the meeting of the rivers and back, with extra time for photos.',
        route: ['Start on the park side of Kaunas Castle.', 'Cross the public paths toward the John Paul II sculpture and the more open lawns.', 'Continue toward the river point, then look back toward the old town on the return.'],
        photo: 'Frame both river banks from a firm part of the public path near the point. On the return, the open lawns give a wider view back toward the castle.',
        faq: [
          ['Which rivers meet here?', 'The Nemunas and the Neris meet at the end of the park.'],
          ['Can I walk from Kaunas Castle?', 'Yes. Start on the park side of the castle and follow the public paths west.'],
          ['Do I need a ticket for the park?', 'The park is a free public space. Any visit to the castle exhibits has separate arrangements.'],
        ],
      },
      zh: {
        name: '两河交汇公园',
        summary: '从考纳斯城堡背后的开阔草地出发，一路走到尼穆纳斯河与内里斯河的交汇处。',
        management: '这里是公共休闲绿地。考纳斯市政府的规划报告载有两河交汇公园的改造项目。',
        highlights: '公园占据老城旁伸向河中的尖地。经过若望保禄二世雕像后，回头看地势较高的考纳斯城堡，能看出老城与两条河的相对位置。',
        access: '从老城徒步可先到城堡，再沿公园步道向西。如果约在交汇处碰面，直接使用公园自己的地图定位。',
        visit: '公园绿地免费开放。从城堡附近走到交汇处再折返，建议留约 45 分钟，拍照可多留一会儿。',
        route: ['从考纳斯城堡临公园的一侧起步。', '沿公共步道往若望保禄二世雕像和开阔草地走。', '继续到河流交汇处，回程时回望老城。'],
        photo: '在接近交汇处的坚实步道上试着把两侧河岸拍入同一画面。回程经过开阔草地时适合拍城堡远景。',
        faq: [
          ['这里是哪两条河交汇？', '尼穆纳斯河和内里斯河在公园尽头相汇。'],
          ['可以从考纳斯城堡走过去吗？', '可以。从城堡临公园的一侧沿公共步道向西走。'],
          ['公园要买票吗？', '公园是免费公共空间。若要参观城堡展览，按城堡自己的安排办理。'],
        ],
      },
    },
  },
];
