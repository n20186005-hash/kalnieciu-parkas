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
    license: '3.0' | '4.0' | 'CC0' | 'attribution';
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
      { label: 'Kaunas City Municipality', href: 'https://www.kaunas.lt/seniunijos/del-egluciu-surinkimo-isvezimo/' },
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
    photo: {
      caption: { en: 'The Lithuanian Business Alley monument in Ąžuolynas', zh: '考纳斯橡树林内的立陶宛商业大道纪念碑' },
      source: 'https://commons.wikimedia.org/wiki/File:Lithuanian_Business_Alley_and_Business_Square_monument,_Kaunas,_2025.jpg',
      author: 'Bdx',
      license: 'CC0',
      width: 960,
      height: 720,
    },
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
    photo: {
      caption: { en: 'Path toward the Neris riverbank in Santaka Park', zh: '两河交汇公园通往内里斯河岸的步道' },
      source: 'https://commons.wikimedia.org/wiki/File:Kelias_link_Neries_deltos_Santakos_parke.jpg',
      author: 'Stanislovas01',
      license: '4.0',
      width: 960,
      height: 640,
    },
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
  {
    slug: 'kleboniskis-park',
    localName: 'Kleboniškio miško parkas',
    area: 'Kleboniškio g., Kaunas',
    photo: {
      caption: { en: 'Woodland in Kleboniškis Park', zh: '克莱博尼什基斯森林公园的林地' },
      source: 'https://commons.wikimedia.org/wiki/File:Kleboniskio_parkas.jpg',
      author: 'Tomas Čekanavičius',
      license: 'attribution',
      width: 800,
      height: 600,
    },
    sources: [
      { label: 'Kaunas IN', href: 'https://kaunasin.lt/en/what-to-see/kleboniskis-park/' },
      { label: 'Kaunas City Municipality', href: 'https://www.kaunas.lt/urbanistika/del-kauno-miesto-kleboniskio-ir-eiguliu-vandenvieciu-ir-valstybines-reiksmes-misku-sklypu-kaune-detaliojo-plano-rengimo/' },
    ],
    guide: {
      en: {
        name: 'Kleboniškis Forest Park',
        summary: 'A woodland walk by the Neris, with a wilder feel than the paved neighbourhood parks to the south.',
        management: 'The municipal planning process covers the Kleboniškis and Eiguliai water sources and state-significant forest parcels. Kaunas IN lists Kleboniškio Street as the park approach.',
        highlights: 'The Neris curves around the west and north of this wooded area. The setting changes from the city approach to a forest-scale walk, where the route and turn-around point matter more than ticking off landmarks.',
        access: 'Set the destination to Kleboniškio Street and use the forest park name to select the right pin. If coming by public transport, look up the stop for your chosen side before setting out.',
        visit: 'For a first trip, allow about an hour and use an out-and-back route. Start early enough to return before dark and bring water for the woodland section.',
        route: ['Find the public approach from Kleboniškio Street.', 'Stay on the main woodland route and turn back before the paths become difficult to follow.', 'Return to the same street so your onward trip starts at the planned pickup or stop.'],
        photo: 'Photograph the entrance to a wooded path with trunks in the foreground. Keep to established paths when looking for a view toward the Neris.',
        faq: [
          ['Where is the easiest place to start?', 'Use the Kleboniškio Street side listed by Kaunas IN and plan to come out the same way.'],
          ['How is this different from Kalniečių Park?', 'Expect a woodland outing here. Choose Kalniečių Park if you want a short paved route with playgrounds and seating nearby.'],
          ['Is there a ticket?', 'The forest park is an outdoor public recreation destination. You do not need an admission ticket for the walk.'],
        ],
      },
      zh: {
        name: '克莱博尼什基斯森林公园',
        summary: '在内里斯河附近走一段林间路，比南面的铺装社区公园更有野趣。',
        management: '考纳斯市政府的规划包含克莱博尼什基斯和艾古利艾的水源地及具有国家意义的林地。市旅游机构将 Kleboniškio 街列为森林公园到达点。',
        highlights: '内里斯河绕过林地西侧与北侧。从街道进入后，游览尺度也从市内绿地转向一段林间路。出发前先决定在哪里折返，会比赶着打卡更从容。',
        access: '地图选择 Kleboniškio 街的森林公园专属定位。搭公交时，出门前按所选入口查对应的下车站。',
        visit: '初次到访可留约一小时，采用原路往返。带上饮水，并留足日照时间走回街道。',
        route: ['从 Kleboniškio 街一侧找到公共步道入口。', '沿林间主路走，在支路变得难于辨认之前折返。', '沿原路回到街边，从事先选好的车站或上车点继续行程。'],
        photo: '在林间步道入口取景，用前景树干勾出路的纵深。朝内里斯河方向寻找视野时仍沿已有步道活动。',
        faq: [
          ['第一次来从哪里走比较容易？', '由市旅游指南列出的 Kleboniškio 街一侧进林，并计划从原路返回。'],
          ['这里和卡尔涅丘公园有什么区别？', '这里适合安排林间散步。若想走短程铺装步道，或希望游乐设施和座椅就在近处，可选卡尔涅丘公园。'],
          ['进森林公园要买门票吗？', '森林公园是户外公共休闲地点，步行游览免门票。'],
        ],
      },
    },
  },
  {
    slug: 'eiguliai-hillfort',
    localName: 'Eigulių piliakalnis',
    area: 'Kamajų g., Kaunas',
    photo: {
      caption: { en: 'Eiguliai Hillfort as seen in April 2018', zh: '2018 年 4 月的艾古利艾古堡丘' },
      source: 'https://commons.wikimedia.org/wiki/File:Eiguli%C5%B3_piliakalnis.JPG',
      author: 'Vilensija',
      license: '3.0',
      width: 960,
      height: 720,
    },
    sources: [
      { label: 'Kaunas IN', href: 'https://kaunasin.lt/ka-pamatyti/eiguliu-piliakalnis/' },
      { label: 'Universal Lithuanian Encyclopedia', href: 'https://www.vle.lt/straipsnis/eiguliu-piliakalnis-kapinynas-ir-gyvenvietes/' },
    ],
    guide: {
      en: {
        name: 'Eiguliai Hillfort',
        summary: 'An archaeological hill in a residential part of Kaunas. Look for the shape of the earthworks and slope rather than a standing castle.',
        management: 'Kaunas IN publishes the access location on Kamajų Street. The Lithuanian encyclopedia records the archaeological hillfort alongside nearby burial and settlement sites.',
        highlights: 'The site recalls medieval Eiguliai. Archaeologists found pottery and a crossbow bolt tip on the hillfort site, while the nearby cemetery and settlement areas preserve evidence from other periods.',
        access: 'Set your map to the hillfort on Kamajų Street, in the wider area of Kaunas Clinics. Use the public street approach and respect any signs at adjoining properties.',
        visit: 'Allow about half an hour for a look at the terrain. The outdoor site suits a short history stop and can be paired with the Seventh Fort museum using its own visitor schedule.',
        route: ['Start from Kamajų Street and orient yourself using the hillfort pin.', 'Look across the slope and the profile of the raised ground from the public approach.', 'Return to the street and choose whether to continue to the Seventh Fort.'],
        photo: 'Use a side-on angle from the public approach to show the slope against nearby trees. Low side-light makes small changes in the ground easier to read.',
        faq: [
          ['Is there a standing castle to go into?', 'The hillfort is an archaeological site. Its slope and earthworks are the main things to look at.'],
          ['What did excavations find here?', 'Kaunas IN records pottery fragments and a crossbow bolt tip among the finds. See the linked source for the separate cemetery and settlement discoveries.'],
          ['Can I pair it with the Seventh Fort?', 'Yes. The tourism office places the fort roughly a kilometre away. Check the museum’s access before setting out.'],
        ],
      },
      zh: {
        name: '艾古利艾古堡丘',
        summary: '考纳斯住宅区里的考古山丘，能观察坡地和土垒形状，还可以接着到第七堡博物馆了解另一段历史。',
        management: '考纳斯旅游机构将 Kamajų 街列为到达点。立陶宛百科全书分别登记了古堡丘与附近墓地和聚落遗址的考古资料。',
        highlights: '这座山丘保留了中世纪艾古利艾的历史线索。考古发掘发现过陶片与弩箭箭头，邻近的墓地及聚落还留下了其他时代的遗存。',
        access: '将地图定位到 Kamajų 街的古堡丘，地理位置在考纳斯诊所一带。从公共街道接近，经过相邻地块时留意出入口标识。',
        visit: '留约半小时观察坡地和遗址轮廓。如果还想去第七堡博物馆，先按博物馆自己的开放安排规划行程。',
        route: ['从 Kamajų 街出发，用古堡丘地图定位辨别方向。', '从公共到达路径看坡面和隆起地形的轮廓。', '回到街道，再决定是否继续前往第七堡。'],
        photo: '从公共到达路径的侧面取景，把坡地线条和周围树木放进同一画面。侧光较低时，地表起伏比较容易看出来。',
        faq: [
          ['可以进入城堡建筑参观吗？', '古堡丘是考古遗址，现场主要观察坡地与土垒。'],
          ['考古发掘找到过什么？', '考纳斯旅游机构列有陶片和弩箭箭头等发现。附近墓地和聚落出土物可另查该机构的介绍。'],
          ['能顺路去第七堡吗？', '可以。旅游机构将第七堡列在约一公里外，出发前可以先查博物馆开放安排。'],
        ],
      },
    },
  },
  {
    "slug": "nemunas-island-park",
    "localName": "Nemuno salos parkas",
    "area": "Karaliaus Mindaugo pr. 50, Kaunas",
    "photo": {
      "caption": {
        "en": "Footbridge near Kanto Street",
        "zh": "Kanto 街附近通往岛上的步行桥"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Tiltas_prie_gaisrin%C4%97s._Kaunas.JPG",
      "author": "Vilensija",
      "license": "3.0",
      "width": 960,
      "height": 720
    },
    "sources": [
      {
        "label": "Kaunas IN",
        "href": "https://kaunasin.lt/en/what-to-see/nemunas-island-park/"
      }
    ],
    "guide": {
      "en": {
        "name": "Nemunas Island Park",
        "summary": "A riverside pause within walking distance of central Kaunas.",
        "management": "Kaunas IN lists the island as a public recreation area. Žalgiris Arena and Science Island operate separately from the paths.",
        "highlights": "The island brings together river scenery and contemporary Kaunas. The arena gives one end a large civic landmark, while the public paths work for an everyday walk.",
        "access": "Approach on foot from Kanto Street or from Karaliaus Mindaugo Avenue. Pick the bridge closest to your onward route.",
        "visit": "Allow extra time on event days and choose a return bridge before you cross.",
        "route": [
          "Cross the footbridge near Kanto Street.",
          "Follow the public path along the river.",
          "Turn back from the arena area or cross to the city side."
        ],
        "photo": "At the footbridge, frame the water and city bank together. Use the island paths for a lower-angle river view.",
        "faq": [
          [
            "Where is the simplest footbridge approach?",
            "Start near Kanto Street and cross from the city side."
          ],
          [
            "Can I walk without an arena event ticket?",
            "Yes. The public park paths and the arena admission are separate."
          ],
          [
            "Can I include Science Island?",
            "Yes. Allow a separate time slot and check its admission in advance."
          ]
        ]
      },
      "zh": {
        "name": "尼穆纳斯岛公园",
        "summary": "在考纳斯中心步行可达的河中岛上散步歇脚。",
        "management": "考纳斯旅游机构将岛上公共空间列为休闲区。扎尔吉里斯体育馆和科学岛中心各自运营。",
        "highlights": "这座岛把河景与当代考纳斯放在一起。体育馆是醒目的城市地标，公共步道则适合日常散步。",
        "access": "可从 Kanto 街或 Karaliaus Mindaugo 大道走来，选择离下一站较近的桥。",
        "visit": "有活动时多留一点时间，上岛前先选好回程走哪座桥。",
        "route": [
          "从 Kanto 街附近的步行桥上岛。",
          "沿公共步道看河。",
          "在体育馆附近折返，或过桥回城区。"
        ],
        "photo": "在步行桥上把河面和城区一侧的岸线放进同一画面。想拍低角度河景，可从岛上步道取景。",
        "faq": [
          [
            "从哪座桥上岛容易找？",
            "可到 Kanto 街附近，从城区一侧走步行桥上岛。"
          ],
          [
            "没有赛事门票能上岛吗？",
            "可以。公共步道与体育馆的门票分开。"
          ],
          [
            "能顺便去科学岛吗？",
            "可以。给科学岛单留一个时段，并提前查预约和门票。"
          ]
        ]
      }
    }
  },
  {
    "slug": "panemune-pinewood",
    "localName": "Panemunės šilas",
    "area": "Panemunės šilas, Kaunas",
    "photo": {
      "caption": {
        "en": "Twin oak and pine in Panemunė",
        "zh": "帕内穆内松林里的橡树与松树"
      },
      "source": "https://commons.wikimedia.org/wiki/File:%C4%84%C5%BEuolas_su_pu%C5%A1imi.JPG",
      "author": "Vilensija",
      "license": "3.0",
      "width": 500,
      "height": 750
    },
    "sources": [
      {
        "label": "Kaunas IN",
        "href": "https://kaunasin.lt/en/what-to-see/panemune-pinewood/"
      },
      {
        "label": "Kaunas Like Bike",
        "href": "https://likebike.kaunas.lt/marsrutai/"
      }
    ],
    "guide": {
      "en": {
        "name": "Panemunė Pinewood",
        "summary": "A bend in the Nemunas wraps around a former resort woodland with cycling paths and river access.",
        "management": "Kaunas IN documents the woodland and its recreational facilities. Kaunas’s municipal cycling map includes the Panemunė area on its routes.",
        "highlights": "The area became a popular interwar resort, with sanatoriums and wooden villas. The interwar forest avenues are part of a longer history of recreation among the pines and oaks.",
        "access": "Search for Panemunės Šilas rather than the whole district. Use the Panemunė Bridge side if combining the visit with a riverside bike ride.",
        "visit": "Allow time for a river stop, and choose a return path before exploring smaller trails.",
        "route": [
          "Start on an established wide woodland path.",
          "Look for the mix of pines and oaks, then take a signed branch toward the river.",
          "Return through the woodland before extending the walk toward the beach."
        ],
        "photo": "On a woodland path, use the pines as a frame. For a contrasting scene, photograph the curve of the river from the public shore.",
        "faq": [
          [
            "Can we bring bikes?",
            "Yes. The park has paved cycling paths. Follow the signs and slow down near other visitors."
          ],
          [
            "What makes this park different from Ąžuolynas?",
            "Panemunė combines pines with a broad river bend. Ąžuolynas is better suited to the upper oak paths and a stop near the zoo."
          ],
          [
            "Is the beach my only destination?",
            "No. Spend your time among the woodland paths if you prefer shade or have a shorter visit."
          ]
        ]
      },
      "zh": {
        "name": "帕内穆内松林公园",
        "summary": "尼穆纳斯河的河湾环抱昔日的度假林地，园内可骑行，也能走到河边。",
        "management": "考纳斯旅游机构记录了林地和休闲设施，市政骑行地图也收录了帕内穆内一带的路线。",
        "highlights": "这里在两次世界大战之间成为度假地，曾有疗养院和木别墅。沿林间大道散步，能想象当时的人如何在松树与橡树之间度过夏天。",
        "access": "地图上选择 Panemunės Šilas 林地定位。若把这里与滨河骑行排在一起，可从帕内穆内桥一侧接入。",
        "visit": "为河边停留留出时间，进入支路前先选好折返方向。",
        "route": [
          "从清楚的林间主道出发。",
          "观察松树与橡树，再沿有标识的支路去河边。",
          "先沿林间主路走回，再决定是否续走到沙滩。"
        ],
        "photo": "用林间步道旁的松树做前景，再到公共河岸拍一张河湾，让两种景色形成对照。",
        "faq": [
          [
            "可以骑车来吗？",
            "可以。园内有铺装骑行道，请按指示通行，靠近行人时减速。"
          ],
          [
            "这里与考纳斯橡树林有什么不同？",
            "帕内穆内以松林和河湾为特色。橡树林适合走高处的林道，也方便顺路去动物园。"
          ],
          [
            "一定要走到沙滩吗？",
            "不用。如果想走阴凉处或时间不多，安排林间散步就够了。"
          ]
        ]
      }
    }
  },
  {
    "slug": "vdu-botanical-garden",
    "localName": "VDU Botanikos sodas",
    "area": "Ž. E. Žilibero g. 6, Kaunas",
    "photo": {
      "caption": {
        "en": "Inside the botanical garden’s tropical greenhouse",
        "zh": "植物园热带温室内景"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Kaunas_Botanical_Garden,_July_2025,_greenhouse_interior.jpg",
      "author": "Bdx",
      "license": "CC0",
      "width": 960,
      "height": 1280
    },
    "sources": [
      {
        "label": "Kaunas IN",
        "href": "https://kaunasin.lt/en/what-to-see/vdu-botanical-garden/"
      },
      {
        "label": "VMU Botanical Garden",
        "href": "https://botanika.vdu.lt/en/"
      }
    ],
    "guide": {
      "en": {
        "name": "VMU Botanical Garden",
        "summary": "A university garden in the former High Freda Manor, with seasonal outdoor collections and a tropical greenhouse.",
        "management": "Vytautas Magnus University operates the botanical garden and publishes its visitor information and events.",
        "highlights": "The garden was established in 1923 on the estate. Its grounds combine a historic landscape with educational collections, and the orangery presents a different environment from the outdoor beds.",
        "access": "Set the pin to Ž. E. Žilibero Street 6 in Aleksotas, south of the Nemunas. Plan city transport for the return if continuing to the Old Town.",
        "visit": "Decide whether your priority is the greenhouse, seasonal flowers or both before entering.",
        "route": [
          "Begin at the Žilibero Street entrance and check the visitor map.",
          "Use the main paths for the seasonal outdoor collections.",
          "Leave time for the orangery if it is open during your visit."
        ],
        "photo": "Look for several layers of leaves in the greenhouse. Outdoors, step back to capture the shape of the beds along the garden path.",
        "faq": [
          [
            "Do the garden and greenhouse close at the same time?",
            "They can use different seasonal hours. Check both on the garden website if your visit is late in the day."
          ],
          [
            "What is a good rainy-day plan?",
            "Check the indoor greenhouse schedule first and keep the outdoor section flexible."
          ],
          [
            "Is it useful outside the rose season?",
            "Yes. Plan around the greenhouse, other seasonal plantings and the former manor grounds."
          ]
        ]
      },
      "zh": {
        "name": "维陶塔斯大帝大学植物园",
        "summary": "高弗雷达庄园旧址上的大学植物园，有应季露天展区和热带温室。",
        "management": "维陶塔斯大帝大学运营这座植物园，园方发布参观资料和活动安排。",
        "highlights": "植物园于 1923 年在庄园旧址建立，园内把历史景观与教学栽培区结合起来。温室与露天花圃的环境很不一样。",
        "access": "将地图定位到尼穆纳斯河以南、阿莱克索塔斯的 Ž. E. Žilibero 街 6 号。下一站若是老城，可先安排回程交通。",
        "visit": "入园前先决定主要看温室、应季花卉，还是都看。",
        "route": [
          "从 Žilibero 街入口进园，先看导览图。",
          "沿主步道看应季露天展区。",
          "如果温室在游览时段开放，再安排温室参观。"
        ],
        "photo": "温室适合拍不同层次的叶片。户外可退到步道边，让花圃的整体形状也入镜。",
        "faq": [
          [
            "园区和温室同时关门吗？",
            "两处可能采用不同季节时段，下午较晚到访时，请在园方网站上分别查看。"
          ],
          [
            "下雨天怎么逛？",
            "先查室内温室开放时间，再视天气增减户外路段。"
          ],
          [
            "不在玫瑰花期也值得来吗？",
            "值得。可把温室、其他应季植物和庄园园地作为重点。"
          ]
        ]
      }
    }
  },
  {
    "slug": "lithuanian-zoo",
    "localName": "Lietuvos zoologijos sodas",
    "area": "Radvilėnų pl. 21, Kaunas",
    "photo": {
      "caption": {
        "en": "Lithuanian Zoological Garden in Kaunas",
        "zh": "考纳斯立陶宛动物园实景"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Lithuanian_zoo_in_Kaunas_(2).jpg",
      "author": "Radosław Botev",
      "license": "attribution",
      "width": 960,
      "height": 720
    },
    "sources": [
      {
        "label": "Kaunas IN",
        "href": "https://kaunasin.lt/en/what-to-do/lithuanian-zoological-garden/"
      },
      {
        "label": "Lithuanian Zoological Garden",
        "href": "https://www.zoosodas.lt/"
      }
    ],
    "guide": {
      "en": {
        "name": "Lithuanian Zoological Garden",
        "summary": "A family outing in the wooded Žaliakalnis area, with open-air habitats and the indoor Exotarium.",
        "management": "The Lithuanian Zoological Garden operates the animal habitats, visitor facilities and educational programmes.",
        "highlights": "The zoo is a separate visitor attraction next to Ąžuolynas. The Exotarium places tropical and savannah exhibits under cover, offering a useful indoor stop between outdoor habitats.",
        "access": "Navigate to Radvilėnų pl. 21. The neighbouring oak grove has its own public approaches, so use the zoo pin if arriving for admission.",
        "visit": "A 2–3 hour window leaves room for indoor exhibits and outdoor viewing without rushing small children.",
        "route": [
          "Enter by the Radvilėnų Road gate and review the zoo map.",
          "Choose a short outdoor route between your priority habitats.",
          "Visit the Exotarium at a suitable time, then work back toward the exit."
        ],
        "photo": "For habitat photos, avoid reflections by changing your angle at the glass. Watch for designated viewing openings outdoors.",
        "faq": [
          [
            "Is the nearby oak grove part of zoo admission?",
            "The zoo has its own entrance and ticket. The neighbouring public grove is a separate outdoor visit."
          ],
          [
            "What can we see indoors?",
            "The zoo identifies the Exotarium as its indoor environment for tropical and savannah exhibits."
          ],
          [
            "Can we arrive late in the day?",
            "Check the ticket office and Exotarium cutoffs, which can differ from the zoo closing time."
          ]
        ]
      },
      "zh": {
        "name": "立陶宛动物园",
        "summary": "扎利亚卡尔尼斯林地旁的亲子景点，可看户外动物展区和室内异域馆。",
        "management": "立陶宛动物园负责园内动物展区、游客设施及教育活动。",
        "highlights": "动物园在橡树林旁独立运营。异域馆把热带和稀树草原动物展区放在室内，可以作为两段户外游览之间的停留点。",
        "access": "前往 Radvilėnų 路 21 号。邻近橡树林有自己的公共入口，买票进园请用动物园专属定位。",
        "visit": "留 2–3 小时可以兼顾室内馆和户外观察，也不用催孩子赶路。",
        "route": [
          "从 Radvilėnų 路入口进园，先看园图。",
          "选想看的几处户外展区，连成一条短路线。",
          "把异域馆安排在合适的开放时段，再往出口方向走。"
        ],
        "photo": "拍室内展区时可换个角度，避开玻璃反光。户外优先从指定观察口取景。",
        "faq": [
          [
            "橡树林和动物园共用门票吗？",
            "动物园单设入口和门票，旁边的公共橡树林可另行游览。"
          ],
          [
            "室内能看什么？",
            "园方将异域馆作为室内展区，可看热带和稀树草原动物。"
          ],
          [
            "能在临近傍晚时入园吗？",
            "请查售票处和异域馆的截止时间，它们可能与动物园闭园时间不同。"
          ]
        ]
      }
    }
  },
  {
    "slug": "aleksotas-observation-deck",
    "localName": "Aleksoto apžvalgos aikštelė",
    "area": "V. Čepinskio g., Kaunas",
    "photo": {
      "caption": {
        "en": "View over Kaunas from the Aleksotas deck",
        "zh": "从阿莱克索塔斯观景台眺望考纳斯"
      },
      "source": "https://commons.wikimedia.org/wiki/File:View_of_Kaunas_2024-07-03_1.jpg",
      "author": "Renata3",
      "license": "4.0",
      "width": 960,
      "height": 720
    },
    "sources": [
      {
        "label": "Lithuania Travel",
        "href": "https://lithuania.travel/en/where-to-visit/major-cities/kaunas/top-10-places-to-visit-in-kaunas/aleksotas-observation-deck"
      }
    ],
    "guide": {
      "en": {
        "name": "Aleksotas Observation Deck",
        "summary": "Look across the Nemunas to the Old Town roofline from a hilltop platform in Aleksotas.",
        "management": "Lithuania Travel lists the deck as a public viewpoint. The adjacent Aleksotas Funicular publishes a separate operating schedule.",
        "highlights": "The platform sits by the upper station of the 1930s funicular. Looking down the hill is an easy way to understand the route between Aleksotas and the Old Town riverbank.",
        "access": "Set the destination to V. Čepinskio Street. From the Old Town, cross Vytautas the Great Bridge to reach the lower side of the hill.",
        "visit": "Choose a clear day for details in the Old Town roofline and give yourself time to get back down the hill.",
        "route": [
          "Cross from the Old Town or arrive directly on the upper side.",
          "Pause at the platform and locate the bridge and roofline.",
          "Return via your chosen approach and leave time for the descent."
        ],
        "photo": "For an establishing shot, place the river and bridge below the Old Town roofline. A longer focal length helps pick out rooftops.",
        "faq": [
          [
            "Is the platform open if the funicular is closed?",
            "Yes. Use the upper-side road approach if the funicular is unavailable."
          ],
          [
            "Is there a fee for the view?",
            "The platform is free. Check the funicular fare separately if you plan to ride."
          ],
          [
            "What landmarks should I look for first?",
            "Find Vytautas the Great Bridge and the Nemunas first, then follow the opposite bank to the Old Town roofs."
          ]
        ]
      },
      "zh": {
        "name": "阿莱克索塔斯观景台",
        "summary": "从阿莱克索塔斯山顶平台越过尼穆纳斯河，眺望老城屋顶。",
        "management": "立陶宛旅游机构将这里列为公共观景台。旁边的阿莱克索塔斯缆车另有运行时刻。",
        "highlights": "观景台位于 20 世纪 30 年代缆车的上站附近。从山上往下看，容易理解过去人们如何在阿莱克索塔斯与老城河岸之间往返。",
        "access": "将目的地设为 V. Čepinskio 街。从老城出发，可走维陶塔斯大帝桥到山脚一侧。",
        "visit": "选能见度好的天气，更容易看出老城屋顶的细节，也给下山留出时间。",
        "route": [
          "由老城过桥，或直接抵达山顶街道一侧。",
          "站在平台上先找跨河桥和老城屋顶。",
          "按来时选定的方向离开，预留过坡或下山时间。"
        ],
        "photo": "拍全景时让河流和桥处在老城屋顶下方。想突出个别屋顶，可用长焦。",
        "faq": [
          [
            "缆车停运时还能到平台吗？",
            "可以。缆车停运时，可从山顶街道一侧到达。"
          ],
          [
            "看景要收费吗？",
            "公共平台免费，若乘缆车请另外查票价。"
          ],
          [
            "一眼先看哪些地标？",
            "先找维陶塔斯大帝桥和尼穆纳斯河，再沿着对岸看老城屋顶。"
          ]
        ]
      }
    }
  },
  {
    "slug": "pazaislis-nature-trail",
    "localName": "Pažaislio pažintinis takas",
    "area": "T. Masiulio g. 21A, Kaunas",
    "photo": {
      "caption": {
        "en": "The Taikos Hill oak at Pažaislis",
        "zh": "帕扎伊斯利斯的泰科斯山橡树"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Pa%C5%BEaislis,_%C4%85%C5%BEuolas.JPG",
      "author": "Vilensija",
      "license": "3.0",
      "width": 960,
      "height": 720
    },
    "sources": [
      {
        "label": "Kaunas IN",
        "href": "https://kaunasin.lt/en/what-to-see/nature-trail-of-pazaislis/"
      },
      {
        "label": "Lithuania Travel",
        "href": "https://lithuania.travel/en/where-to-visit/nature/hiking-trails/pazaislis-educational-trail"
      }
    ],
    "guide": {
      "en": {
        "name": "Pažaislis Nature Trail",
        "summary": "A woodland and lagoon-edge walk on the Petrašiūnai peninsula, skirting the monastery grounds.",
        "management": "The route is described by Kaunas IN and Lithuania Travel. The monastery and yacht club have their own visitor arrangements.",
        "highlights": "The natural route passes a Baroque monastery setting and the protected Taikos Hill oak. The peninsula offers both shaded walking and wider views out across the reservoir.",
        "access": "Kaunas IN gives T. Masiulio g. 21A. Use the nature-trail destination when planning access and choose your end point before leaving the city.",
        "visit": "Leave time for the slope and water views. The published route is approximately 2 km before any extra walking back or inside the monastery.",
        "route": [
          "Start at the T. Masiulio Street approach and follow the trail signs.",
          "Pass the monastery precinct and look for the oak and views toward the water.",
          "Choose the yacht club end or turn around earlier if you need to return to the starting point."
        ],
        "photo": "Frame the oak from a signed trail and use a clear break in the trees for a lagoon panorama. An early visit suits photography when visibility is good.",
        "faq": [
          [
            "Is this the same attraction as the monastery?",
            "The trail goes past the monastery precinct on public paths. Enter the monastery separately if you want to see its interior."
          ],
          [
            "How long is the published walk?",
            "Kaunas IN describes about 2 km of trails. Add the return distance if leaving from the same point."
          ],
          [
            "Can I avoid a long loop?",
            "Yes. Walk to an open shore view and turn back on the same marked path."
          ]
        ]
      },
      "zh": {
        "name": "帕扎伊斯利斯自然步道",
        "summary": "彼特拉休奈半岛上沿林地与潟湖岸散步的路线，经过修道院外围。",
        "management": "考纳斯旅游机构和立陶宛旅游机构分别介绍这条步道。修道院和游艇俱乐部按各自安排接待。",
        "highlights": "这条自然路线经过巴洛克修道院周边和受保护的泰科斯山橡树。半岛上既有荫蔽林道，也有面向水库的开阔视野。",
        "access": "考纳斯旅游机构列出的到达点为 T. Masiulio 街 21A。导航请选择自然步道，并在出发前决定走到哪一侧折返。",
        "visit": "给坡道和湖景停留留出时间。发布的步道约 2 公里，折返或进修道院参观需另计。",
        "route": [
          "从 T. Masiulio 街一侧到达，按步道标识进入。",
          "经过修道院外围，留意橡树与湖景。",
          "可以走到游艇俱乐部一侧，需要回到原入口时也可以提早折返。"
        ],
        "photo": "站在有标识的步道上拍橡树，再找树间开阔处拍潟湖全景。能见度好时，清早适合拍照。",
        "faq": [
          [
            "步道和修道院是同一处参观项目吗？",
            "步道经公共路径经过修道院外围。如想看建筑内部，另外安排入内参观。"
          ],
          [
            "公布的步道有多长？",
            "考纳斯旅游机构公布的步道约 2 公里。从原地离开时，记得另计折返距离。"
          ],
          [
            "可以不走完整圈吗？",
            "可以。走到开阔湖景处后，沿同一条有标识的步道返回。"
          ]
        ]
      }
    }
  },
  {
    "slug": "lampedziai-lake-beach",
    "localName": "Lampėdžių paplūdimys",
    "area": "Raudondvario pl. 161A, Kaunas",
    "photo": {
      "caption": {
        "en": "Lakefront in the Lampėdžiai beach area",
        "zh": "兰佩贾伊沙滩一带的湖岸"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Papl%C5%ABdimio-bars.jpg",
      "author": "Marta.arm",
      "license": "4.0",
      "width": 960,
      "height": 627
    },
    "sources": [
      {
        "label": "Kaunas IN",
        "href": "https://kaunasin.lt/en/what-to-see/lampedziai-lake-beach/"
      },
      {
        "label": "Kaunas Like Bike",
        "href": "https://likebike.kaunas.lt/marsrutai/"
      }
    ],
    "guide": {
      "en": {
        "name": "Lampėdžiai Lake Beach",
        "summary": "A former quarry lake with a municipal beach and separate seasonal recreation providers.",
        "management": "Kaunas IN lists the beach as a city recreation and bathing destination. Rental businesses and the camping site set their own visitor arrangements.",
        "highlights": "The quarry basin now serves as a recreation lake. Visitors can stay by the public beach or add a more active outing using separately operated facilities.",
        "access": "Use Raudondvario pl. 161A to locate the beach. If cycling, check the municipal lake route before choosing a longer return.",
        "visit": "Choose a shorter shoreline stop if swimming is outside your plan. Leave extra time for any booked activity.",
        "route": [
          "Approach from Raudondvario Avenue to the public beach.",
          "Walk along the public shore and locate the activity signs.",
          "Return to the beach approach or join the municipal cycling route for a longer outing."
        ],
        "photo": "From the shoreline, frame the open lake and far bank. Keep activity structures in the scene only when they help show how the beach is used.",
        "faq": [
          [
            "Does the public beach have an admission ticket?",
            "The public beach is free to visit. Camping and activity operators may charge separately."
          ],
          [
            "Can I go for a walk without swimming?",
            "Yes. Follow the public shore from the beach approach and turn back when you have seen the open lake."
          ],
          [
            "How do I check whether bathing is suitable that day?",
            "Check current beach notices and any posted restrictions for the designated bathing area."
          ]
        ]
      },
      "zh": {
        "name": "兰佩贾伊湖沙滩",
        "summary": "由昔日采石坑形成的湖泊，设有公共沙滩和独立运营的季节性活动设施。",
        "management": "考纳斯旅游机构将沙滩列为市内休闲与游泳地点。租赁商家和露营地各自安排服务。",
        "highlights": "采石坑如今形成休闲湖泊。可在公共沙滩歇脚，也可以按独立经营场地的安排加一段运动行程。",
        "access": "可用 Raudondvario 大道 161A 定位。若骑车，先查市政环湖线路，再决定回程距离。",
        "visit": "不打算游泳可以只在岸边短停。若预约了水上活动，另外留出集合和准备时间。",
        "route": [
          "由 Raudondvario 大道一侧走向公共沙滩。",
          "沿公共岸边散步，查看各活动区标识。",
          "回到沙滩入口，或接上市政骑行线路继续走远一点。"
        ],
        "photo": "从岸边拍开阔水面和对岸。想记录这里的休闲氛围，再把活动设施纳入画面。",
        "faq": [
          [
            "公共沙滩需要买票吗？",
            "公共沙滩免费，营地及活动商家可能单独收费。"
          ],
          [
            "不游泳可以来走走吗？",
            "可以。从沙滩入口沿公共岸边走，到能看见开阔湖面的地方再折返。"
          ],
          [
            "当天能不能下水怎么看？",
            "看指定游泳区当天的公告和限制标识。"
          ]
        ]
      }
    }
  },
  {
    "slug": "aukstieji-sanciai-hillfort",
    "localName": "Aukštųjų Šančių piliakalnis",
    "area": "Verkių g., Kaunas",
    "photo": {
      "caption": {
        "en": "Aukštieji Šančiai Hillfort under the trees",
        "zh": "林木之间的上尚恰伊古堡丘"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Auk%C5%A1t%C5%B3j%C5%B3_%C5%A0an%C4%8Di%C5%B3_piliakalnis.JPG",
      "author": "Vilensija",
      "license": "3.0",
      "width": 960,
      "height": 720
    },
    "sources": [
      {
        "label": "Kaunas IN",
        "href": "https://kaunasin.lt/ka-pamatyti/aukstuju-sanciu-piliakalnis/"
      }
    ],
    "guide": {
      "en": {
        "name": "Aukštieji Šančiai Hillfort",
        "summary": "A wooded archaeological hill above the Nemunas, with a steep slope and a small defensive earthwork.",
        "management": "Kaunas IN documents the archaeological site and public approach. The nearby Romuva community’s ceremonial features have a separate history.",
        "highlights": "Kaunas IN dates the hillfort to the beginning of the second millennium and describes a short bank on the western edge. More recent Baltic religious features in the wood tell a different chapter of local history.",
        "access": "Set the map to Aukštųjų Šančių piliakalnis near Verkių Street. Follow public access on foot from the street.",
        "visit": "A short walk is enough to see the hill shape and surrounding trees. Leave more time to orient yourself in the woods.",
        "route": [
          "Start from the Verkių Street approach.",
          "Look for the raised ground and the western earthwork from a stable path.",
          "Return through the woodland without crossing steep banks."
        ],
        "photo": "Capture the raised outline from a side angle through the oaks. Leave the cliff-like slope and earthen bank undisturbed.",
        "faq": [
          [
            "Do I need to climb the mound?",
            "No. The side profile and rise can be read from the public approach or a stable path."
          ],
          [
            "Where is the best place to find the start?",
            "Use Verkių Street as your street reference and select the precise hillfort map result."
          ],
          [
            "Is this the same as Eiguliai Hillfort?",
            "It is in the Šančiai district and has its own Verkių Street approach. The Eiguliai site uses Kamajų Street."
          ]
        ]
      },
      "zh": {
        "name": "上尚恰伊古堡丘",
        "summary": "尼穆纳斯河上方林地里的考古山丘，可观察陡坡和小型防御土垒。",
        "management": "考纳斯旅游机构记录了考古地点与公众到达路径。附近 Romuva 社群的仪式设施另有其历史。",
        "highlights": "考纳斯旅游机构把古堡丘年代追溯到公元第二千纪初，并记录了西缘短土垒。林中较晚出现的波罗的宗教设施，呈现的是另一段本地历史。",
        "access": "地图选 Verkių 街附近的 Aukštųjų Šančių piliakalnis，下车后沿公共通道步行。",
        "visit": "短走一段即可观察山坡形状和周围林木。若想继续走林道，要多留时间辨认方向。",
        "route": [
          "从 Verkių 街的到达路径出发。",
          "在平稳的步道上看隆起的地形和西缘土垒。",
          "沿林道返回，不要横穿陡坡。"
        ],
        "photo": "从橡树之间的侧角拍隆起地形，避免为取景走上陡坡或土垒。",
        "faq": [
          [
            "需要爬上古堡丘吗？",
            "不用。从公众到达路径或平稳步道就能看出侧面轮廓和地势起伏。"
          ],
          [
            "从哪里找入口容易？",
            "用 Verkių 街作道路定位，再选择古堡丘的专属地图位置。"
          ],
          [
            "这是艾古利艾古堡丘吗？",
            "这是尚恰伊区的独立遗址，经 Verkių 街到达。艾古利艾的遗址由 Kamajų 街一侧到达。"
          ]
        ]
      }
    }
  },
  {
    "slug": "kaunas-castle",
    "localName": "Kauno pilis",
    "area": "Pilies g. 17, Kaunas",
    "photo": {
      "caption": {
        "en": "Brick tower and walls of Kaunas Castle",
        "zh": "考纳斯城堡砖塔与城墙"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Kaunas_castle_20160603.jpg",
      "author": "Skelanard",
      "license": "4.0",
      "width": 960,
      "height": 618
    },
    "sources": [
      {
        "label": "Kaunas City Museum",
        "href": "https://kaunomuziejus.lt/en/plan-your-visit-to-kaunas-castle/"
      }
    ],
    "guide": {
      "en": {
        "name": "Kaunas Castle",
        "summary": "A brick fortress at the gateway to the river confluence",
        "management": "Kaunas City Museum manages the tower exhibition.",
        "highlights": "A masonry castle stood here in the mid-14th century. The round tower and surviving brick walls trace part of the defensive perimeter.",
        "access": "Walk northwest from Town Hall Square toward Pilies Street. For the grounds, continue toward Santaka Park after the visit.",
        "visit": "Set aside time for the tower’s stairs and the outer grounds separately.",
        "route": [
          "Start on Pilies Street for the tower facade.",
          "Follow the moat edge to see the surviving brickwork.",
          "Enter the museum and finish with a riverside walk through Santaka Park."
        ],
        "photo": "Stand back on the public approach to frame the brick tower above the grass-lined moat.",
        "faq": [
          [
            "What if I arrive after the ticket office closes?",
            "Walk the public paths that circle the tower and return on another day for the exhibitions."
          ],
          [
            "Is Sunday suitable for a tower visit?",
            "Choose a Sunday between June and August, when the museum lists 10:00–16:00."
          ],
          [
            "Where do I go after the castle if I want to stay outdoors?",
            "Continue into Santaka Park and follow the paths toward the confluence."
          ]
        ]
      },
      "zh": {
        "name": "考纳斯城堡",
        "summary": "两河交汇处旁的中世纪砖砌堡垒",
        "management": "考纳斯市博物馆负责塔楼内的展览。",
        "highlights": "14 世纪中叶这里已建有砖石城堡。圆塔与残存的砖墙勾勒出当年的部分防御边界。",
        "access": "从市政厅广场向西北走到 Pilies 街。参观完可继续前往两河汇流公园。",
        "visit": "把塔楼楼梯和户外遗址分开安排时间。",
        "route": [
          "在 Pilies 街一侧看塔楼正面。",
          "沿壕沟外缘找保留下来的砖墙。",
          "进馆看展，再到两河汇流公园沿河散步。"
        ],
        "photo": "在公共入口路上退后几步，把草坡护城壕和砖塔收进一张照片。",
        "faq": [
          [
            "售票处关门后还有什么可看？",
            "沿公共步道绕城堡一圈看塔楼与城墙，馆内展览留到开放日。"
          ],
          [
            "周日可以登塔看展吗？",
            "6 至 8 月的周日开放 10:00–16:00。"
          ],
          [
            "看完城堡还想散步，去哪合适？",
            "继续往两河汇流公园走，沿步道到汇流处。"
          ]
        ]
      }
    }
  },
  {
    "slug": "kaunas-town-hall",
    "localName": "Kauno rotušė",
    "area": "Rotušės a. 15, Kaunas",
    "photo": {
      "caption": {
        "en": "White tower of the Town Hall from the square",
        "zh": "从广场看到的市政厅白塔"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Kaunas_Town_Hall_1%2C_Kaunas%2C_Lithuania_-_Diliff.jpg",
      "author": "David Iliff",
      "license": "3.0",
      "width": 960,
      "height": 1219
    },
    "sources": [
      {
        "label": "Kaunas City Museum",
        "href": "https://kaunomuziejus.lt/en/plan-your-visit-to-kaunas-town-hall/"
      },
      {
        "label": "Kaunas IN",
        "href": "https://kaunasin.lt/en/what-to-do/kaunas-town-hall/"
      }
    ],
    "guide": {
      "en": {
        "name": "Kaunas Town Hall",
        "summary": "A white civic tower above the Old Town square",
        "management": "Kaunas City Museum operates the exhibitions inside the Town Hall.",
        "highlights": "The historic town hall acquired different functions over the centuries. Its tall white tower earns it the local nickname White Swan.",
        "access": "Follow Vilniaus Street west into Rotušės Square and use the museum entrance in the Town Hall.",
        "visit": "Keep Thursday evening in mind if your day starts with the castle and riverside walk.",
        "route": [
          "Look back from the edge of the square for a full view of the tower.",
          "Enter the city museum and follow the exhibition on Kaunas residents and urban life.",
          "Return to the square for a walk toward the cathedral."
        ],
        "photo": "Use a corner of the square for the tower and surrounding rooflines in one frame.",
        "faq": [
          [
            "Can I buy the ticket at the entrance?",
            "The museum ticket office takes cash and cards and stops selling tickets 30 minutes before closing."
          ],
          [
            "Which day works for an evening visit?",
            "Thursday has the latest closing time, at 20:00."
          ],
          [
            "What’s a good way to see the building before entering?",
            "Walk diagonally across the square to get a full view of both tower and facade."
          ]
        ]
      },
      "zh": {
        "name": "考纳斯市政厅",
        "summary": "俯瞰老城广场的白色钟塔",
        "management": "考纳斯市博物馆运营市政厅内的展览。",
        "highlights": "这座老市政厅历经用途变迁，高挑的白塔让它有了“白天鹅”的昵称。",
        "access": "沿 Vilniaus 街向西走到市政厅广场，从市政厅的博物馆入口进去。",
        "visit": "白天先逛城堡和河岸时，可以把市政厅排到周四傍晚。",
        "route": [
          "在广场外缘回望完整的塔楼。",
          "进市博物馆，沿展览了解居民与城市生活。",
          "回到广场后步行前往大教堂。"
        ],
        "photo": "从广场一角拍，把白塔和两侧屋顶放进同一画面。",
        "faq": [
          [
            "入口可以现场买票吗？",
            "可以，馆内售票处收现金与银行卡，闭馆前半小时停售。"
          ],
          [
            "哪天傍晚还能进馆？",
            "周四开到 20:00，是闭馆最晚的一天。"
          ],
          [
            "进馆前怎么看建筑？",
            "沿广场对角线走一段，可同时看清塔楼和整面正立面。"
          ]
        ]
      }
    }
  },
  {
    "slug": "science-island",
    "localName": "Mokslo sala",
    "area": "Karaliaus Mindaugo pr. 50, Kaunas",
    "photo": {
      "caption": {
        "en": "Science Island on the Nemunas island",
        "zh": "涅穆纳斯河岛上的科学岛探索馆"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Nemuno_sala%2C_muziejus.jpg",
      "author": "Vilensija",
      "license": "4.0",
      "width": 960,
      "height": 659
    },
    "sources": [
      {
        "label": "Science Island",
        "href": "https://mokslosala.lt/en/visit/"
      }
    ],
    "guide": {
      "en": {
        "name": "Science Island",
        "summary": "Hands-on science on a Nemunas River island",
        "management": "The Science Island centre runs the exhibitions, planetarium and STEAM labs.",
        "highlights": "The low building tucks its exhibition spaces into the island landscape. The centre pairs interactive experiments with a separate planetarium and laboratories.",
        "access": "Cross from Karaliaus Mindaugo Avenue onto Nemunas Island. Drivers can look for signed parking near Žalgirio Arena or along the avenue.",
        "visit": "Book the main exhibition first and allow time to walk between sessions.",
        "route": [
          "Cross to the island from the city side.",
          "Start at the interactive galleries and leave time for hands-on stations.",
          "Continue to your pre-booked planetarium session or take a riverside loop."
        ],
        "photo": "From a footpath away from the entrance, use the low profile of the centre against the river landscape.",
        "faq": [
          [
            "Are planetarium and exhibition tickets bundled?",
            "Book separately for each. When a session sells out online, the box office has no additional allocation."
          ],
          [
            "Will a stroller work in the centre?",
            "The centre provides elevators and baby rooms. Allow more time if travelling between the galleries and a fixed planetarium session."
          ],
          [
            "Where can a family driving in start looking for parking?",
            "Use signed parking near Žalgirio Arena or on Karaliaus Mindaugo Avenue, then walk to the centre."
          ]
        ]
      },
      "zh": {
        "name": "科学岛探索馆",
        "summary": "涅穆纳斯河岛上的互动科学馆",
        "management": "科学岛探索馆运营常设展、天象馆和 STEAM 实验室。",
        "highlights": "低矮的建筑融入岛上地形，把动手实验展、天象馆和实验室分开布置。",
        "access": "从 Karaliaus Mindaugo 大道过桥上岛。自驾可找大道和 Žalgirio 体育馆旁有标识的停车区。",
        "visit": "先订互动展，再留出从展厅走到下一场活动的时间。",
        "route": [
          "从市区一侧过桥上岛。",
          "进互动展厅，给喜欢的实验台多留些时间。",
          "按预约时间去天象馆，或出馆沿河绕一圈。"
        ],
        "photo": "在入口以外的公共步道取景，把低矮的馆身与河岛地形一起拍进去。",
        "faq": [
          [
            "一张票能看常设展和天象馆吗？",
            "两项分别预订。网页上场次售罄时，现场售票处没有额外余票。"
          ],
          [
            "推婴儿车参观方便吗？",
            "馆内有电梯和母婴室。从展厅赶天象馆场次时多留一点时间。"
          ],
          [
            "一家人自驾从哪里找停车位？",
            "可先看 Žalgirio 体育馆周边或 Karaliaus Mindaugo 大道的有标识停车位，再步行到馆。"
          ]
        ]
      }
    }
  },
  {
    "slug": "ninth-fort-museum",
    "localName": "Kauno IX forto muziejus",
    "area": "Žemaičių pl. 73, Kaunas",
    "photo": {
      "caption": {
        "en": "Ninth Fort seen from above",
        "zh": "俯瞰考纳斯第九堡"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Kauno_IX_forto_vaizdas.jpg",
      "author": "Jurgis Jarašiūnas",
      "license": "3.0",
      "width": 960,
      "height": 720
    },
    "sources": [
      {
        "label": "Kaunas Ninth Fort Museum",
        "href": "https://www.9fortomuziejus.lt/en/work-time/"
      },
      {
        "label": "Kaunas Ninth Fort Museum",
        "href": "https://www.9fortomuziejus.lt/en/prices/"
      },
      {
        "label": "Kaunas Ninth Fort Museum",
        "href": "https://www.9fortomuziejus.lt/en/faq/"
      }
    ],
    "guide": {
      "en": {
        "name": "Kaunas Ninth Fort Museum",
        "summary": "A fortress, Holocaust memorial and museum on the edge of Kaunas",
        "management": "The state-run Kaunas Ninth Fort Museum manages the museum and memorial complex.",
        "highlights": "Built as part of Kaunas Fortress, the Ninth Fort subsequently served as a prison and became a site of Nazi mass murder. The memorial commemorates victims of the Holocaust.",
        "access": "Use the museum’s Žemaičių plentas address or the 9-ojo forto muziejus bus stop. Allow time on both sides of your visit for the trip from the city centre.",
        "visit": "For underground galleries, reserve a guided visit and leave time for the memorial grounds.",
        "route": [
          "Start at the ticket office and choose the independent or guided route.",
          "Follow the museum galleries inside the fort.",
          "Finish outside at the memorial and allow quiet time before leaving."
        ],
        "photo": "Take a wide architectural view from a paved approach, keeping memorial visitors out of the frame.",
        "faq": [
          [
            "Can I enter the defensive wall tunnels alone?",
            "The museum opens the underground communication galleries only on visits accompanied by staff."
          ],
          [
            "Where can I buy an independent visit ticket?",
            "Use the museum ticket office or the electronic ticket option advertised by the museum."
          ],
          [
            "How should I plan arrival in winter?",
            "Aim to arrive well before the 16:30 last admission and leave daylight for the outdoor memorial."
          ]
        ]
      },
      "zh": {
        "name": "考纳斯第九堡博物馆",
        "summary": "考纳斯城郊的堡垒、博物馆与大屠杀纪念地",
        "management": "第九堡博物馆是国立博物馆，管理堡内展览和纪念区。",
        "highlights": "第九堡最初属于考纳斯要塞防御体系，后来曾用作监狱，也是纳粹实施大规模屠杀的地点。纪念碑缅怀大屠杀遇难者。",
        "access": "导航到 Žemaičių 大道馆址，或乘车到 9-ojo forto muziejus 站。往返市中心都留出交通时间。",
        "visit": "要进地下廊道就先约导览，另外为室外纪念区留出时间。",
        "route": [
          "先到售票处选自主参观或导览。",
          "进入堡内展区阅读史料。",
          "最后到室外纪念碑，在安静的空间停留片刻。"
        ],
        "photo": "从铺装入口步道拍堡垒或纪念碑全景，避免把悼念者摄入画面。",
        "faq": [
          [
            "地下防御墙廊道可以自己走吗？",
            "地下联络廊道只在馆员陪同的导览或教育活动中开放。"
          ],
          [
            "自主参观的票在哪买？",
            "可在博物馆售票处购买，也可用馆方提供的电子售票渠道。"
          ],
          [
            "冬季几点到比较合适？",
            "请在 16:30 最后入场前留足余量，也给室外纪念区留一段白天时间。"
          ]
        ]
      }
    }
  },
  {
    "slug": "devils-museum",
    "localName": "Velnių muziejus",
    "area": "V. Putvinskio g. 64, Kaunas",
    "photo": {
      "caption": {
        "en": "The entrance to the Devils’ Museum",
        "zh": "魔鬼博物馆入口"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Velni%C5%B3_muziejus._%C4%AE%C4%97jimas.JPG",
      "author": "Vilensija",
      "license": "3.0",
      "width": 960,
      "height": 640
    },
    "sources": [
      {
        "label": "M. K. Čiurlionis National Museum of Art",
        "href": "https://ciurlionis.lt/activities/branches/"
      },
      {
        "label": "M. K. Čiurlionis National Museum of Art",
        "href": "https://ciurlionis.lt/veiklos/lankytojams/bendra-informacija-br-bilietu-kainos/"
      }
    ],
    "guide": {
      "en": {
        "name": "Devils’ Museum",
        "summary": "Folklore figures and an artist’s former home",
        "management": "The museum is a branch of the M. K. Čiurlionis National Museum of Art.",
        "highlights": "The collection grew from artist Antanas Žmuidzinavičius’s interest in devil figures. Everyday objects, sculpture and costume give different shapes to the same motif.",
        "access": "Walk along V. Putvinskio Street to No. 64. The main Čiurlionis museum is on the same street at No. 55.",
        "visit": "Pair the exterior stop with a booked museum or gallery visit nearby.",
        "route": [
          "Find No. 64 on Putvinskio Street.",
          "Look at the relationship between the house and its extension from the sidewalk.",
          "Continue along Putvinskio Street to the Čiurlionis museum."
        ],
        "photo": "Shoot from the opposite pavement if it is clear, keeping the entrance sign in view.",
        "faq": [
          [
            "What can I visit while this museum is closed?",
            "Walk to the main Čiurlionis museum for art or continue to Unity Square for the War Museum."
          ],
          [
            "When did the exhibition renewal start?",
            "The museum announced that the closure began on 1 December 2026."
          ],
          [
            "What is distinctive about the collection?",
            "One recurring folklore character takes different forms in carvings, costumes and everyday objects."
          ]
        ]
      },
      "zh": {
        "name": "魔鬼博物馆",
        "summary": "民俗里的魔鬼形象与收藏家的旧居",
        "management": "这里是丘尔廖尼斯国家艺术博物馆的分馆。",
        "highlights": "藏品源自画家安塔纳斯·日穆伊济纳维丘斯收藏的魔鬼形象。雕刻、服装和日常器物用不同方式刻画同一个民间主题。",
        "access": "沿 V. Putvinskio 街走到 64 号。丘尔廖尼斯艺术博物馆主馆在同一条街的 55 号。",
        "visit": "将外观短停与附近仍开放的博物馆或展览安排在一起。",
        "route": [
          "在 Putvinskio 街认准 64 号。",
          "从人行道看旧居与扩建部分的衔接。",
          "沿同一条街走到丘尔廖尼斯艺术博物馆。"
        ],
        "photo": "对街人行道视线开阔时，把入口与馆名一同收进画面。",
        "faq": [
          [
            "闭馆期间还能去哪里看展？",
            "可以沿同一条街去丘尔廖尼斯艺术博物馆，或往团结广场走，参观战争博物馆。"
          ],
          [
            "展览什么时候起更新？",
            "馆方公告自 2026 年 12 月 1 日起暂停开放。"
          ],
          [
            "这个收藏有什么特别？",
            "同一个民间角色出现在雕刻、服装和日常器物上，造型各不相同。"
          ]
        ]
      }
    }
  },
  {
    "slug": "ciurlionis-museum",
    "localName": "Nacionalinis M. K. Čiurlionio dailės muziejus",
    "area": "V. Putvinskio g. 55, Kaunas",
    "photo": {
      "caption": {
        "en": "Art museum exterior following the 2018 renewal",
        "zh": "2018 年翻新后的艺术博物馆外观"
      },
      "source": "https://commons.wikimedia.org/wiki/File:M._K._Ciurlionis_National_Art_Museum_%282018%29.jpg",
      "author": "Pofka",
      "license": "4.0",
      "width": 960,
      "height": 720
    },
    "sources": [
      {
        "label": "M. K. Čiurlionis National Museum of Art",
        "href": "https://ciurlionis.lt/activities/branches/m-k-ciurlionis-national-museum-of-art/"
      },
      {
        "label": "M. K. Čiurlionis National Museum of Art",
        "href": "https://ciurlionis.lt/veiklos/lankytojams/bendra-informacija-br-bilietu-kainos/"
      }
    ],
    "guide": {
      "en": {
        "name": "M. K. Čiurlionis National Museum of Art",
        "summary": "Painting, music and interwar modernism under one roof",
        "management": "The M. K. Čiurlionis National Museum of Art operates the main collection here and runs several other locations.",
        "highlights": "Founded in 1921, the museum is one of Lithuania’s oldest. Its interwar modernist building is part of the Kaunas UNESCO World Heritage listing.",
        "access": "Find the art gallery entrance at V. Putvinskio Street 55. The adjacent War Museum has its own entrance from K. Donelaičio Street.",
        "visit": "Put Čiurlionis’s work first if your visit window is short.",
        "route": [
          "Enter from Putvinskio Street.",
          "Start with Čiurlionis’s paintings and compare the repeated imagery in a single series.",
          "Make time for the music room or continue through the other exhibits."
        ],
        "photo": "From Putvinskio Street, step back for a view of the modernist elevation and entrance.",
        "faq": [
          [
            "Can I use the same entrance as the War Museum?",
            "The two venues are neighbours. Use the art museum door on Putvinskio Street for this collection."
          ],
          [
            "Can I plan a visit for early evening?",
            "Wednesday and Thursday stay open until 19:00, with last admission at 18:30."
          ],
          [
            "How should I spend a short visit?",
            "Pick one group of Čiurlionis works and compare the repeated motifs before going to the music room."
          ]
        ]
      },
      "zh": {
        "name": "丘尔廖尼斯国家艺术博物馆",
        "summary": "在现代主义馆舍里看画、听乐",
        "management": "这座主馆由丘尔廖尼斯国家艺术博物馆运营，同一机构也负责其他分馆。",
        "highlights": "博物馆创立于 1921 年，是立陶宛较早成立的博物馆之一。两次世界大战之间兴建的现代主义馆舍列入考纳斯的世界遗产。",
        "access": "从 V. Putvinskio 街 55 号进艺术馆。相邻的战争博物馆从 K. Donelaičio 街进入。",
        "visit": "时间有限时，优先留给丘尔廖尼斯的作品。",
        "route": [
          "从 Putvinskio 街的入口进馆。",
          "先看丘尔廖尼斯的绘画，比较同组作品里反复出现的意象。",
          "到音乐空间停留，或继续浏览其他展厅。"
        ],
        "photo": "在 Putvinskio 街视野开阔的一侧，取景时兼顾入口与现代主义立面。",
        "faq": [
          [
            "能从战争博物馆的入口进来吗？",
            "两馆相邻，艺术展馆的入口在 Putvinskio 街。"
          ],
          [
            "傍晚还能去看展吗？",
            "周三、周四开到 19:00，最后入场是 18:30。"
          ],
          [
            "时间不多，应该先看哪里？",
            "先选一组丘尔廖尼斯作品找重复出现的意象，再到音乐空间。"
          ]
        ]
      }
    }
  },
  {
    "slug": "war-museum",
    "localName": "Vytauto Didžiojo karo muziejus",
    "area": "K. Donelaičio g. 64, Kaunas",
    "photo": {
      "caption": {
        "en": "War Museum facade with the Vytis flag",
        "zh": "悬挂维蒂斯旗的战争博物馆外观"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Kaunas_war_museum.jpg",
      "author": "Juliux",
      "license": "attribution",
      "width": 960,
      "height": 640
    },
    "sources": [
      {
        "label": "Vytautas the Great War Museum",
        "href": "https://www.vdkaromuziejus.lt/en/"
      }
    ],
    "guide": {
      "en": {
        "name": "Vytautas the Great War Museum",
        "summary": "Lithuanian military history on Unity Square",
        "management": "The Vytautas the Great War Museum runs the central museum and separate exhibitions elsewhere.",
        "highlights": "The interwar museum building anchors Unity Square. Indoor displays and the memorial landscape outside offer different ways into Lithuania’s twentieth-century history.",
        "access": "Approach Unity Square from K. Donelaičio Street and use No. 64. Reserve separately if you want the equipment exhibition at K. Baršausko Street.",
        "visit": "Put the central collection and the square into one stop. Give the separate equipment venue its own time slot.",
        "route": [
          "Start with the square and the museum facade.",
          "Enter at K. Donelaičio Street and choose the historical galleries that interest you.",
          "Return to the square and walk to Laisvės Avenue for a break."
        ],
        "photo": "The open square gives enough distance to include the central building and its flagpole.",
        "faq": [
          [
            "Is this the branch with large military equipment?",
            "No. The equipment exhibition is at K. Baršausko Street 101 and requires a guided booking."
          ],
          [
            "How early should I arrive before closing?",
            "The central ticket office stops sales at 16:30 on regular days. Allow more time if you also want to see the square."
          ],
          [
            "Can I add the art museum on the same outing?",
            "Yes. Walk around the block to the art museum entrance on Putvinskio Street."
          ]
        ]
      },
      "zh": {
        "name": "维陶塔斯大帝战争博物馆",
        "summary": "团结广场旁的立陶宛军事史博物馆",
        "management": "维陶塔斯大帝战争博物馆运营市中心本馆，也在其他地点举办专题展览。",
        "highlights": "两次世界大战之间兴建的馆舍面向团结广场。馆内的展陈与室外的纪念空间从不同角度讲述立陶宛近现代史。",
        "access": "沿 K. Donelaičio 街到团结广场，从 64 号入馆。想看军事装备展，另约 K. Baršausko 街的展馆。",
        "visit": "把本馆和团结广场排在一起，大型军事装备展另留时间。",
        "route": [
          "先在广场对面看完整的博物馆立面。",
          "从 K. Donelaičio 街入馆，按兴趣找历史展厅。",
          "回到广场后步行去自由大道歇脚。"
        ],
        "photo": "在开阔的广场上取景，馆舍与旗杆容易同时入画。",
        "faq": [
          [
            "大型军事装备也在这里吗？",
            "装备展在 K. Baršausko 街 101 号，须预约导览。"
          ],
          [
            "快闭馆了还能买票吗？",
            "正常开馆日 16:30 停止售票。想顺便逛广场就再早到一些。"
          ],
          [
            "一趟能顺便参观艺术馆吗？",
            "可以。绕到街区背面的 Putvinskio 街，从艺术馆自己的入口进去。"
          ]
        ]
      }
    }
  },
  {
    "slug": "historical-presidential-palace",
    "localName": "Istorinė Lietuvos Respublikos Prezidentūra Kaune",
    "area": "Vilniaus g. 33, Kaunas",
    "photo": {
      "caption": {
        "en": "Former presidential residence in Kaunas",
        "zh": "考纳斯旧总统官邸"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Kaunas-Former_Presidential_Residence.jpg",
      "author": "August BigHead",
      "license": "3.0",
      "width": 960,
      "height": 720
    },
    "sources": [
      {
        "label": "Historical Presidential Palace",
        "href": "https://istorineprezidentura.lt/en/bookings-and-tickets/"
      },
      {
        "label": "M. K. Čiurlionis National Museum of Art",
        "href": "https://ciurlionis.lt/veiklos/lankytojams/bendra-informacija-br-bilietu-kainos/"
      }
    ],
    "guide": {
      "en": {
        "name": "Historical Presidential Palace",
        "summary": "Interwar Lithuanian history in a former presidential residence",
        "management": "The palace museum is part of the M. K. Čiurlionis National Museum of Art.",
        "highlights": "The palace served the presidency of the Republic of Lithuania between 1919 and 1940. Today it houses exhibitions about the institution and the people who held office.",
        "access": "Follow Vilniaus Street to No. 33 at the transition between the Old Town and the city centre.",
        "visit": "Use Thursday for a late visit. At the weekend leave the exhibition for earlier in the day.",
        "route": [
          "Start in the gardens where publicly accessible.",
          "Go inside for the interwar presidency displays.",
          "Return to Vilniaus Street and continue west toward the cathedral and square."
        ],
        "photo": "Take a few steps back to frame the front of the house from the garden approach.",
        "faq": [
          [
            "Is there English interpretation?",
            "The palace publishes that its permanent historical presentation includes Lithuanian and English."
          ],
          [
            "Which weekday has the longest afternoon opening?",
            "Thursday remains open until 19:00."
          ],
          [
            "What other Old Town sights can I reach without transport?",
            "Continue west along Vilniaus Street to the cathedral and Town Hall Square."
          ]
        ]
      },
      "zh": {
        "name": "立陶宛历史总统府",
        "summary": "在总统官邸旧址读考纳斯的两战间历史",
        "management": "总统府旧址博物馆是丘尔廖尼斯国家艺术博物馆的分馆。",
        "highlights": "1919 至 1940 年间，这里曾是立陶宛共和国总统府。馆内展览围绕总统制度及曾在这里任职的人展开。",
        "access": "沿 Vilniaus 街走到 33 号，位置在老城与市中心交接处。",
        "visit": "周四可以晚一点到。周末收馆较早，把室内展安排在白天前半段。",
        "route": [
          "先从对外开放的花园一侧观察官邸。",
          "进馆看两战间总统制度的展览。",
          "回到 Vilniaus 街，向西步行到大教堂和市政厅广场。"
        ],
        "photo": "从花园入口一侧向后退几步，把旧官邸的整面立面拍进画面。",
        "faq": [
          [
            "展陈有英语吗？",
            "馆方介绍，历史展陈提供立陶宛语和英语。"
          ],
          [
            "工作日哪一天下午开得最晚？",
            "周四开至 19:00。"
          ],
          [
            "不用坐车还能顺路去哪？",
            "沿 Vilniaus 街向西步行可到大教堂和市政厅广场。"
          ]
        ]
      }
    }
  },
  {
    "slug": "vytautas-church",
    "localName": "Vytauto Didžiojo bažnyčia",
    "area": "Aleksoto g. 3, Kaunas",
    "photo": {
      "caption": {
        "en": "The south-facing brick church beside the Nemunas",
        "zh": "内穆纳斯河畔的红砖教堂"
      },
      "source": "https://commons.wikimedia.org/wiki/File:VytautoDid%C5%BEiojoBa%C5%BEny%C4%8Dia.jpg",
      "author": "Monro",
      "license": "attribution",
      "width": 1050,
      "height": 1400
    },
    "sources": [
      {
        "label": "Kaunas IN",
        "href": "https://oldvisit.kaunasin.lt/en/see-and-do/sights/shrines/vytauto-baznycia-svc-mergeles-marijos-emimo-i-dangu-baznycia/"
      },
      {
        "label": "Kaunas architecture research",
        "href": "https://autc.lt/architekturos-objektas/?id=1723"
      },
      {
        "label": "Church",
        "href": "https://www.vytautine.lt/"
      }
    ],
    "guide": {
      "en": {
        "name": "Church of Vytautas the Great",
        "summary": "A red-brick Gothic church where Aleksoto Street meets the Nemunas waterfront.",
        "management": "The Church of the Assumption of the Blessed Virgin Mary is an active Catholic church in the Archdiocese of Kaunas. The church sets its own liturgical schedule.",
        "highlights": "One of the city’s earliest Gothic landmarks, it is associated with Grand Duke Vytautas and the Franciscans. The later west tower, cross-shaped plan and star vaults in the chancel give you three details to pick out. The granite wall by the river carries a water-level gauge.",
        "access": "Walk down Aleksoto Street from Town Hall Square, past the House of Perkūnas. The church is on the Old Town bank by Vytautas the Great Bridge.",
        "visit": "Allow 20–35 minutes for the façade and waterfront. Leave time for the interior if the church is open between Masses.",
        "route": [
          "From Town Hall Square, walk down Aleksoto Street to the bridge approach.",
          "Pause on the public pavement for the brickwork and west tower, then enter quietly if the doors are open.",
          "Continue to the public river path and look for the gauge on the granite wall."
        ],
        "photo": "From the riverside pavement, use the granite wall to lead the eye towards the red-brick tower. Stay back from the bridge traffic.",
        "faq": [
          [
            "Which side of the river is the church on?",
            "The Old Town bank, at Aleksoto g. 3. You can reach it from the square without crossing the bridge."
          ],
          [
            "Will a service affect my visit?",
            "Yes. Use the church’s Mass schedule and visit between services for a quieter look at the interior."
          ],
          [
            "What should I look for inside?",
            "From public seating areas, look towards the chancel for the star-shaped vaulting."
          ]
        ]
      },
      "zh": {
        "name": "维陶塔斯大帝教堂",
        "summary": "沿阿莱克索塔街走到内穆纳斯河边，红砖哥特式教堂就立在桥头。",
        "management": "这里是考纳斯总教区内仍举行礼拜的圣母升天教堂。弥撒及礼拜时间由教堂发布。",
        "highlights": "这座早期哥特式教堂与维陶塔斯大公及方济各会有关。看点包括后来加建的西塔、十字形平面和圣坛区的星形拱顶。河边还可留意花岗岩墙上的水位标尺。",
        "access": "从市政厅广场沿 Aleksoto 街下行，经过佩尔库纳斯之家，到维陶塔斯大桥的老城桥头便是教堂。",
        "visit": "看立面和河岸可留 20–35 分钟。想进教堂看拱顶，宜错开弥撒。",
        "route": [
          "从市政厅广场沿 Aleksoto 街走到桥头。",
          "先在人行道看红砖墙与西塔，教堂开门时再轻声入内。",
          "走到公共河岸步道，在花岗岩墙上找水位标尺。"
        ],
        "photo": "从河岸人行道用花岗岩墙引导视线，向上拍红砖塔。别靠近桥头车行道。",
        "faq": [
          [
            "教堂在河的哪一侧？",
            "在老城一侧，地址是 Aleksoto g. 3。从市政厅广场来不用过桥。"
          ],
          [
            "礼拜会影响参观吗？",
            "会。先看教堂公布的弥撒安排，选择两场礼拜之间参观室内。"
          ],
          [
            "室内重点看哪里？",
            "从公众座席望向圣坛区，可以留意星形拱顶。"
          ]
        ]
      }
    }
  },
  {
    "slug": "garrison-church",
    "localName": "Šv. arkangelo Mykolo bažnyčia",
    "area": "Nepriklausomybės a. 14, Kaunas",
    "photo": {
      "caption": {
        "en": "Five domes above Independence Square",
        "zh": "独立广场上的五座穹顶"
      },
      "source": "https://commons.wikimedia.org/wiki/File:%E2%80%98Church_of_St._Michael_the_Archangel%E2%80%99_Kaunas.jpg",
      "author": "FaceMePLS",
      "license": "attribution",
      "width": 1024,
      "height": 758
    },
    "sources": [
      {
        "label": "Kaunas IN",
        "href": "https://kaunasin.lt/en/what-to-see/st-michael-the-archangels-church-a-k-a-the-garrison-church/"
      },
      {
        "label": "Church schedule",
        "href": "https://www.parochia.org/site/saint-michael-archangel-kaunas"
      }
    ],
    "guide": {
      "en": {
        "name": "St. Michael the Archangel Church",
        "summary": "A five-domed landmark at the eastern end of the pedestrian Laisvės Avenue.",
        "management": "St. Michael the Archangel is an active Catholic garrison church. The parish publishes Mass times; concerts and special events have separate schedules.",
        "highlights": "The late nineteenth-century neo-Byzantine building began as an Orthodox church for the Kaunas Fortress garrison. It became a Catholic church, then served as a stained-glass and sculpture gallery in the Soviet period before worship resumed.",
        "access": "Follow Laisvės Avenue east to Independence Square. Use Nepriklausomybės a. 14 for the church, with the pedestrian avenue giving the clearest approach.",
        "visit": "Spend about 20–35 minutes on the square and the church if open. Avoid the start and end of Mass when visiting for architecture.",
        "route": [
          "Approach along Laisvės Avenue with the domes straight ahead.",
          "Walk around the square to compare the main entrance with the side elevation.",
          "If no service is under way, go in quietly, then return to the pedestrian avenue."
        ],
        "photo": "Stand back on the Laisvės Avenue axis for a balanced view of the central dome and the smaller domes.",
        "faq": [
          [
            "What is the Soboras?",
            "Soboras is the local nickname for this church. Search for St. Michael the Archangel Church on the map."
          ],
          [
            "Is the square accessible even during a service?",
            "Yes. The public square remains the simplest place to see the domes and exterior."
          ],
          [
            "When are parish Masses?",
            "The published schedule gives weekdays at noon, Saturday at 10:00 and Sunday at 10:00 and noon."
          ]
        ]
      },
      "zh": {
        "name": "圣弥额尔总领天使教堂",
        "summary": "沿自由大道向东走，五座穹顶把视线引向独立广场。",
        "management": "圣弥额尔总领天使教堂是仍在使用的天主教驻军教堂。堂区公布弥撒，音乐会及特别活动另有安排。",
        "highlights": "这座十九世纪末的新拜占庭式建筑，最初为考纳斯要塞驻军的东正教堂，后来成为天主教堂。苏联时期曾用作彩绘玻璃和雕塑展馆，此后恢复礼拜。",
        "access": "沿自由大道向东抵达独立广场。导航用 Nepriklausomybės a. 14，从步行大道接近最容易认路。",
        "visit": "为广场和教堂预留 20–35 分钟。以建筑为游览重点时，避开弥撒进出人流。",
        "route": [
          "沿自由大道走向正前方的穹顶。",
          "绕广场走一段，比较正门与侧立面的构图。",
          "无礼拜时轻声进堂，之后回到步行大道。"
        ],
        "photo": "沿自由大道中轴退后，构图可同时收进大穹顶和旁侧的小穹顶。",
        "faq": [
          [
            "Soboras 指的是哪里？",
            "这是当地人对这座教堂的称呼。导航可用圣弥额尔总领天使教堂的名称。"
          ],
          [
            "举行弥撒时还能逛广场吗？",
            "可以。在公共广场看穹顶和外观最方便。"
          ],
          [
            "平日和周末弥撒几点？",
            "堂区发布的安排是平日 12:00、周六 10:00，周日 10:00 和 12:00。"
          ]
        ]
      }
    }
  },
  {
    "slug": "kaunas-cathedral",
    "localName": "Kauno šv. apaštalų Petro ir Povilo arkikatedra bazilika",
    "area": "Vilniaus g. 1, Kaunas",
    "photo": {
      "caption": {
        "en": "Kaunas Cathedral from the Old Town",
        "zh": "老城里的红砖主教座堂"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Kauno_katedra_2026a.jpg",
      "author": "CD",
      "license": "4.0",
      "width": 1400,
      "height": 1050
    },
    "sources": [
      {
        "label": "Cathedral parish",
        "href": "https://kaunoarkikatedra.lt/"
      },
      {
        "label": "Kaunas architecture guide",
        "href": "https://www.kaunas.lt/wp-content/uploads/sites/8/2015/04/11Kaunas_architecture_EN.pdf#page=6"
      }
    ],
    "guide": {
      "en": {
        "name": "Cathedral Basilica of St. Peter and St. Paul",
        "summary": "Red-brick Gothic walls surround a richly sculpted sanctuary at the end of Vilniaus Street.",
        "management": "The active cathedral parish oversees services and opening hours in the Archdiocese of Kaunas.",
        "highlights": "The church gained cathedral status in 1895 and later became a basilica. Compare the brick flank and square tower with the ornate high altar at the end of the nave.",
        "access": "Walk west along Vilniaus Street to number 1 next to Town Hall Square.",
        "visit": "Allow 25–40 minutes. Choose a gap between Masses if you want to look around the nave.",
        "route": [
          "Approach along Vilniaus Street to see the full brick flank.",
          "Enter between services and look towards the sculpted altar from the nave.",
          "Return to the street and continue to Town Hall Square."
        ],
        "photo": "Step to the square’s edge for enough room to include the square tower and brickwork.",
        "faq": [
          [
            "Can I visit early?",
            "The parish opens at 06:30, with several Masses later in the morning."
          ],
          [
            "Where is the entrance?",
            "Use Vilniaus g. 1. The parish office is a separate address on V. Sladkevičiaus Street."
          ],
          [
            "What should I look for inside?",
            "Look down the long nave towards the sculptured altar."
          ]
        ]
      },
      "zh": {
        "name": "圣彼得与圣保罗主教座堂",
        "summary": "维尔纽斯街尽头的哥特式红砖教堂，内部祭坛饰有丰富的雕塑。",
        "management": "这里是考纳斯总教区在用的主教座堂，堂区负责开放与礼拜安排。",
        "highlights": "教堂于 1895 年升为主教座堂，后来取得宗座圣殿地位。从砖墙和方塔一路看到中殿尽头，可对比朴素外观与繁复的主祭坛。",
        "access": "沿维尔纽斯街向西走至 1 号，座堂紧邻市政厅广场。",
        "visit": "预留 25–40 分钟。想细看中殿可安排在弥撒间隔。",
        "route": [
          "从维尔纽斯街接近，沿街看红砖侧墙。",
          "在礼拜间隔进堂，沿中殿望向主祭坛。",
          "回到步行街，继续走到市政厅广场。"
        ],
        "photo": "退到广场边缘再取景，方塔和侧墙更容易一并入画。",
        "faq": [
          [
            "一早可以参观吗？",
            "堂区 06:30 开门，上午稍后有数场弥撒。"
          ],
          [
            "从哪个门进去？",
            "公共教堂地址是 Vilniaus g. 1，堂区办公室另在 V. Sladkevičiaus 街。"
          ],
          [
            "堂内优先看什么？",
            "从中殿后方看向有雕塑装饰的主祭坛。"
          ]
        ]
      }
    }
  },
  {
    "slug": "resurrection-basilica",
    "localName": "Kristaus Prisikėlimo bazilika",
    "area": "Žemaičių g. 31B, Kaunas",
    "photo": {
      "caption": {
        "en": "The monumental white basilica in Žaliakalnis",
        "zh": "绿山街区的白色复活圣殿"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Open_air_uploaded_2026-05-25.jpg",
      "author": "Rob Oo [OFF]",
      "license": "attribution",
      "width": 1400,
      "height": 933
    },
    "sources": [
      {
        "label": "Basilica rooftop terrace",
        "href": "https://prisikelimas.lt/ekskursijos/"
      },
      {
        "label": "Kaunas IN",
        "href": "https://kaunasin.lt/en/what-to-see/monumental-christs-resurrection-basilica/"
      }
    ],
    "guide": {
      "en": {
        "name": "Christ’s Resurrection Basilica",
        "summary": "A monumental modernist church with a rooftop terrace above central Kaunas.",
        "management": "The Christ’s Resurrection parish operates the basilica and publishes terrace hours and tickets.",
        "highlights": "Conceived as a monument to independence, the building served as a radio factory under Soviet rule and later returned to the congregation. See the stepped white volumes, three naves and tall tower.",
        "access": "Use Žemaičių g. 31B in Žaliakalnis. If the funicular is running, the upper station offers a shorter hilltop approach.",
        "visit": "Allow 45–65 minutes for both the nave and the terrace. Save a clear stretch of daylight for the rooftop view.",
        "route": [
          "Reach Žemaičių Street and look up at the tower from the forecourt.",
          "Visit the nave between services and follow signs to terrace access.",
          "Take the lift or stairs to the roof and walk around the public terrace."
        ],
        "photo": "At the forecourt step back to include the tower and stepped volumes. On the terrace, keep the parapet low in the frame.",
        "faq": [
          [
            "Is there a lift?",
            "Yes, the roof has separate lift and stairs tickets."
          ],
          [
            "Is the little parish church the same building?",
            "No. The roof is at Žemaičių g. 31B; the small church has an Aukštaičių Street address."
          ],
          [
            "Which ticket is cheaper?",
            "Adult stairs access is €3, compared with €5 by lift."
          ]
        ]
      },
      "zh": {
        "name": "基督复活圣殿",
        "summary": "登上白色现代主义圣殿的露台，从绿山街区俯瞰考纳斯。",
        "management": "基督复活堂区管理圣殿，并发布露台开放时间及票价。",
        "highlights": "圣殿原为纪念立陶宛恢复独立而建，苏联时期被用作无线电工厂，后来交还教会。白色阶梯式体量、三列中殿和高塔构成建筑的轮廓。",
        "access": "入口位于绿山街区 Žemaičių g. 31B。缆车运行时可到上站下车，再步行至圣殿。",
        "visit": "看中殿和露台可留 45–65 分钟，把屋顶观景留在光线清楚的时候。",
        "route": [
          "走到 Žemaičių 街，先在堂前广场看高塔。",
          "错开礼拜入内，循指示找到露台入口。",
          "乘电梯或走楼梯登上公共露台，绕一圈看城区。"
        ],
        "photo": "在堂前广场退后可纳入塔楼和阶梯形外观。上屋顶后，让护墙只占画面下缘。",
        "faq": [
          [
            "屋顶可以坐电梯吗？",
            "可以，露台分别出售楼梯票和电梯票。"
          ],
          [
            "小教堂和大圣殿在一起吗？",
            "露台在 Žemaičių g. 31B；小教堂位于 Aukštaičių 街。"
          ],
          [
            "走楼梯的票便宜多少？",
            "成人楼梯 €3，电梯 €5。"
          ]
        ]
      }
    }
  },
  {
    "slug": "pazaislis-monastery",
    "localName": "Pažaislio vienuolynas",
    "area": "T. Masiulio g. 31, Kaunas",
    "photo": {
      "caption": {
        "en": "Church and courtyard of Pažaislis Monastery",
        "zh": "帕扎伊斯利修道院教堂与院落"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Kaunas_Pazaislis_Monastery.jpg",
      "author": "Wojsyl",
      "license": "3.0",
      "width": 1400,
      "height": 1117
    },
    "sources": [
      {
        "label": "Pažaislis Culture and Tourism Centre",
        "href": "https://www.pazaislis.org/atmintine-lankytojui-2"
      },
      {
        "label": "Kaunas IN",
        "href": "https://visit.kaunas.lt/assets/PdfPage/5040/Siuolaikinis-Kaunas-2025-EN-WEB.pdf#page=7"
      }
    ],
    "guide": {
      "en": {
        "name": "Pažaislis Monastery",
        "summary": "A seventeenth-century Baroque monastery and church on the Kaunas Reservoir peninsula.",
        "management": "Pažaislis Culture and Tourism Centre runs the visitor programme. Church worship follows a separate schedule.",
        "highlights": "The ensemble began as a Camaldolese foundation. The concave church façade draws attention to its twin towers, and the church interiors preserve a rich Baroque decorative programme.",
        "access": "Set the destination to T. Masiulio g. 31 in Petrašiūnai, then follow signs for the monastery visitor entrance. Use a separate map destination for a reservoir walk.",
        "visit": "Allow 60–90 minutes inside and leave more time if you want to walk by the reservoir afterwards.",
        "route": [
          "From T. Masiulio Street follow signs to the visitor entrance.",
          "Start in the courtyard and visit the church and designated exhibition spaces.",
          "Return through the public approach; continue to the reservoir only if you have time."
        ],
        "photo": "From the main courtyard, centre the concave façade between its towers before trying a diagonal view of the enclosure.",
        "faq": [
          [
            "When should I arrive on Saturday?",
            "Before 15:00 for last entry; arrive earlier for a full circuit."
          ],
          [
            "Is Sunday the same as a museum day?",
            "The centre is closed, but the church opens 10:00–14:00 and holds Mass at 11:00."
          ],
          [
            "Do children need tickets?",
            "The centre lists free admission for children under 7 and €5 for schoolchildren."
          ]
        ]
      },
      "zh": {
        "name": "帕扎伊斯利修道院",
        "summary": "考纳斯水库半岛上的十七世纪巴洛克修道院与教堂。",
        "management": "帕扎伊斯利文化与旅游中心负责参观运营，教堂另有礼拜时刻。",
        "highlights": "修道院最初为嘉玛道理会所建。教堂凹形立面突出两侧塔楼，室内保留丰富的巴洛克装饰。",
        "access": "导航至 Petrašiūnai 一带的 T. Masiulio g. 31，循指示找访客入口。想看水库时另设步道地点。",
        "visit": "室内和院落预留 60–90 分钟，打算再走水岸可额外留时间。",
        "route": [
          "从 T. Masiulio 街循指示找参观入口。",
          "先看院落，再按开放动线参观教堂与展览。",
          "从访客通道返回，时间充裕再接水库步道。"
        ],
        "photo": "从主院落先居中拍凹形立面和双塔，再换斜角把围合院落拍进去。",
        "faq": [
          [
            "周六最迟几点入场？",
            "15:00 停止入场，想逛完整圈宜再提前。"
          ],
          [
            "周日可以参观博物馆吗？",
            "参观中心关闭，教堂 10:00–14:00 开放，11:00 举行弥撒。"
          ],
          [
            "儿童如何买票？",
            "中心列明未满 7 岁免费，学龄儿童 €5。"
          ]
        ]
      }
    }
  },
  {
    "slug": "house-of-perkunas",
    "localName": "Perkūno namas",
    "area": "Aleksoto g. 6, Kaunas",
    "photo": {
      "caption": {
        "en": "The ornamental brick façade on Aleksoto Street",
        "zh": "阿莱克索塔街上的砖砌山墙"
      },
      "source": "https://commons.wikimedia.org/wiki/File:House_of_Perk%C5%ABnas%2C_Kaunas.jpg",
      "author": "Wojsyl",
      "license": "3.0",
      "width": 1050,
      "height": 1400
    },
    "sources": [
      {
        "label": "House of Perkūnas",
        "href": "https://www.perkunonamas.lt/"
      },
      {
        "label": "Kaunas IN",
        "href": "https://kaunasin.lt/app/uploads/2025/10/en.pdf#page=3"
      },
      {
        "label": "Pamatyk Lietuvoje",
        "href": "https://www.pamatyklietuvoje.lt/details/perkuno-namas/4242"
      }
    ],
    "guide": {
      "en": {
        "name": "House of Perkūnas",
        "summary": "A narrow Old Town stop with one of Kaunas’s most elaborate late-Gothic brick façades.",
        "management": "The house was returned to the Lithuanian and Latvian Jesuit province in 1991. It hosts cultural and educational visits arranged by the venue.",
        "highlights": "The richly patterned brick gable is the clearest surviving feature of this late-medieval townhouse. Later uses included a Jesuit chapel and early theatre. The name recalls the thunder god Perkūnas and stories associated with a figurine found in the building.",
        "access": "Take Aleksoto Street downhill from Town Hall Square and stop at number 6 before reaching the waterfront.",
        "visit": "Set aside 15 minutes for the exterior or 30–45 minutes for an interior visit. Reserve ahead for a weekend group.",
        "route": [
          "From Town Hall Square follow Aleksoto Street towards the river.",
          "Stop at number 6 and compare the window bays, brick recesses and ornamental gable.",
          "Visit inside during opening hours, then continue downhill to Vytautas Church."
        ],
        "photo": "Stand beside the opposite pavement and tilt up slightly to include the gable, brick niches and sun motif.",
        "faq": [
          [
            "Can I see the best feature without going inside?",
            "Yes. The decorative gable faces the street."
          ],
          [
            "What is Perkūnas?",
            "The name refers to the Lithuanian thunder god; it became associated with the house after a figurine was found."
          ],
          [
            "Is it open on weekends?",
            "Advance arrangements apply for groups of at least 10 or a €20 minimum charge."
          ]
        ]
      },
      "zh": {
        "name": "佩尔库纳斯之家",
        "summary": "老城街巷里的一处短停点，以繁复的晚期哥特式砖砌山墙见长。",
        "management": "建筑在 1991 年交还立陶宛及拉脱维亚耶稣会省，由场馆安排文化、教育和参观活动。",
        "highlights": "这座中世纪晚期联排房保存了繁复的装饰山墙，曾用作耶稣会礼拜堂和剧场。佩尔库纳斯是立陶宛神话中的雷神，名称也与屋内发现小雕像的故事相连。",
        "access": "从市政厅广场沿 Aleksoto 街下行，6 号在抵达河岸前。",
        "visit": "仅看外观可留 15 分钟，进屋参观可留 30–45 分钟。周末团队须提前约。",
        "route": [
          "从市政厅广场循 Aleksoto 街向河边走。",
          "到 6 号看窗格、墙面凹龛及装饰山墙。",
          "开放时可进屋，之后沿坡下行前往维陶塔斯大帝教堂。"
        ],
        "photo": "从对侧人行道略向上取景，一并纳入山墙、凹龛和太阳纹饰。",
        "faq": [
          [
            "只在街上能看清重点吗？",
            "可以，装饰山墙正朝街道。"
          ],
          [
            "佩尔库纳斯是谁？",
            "立陶宛神话中的雷神，屋内发现小雕像后这个名字与建筑相连。"
          ],
          [
            "周末可以入内吗？",
            "10 人以上团队或达到最低 €20 费用可提前预约。"
          ]
        ]
      }
    }
  },
  {
    "slug": "romuva-cinema",
    "localName": "Kino centras „Romuva“",
    "area": "Laisvės al. 54, Kaunas",
    "photo": {
      "caption": {
        "en": "The Romuva façade and glass tower",
        "zh": "罗穆瓦电影院立面与玻璃塔"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Romuva_Cinema.jpg",
      "author": "Derbrauni",
      "license": "attribution",
      "width": 1816,
      "height": 2691
    },
    "sources": [
      {
        "label": "Kaunas Cinema Centre Romuva",
        "href": "https://kcromuva.lt/en/"
      },
      {
        "label": "Romuva tickets",
        "href": "https://www.kcromuva.lt/en/bilietai/"
      },
      {
        "label": "Lithuanian Ministry of Culture",
        "href": "https://lrkm.lrv.lt/uploads/lrkm/documents/files/Kaunas%20UNESCO%20Nomination%20Dossier%202021_galutine.pdf#page=59"
      }
    ],
    "guide": {
      "en": {
        "name": "Romuva Cinema",
        "summary": "A working 1940 cinema set behind the shopfronts of Laisvės Avenue.",
        "management": "Kaunas Cinema Centre Romuva operates the cinema and publishes screenings, eligibility rules and ticket prices.",
        "highlights": "Nikolajus Mačiulskis designed a setback from the main avenue, with a narrow glass tower and small windows creating contrast with the smooth façade. The 1940 cinema was restored and continues its original activity.",
        "access": "At Laisvės al. 54, find the passage that runs back from the avenue to the cinema forecourt.",
        "visit": "Give the exterior 15–20 minutes. For a film, read the listing for language, subtitles, length and arrival time.",
        "route": [
          "Find the entrance passage at number 54 on Laisvės Avenue.",
          "Walk into the forecourt, then look back and up at the tower and narrow windows.",
          "If you are seeing a film, use the cinema entrance and return to the avenue afterwards."
        ],
        "photo": "Look back from the passage to frame the entrance and tower together. For a tighter shot, use the contrast between glass and pale wall.",
        "faq": [
          [
            "Can I see the exterior without a cinema ticket?",
            "Yes. Look from the public approach to the cinema on Laisvės Avenue."
          ],
          [
            "What is the usual adult screening price?",
            "The cinema lists standard adult screenings at €7; separate events may have their own price."
          ],
          [
            "Where do I look for subtitles?",
            "Read the film description and screening notes before buying."
          ]
        ]
      },
      "zh": {
        "name": "罗穆瓦电影院",
        "summary": "藏在自由大道沿街建筑后方、从 1940 年延续到今天的电影院。",
        "management": "考纳斯罗穆瓦电影中心负责影院运营，发布排片、票价和分级规则。",
        "highlights": "尼古拉尤斯·马丘尔斯基把影院设计在大道后方。细长玻璃塔、小窗和整洁墙面形成对比。1940 年开业的影院修缮后继续放映电影。",
        "access": "到了 Laisvės al. 54，从大道旁的通道走进影院前小广场。",
        "visit": "只看外观可留 15–20 分钟。看电影之前先看影片语言、字幕、片长和入场时间。",
        "route": [
          "在自由大道 54 号找到通道。",
          "走进小广场，抬头看玻璃塔和一列窄窗。",
          "看电影时从影院正门入场，散场再回到自由大道。"
        ],
        "photo": "在通道上退后拍入口和玻璃塔。想突出细节，就取浅色墙面和玻璃相接的一角。",
        "faq": [
          [
            "只看外观要买票吗？",
            "不用，从大道进入影院的公共通道即可看建筑。"
          ],
          [
            "成人普通场多少钱？",
            "影院列出普通场成人票 €7，特别活动可能另行定价。"
          ],
          [
            "怎么查字幕？",
            "购票前先读片目介绍及该场次说明。"
          ]
        ]
      }
    }
  },
  {
    "slug": "kaunas-central-post-office",
    "localName": "Kauno centrinis paštas",
    "area": "Laisvės al. 102, Kaunas",
    "photo": {
      "caption": {
        "en": "The former Central Post Office before restoration",
        "zh": "修缮前的考纳斯中央邮局旧址"
      },
      "source": "https://commons.wikimedia.org/wiki/File:Kauno_centrinis_pa%C5%A1tas.jpeg",
      "author": "Kukasvulgaris",
      "license": "3.0",
      "width": 1400,
      "height": 787
    },
    "sources": [
      {
        "label": "National Institute of Architecture",
        "href": "https://nai.lt/en/news/restoration-works-are-set-to-begin-at-the-kaunas-central-post-office-building/"
      },
      {
        "label": "Kaunas modernist guide",
        "href": "https://www.kaunas.lt/wp-content/uploads/sites/13/2025/05/MODERNISTO-GIDAS-2025-WEB-EN.pdf#page=2"
      }
    ],
    "guide": {
      "en": {
        "name": "Kaunas Central Post Office",
        "summary": "A landmark of interwar modernism on Laisvės Avenue, viewed from the public street during restoration.",
        "management": "Lithuania’s Cultural Infrastructure Centre oversees the restoration project. The National Institute of Architecture is the future occupant and publishes project news.",
        "highlights": "Feliksas Vizbaras designed the building that opened in 1932. Long window bands establish a horizontal rhythm, while decorative details reflect influences from Lithuanian national style. The building is part of the Modernist Kaunas heritage ensemble.",
        "access": "Walk to Laisvės al. 102 at the western end of the pedestrian avenue. Stay on public pavement along the marked approach.",
        "visit": "Allow 10–20 minutes as an exterior stop. Pair it with other public viewpoints on the avenue.",
        "route": [
          "Follow Laisvės Avenue west to number 102.",
          "View the façade from the opposite public pavement and compare the long bands of windows.",
          "Continue along the avenue’s public route to its western end or turn east for other modernist sites."
        ],
        "photo": "Take the photo from across the pedestrian avenue for the horizontal lines, with restoration fencing acknowledged in the frame if present.",
        "faq": [
          [
            "Can I go inside today?",
            "The building is closed for restoration. Use the institute’s project news for future openings."
          ],
          [
            "Does it still provide mail services?",
            "No. This is the former post office; use a current Lithuanian Post branch to send mail."
          ],
          [
            "Is there an admission fee to see the outside?",
            "No. Look from the public avenue."
          ]
        ]
      },
      "zh": {
        "name": "考纳斯中央邮局旧址",
        "summary": "自由大道上的战间期现代主义地标，修缮期间从公共街道看外观。",
        "management": "立陶宛文化基础设施中心负责修缮工程，未来进驻的国家建筑研究院发布项目动态。",
        "highlights": "建筑由费利克萨斯·维兹巴拉斯设计，于 1932 年启用。横向连贯的窗带形成节奏，细部装饰吸收立陶宛民族风格，是考纳斯现代主义遗产建筑群的一部分。",
        "access": "走至自由大道西段 Laisvės al. 102，按现场导向走公共人行道。",
        "visit": "当作街道外观站留 10–20 分钟即可，也可接自由大道的其他建筑。",
        "route": [
          "沿自由大道向西走到 102 号。",
          "在对侧公共人行道看立面和成组的横向窗带。",
          "沿公共步行道继续向西，或转向东段看其他现代主义建筑。"
        ],
        "photo": "从步行大道对面拍连续窗带。如有施工围栏，可将其作为当前街景的一部分纳入画面。",
        "faq": [
          [
            "现在可以进室内吗？",
            "建筑正在修缮，室内关闭。日后开放安排可看国家建筑研究院的项目动态。"
          ],
          [
            "这里还能寄信吗？",
            "不能，这里是原中央邮局。寄件请找营业中的立陶宛邮局网点。"
          ],
          [
            "街边看外观要收费吗？",
            "不用，站在自由大道公共区域观赏即可。"
          ]
        ]
      }
    }
  },
];
