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
  "nemunas-island-park": {
    "en": {
      "introduction": "Begin at the Kanto Street footbridge and watch the city blocks give way to open river views.",
      "highlights": [
        "Footbridge near Kanto Street",
        "Nemunas river views",
        "Sports and events at Žalgiris Arena"
      ],
      "kind": "City island park",
      "duration": "30–60 minutes",
      "hoursLabel": "Best by daylight",
      "hours": "Plan the outdoor walk in daylight. Check the arena or Science Island separately if attending an event or exhibition.",
      "admission": "The public paths have no admission ticket. Events and exhibitions use their own ticket systems.",
      "care": "Paths can be busy before arena events. Leave space for runners and cyclists, and stay on the path near the river edge.",
      "stay": "Choose the city centre for a short walk to the bridges. The Old Town also works when you plan to combine this stop with Santaka Park.",
      "faq": [
        [
          "Which walk suits a short break?",
          "Cross the Kanto Street footbridge, walk the river edge and return to the same bridge."
        ],
        [
          "Why allow more time on event days?",
          "The paths by the arena also carry event crowds, so allow more time for the return crossing."
        ],
        [
          "How can I connect the island to Santaka Park?",
          "Return to the city bank, then head toward the Old Town and Kaunas Castle before continuing into Santaka."
        ]
      ]
    },
    "zh": {
      "introduction": "从 Kanto 街附近的步行桥上岛，看街区楼群逐渐让位给开阔河景。",
      "highlights": [
        "Kanto 街附近的步行桥",
        "尼穆纳斯河景",
        "扎尔吉里斯体育馆的体育与演出活动"
      ],
      "kind": "河中岛城市公园",
      "duration": "30–60 分钟",
      "hoursLabel": "建议白天散步",
      "hours": "户外路线安排在白天较方便。去体育馆看活动或去科学岛看展时，另外查场馆时段。",
      "admission": "公共步道免门票，演出、赛事和展览按场馆安排购票。",
      "care": "体育馆活动前步道可能较忙，给跑步和骑行的人留出空间，靠河时沿步道走。",
      "stay": "想步行到桥头，可住市中心。若还计划去两河交汇公园，住老城也方便。",
      "faq": [
        [
          "只想短走一会儿怎么安排？",
          "过 Kanto 街附近的桥，沿河走一段，再由原桥回去。"
        ],
        [
          "为什么活动日要多留时间？",
          "活动散场时很多观众也会走体育馆旁的路，过桥回程可留出余量。"
        ],
        [
          "怎样接着走到两河交汇公园？",
          "回到城区一侧，朝老城和考纳斯城堡走，再进入两河交汇公园。"
        ]
      ]
    }
  },
  "panemune-pinewood": {
    "en": {
      "introduction": "Follow a main path under the trees before detouring to the river. The woodland’s changing edges make a short return walk feel different in each direction.",
      "highlights": [
        "Nemunas river bend",
        "Historic resort woodland",
        "Paved cycling paths and play areas"
      ],
      "kind": "Forest park",
      "duration": "60–90 minutes",
      "hoursLabel": "Best by daylight",
      "hours": "Leave enough daylight for the trip back through the trees. Seasonal beach services operate on their own schedules.",
      "admission": "The woodland paths are free to use. Private rentals or nearby businesses set their own prices.",
      "care": "Stay on open paths and give cyclists room on paved sections. Use posted local notices if planning to enter the water.",
      "stay": "Stay in the city centre if this is one park day, or choose southern Kaunas if you plan multiple visits to Panemunė and the river paths.",
      "faq": [
        [
          "Can I plan a short route with children?",
          "Start on a main path, use a playground as the turnaround and retrace your route."
        ],
        [
          "What is left of the former resort?",
          "The avenues show how the woodland was used for leisure. The historic villas and sanatoriums are part of the wider Panemunė district."
        ],
        [
          "What if I arrive near dusk?",
          "Stay near the main approach and save the river detour for a visit with more daylight."
        ]
      ]
    },
    "zh": {
      "introduction": "先沿树下主路走，再绕到河边。沿途林缘变化多，即使原路折返也能从不同方向看风景。",
      "highlights": [
        "尼穆纳斯河湾",
        "昔日的度假林地",
        "铺装骑行道及游乐区"
      ],
      "kind": "森林公园",
      "duration": "60–90 分钟",
      "hoursLabel": "建议白天进林",
      "hours": "给走出林地留够日照。沙滩设施按自己的季节安排运营。",
      "admission": "公共林间步道免费，私人租赁及周边商户按各自标准收费。",
      "care": "沿开放步道行走，铺装路段给骑行者留空间。有下水计划时，以现场公告为准。",
      "stay": "只安排一天到松林，可住市中心。想多次走帕内穆内及滨河步道，可考虑考纳斯南部。",
      "faq": [
        [
          "怎样带孩子走短路线？",
          "沿主路走，到游乐区休息，再原路返回。"
        ],
        [
          "还能看到过去度假地的痕迹吗？",
          "林间大道能看出过去休闲游览的布局。历史别墅和疗养院属于更广的帕内穆内街区。"
        ],
        [
          "快天黑才到，怎么安排？",
          "留在主入口附近，把绕河边的路线留到白天再走。"
        ]
      ]
    }
  },
  "vdu-botanical-garden": {
    "en": {
      "introduction": "Enter from Žilibero Street and set your route around what is in bloom. Leave time indoors for the tropical collection as well.",
      "highlights": [
        "High Freda Manor grounds",
        "Tropical greenhouse",
        "Rose collections and seasonal blooms"
      ],
      "kind": "University botanical garden",
      "duration": "90–120 minutes",
      "hoursLabel": "Check garden and greenhouse schedules",
      "hours": "The garden and orangery can have different seasonal hours. Consult the operator before setting out.",
      "admission": "The garden charges admission. Check the operator for current tickets, concessions and event conditions.",
      "care": "Stay on marked paths and leave specimens in place. In the greenhouse, keep doorways clear when stopping to take photos.",
      "stay": "Stay in Aleksotas for a garden-focused visit. The city centre makes sense if the rest of the trip is mainly museums and the Old Town.",
      "faq": [
        [
          "How long should I allow?",
          "Allow about 90 minutes for a relaxed visit and longer if a show or several collections interest you."
        ],
        [
          "Where is the entrance?",
          "Use Ž. E. Žilibero g. 6, rather than a generic pin for High Freda Manor."
        ],
        [
          "Can I tie this into an Aleksotas itinerary?",
          "Yes. Put the garden and Aleksotas Observation Deck on the same half day, using transit between the two if needed."
        ]
      ]
    },
    "zh": {
      "introduction": "从 Žilibero 街入园，先按当季花期选露天路线，也给温室里的热带植物留些时间。",
      "highlights": [
        "高弗雷达庄园旧址",
        "热带温室",
        "玫瑰品种与季节花卉"
      ],
      "kind": "大学植物园",
      "duration": "90–120 分钟",
      "hoursLabel": "出发前查园区与温室时段",
      "hours": "园区和温室可能采用不同的季节时段，出发前查园方当期安排。",
      "admission": "植物园实行售票入园。普通票、优惠票和特别活动收费请参考园方。",
      "care": "请走标示步道，不采摘植物。在温室停下来拍照时，不要挡住出入口。",
      "stay": "如果植物园是重点，可住阿莱克索塔斯。其他行程集中在老城和博物馆时，住市中心更顺路。",
      "faq": [
        [
          "安排多长时间合适？",
          "一般可留约 90 分钟，有展览或想细看多个展区时再延长。"
        ],
        [
          "入口在哪？",
          "请选择 Ž. E. Žilibero 街 6 号的植物园入口。"
        ],
        [
          "可以和阿莱克索塔斯其他景点一起玩么？",
          "可以。把植物园和阿莱克索塔斯观景台安排在同半天，按需要在两站之间搭车。"
        ]
      ]
    }
  },
  "lithuanian-zoo": {
    "en": {
      "introduction": "At the entrance, use the zoo map to choose a few habitats your group most wants to see. Keep time for the indoor rooms as well as the outdoor circuit.",
      "highlights": [
        "Indoor Exotarium",
        "Open-air animal habitats",
        "Education and interpretation"
      ],
      "kind": "Zoo and education centre",
      "duration": "2–3 hours",
      "hoursLabel": "Check current zoo hours and last admission",
      "hours": "The zoo publishes separate zoo, ticket office and Exotarium hours. Check all three before a late visit.",
      "admission": "Admission is ticketed. Check the zoo’s current prices and concession rules before purchase.",
      "care": "Keep voices low near viewing windows and follow the zoo’s rules on feeding and photography.",
      "stay": "Choose Žaliakalnis for a zoo and oak-grove day. Stay in central Kaunas if the zoo is one outing among several museum and Old Town stops.",
      "faq": [
        [
          "How do I make it manageable with a young child?",
          "Pick a few must-see habitats and set the indoor stop as a break rather than trying to complete the whole zoo."
        ],
        [
          "Which map destination is correct?",
          "Use Lietuvos zoologijos sodas at Radvilėnų pl. 21, not the adjacent Ąžuolynas pin."
        ],
        [
          "Can I book an educational visit?",
          "The zoo offers programmes and tours. Use its visitor pages for booking options and age guidance."
        ]
      ]
    },
    "zh": {
      "introduction": "入园先看园图，挑出全家最想看的几个动物展区。户外走一圈时，也给室内馆留些时间。",
      "highlights": [
        "室内异域馆",
        "户外动物展区",
        "动物教育及展览说明"
      ],
      "kind": "动物园及教育场馆",
      "duration": "2–3 小时",
      "hoursLabel": "请查当期开放和最迟入园时间",
      "hours": "园方分别公布动物园、售票处和异域馆的时段。如果较晚到，出发前分别查看。",
      "admission": "动物园实行售票入园，购票前查园方当期价格和优惠条件。",
      "care": "在观察窗附近放低声音，并遵守园方的投喂和拍摄规定。",
      "stay": "以动物园与橡树林为主题，可住扎利亚卡尔尼斯区。若还安排多个博物馆和老城景点，市中心更方便。",
      "faq": [
        [
          "带幼童怎样安排比较轻松？",
          "先选几个最想看的展区，把室内馆当作中途停歇，不必一次走完整座动物园。"
        ],
        [
          "地图应选哪个地点？",
          "请选择 Radvilėnų 路 21 号的 Lietuvos zoologijos sodas。"
        ],
        [
          "能预约教育活动吗？",
          "园方提供教育活动与导览，可在园方参观页查看预约办法和适合年龄。"
        ]
      ]
    }
  },
  "aleksotas-observation-deck": {
    "en": {
      "introduction": "Start by locating the bridge below. Then sweep across the Old Town roofline and watch how the river separates the two banks.",
      "highlights": [
        "Old Town panorama",
        "Vytautas the Great Bridge",
        "Historic funicular approach"
      ],
      "kind": "Public viewpoint",
      "duration": "20–40 minutes at the deck",
      "hoursLabel": "Outdoor platform open around the clock",
      "hours": "Lithuania Travel lists the public platform as open around the clock. Check current funicular hours separately before planning a ride.",
      "admission": "The public viewpoint is free. The funicular uses separate fares.",
      "care": "Expect more wind on the open platform than at river level. Use the regular paved approach and avoid slippery uphill routes in poor weather.",
      "stay": "Stay in the Old Town for a visit on foot across the bridge, or on the Aleksotas side if your trip includes the botanical garden.",
      "faq": [
        [
          "When does the view work best for photos?",
          "Choose a clear spell so the skyline stays distinct. Twilight is useful if you want both colour in the sky and lights across the river."
        ],
        [
          "How can I avoid a steep walking route?",
          "Arrive from the upper street side or check whether the funicular is operating before leaving the Old Town."
        ],
        [
          "How long do I need if my itinerary is tight?",
          "Allow 20 minutes at the deck and add time for uphill access and your return route."
        ]
      ]
    },
    "zh": {
      "introduction": "先找脚下那座跨河桥，再沿着老城屋顶往远处看，能看清河流如何分开两岸。",
      "highlights": [
        "老城全景",
        "维陶塔斯大帝桥",
        "历史缆车到达路线"
      ],
      "kind": "公共观景台",
      "duration": "观景台停留 20–40 分钟",
      "hoursLabel": "室外平台全天开放",
      "hours": "立陶宛旅游机构将公共观景台列为全天开放。若想乘缆车，请另外查当天的运行时间。",
      "admission": "观景台免费，缆车单独收费。",
      "care": "开放平台风通常比河边大。天气差时走铺装到达路线，避开湿滑的上坡小路。",
      "stay": "想从桥上步行到观景台，可住老城。还计划去植物园，可选阿莱克索塔斯一侧。",
      "faq": [
        [
          "什么时间更适合拍照？",
          "选能见度好的时段，屋顶轮廓会更清晰。想同时拍天空色彩与对岸灯光，可在暮色时来。"
        ],
        [
          "怎样减少上坡步行？",
          "可直接从山顶街道一侧到达，或从老城出发前查好缆车是否运行。"
        ],
        [
          "时间紧的话留多久？",
          "平台本身可留 20 分钟，另外算上上坡与回程时间。"
        ]
      ]
    }
  },
  "pazaislis-nature-trail": {
    "en": {
      "introduction": "Let the shoreline set the direction. The path moves through forest and past the monastery precinct to lagoon viewpoints and the yacht club end.",
      "highlights": [
        "Lagoon and wooded slopes",
        "Protected Taikos Hill oak",
        "A shoreline approach near the monastery"
      ],
      "kind": "Nature and educational trail",
      "duration": "45–75 minutes for the public trail",
      "hoursLabel": "Plan around available daylight",
      "hours": "The outdoor walk works best in daylight. Museum or monastery visiting hours follow a separate schedule.",
      "admission": "The outdoor path does not require the monastery admission ticket. Check charges for any separate facilities you plan to use.",
      "care": "Roots and damp slopes can be slippery. Stay on the trail and respect the separate access signs at the monastery and yacht club.",
      "stay": "Stay near Petrašiūnai for a lagoon and monastery-focused itinerary. A central base is better for combining it with multiple city districts.",
      "faq": [
        [
          "What is distinctive about the oak?",
          "Lithuania Travel identifies the Taikos Hill oak as a protected natural monument on the route."
        ],
        [
          "When should I watch the slopes?",
          "After rain, slow down around roots and steep turns or shorten the walk to the firmer sections."
        ],
        [
          "Where does the route head at the far end?",
          "It leads toward Kaunas Yacht Club. Decide in advance whether to turn back or arrange onward transport."
        ]
      ]
    },
    "zh": {
      "introduction": "顺着湖岸走，步道从林地绕到修道院外围，接着通向湖景和游艇俱乐部一侧。",
      "highlights": [
        "潟湖与林间坡地",
        "受保护的泰科斯山橡树",
        "穿过修道院附近的湖岸路线"
      ],
      "kind": "自然教育步道",
      "duration": "公共步道安排 45–75 分钟",
      "hoursLabel": "建议按日照安排",
      "hours": "室外步道以白天游览为宜。若要进修道院等场所，按各自开放时间安排。",
      "admission": "走公共步道无需修道院门票，其他设施如需使用，请查各自收费。",
      "care": "树根和湿坡可能打滑。走在已有步道上，按修道院和游艇俱乐部各自的出入口标识通行。",
      "stay": "以潟湖和修道院为重点，可考虑住在彼特拉休奈。若还想游览不同市区，住市中心便于换乘。",
      "faq": [
        [
          "那棵橡树有什么特别？",
          "立陶宛旅游机构将沿线的泰科斯山橡树列为受保护的自然纪念物。"
        ],
        [
          "什么情况下要特别留意坡道？",
          "雨后经过树根和坡路转弯处时放慢脚步，也可把路线缩短到结实路段。"
        ],
        [
          "步道远端通向哪里？",
          "步道通往考纳斯游艇俱乐部一侧。请先决定是原路折返，还是另安排后程交通。"
        ]
      ]
    }
  },
  "lampedziai-lake-beach": {
    "en": {
      "introduction": "From Raudondvario Avenue, head to the open beach before deciding whether to stay by the water or add a shoreline walk.",
      "highlights": [
        "Public beach on a quarry lake",
        "Seasonal water recreation providers",
        "City cycling route beside the lake"
      ],
      "kind": "Public lake beach",
      "duration": "45–90 minutes on shore",
      "hoursLabel": "Follow seasonal beach notices",
      "hours": "Plan shore visits in daylight. For bathing and seasonal facilities, use current notices and operator hours.",
      "admission": "A public beach visit is free. Equipment hire, wakeboarding and camping are separately priced.",
      "care": "Follow current signs for designated bathing and water quality. Keep children within reach beside the lake.",
      "stay": "Consider Lampėdžiai or a local campsite for a lake-focused trip. Stay in the centre if the lake is one afternoon on a wider city visit.",
      "faq": [
        [
          "Can I reserve equipment through the park?",
          "The tourism office lists rental services at the lake. Contact the relevant operator for current availability and terms."
        ],
        [
          "Is there a mapped cycling outing?",
          "Yes. Kaunas’s Like Bike map lists the Aplink Lampėdį route from the beach area."
        ],
        [
          "Which map pin is useful for meeting a group?",
          "Use the beach at Raudondvario pl. 161A and agree whether you will meet by the approach or on the waterfront."
        ]
      ]
    },
    "zh": {
      "introduction": "从 Raudondvario 大道走到开阔沙滩，再决定是留在水边，还是沿湖岸散步。",
      "highlights": [
        "采石湖边的公共沙滩",
        "季节性水上活动",
        "经过湖岸的城市骑行路线"
      ],
      "kind": "公共湖畔沙滩",
      "duration": "岸边安排 45–90 分钟",
      "hoursLabel": "查看现场季节性标识",
      "hours": "岸边游览建议在白天。游泳安排和季节性设施开放，请看现场标识和运营方公布的时间。",
      "admission": "公共沙滩免门票。租器材、滑水和露营分别收费。",
      "care": "按通知选择指定游泳区域，并留意当期水质。带孩子靠近湖边时，确保伸手可及。",
      "stay": "想以湖边活动为主，可看兰佩贾伊一带的住宿或营地。如果只是市区行程中的半天，住市中心更便于接其他景点。",
      "faq": [
        [
          "可以通过公园租水上器材吗？",
          "旅游机构列出了湖边的租赁项目，器材及费用请直接问对应经营方。"
        ],
        [
          "有公布的骑行线路吗？",
          "有。考纳斯 Like Bike 地图列出了从沙滩一带出发的 Aplink Lampėdį 线路。"
        ],
        [
          "约同行的人见面，用哪个地图定位方便？",
          "使用 Raudondvario 大道 161A 的沙滩定位，再约清楚是在入口还是水边会合。"
        ]
      ]
    }
  },
  "aukstieji-sanciai-hillfort": {
    "en": {
      "introduction": "Approach from Verkių Street and stop where the ground breaks toward the river. The outline is easier to read when you view the slope from the side.",
      "highlights": [
        "Hillfort above a Nemunas terrace",
        "Surviving oak woodland",
        "Evidence of a defensive bank"
      ],
      "kind": "Archaeological hillfort",
      "duration": "30–50 minutes",
      "hoursLabel": "Visit in daylight",
      "hours": "Use daylight to identify the paths and steep edges. Respect any closure or restriction signs along the approach.",
      "admission": "The public outdoor approach has no ticket. Separate visits to other venues follow their own rules.",
      "care": "Avoid climbing the steep flanks or disturbing the earthworks. Where there are religious spaces or gatherings, give them room.",
      "stay": "Stay in central Kaunas for a mixed itinerary, or near Šančiai if the southern river districts are your focus.",
      "faq": [
        [
          "What part of the earthworks should I look for?",
          "Kaunas IN describes a bank on the western side. Look for the change in the profile of the raised ground."
        ],
        [
          "What are the newer features nearby?",
          "Kaunas IN records a Romuva ceremonial area and fire altar in the vicinity. Treat it as an active cultural space."
        ],
        [
          "Should I visit after heavy rain?",
          "Choose a dry spell for the woodland. If you are already nearby, keep to the stable public approach and shorten the walk."
        ]
      ]
    },
    "zh": {
      "introduction": "从 Verkių 街走近，到地面朝河边转折处停一下。站在侧面看，比较容易辨认坡面轮廓。",
      "highlights": [
        "尼穆纳斯河阶地上的古堡丘",
        "保留下来的橡树林",
        "可观察到的土垒轮廓"
      ],
      "kind": "古堡丘考古遗址",
      "duration": "30–50 分钟",
      "hoursLabel": "建议白天到访",
      "hours": "白天更容易辨认小路和陡坡边缘。到达途中如有关闭或限制标识，请按标识通行。",
      "admission": "公共到达路线免票，其他场所按各自的参观规定安排。",
      "care": "不要攀爬陡坡或扰动土垒。遇宗教活动场地和人员聚集，请保持距离。",
      "stay": "行程跨多个街区可住市中心。如果主要看考纳斯南部河岸，可考虑住在尚恰伊一带。",
      "faq": [
        [
          "主要观察哪部分土垒？",
          "考纳斯旅游机构记录了西缘的土垒，可看那一侧隆起地形的线条变化。"
        ],
        [
          "附近较新的设施是什么？",
          "考纳斯旅游机构记录了附近的 Romuva 仪式场地和火祭坛。这里仍有文化活动，请尊重场所用途。"
        ],
        [
          "大雨后还适合去吗？",
          "干燥时走林道更从容。如果已经到附近，可留在平稳的公共路段并缩短游览。"
        ]
      ]
    }
  },
  "kaunas-castle": {
    "en": {
      "introduction": "Start at the moat and look up at the round tower, then go inside to see how the medieval fortress fits into the history of Kaunas.",
      "highlights": [
        "Medieval fortification and museum",
        "Start on Pilies Street for the tower facade",
        "Follow the moat edge to see the surviving brickwork"
      ],
      "kind": "Medieval fortification and museum",
      "duration": "45–60 minutes",
      "hoursLabel": "Tue–Fri 10:00–18:00; Sat 10:00–17:00",
      "hours": "The museum also opens Sunday 10:00–16:00 from June through August. The ticket office closes 30 minutes early.",
      "admission": "€4 adult; €2 reduced. Eligible schoolchildren and visitors with disabilities enter free.",
      "care": "Stay on marked paths in the earthworks and take the tower stairs at your own pace.",
      "stay": "Stay around Town Hall Square for an early castle visit or near Laisvės Avenue for more city transport options.",
      "faq": [
        [
          "What should I look for from outside?",
          "Compare the round tower with the lower brick wall fragments to get a sense of the former perimeter."
        ],
        [
          "What does regular admission cost?",
          "€4 adult; €2 reduced. Eligible schoolchildren and visitors with disabilities enter free."
        ],
        [
          "How do I reach the correct entrance?",
          "Walk northwest from Town Hall Square toward Pilies Street. For the grounds, continue toward Santaka Park after the visit."
        ]
      ]
    },
    "zh": {
      "introduction": "先从护城壕一侧抬头看圆塔，再进馆了解这座中世纪堡垒如何见证考纳斯的发展。",
      "highlights": [
        "中世纪城堡及博物馆",
        "在 Pilies 街一侧看塔楼正面",
        "沿壕沟外缘找保留下来的砖墙"
      ],
      "kind": "中世纪城堡及博物馆",
      "duration": "45–60 分钟",
      "hoursLabel": "周二至周五 10:00–18:00，周六 10:00–17:00",
      "hours": "6 至 8 月周日另开放 10:00–16:00。售票处提前半小时关闭。",
      "admission": "成人 €4，优惠票 €2。符合条件的中小学生及残障访客免票。",
      "care": "沿土垒一带的标示步道行走，爬塔楼时按自己的节奏走。",
      "stay": "想清早走到城堡，可住市政厅广场一带。还要跨区游览时，可住自由大道附近。",
      "faq": [
        [
          "从外面看什么？",
          "把圆塔和低矮的残墙放在一起看，就能辨认旧防御边界。"
        ],
        [
          "普通票怎么收费？",
          "成人 €4，优惠票 €2。符合条件的中小学生及残障访客免票。"
        ],
        [
          "怎样安排交通？",
          "从市政厅广场向西北走到 Pilies 街。参观完可继续前往两河汇流公园。"
        ]
      ]
    }
  },
  "kaunas-town-hall": {
    "en": {
      "introduction": "Cross the square diagonally to take in the full facade, then step inside for the story of the city and its residents.",
      "highlights": [
        "Historic town hall and city museum",
        "Look back from the edge of the square for a full view of the tower",
        "Enter the city museum and follow the exhibition on Kaunas residents and urban life"
      ],
      "kind": "Historic town hall and city museum",
      "duration": "60–90 minutes",
      "hoursLabel": "Open Tuesday–Sunday",
      "hours": "Tue–Wed 10:00–17:00, Thu 12:00–20:00, Fri–Sat 12:00–18:00, Sun 12:00–17:00. The final Tuesday of the month opens at noon.",
      "admission": "€10 adult, €5 reduced. Eligible schoolchildren and disabled visitors enter free.",
      "care": "Allow time to buy your ticket before the sales desk closes 30 minutes before the museum.",
      "stay": "A room near Vilniaus Street makes this an easy first stop on an Old Town walking day.",
      "faq": [
        [
          "Can I combine the Town Hall and cathedral on foot?",
          "Yes. Cross the square and continue to the cathedral at the western end of Vilniaus Street."
        ],
        [
          "What does regular admission cost?",
          "€10 adult, €5 reduced. Eligible schoolchildren and disabled visitors enter free."
        ],
        [
          "How do I reach the correct entrance?",
          "Follow Vilniaus Street west into Rotušės Square and use the museum entrance in the Town Hall."
        ]
      ]
    },
    "zh": {
      "introduction": "斜穿广场，先看白塔与正立面，再进馆读这座城市和居民的故事。",
      "highlights": [
        "历史市政厅及城市博物馆",
        "在广场外缘回望完整的塔楼",
        "进市博物馆，沿展览了解居民与城市生活"
      ],
      "kind": "历史市政厅及城市博物馆",
      "duration": "60–90 分钟",
      "hoursLabel": "周二至周日开放",
      "hours": "周二、周三 10:00–17:00，周四 12:00–20:00，周五、周六 12:00–18:00，周日 12:00–17:00。每月最后一个周二中午开门。",
      "admission": "成人 €10，优惠票 €5。符合条件的中小学生及残障访客免票。",
      "care": "售票处提前半小时停止售票，给入场留出时间。",
      "stay": "住在 Vilniaus 街附近，可把这里作为老城步行日的起点。",
      "faq": [
        [
          "市政厅和大教堂可以步行串联吗？",
          "可以。从市政厅横穿广场，往 Vilniaus 街西端走就到大教堂。"
        ],
        [
          "普通票怎么收费？",
          "成人 €10，优惠票 €5。符合条件的中小学生及残障访客免票。"
        ],
        [
          "怎样安排交通？",
          "沿 Vilniaus 街向西走到市政厅广场，从市政厅的博物馆入口进去。"
        ]
      ]
    }
  },
  "science-island": {
    "en": {
      "introduction": "Cross to Nemunas Island and go from the riverside paths into interactive displays. Reserve a planetarium slot if you want to include the dome show.",
      "highlights": [
        "Interactive science centre",
        "Cross to the island from the city side",
        "Start at the interactive galleries and leave time for hands-on stations"
      ],
      "kind": "Interactive science centre",
      "duration": "2–3 hours",
      "hoursLabel": "Tue–Fri 09:00–18:00; Sat–Sun 10:00–19:00",
      "hours": "Monday closed. Consult the centre’s booking calendar for holiday closures and session times.",
      "admission": "Exhibition €17 adults, €12 ages 3–18, family €50 for up to two adults and three children. Planetarium €8 adult or €6 child, separately booked.",
      "care": "Look up age and language details for your session. The centre offers lifts, accessible toilets and baby rooms.",
      "stay": "Stay near Laisvės Avenue or the railway station for access to the island and a second day in the centre.",
      "faq": [
        [
          "Which part suits a visit without a timed show?",
          "Choose the interactive exhibition and leave the separately ticketed planetarium for another visit."
        ],
        [
          "What does regular admission cost?",
          "Exhibition €17 adults, €12 ages 3–18, family €50 for up to two adults and three children. Planetarium €8 adult or €6 child, separately booked."
        ],
        [
          "How do I reach the correct entrance?",
          "Cross from Karaliaus Mindaugo Avenue onto Nemunas Island. Drivers can look for signed parking near Žalgirio Arena or along the avenue."
        ]
      ]
    },
    "zh": {
      "introduction": "过桥上涅穆纳斯河岛，从河畔步道走入互动展区。想看球幕节目，可以另选天象馆场次。",
      "highlights": [
        "互动科学馆",
        "从市区一侧过桥上岛",
        "进互动展厅，给喜欢的实验台多留些时间"
      ],
      "kind": "互动科学馆",
      "duration": "2–3 小时",
      "hoursLabel": "周二至周五 09:00–18:00，周末 10:00–19:00",
      "hours": "周一闭馆。节假日开馆安排及活动场次可查馆方订票日历。",
      "admission": "互动展成人 €17，3–18 岁 €12，家庭票 €50（最多两名成人和三名儿童）。天象馆另购，成人 €8，儿童 €6。",
      "care": "订场次时留意年龄和语言。馆内有电梯、无障碍卫生间和母婴室。",
      "stay": "住自由大道或火车站一带，往河岛和市中心都方便。",
      "faq": [
        [
          "不想赶场次，选哪个项目？",
          "选互动展即可，天象馆另购票，可留到下次。"
        ],
        [
          "普通票怎么收费？",
          "互动展成人 €17，3–18 岁 €12，家庭票 €50（最多两名成人和三名儿童）。天象馆另购，成人 €8，儿童 €6。"
        ],
        [
          "怎样安排交通？",
          "从 Karaliaus Mindaugo 大道过桥上岛。自驾可找大道和 Žalgirio 体育馆旁有标识的停车区。"
        ]
      ]
    }
  },
  "ninth-fort-museum": {
    "en": {
      "introduction": "Give the site a dedicated visit. The fort galleries and the outdoor monument tell different parts of its history.",
      "highlights": [
        "Fortification, museum and memorial",
        "Start at the ticket office and choose the independent or guided route",
        "Follow the museum galleries inside the fort"
      ],
      "kind": "Fortification, museum and memorial",
      "duration": "1.5–2.5 hours",
      "hoursLabel": "Tue–Sun; seasonal weekend hours",
      "hours": "October–March Tue–Sun 09:00–17:00. April–September Tue–Fri 09:00–17:00 and Sat–Sun 10:00–18:00. Last entry 30 minutes before closing.",
      "admission": "€8 adult, €4 for eligible concessions. On a family ticket each adult pays €8 and each child €2.",
      "care": "Expect uneven surfaces and changes in level around the historic fort. Respect the memorial grounds and the visitors who come to remember.",
      "stay": "Base yourself in central Kaunas and allocate the fort its own morning or afternoon.",
      "faq": [
        [
          "Which stop name should I look for?",
          "Look for 9-ojo forto muziejus and use Žemaičių plentas 73 for the museum itself."
        ],
        [
          "What does regular admission cost?",
          "€8 adult, €4 for eligible concessions. On a family ticket each adult pays €8 and each child €2."
        ],
        [
          "How do I reach the correct entrance?",
          "Use the museum’s Žemaičių plentas address or the 9-ojo forto muziejus bus stop. Allow time on both sides of your visit for the trip from the city centre."
        ]
      ]
    },
    "zh": {
      "introduction": "单独留一段时间来这里。堡内展厅讲述遗址的不同用途，室外纪念区可安静停留。",
      "highlights": [
        "防御堡垒、博物馆及纪念地",
        "先到售票处选自主参观或导览",
        "进入堡内展区阅读史料"
      ],
      "kind": "防御堡垒、博物馆及纪念地",
      "duration": "1.5–2.5 小时",
      "hoursLabel": "周二至周日，周末时段按季节调整",
      "hours": "10 至 3 月周二至周日 09:00–17:00。4 至 9 月周二至周五 09:00–17:00，周末 10:00–18:00。闭馆前半小时停止入场。",
      "admission": "成人 €8，符合条件者优惠价 €4。家庭票按成人每人 €8、儿童每人 €2 计。",
      "care": "老堡内部有高差，部分路面不平。纪念区请放轻音量，给前来悼念的人留出空间。",
      "stay": "住在考纳斯市中心，单独拨出一个上午或下午来第九堡。",
      "faq": [
        [
          "公交下车站叫什么？",
          "找 9-ojo forto muziejus 站，馆址导航用 Žemaičių 大道 73 号。"
        ],
        [
          "普通票怎么收费？",
          "成人 €8，符合条件者优惠价 €4。家庭票按成人每人 €8、儿童每人 €2 计。"
        ],
        [
          "怎样安排交通？",
          "导航到 Žemaičių 大道馆址，或乘车到 9-ojo forto muziejus 站。往返市中心都留出交通时间。"
        ]
      ]
    }
  },
  "devils-museum": {
    "en": {
      "introduction": "Look for the entrance on Putvinskio Street. While the collection is closed for renewal, use this stretch for a short architecture walk and visit the main art museum nearby.",
      "highlights": [
        "Folklore collection and memorial house",
        "Find No. 64 on Putvinskio Street",
        "Look at the relationship between the house and its extension from the sidewalk"
      ],
      "kind": "Folklore collection and memorial house",
      "duration": "15 minutes outside; 45–75 minutes when open",
      "hoursLabel": "Temporarily closed for exhibition renewal",
      "hours": "The museum announced a temporary closure beginning 1 December 2026. Check the branch notice for the reopening date before planning an interior visit.",
      "admission": "No interior admission during the closure. The museum’s tariff lists €8 regular and €4 reduced once exhibition access resumes.",
      "care": "Use the public sidewalk during the renovation and respect posted work areas.",
      "stay": "Stay near Laisvės Avenue for short walks to Putvinskio Street’s museum cluster.",
      "faq": [
        [
          "Where should I look for the entrance?",
          "Find No. 64 on V. Putvinskio Street and read the notice by the door if walking past."
        ],
        [
          "What does regular admission cost?",
          "No interior admission during the closure. The museum’s tariff lists €8 regular and €4 reduced once exhibition access resumes."
        ],
        [
          "How do I reach the correct entrance?",
          "Walk along V. Putvinskio Street to No. 64. The main Čiurlionis museum is on the same street at No. 55."
        ]
      ]
    },
    "zh": {
      "introduction": "沿 Putvinskio 街找入口。展厅更新期间，可顺着这条街看建筑，再进附近的国家艺术博物馆主馆。",
      "highlights": [
        "民俗收藏与纪念故居",
        "在 Putvinskio 街认准 64 号",
        "从人行道看旧居与扩建部分的衔接"
      ],
      "kind": "民俗收藏与纪念故居",
      "duration": "外观约 15 分钟，开馆后 45–75 分钟",
      "hoursLabel": "展览更新期间暂时闭馆",
      "hours": "馆方自 2026 年 12 月 1 日起暂停开放，室内参观请先看分馆的重新开放公告。",
      "admission": "闭馆期间暂停入馆。重新开放后的常规票为 €8，优惠票为 €4。",
      "care": "馆舍更新期间，请在人行道活动，避开现场标识的施工区域。",
      "stay": "住自由大道附近，步行可串联 Putvinskio 街的几座博物馆。",
      "faq": [
        [
          "展馆入口在哪条街？",
          "沿 V. Putvinskio 街找到 64 号，经过时可看入口公告。"
        ],
        [
          "普通票怎么收费？",
          "闭馆期间暂停入馆。重新开放后的常规票为 €8，优惠票为 €4。"
        ],
        [
          "怎样安排交通？",
          "沿 V. Putvinskio 街走到 64 号。丘尔廖尼斯艺术博物馆主馆在同一条街的 55 号。"
        ]
      ]
    }
  },
  "ciurlionis-museum": {
    "en": {
      "introduction": "Begin with Čiurlionis’s paintings and watch for motifs that return across a series. Leave time for the music component as well as the galleries.",
      "highlights": [
        "National art museum",
        "Enter from Putvinskio Street",
        "Start with Čiurlionis’s paintings and compare the repeated imagery in a single series"
      ],
      "kind": "National art museum",
      "duration": "1.5–2 hours",
      "hoursLabel": "Tue, Fri–Sun 10:00–18:00; Wed–Thu 11:00–19:00",
      "hours": "Closed Mondays. Last admission is 30 minutes before closing.",
      "admission": "Main museum €10, eligible reduced ticket €5. The virtual reality experience has separate registration.",
      "care": "Check gallery signs for photography conditions and book the virtual reality experience separately if it interests you.",
      "stay": "A Laisvės Avenue base suits a day that pairs this collection with Unity Square and nearby galleries.",
      "faq": [
        [
          "Is the VR experience part of a regular ticket?",
          "The museum lists a separate registration and ticket portal for the experience."
        ],
        [
          "What does regular admission cost?",
          "Main museum €10, eligible reduced ticket €5. The virtual reality experience has separate registration."
        ],
        [
          "How do I reach the correct entrance?",
          "Find the art gallery entrance at V. Putvinskio Street 55. The adjacent War Museum has its own entrance from K. Donelaičio Street."
        ]
      ]
    },
    "zh": {
      "introduction": "先看丘尔廖尼斯的画，留意一组作品中反复出现的意象，再安排时间接触他的音乐。",
      "highlights": [
        "国家艺术博物馆",
        "从 Putvinskio 街的入口进馆",
        "先看丘尔廖尼斯的绘画，比较同组作品里反复出现的意象"
      ],
      "kind": "国家艺术博物馆",
      "duration": "1.5–2 小时",
      "hoursLabel": "周二及周五至周日 10:00–18:00，周三、周四 11:00–19:00",
      "hours": "周一闭馆，闭馆前半小时停止入场。",
      "admission": "主馆常规票 €10，符合条件者优惠票 €5。虚拟现实体验须另行预约。",
      "care": "馆内拍摄请按展厅标识行事。想体验虚拟现实项目，可提前另订。",
      "stay": "住自由大道一带，一天内可串联本馆、团结广场及附近展馆。",
      "faq": [
        [
          "普通门票包括虚拟现实体验吗？",
          "馆方为这个项目提供单独预约和购票入口。"
        ],
        [
          "普通票怎么收费？",
          "主馆常规票 €10，符合条件者优惠票 €5。虚拟现实体验须另行预约。"
        ],
        [
          "怎样安排交通？",
          "从 V. Putvinskio 街 55 号进艺术馆。相邻的战争博物馆从 K. Donelaičio 街进入。"
        ]
      ]
    }
  },
  "war-museum": {
    "en": {
      "introduction": "Begin outdoors at Unity Square, then use the main building to trace how uniforms, objects and documentary material tell the country’s military history.",
      "highlights": [
        "Military history museum",
        "Start with the square and the museum facade",
        "Enter at K. Donelaičio Street and choose the historical galleries that interest you"
      ],
      "kind": "Military history museum",
      "duration": "1–2 hours",
      "hoursLabel": "Daily 10:00–17:00",
      "hours": "The central museum lists daily opening. Ticket sales end 30 minutes before closing and the museum closes an hour earlier on public holiday eves.",
      "admission": "Adults €6, children and students €3, family €15. The military equipment exhibition is a separate visit by prior registration.",
      "care": "Pay attention to photography signs in exhibition rooms and look at the location on your booking before travelling.",
      "stay": "Choose the city centre so the War Museum, Art Museum and cafés on Laisvės Avenue are all walkable.",
      "faq": [
        [
          "Where is the best point to understand the setting?",
          "Start in Unity Square so you can see how the facade sits among the other civic buildings."
        ],
        [
          "What does regular admission cost?",
          "Adults €6, children and students €3, family €15. The military equipment exhibition is a separate visit by prior registration."
        ],
        [
          "How do I reach the correct entrance?",
          "Approach Unity Square from K. Donelaičio Street and use No. 64. Reserve separately if you want the equipment exhibition at K. Baršausko Street."
        ]
      ]
    },
    "zh": {
      "introduction": "先在团结广场看建筑，再进馆通过制服、器物和文献梳理立陶宛的军事历史。",
      "highlights": [
        "军事史博物馆",
        "先在广场对面看完整的博物馆立面",
        "从 K. Donelaičio 街入馆，按兴趣找历史展厅"
      ],
      "kind": "军事史博物馆",
      "duration": "1–2 小时",
      "hoursLabel": "每日 10:00–17:00",
      "hours": "本馆每日开放，闭馆前半小时停止售票。公众假日前夕提早一小时闭馆。",
      "admission": "成人 €6，儿童及学生 €3，家庭票 €15。军事装备展在另一个馆址，需提前预约。",
      "care": "进展厅先看拍摄标识，预约时留意票上写的是哪个馆址。",
      "stay": "住市中心，战争博物馆、艺术博物馆和自由大道上的餐饮都可步行串联。",
      "faq": [
        [
          "从哪里看馆舍整体环境？",
          "先从团结广场看，能看出馆舍立面与周边公共建筑的布局关系。"
        ],
        [
          "普通票怎么收费？",
          "成人 €6，儿童及学生 €3，家庭票 €15。军事装备展在另一个馆址，需提前预约。"
        ],
        [
          "怎样安排交通？",
          "沿 K. Donelaičio 街到团结广场，从 64 号入馆。想看军事装备展，另约 K. Baršausko 街的展馆。"
        ]
      ]
    }
  },
  "historical-presidential-palace": {
    "en": {
      "introduction": "Pause by the gardens on your way through Vilniaus Street, then go inside to follow what happened here while Kaunas served as Lithuania’s temporary capital.",
      "highlights": [
        "Historic residence and museum",
        "Start in the gardens where publicly accessible",
        "Go inside for the interwar presidency displays"
      ],
      "kind": "Historic residence and museum",
      "duration": "45–75 minutes",
      "hoursLabel": "Open Tuesday–Sunday",
      "hours": "Tue, Wed and Fri 10:00–17:00, Thu 10:00–19:00, Sat–Sun 11:00–16:00. Mondays and listed holidays closed.",
      "admission": "€5 regular and €2.50 eligible reduced ticket. Guided tours may be reserved separately.",
      "care": "Check the palace exhibition calendar for current displays and allow time to read the captions.",
      "stay": "Stay near the Old Town end of Vilniaus Street to walk both to the palace and the market square.",
      "faq": [
        [
          "What period is most useful to read about before visiting?",
          "Start with 1919–1940, when the palace housed the presidency during Kaunas’s temporary capital period."
        ],
        [
          "What does regular admission cost?",
          "€5 regular and €2.50 eligible reduced ticket. Guided tours may be reserved separately."
        ],
        [
          "How do I reach the correct entrance?",
          "Follow Vilniaus Street to No. 33 at the transition between the Old Town and the city centre."
        ]
      ]
    },
    "zh": {
      "introduction": "从 Vilniaus 街经过花园，走进官邸旧址，看看考纳斯作为立陶宛临时首都时，这栋楼承担了什么职责。",
      "highlights": [
        "历史官邸与博物馆",
        "先从对外开放的花园一侧观察官邸",
        "进馆看两战间总统制度的展览"
      ],
      "kind": "历史官邸与博物馆",
      "duration": "45–75 分钟",
      "hoursLabel": "周二至周日开放",
      "hours": "周二、周三及周五 10:00–17:00，周四 10:00–19:00，周末 11:00–16:00。周一及馆方公布的节假日闭馆。",
      "admission": "常规票 €5，符合条件者优惠票 €2.50。导览可另行预约。",
      "care": "先看馆方展览日历，再留些时间细读展签。",
      "stay": "住在 Vilniaus 街老城一端，去总统府旧址和市政厅广场都能步行。",
      "faq": [
        [
          "出发前先了解哪段历史？",
          "先看 1919 至 1940 年，考纳斯作为临时首都期间的总统府历史。"
        ],
        [
          "普通票怎么收费？",
          "常规票 €5，符合条件者优惠票 €2.50。导览可另行预约。"
        ],
        [
          "怎样安排交通？",
          "沿 Vilniaus 街走到 33 号，位置在老城与市中心交接处。"
        ]
      ]
    }
  },
  "vytautas-church": {
    "en": {
      "introduction": "Follow Aleksoto Street downhill and the red brick comes into view just as the street opens towards the water. After looking up at the tower, turn towards the granite river wall to see how close the church stands to the Nemunas.",
      "highlights": [
        "Early Gothic red-brick architecture",
        "Star-pattern vaulting in the chancel",
        "Historic Nemunas water-level gauge"
      ],
      "kind": "Active Catholic church",
      "duration": "20–35 minutes",
      "hoursLabel": "Exterior by daylight",
      "hours": "The exterior is visible from public streets. For the interior, use the church’s current Mass schedule and arrive outside services.",
      "admission": "No ticket is needed to see the church from the street. Worship is not a ticketed attraction.",
      "care": "Keep conversations quiet inside and take exterior photos if a service is under way.",
      "stay": "The Old Town puts the church, Town Hall Square and the cathedral within one walking circuit.",
      "faq": [
        [
          "Is it easy to combine with the House of Perkūnas?",
          "Yes. They are on the same street, with the house uphill towards Town Hall Square."
        ],
        [
          "What can I see if the doors are closed?",
          "You can still see the west tower, pointed Gothic openings and the nearby river gauge from public pavement."
        ],
        [
          "Is the riverside route the shortest approach?",
          "From the Old Town square use Aleksoto Street; add the riverside detour afterwards if you have time."
        ]
      ]
    },
    "zh": {
      "introduction": "沿 Aleksoto 街下行，街巷向河面敞开，红砖塔也渐渐露出来。抬头看过塔身，再转向河边的花岗岩墙，就能看清教堂和内穆纳斯河的距离。",
      "highlights": [
        "早期哥特式红砖建筑",
        "圣坛区星形拱顶",
        "内穆纳斯河历史水位标尺"
      ],
      "kind": "在用的天主教堂",
      "duration": "20–35 分钟",
      "hoursLabel": "白天看外观",
      "hours": "公共街道可看外观。进堂参观请查看教堂当期弥撒安排，尽量避开礼拜时段。",
      "admission": "街道观赏免费，参加礼拜无需景点门票。",
      "care": "堂内轻声交谈，有礼拜时改拍外观。",
      "stay": "住老城可把教堂、市政厅广场和主教座堂安排在同一次步行中。",
      "faq": [
        [
          "能和佩尔库纳斯之家一起逛吗？",
          "可以，两处在同一条街上。佩尔库纳斯之家靠近市政厅广场。"
        ],
        [
          "遇上关门还有什么可看？",
          "从公共人行道可看西塔、哥特式尖拱和河岸水位标尺。"
        ],
        [
          "从老城走河岸过去最近吗？",
          "从市政厅广场出发，直接下 Aleksoto 街更顺。看完教堂再沿河散步。"
        ]
      ]
    }
  },
  "garrison-church": {
    "en": {
      "introduction": "The church stays in view as you walk east down Laisvės Avenue, and the smaller domes become distinct as the avenue widens into Independence Square. Circle part of the square to compare the stone details and dome silhouettes.",
      "highlights": [
        "Neo-Byzantine domes",
        "Independence Square and the pedestrian axis",
        "A former fortress church, gallery and active church"
      ],
      "kind": "Active Catholic garrison church",
      "duration": "20–35 minutes",
      "hoursLabel": "Exterior from Independence Square",
      "hours": "The square is public. The parish lists Mass at 12:00 on weekdays, 10:00 Saturday, and 10:00 and 12:00 Sunday. Pick a time outside worship for sightseeing.",
      "admission": "Exterior viewing and worship require no sightseeing ticket. Check the organizer’s listing for a concert or exhibition.",
      "care": "Keep aisles clear during services and photograph the outside if the congregation is assembled.",
      "stay": "Stay near the eastern end of Laisvės Avenue for a short walk to the church and straightforward access to New Town galleries.",
      "faq": [
        [
          "Which direction gives the classic façade view?",
          "Walk east on Laisvės Avenue and look straight towards the main entrance."
        ],
        [
          "Can I see the church on an evening walk?",
          "Yes. Make the square your exterior stop; consult the parish or event schedule before planning an evening interior visit."
        ],
        [
          "Where should I continue afterwards?",
          "Walk back west along the pedestrian avenue for Romuva Cinema and the modernist buildings."
        ]
      ]
    },
    "zh": {
      "introduction": "向东沿自由大道走，教堂始终在视野中。步行街到了独立广场逐渐打开，这时能分清中央大穹顶和两侧的小穹顶。绕广场走一段，再比较门口和侧面的细部。",
      "highlights": [
        "新拜占庭式穹顶",
        "独立广场与步行大道的轴线",
        "驻军教堂、展馆与礼拜空间的历史"
      ],
      "kind": "在用的天主教驻军教堂",
      "duration": "20–35 分钟",
      "hoursLabel": "独立广场可看外观",
      "hours": "广场是公共空间。堂区弥撒为平日 12:00、周六 10:00，周日 10:00 和 12:00。观光可安排在礼拜之外。",
      "admission": "广场观赏和礼拜无需景点门票。音乐会或展览请看主办方安排。",
      "care": "礼拜期间让出通道，遇上会众集结可改在广场拍照。",
      "stay": "住自由大道东段，步行到教堂方便，也容易串联新城的展馆。",
      "faq": [
        [
          "从哪边看正面最经典？",
          "沿自由大道向东，从步行街中轴正对教堂入口。"
        ],
        [
          "晚上散步值得过来吗？",
          "值得，把独立广场当作外观站。想晚上进堂可查看堂区或活动安排。"
        ],
        [
          "看完还能去哪？",
          "沿步行大道向西，可以接着看罗穆瓦电影院和战间期现代主义建筑。"
        ]
      ]
    }
  },
  "kaunas-cathedral": {
    "en": {
      "introduction": "The brick flank comes into sight before you reach the square. Step away from the busy pedestrian street and look through the nave towards the altar.",
      "highlights": [
        "Brick Gothic exterior",
        "Square tower",
        "Sculptural high altar"
      ],
      "kind": "Active cathedral basilica",
      "duration": "25–40 minutes",
      "hoursLabel": "Daily 06:30–19:30",
      "hours": "The parish lists daily opening from 06:30 to 19:30 and publishes a separate Mass schedule.",
      "admission": "Exterior viewing and worship require no sightseeing ticket.",
      "care": "Keep aisles clear during liturgy and take exterior photos during a service.",
      "stay": "Stay in the Old Town for a short walk here, to the castle and to the waterfront.",
      "faq": [
        [
          "Can I visit during Mass?",
          "Take a quiet seat if attending, or return between services for sightseeing."
        ],
        [
          "Where is there room for a wide photo?",
          "Try the edge of Town Hall Square for more space than the narrow street."
        ],
        [
          "What’s the next stop on foot?",
          "Town Hall Square is adjacent, and Aleksoto Street leads from it to the river."
        ]
      ]
    },
    "zh": {
      "introduction": "还没走到广场，红砖侧墙就已进入视野。暂时离开熙攘步行街，从中殿长轴向前看，祭坛雕塑与外墙的反差格外清楚。",
      "highlights": [
        "哥特式红砖外观",
        "方形塔楼",
        "雕塑主祭坛"
      ],
      "kind": "在用的主教座堂及宗座圣殿",
      "duration": "25–40 分钟",
      "hoursLabel": "每日 06:30–19:30",
      "hours": "堂区公布每日 06:30–19:30 开放，弥撒另有时刻表。",
      "admission": "街道观赏和礼拜无需景点门票。",
      "care": "礼拜期间让出通道，并改在室外拍照。",
      "stay": "住老城可以步行串联座堂、城堡和河岸。",
      "faq": [
        [
          "赶上弥撒还能参观吗？",
          "参加礼拜可安静就座，观光可等到礼拜间隔。"
        ],
        [
          "在哪里拍全景比较方便？",
          "市政厅广场边缘比狭窄的维尔纽斯街更容易退后取景。"
        ],
        [
          "下一站怎么走顺路？",
          "市政厅广场就在旁边，从广场再沿 Aleksoto 街下到河边。"
        ]
      ]
    }
  },
  "resurrection-basilica": {
    "en": {
      "introduction": "Look up from the forecourt before going into the quiet nave. On the rooftop, the streets that brought you up to Žaliakalnis spread out below.",
      "highlights": [
        "Stepped modernist silhouette",
        "Three naves",
        "Terrace panorama"
      ],
      "kind": "Active basilica and observation terrace",
      "duration": "45–65 minutes",
      "hoursLabel": "Seasonal rooftop hours",
      "hours": "March–September: weekdays 11:30–18:30, weekends 11:00–18:30. October–February: weekdays 12:00–18:00, weekends 11:00–18:00.",
      "admission": "Adult terrace entry costs €3 by stairs or €5 by lift. The parish lists concessions and group rates.",
      "care": "Bring a layer on windy days and stay on the marked public terrace.",
      "stay": "Choose New Town for the walk or funicular to the basilica, or Žaliakalnis for a hilltop architecture itinerary.",
      "faq": [
        [
          "How can I avoid most of the climb from New Town?",
          "Check the Žaliakalnis funicular running hours and walk from the upper station."
        ],
        [
          "Can I inspect the façade before deciding to go up?",
          "Yes. The forecourt gives a good view of the tower and stepped outline."
        ],
        [
          "What should I pack for the terrace?",
          "Bring an extra layer on windy days and look up the operator’s notices if weather changes."
        ]
      ]
    },
    "zh": {
      "introduction": "从堂前空地抬头看白塔，再进入安静的中殿。上到露台后，来时经过的绿山街道已经在脚下铺开。",
      "highlights": [
        "阶梯式现代主义轮廓",
        "三列中殿",
        "屋顶城市全景"
      ],
      "kind": "在用的圣殿及观景露台",
      "duration": "45–65 分钟",
      "hoursLabel": "屋顶露台按季节开放",
      "hours": "3–9 月平日 11:30–18:30、周末 11:00–18:30。10 月至次年 2 月平日 12:00–18:00、周末 11:00–18:00。",
      "admission": "成人露台票楼梯 €3、电梯 €5。堂区另列优惠票和团体票。",
      "care": "露台迎风，建议带外套并沿标示游客动线活动。",
      "stay": "住新城便于步行或乘缆车上坡。专程看山顶建筑，可选绿山街区。",
      "faq": [
        [
          "从新城怎样少走上坡路？",
          "先查绿山缆车的运行时间，再从上站步行过去。"
        ],
        [
          "购露台票前能在哪里看外观？",
          "在堂前广场就可看清高塔及阶梯形轮廓。"
        ],
        [
          "上露台建议带什么？",
          "风大时带一件外套，遇到天气变化可先看堂区公告。"
        ]
      ]
    }
  },
  "pazaislis-monastery": {
    "en": {
      "introduction": "Follow the approach towards the courtyard and let the towers settle into view. Inside the complex, take time to distinguish the church from the exhibition spaces.",
      "highlights": [
        "Twin-towered Baroque façade",
        "Monastery courtyards",
        "Reservoir peninsula setting"
      ],
      "kind": "Active monastery ensemble and museum",
      "duration": "60–90 minutes",
      "hoursLabel": "Thu–Sat for museum visits",
      "hours": "Thu–Fri 10:00–17:00, last entry 16:30. Sat 10:00–15:30, last entry 15:00. The centre closes Sun–Wed; on Sundays the church opens 10:00–14:00 and Mass is at 11:00.",
      "admission": "Adults €10, schoolchildren, students and seniors €5. Sunday access to the church is free and the visitor centre is closed.",
      "care": "The complex includes active religious spaces. Keep to the visitor circuit and check photography notices at the church.",
      "stay": "Stay in central Kaunas for a city break. For a reservoir-focused stay, look around Petrašiūnai and plan the trip into the Old Town separately.",
      "faq": [
        [
          "Can I arrange a guided visit?",
          "Yes. Ask the centre for Kaunas city guide contacts and reserve in advance."
        ],
        [
          "Can I walk by the reservoir afterwards?",
          "Yes. Use a separate trail map from the monastery entrance, and allow extra time."
        ],
        [
          "Where should I start photographing the ensemble?",
          "Start with the courtyard for a full view of the façade and its towers."
        ]
      ]
    },
    "zh": {
      "introduction": "沿入口通道走向院落，双塔会慢慢露出来。进入建筑群后，可分别看教堂和展陈空间，走完整圈再去水边。",
      "highlights": [
        "巴洛克双塔立面",
        "修道院院落",
        "水库半岛环境"
      ],
      "kind": "在用的修道院建筑群及博物馆",
      "duration": "60–90 分钟",
      "hoursLabel": "参观中心周四至周六开放",
      "hours": "周四至周五 10:00–17:00，16:30 停止入场；周六 10:00–15:30，15:00 停止入场。中心周日至周三关闭，周日教堂 10:00–14:00 开门，11:00 弥撒。",
      "admission": "成人 €10，中小学生、大学生及长者 €5。周日进教堂免费，访客中心当天关闭。",
      "care": "建筑群内有仍在使用的宗教空间，请沿参观动线活动，进教堂前看拍照提示。",
      "stay": "城市短住可选考纳斯市中心。想以水库为重点，可住 Petrašiūnai 一带，再另排老城行程。",
      "faq": [
        [
          "能预约导览吗？",
          "可以，向中心索取考纳斯城市导游的联系方式并提前预约。"
        ],
        [
          "参观后可以沿水库走吗？",
          "可以，从修道院入口另设步道目的地并预留时间。"
        ],
        [
          "建筑群首先在哪拍比较好？",
          "主院落能看到完整的教堂立面及双塔。"
        ]
      ]
    }
  },
  "house-of-perkunas": {
    "en": {
      "introduction": "Walk downhill from the square and slow down before you pass the doorway. The gable rewards a close look, especially after seeing the plainer brick church further down the street.",
      "highlights": [
        "Late-Gothic decorative gable",
        "Brick niches and glazed ornament",
        "Jesuit and theatre history"
      ],
      "kind": "Late-Gothic townhouse and heritage venue",
      "duration": "15–45 minutes",
      "hoursLabel": "Weekdays 10:00–16:30",
      "hours": "The visitor listing gives weekdays 10:00–16:30. Other times are by arrangement; weekends require a group of 10 or a minimum charge of €20.",
      "admission": "Listed entry is €2 for adults and €1 for schoolchildren and students. Ask the venue for separate event or group rates.",
      "care": "Aleksoto Street is narrow. Stand clear of doorways and traffic while looking up or lining up a photo.",
      "stay": "Stay near Town Hall Square to combine the house with the cathedral and a short walk to the river.",
      "faq": [
        [
          "Can I do the house and river in one walk?",
          "Yes. Continue downhill on Aleksoto Street to the bridge approach and church."
        ],
        [
          "What details are visible from the pavement?",
          "Look for recessed patterns, glazed brick and the ornamental sun motif."
        ],
        [
          "How long should I give the façade?",
          "About 15 minutes covers the main street-side details without committing to an interior visit."
        ]
      ]
    },
    "zh": {
      "introduction": "从广场下坡，快到门口时稍微放慢。细看山墙上的砖纹，再走向街下方的红砖教堂，可看出两座建筑外墙的不同。",
      "highlights": [
        "晚期哥特式山墙",
        "砖砌凹龛与釉面装饰",
        "耶稣会与剧场历史"
      ],
      "kind": "晚期哥特式联排房与遗产展馆",
      "duration": "15–45 分钟",
      "hoursLabel": "平日 10:00–16:30",
      "hours": "访客资讯列出平日 10:00–16:30。其余时段须预约，周末为 10 人以上团队或最低 €20。",
      "admission": "访客资讯列出成人 €2、中小学生及大学生 €1，活动和团体票可另询场馆。",
      "care": "Aleksoto 街较窄，停下来仰望或拍摄时请让开出入口与车行空间。",
      "stay": "住市政厅广场周边便于串联这座老屋、主教座堂和河岸。",
      "faq": [
        [
          "能接着走去河边吗？",
          "可以，继续下行便到教堂与桥头。"
        ],
        [
          "从人行道具体看什么？",
          "留意凹龛图案、釉面砖和太阳纹样。"
        ],
        [
          "只看外观预留多久？",
          "约 15 分钟足够看街道一侧的主要细节。"
        ]
      ]
    }
  },
  "romuva-cinema": {
    "en": {
      "introduction": "Turn off the busy avenue and follow the passage into the small cinema forecourt. The building’s glass tower reveals itself gradually as you move closer.",
      "highlights": [
        "Glass corner tower",
        "Sunken-in forecourt off Laisvės Avenue",
        "Working art-house programme"
      ],
      "kind": "Historic cinema and active film venue",
      "duration": "15–20 minutes for exterior",
      "hoursLabel": "Screening times vary",
      "hours": "Use the cinema’s film and event calendar for screening hours. Exterior viewing is from the public avenue approach.",
      "admission": "Standard cinema screenings list €7 adult and €5 for several concession categories. Some programmes have their own prices. Tickets are sold online and at the cinema.",
      "care": "Check age classifications and film language when booking. Keep the passage clear while taking photos.",
      "stay": "Stay on or near Laisvės Avenue for an evening screening and quick access to New Town restaurants.",
      "faq": [
        [
          "What sort of programme is held here?",
          "The operator emphasizes art cinema and shows its programme online."
        ],
        [
          "Can I buy on the day?",
          "Yes, at the box office when available. Booking online secures the selected showing earlier."
        ],
        [
          "How do I find the cinema from the avenue?",
          "At number 54 look for the passage leading back from the main street."
        ]
      ]
    },
    "zh": {
      "introduction": "离开热闹的自由大道，顺通道往里走。小广场出现后，电影院的窄玻璃塔才完整露出来。",
      "highlights": [
        "转角玻璃塔",
        "自由大道后侧小广场",
        "持续放映的艺术影院"
      ],
      "kind": "历史电影院与放映场馆",
      "duration": "外观 15–20 分钟",
      "hoursLabel": "按排片表开放",
      "hours": "放映和活动时间看影院节目表。从大道公共通道可看外观。",
      "admission": "普通场成人票 €7，多类优惠票 €5。部分活动另行定价，可网上买票或到售票处购票。",
      "care": "购票前看语言、字幕和年龄分级。拍照时留出通道。",
      "stay": "住自由大道附近，晚场结束后步行回住处，也方便去新城用餐。",
      "faq": [
        [
          "影院主要放映什么？",
          "运营方以艺术电影为特色，节目表可在线查看。"
        ],
        [
          "能当天买票吗？",
          "售票处有余票时可当天购买，想锁定指定场次可先网上购票。"
        ],
        [
          "在大道上怎么认路？",
          "走到 54 号，找从店面之间向里面延伸的入口通道。"
        ]
      ]
    }
  },
  "kaunas-central-post-office": {
    "en": {
      "introduction": "Walking west along Laisvės Avenue, pause at no. 102 and step back until the full run of windows is visible. This stop works best as part of an architecture walk through the New Town.",
      "highlights": [
        "Vizbaras’s 1932 postal landmark",
        "Long horizontal window bands",
        "Street-side stop on the modernist trail"
      ],
      "kind": "Interwar modernist heritage building",
      "duration": "10–20 minutes",
      "hoursLabel": "Exterior from public pavement",
      "hours": "The building is undergoing restoration. Plan a street-side stop during daylight and follow any construction detours.",
      "admission": "Free exterior viewing from public pavement. The building’s regular interior access is closed during restoration.",
      "care": "Keep behind fences and temporary barriers. If facades are screened, use the nearest open public perspective.",
      "stay": "A room near the west end of Laisvės Avenue puts the modernist buildings and Old Town in the same walking itinerary.",
      "faq": [
        [
          "How does construction affect photography?",
          "Fencing or screens may hide lower details. Stay on the public side and frame the section that remains visible."
        ],
        [
          "What detail can I recognize from across the avenue?",
          "Look first for the bands of windows that run across the façade, then for ornament where it remains visible."
        ],
        [
          "What can I do if I plan a longer architecture walk?",
          "Continue east on Laisvės Avenue to see Romuva’s glass tower and compare its vertical lines."
        ]
      ]
    },
    "zh": {
      "introduction": "沿自由大道向西走，到 102 号先找个能退后的位置。待立面上连续的窗带纳入视野，再仔细看构成整面墙的比例和线条。",
      "highlights": [
        "维兹巴拉斯设计的 1932 年邮局",
        "横向连续窗带",
        "现代主义步行线上的街边站点"
      ],
      "kind": "战间期现代主义遗产建筑",
      "duration": "10–20 分钟",
      "hoursLabel": "从公共人行道观赏外观",
      "hours": "建筑正在修缮，建议白天安排为街边短停，按临时施工导向绕行。",
      "admission": "从公共人行道看外观免费。修缮期间室内暂停常规参观。",
      "care": "在围栏外取景，立面遇遮挡时用附近仍开放的公共视角。",
      "stay": "住自由大道西段，走路就能把现代主义建筑和老城接成一条路线。",
      "faq": [
        [
          "修缮时怎么拍照？",
          "围挡可能遮住立面下半部，可留在公共一侧拍仍可见的部分。"
        ],
        [
          "隔着大道最容易认出什么？",
          "先找横贯立面的窗带，再看未被遮挡的细部装饰。"
        ],
        [
          "怎样串成一条建筑路线？",
          "沿大道向东走到罗穆瓦电影院，对照两处建筑的横向窗带和竖向玻璃塔。"
        ]
      ]
    }
  },
};
