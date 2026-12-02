type VisitDetails = {
  introduction: string;
  highlights: [string, string, string];
  kind: string;
  duration: string;
  hoursLabel: string;
  hours: string;
  admission: string;
  care: string;
  stay: string;
  faq: [string, string][];
};

export const visitDetails: Record<string, Record<'en' | 'zh', VisitDetails>> = {
  'dainava-park': {
    en: {
      introduction: 'Start your walk on the paved paths and let the pond set the pace. A quiet seat by the water works for a short break, while the separate play and exercise spaces suit a longer outing.',
      highlights: ['Pond-side seats and shelters', 'Paved approaches from the surrounding streets', 'Separate spaces for play and exercise'],
      kind: 'Neighbourhood park', duration: '30–45 minutes',
      hoursLabel: 'Daylight visit recommended',
      hours: 'Plan your walk during daylight, especially if you want to orient yourself around the pond and paths. Follow any temporary signs at the entrance.',
      admission: 'Free entry to the municipal park grounds.',
      care: 'Keep children beside you near the pond. After rain or frost, choose the paved paths and take care beside the water.',
      stay: 'If this is one stop on a wider Kaunas trip, a room in the city centre gives you an easy base for the Old Town and bus connections east. Dainava is more convenient when you plan to spend several days in the eastern neighbourhoods.',
      faq: [
        ['Can I plan a stroller-friendly walk?', 'Start on a paved main path and return the same way from the pond. The short route avoids having to explore every side path.'],
        ['Can adults exercise while children play?', 'The park has exercise and play areas. Pick a stopping point where your group can regroup and children stay supervised.'],
        ['Is the park worth visiting if I only have time for one stop in Dainava?', 'Choose it when you want a short pond-side walk or a play break. For more sports options, consider Draugystė Park instead.'],
      ],
    },
    zh: {
      introduction: '沿铺装步道往池塘走，游览节奏自然慢下来。只想歇一会儿，可以在水边找座位。带孩子游玩或想做户外运动，再把时间留给分开的活动区。',
      highlights: ['池塘边的座椅和凉亭', '从周边街道接入的铺装步道', '分开的儿童游乐区与运动区'],
      kind: '社区公园', duration: '30–45 分钟',
      hoursLabel: '建议白天游览',
      hours: '建议白天进园，查看池塘和步道的位置会更方便。如遇临时管理安排，请留意入口告示。',
      admission: '市政公园公共区域免门票。',
      care: '经过池塘边时牵好孩子。雨后或结霜时优先走铺装步道，在水边留意脚下。',
      stay: '若公园只是考纳斯行程的一站，住市中心方便逛老城，也好换乘往东的公交。计划连玩几天东部街区，可以住在代纳瓦一带。',
      faq: [
        ['推婴儿车怎么走省力？', '从一条铺装主步道进去，到池塘后原路返回，无需走完每条支路。'],
        ['大人运动时，小孩也有地方玩吗？', '园内有运动区和游乐区。先选好全家会合的地点，并安排大人照看孩子。'],
        ['在代纳瓦只安排一站，这里值得去吗？', '想绕池塘短走或让孩子玩一会儿，就选这里。偏好更多运动设施，可以改去友谊公园。'],
      ],
    },
  },
  'draugyste-park': {
    en: {
      introduction: 'From the street, follow the paths across the open middle of the park. The low, tree-covered rises offer a welcome change of pace after the more active parts of the grounds.',
      highlights: ['Open lawns and small wooded rises', 'Outdoor exercise and play spaces', 'Walking, running and skating paths introduced with the renovation'],
      kind: 'Neighbourhood park', duration: '30–60 minutes',
      hoursLabel: 'Daylight visit recommended',
      hours: 'Choose daylight to get your bearings and see the path markings. Use the access information posted on site if temporary works affect a route.',
      admission: 'Free entry to the public green and paths.',
      care: 'Use the designated part of the path where it is marked. If you stop to take a photo, move away from the route used by runners, cyclists and skaters.',
      stay: 'Stay around the city centre for a trip combining Dainava with Old Town sightseeing. If you are visiting eastern Kaunas over several days, pick accommodation with an easy connection to V. Krėvės Avenue.',
      faq: [
        ['Where can I start if arriving by car?', 'The city lists a car park entrance on the Kovo 11-osios Street side. Check signs for current parking conditions before leaving the car.'],
        ['Can I bring skates?', 'Yes. The renovation added paths designed for skating and cycling. Follow the path signs and slow down around people on foot.'],
        ['What should I do on a warm afternoon?', 'Walk across the open centre first, then take a break on one of the wooded rises where Kaunas IN notes there is shade.'],
      ],
    },
    zh: {
      introduction: '从街边沿主路走向开阔的园中心，先看到游乐和运动区。继续往旁边长着树的小丘走，步调会慢下来，也更容易找到阴凉。',
      highlights: ['开阔草地和有树荫的小丘', '儿童游乐区与户外健身设施', '改造后铺设的步行、跑步和轮滑路径'],
      kind: '社区公园', duration: '30–60 分钟',
      hoursLabel: '建议白天游览',
      hours: '白天到访较容易认路，也看得清步道标识。若遇施工等临时安排，可在入口按现场告示选路线。',
      admission: '公共绿地及步道免门票。',
      care: '有分道标识时尽量按标识行走。拍照停留时走到路边，给跑步、骑行和轮滑的人留出空间。',
      stay: '若打算同时逛代纳瓦和老城，住市中心便于安排两边行程。几天都在考纳斯东部游览时，优先选去 V. Krėvės 大道方便的住处。',
      faq: [
        ['自驾从哪侧开始逛？', '市政府资料列有 Kovo 11-osios 街一侧的停车场。停车前留意现场收费和时段标识。'],
        ['可以带轮滑鞋吗？', '可以。改造时铺设了可供滑行和骑行的路径，靠近行人时请减速，并遵循标识。'],
        ['下午天热时，怎么逛舒服？', '穿过开阔的园中心，再到树木较多的小丘歇脚，那里有市旅游指南提到的阴凉处。'],
      ],
    },
  },
  'oak-grove': {
    en: {
      introduction: 'Start at the sports area on Sporto Street, then trade the open forecourt for paths under the oaks. The change from stadium and memorial to woodland is the best part of this walk.',
      highlights: ['Old oak canopy on upper paths', 'Darius and Girėnas aviation monument', 'Valley approaches and a separate zoo nearby'],
      kind: 'Urban oak woodland', duration: '45–75 minutes',
      hoursLabel: 'Explore the grove by daylight',
      hours: 'Use daylight to see tree roots and changes in level among the paths. The adjoining zoo and sports venues operate separately, with their own hours and entrances.',
      admission: 'Free entry to the public grove. The zoo and ticketed sports events are separate visits.',
      care: 'Keep to the established paths among the trees. If footing is slick or you need fewer gradients, take the upper paths rather than the valley descents.',
      stay: 'Žaliakalnis makes sense if the grove and zoo are the focus. Stay closer to the city centre if you also want the Old Town on foot and plan to take transport to Sporto Street.',
      faq: [
        ['How do I keep steep sections out of the walk?', 'Enter by the Sporto Street sports precinct, stay on the upper paths and return to that entrance. Skip signed paths down into the valleys.'],
        ['Can I visit on a stadium event day?', 'The grove and stadium are separate. Before driving, check event-day traffic measures and consider arriving on foot or by transit.'],
        ['What should I leave time to photograph?', 'Allow time for two different scenes: the aviation monument by the sports area and the trunks and canopy along the upper paths.'],
      ],
    },
    zh: {
      introduction: '从体育场一侧出发，先经过纪念碑前的开阔空间，再走到橡树树冠盖住的步道。几分钟之内从城市体育设施走进林地，正是这段路线有意思的地方。',
      highlights: ['上方步道两旁的老橡树', '达留斯与吉雷纳斯飞行纪念碑', '下谷步道与旁边独立开放的动物园'],
      kind: '城市橡树林', duration: '45–75 分钟',
      hoursLabel: '建议白天走林间步道',
      hours: '建议白天来，走在树根和高低变化较多的路上更容易看清脚下。旁边的动物园和体育场馆有各自的入口及营业安排。',
      admission: '公共林地免费，动物园及售票体育活动各自收费。',
      care: '请沿已有步道走。如果路面湿滑或想减少坡度，留在上方林间步道，不必下到山谷。',
      stay: '想把橡树林和动物园玩得从容，可以住扎利亚卡尔尼斯区。也想徒步逛老城时，住市中心，再搭车到 Sporto 街即可。',
      faq: [
        ['怎样规划一条少爬坡的线路？', '从 Sporto 街的体育设施一侧进园，走上方步道后原路返回，略过有标识的下谷支路。'],
        ['体育场赛事当天可以来吗？', '林地与体育场分开开放。自驾前查一下活动交通管制，也可改为步行或搭公交抵达。'],
        ['拍照最值得留时间给哪里？', '留时间给两种画面：体育区旁的飞行员纪念碑，以及上方步道两旁的树干与树冠。'],
      ],
    },
  },
  'santaka-park': {
    en: {
      introduction: 'Leave the castle behind and follow the lawn west. The paths draw you toward a point where the two rivers share one view. On the way back, the same stretch opens up a fuller view of the Old Town skyline.',
      highlights: ['Nemunas and Neris river confluence', 'John Paul II sculpture', 'Unobstructed views back towards Kaunas Castle'],
      kind: 'Public riverside park', duration: 'About 45 minutes',
      hoursLabel: 'Daylight visit recommended',
      hours: 'Choose daylight for the walk to the confluence, especially if you want to see the shape of both riverbanks. Follow signs where water levels or work temporarily affect a path.',
      admission: 'Free entry to the park. Kaunas Castle exhibitions are a separate visit.',
      care: 'Stay on firm public paths near the meeting of the rivers. Keep children back from the water and turn around if a low path is wet or closed.',
      stay: 'Stay in the Old Town if you want to walk to the castle and the confluence before or after the busiest sightseeing hours. The city centre works well if the park is one stop on a wider trip.',
      faq: [
        ['Can I combine it with the castle in one visit?', 'Yes. Put the castle and the riverside walk on the same route. Check the museum’s own opening schedule if you plan to go inside.'],
        ['Is the river point exposed to wind?', 'The lawns and river point are open, so bring a layer if windy weather is forecast. The castle-side approach is a convenient point to shorten the walk.'],
        ['Can I do a shorter riverside walk with young children?', 'Start at the castle, stop near the sculpture and turn back across the open paths if children tire. You can save the final approach to the river point for another visit.'],
      ],
    },
    zh: {
      introduction: '背对城堡，沿着草地往西走。步道引向两条河同时进入视野的尖地，回程再顺着同一段路回望，老城轮廓看得更完整。',
      highlights: ['尼穆纳斯河与内里斯河交汇处', '若望保禄二世雕像', '回望考纳斯城堡的开阔视野'],
      kind: '公共滨河公园', duration: '约 45 分钟',
      hoursLabel: '建议白天游览',
      hours: '想看清两条河岸的走向，建议白天到交汇处。如遇水位变化或步道施工，请遵循临时标识。',
      admission: '公园免门票。参观考纳斯城堡内的展览需按博物馆安排。',
      care: '靠近两河交汇处时留在结实的公共步道上，照看孩子并与水边保持距离。低处路段积水或封闭时应折返。',
      stay: '如果想错开常规观光时段去城堡和两河交汇处，住老城可直接走过去。若公园只是多站行程的一段，市中心也是方便的落脚点。',
      faq: [
        ['能把城堡和公园安排在同一次游览吗？', '可以。将城堡与河边散步排成同一路线。如果想进城堡看展，先查博物馆的开放时间。'],
        ['走到交汇处会不会很吹风？', '草地和河岸尖地比较开阔，有风时多带一件外套。觉得冷的话，可从靠城堡的一侧提早折返。'],
        ['带幼童怎样把路线缩短？', '从城堡走到雕像附近做一次短停，孩子累了就沿开阔步道返回，河岸尖地可留给下次。'],
      ],
    },
  },
  'kleboniskis-park': {
    en: {
      introduction: 'Once you reach the woods, pick a route you can easily retrace. The Neris gives the park its shape, even on an outing that stays entirely among the trees.',
      highlights: ['Forested walks near the city', 'Neris bends on two sides', 'A different outing from the paved park loops of Dainava'],
      kind: 'Forest park', duration: 'About an hour for a first walk',
      hoursLabel: 'Use daylight in the woodland',
      hours: 'Start with sufficient daylight to complete the outward and return walk. Follow any temporary trail signs or closures.',
      admission: 'Free access to the public walking routes.',
      care: 'Wear shoes with grip and plan enough daylight for the return trip. Remain on open public paths and respect restrictions around water-source sites.',
      stay: 'Stay near northern Kaunas if the woodland is your main stop. The centre is a better base when you also want historic sights and transport options for a different district each day.',
      faq: [
        ['What if the paths are muddy?', 'Shorten the walk and return on the firmest open route you can find without leaving the established paths.'],
        ['Can I use the park for a quick break with children?', 'A short out-and-back route is easier to manage than a long circuit. Bring water before leaving the street.'],
        ['Is the river a useful landmark?', 'Yes. It wraps around the western and northern edges, but choose your route using the park entrance and public paths.'],
      ],
    },
    zh: {
      introduction: '进林后先选一条容易原路返回的步道。即使全程留在树间，看看地图上内里斯河环绕的位置，也能理解这片森林的地形。',
      highlights: ['靠近城区的林间步道', '内里斯河从两侧环绕', '与代纳瓦社区公园不同的森林体验'],
      kind: '森林公园', duration: '初访约一小时',
      hoursLabel: '建议白天进林',
      hours: '留出足够日照，走完去程和回程。遇临时封闭或改道，按现场指示通行。',
      admission: '公共步道免门票。',
      care: '穿防滑鞋，并把回程时间算进日照范围。沿开放的公共步道走，遵守水源地周边限制。',
      stay: '主要为森林散步而来，可住考纳斯北部。若每天想去不同街区，同时看老城景点，住市中心更方便搭车换线。',
      faq: [
        ['林间路泥泞时怎么走？', '缩短路线，从地面较结实的开放步道返回。避免为绕开泥地而离开已有步道。'],
        ['带孩子只想停一下合适吗？', '可只走一段原路往返。进林前先准备饮水，不必走完整圈。'],
        ['能用河流辨认方向吗？', '可以。河流沿林地西侧和北侧环绕，规划步行时仍以公园入口和公共步道为准。'],
      ],
    },
  },
  'eiguliai-hillfort': {
    en: {
      introduction: 'From Kamajų Street, look for contours, not masonry. At this archaeological site the slope itself tells much of the story, especially if you pause at a distance before looking more closely.',
      highlights: ['Earthworks of a medieval hillfort', 'Pottery and other archaeological finds documented by local sources', 'Seventh Fort Museum nearby as a separate visit'],
      kind: 'Archaeological hillfort', duration: 'About 30 minutes',
      hoursLabel: 'Outdoor stop by daylight',
      hours: 'Allow daylight for identifying the slope and public access. The Seventh Fort Museum has its own schedule.',
      admission: 'The public approach can be used to view the outdoor site without an admission ticket. Any museum visit has separate arrangements.',
      care: 'Stay on public access routes and respect adjoining properties. Avoid climbing muddy slopes, disturbing the earthworks or collecting anything.',
      stay: 'The city centre gives you access to both the Old Town and transit to Eiguliai. Choose the Kaunas Clinics area if your itinerary focuses on this northern part of town.',
      faq: [
        ['Do I need to climb to the top?', 'No. Look at the raised ground from the public street approach. This is also the simpler option in wet weather.'],
        ['Is this the same site as the cemetery?', 'The archaeological record distinguishes the hillfort, nearby cemetery and settlement sites. Follow their individual locations if researching them.'],
        ['Will I see the original finds on display here?', 'Treat this as an outdoor terrain visit. The linked archaeological records describe the excavated objects.'],
      ],
    },
    zh: {
      introduction: '从 Kamajų 街走近时，先看地表轮廓。这里适合停在稍远的地方看坡地与土垒，再往公共到达路径走近观察。',
      highlights: ['中世纪古堡丘土垒', '当地史料记录陶片等考古发现', '附近另可参观第七堡博物馆'],
      kind: '古堡丘考古遗址', duration: '约 30 分钟',
      hoursLabel: '建议白天到访',
      hours: '白天较容易辨认地形与公共到达路径。第七堡博物馆按自己的时段运营。',
      admission: '从公共到达路段观察室外遗址免门票。参观其他博物馆按各自安排办理。',
      care: '留在公共到达路段，尊重相邻地块边界。坡地泥泞时不要攀爬，也不要扰动遗址土层或捡拾物品。',
      stay: '住市中心方便逛老城，再搭车到艾古利艾。如果行程集中在北部，可考虑考纳斯诊所周边。',
      faq: [
        ['一定要走到山丘顶上吗？', '不用。可从公共街道一侧观察隆起地形，雨后这样走也比较省力。'],
        ['山丘和附近墓地是同一个地点吗？', '考古资料分别记录古堡丘、邻近墓地和聚落遗址。若计划考察其他遗址，按各自位置查找。'],
        ['现场能看到出土的文物吗？', '这里主要看室外地形。想了解出土物，可以阅读页面列出的考古资料。'],
      ],
    },
  },
};
