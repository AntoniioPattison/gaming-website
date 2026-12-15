"use strict";

const STORIES = [
  {
    id: "kyoto-dawn",
    title: "Dawn Walks Through Kyoto’s Quiet Cedar Alleys",
    region: "Asia",
    category: "Asia",
    tags: ["Asia", "Food & Culture", "Rail"],
    location: "Kyoto, Japan",
    date: "Dec 8, 2026",
    isoDate: "2026-12-08",
    readTime: "7 min read",
    readMinutes: 7,
    author: "Maya Lin",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Wooden machiya street and paper lanterns in Kyoto at dawn",
    fallbackClass: "fallback-media-asia",
    season: "Spring · Autumn",
    seasons: ["Spring", "Autumn"],
    pace: "Leisurely",
    budget: "$85–120 / day",
    transit: "Local Rail & Foot",
    coords: "35.0116° N, 135.7681° E",
    mapPos: { x: 877, y: 145 },
    excerpt:
      "Stepping away from crowded shrines at sunrise reveals a slower Kyoto of moss gardens, neighborhood kissaten coffee bars, and cedar alleys.",
    pullQuote:
      "Slowing down in Kyoto isn’t about seeing fewer places—it’s about arriving before the city puts on its performance.",
    body: [
      "At 6:15 a.m., Higashiyama belongs almost entirely to delivery cyclists and shopkeepers sweeping damp stone thresholds. Without the midday tide of tour buses, you can hear the wooden clack of temple gates opening and water running along the Shirakawa canal.",
      "Follow the narrow lanes north of Nanzen-ji where aqueduct arches disappear into cedar hills. Small neighborhood shrines sit tucked between residential gardens, their stone lanterns still cool from the night air.",
      "By 8:00 a.m., duck into a classic kissaten for thick-cut toast and siphon-brewed coffee. Pairing early morning walks with local Keihan commuter trains lets you cross town quietly before the afternoon heat."
    ],
    tip: "Start at Philosopher’s Path before 7:00 a.m. and carry cash for family-run bakeries and temple entry boxes.",
    baseLikes: 42
  },
  {
    id: "bergen-flam-rail",
    title: "Glacier Melt and Wooden Stations on Norway’s Fjord Rail",
    region: "Europe",
    category: "Rail",
    tags: ["Europe", "Rail", "Mountains"],
    location: "Bergen to Flåm, Norway",
    date: "Dec 2, 2026",
    isoDate: "2026-12-02",
    readTime: "6 min read",
    readMinutes: 6,
    author: "Henrik Solberg",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Mountain railway curving above deep green fjords and waterfalls in Norway",
    fallbackClass: "fallback-media-europe",
    season: "Summer · Autumn",
    seasons: ["Summer", "Autumn"],
    pace: "Leisurely",
    budget: "$140–190 / day",
    transit: "Mountain Rail & Fjord Ferry",
    coords: "60.8608° N, 7.1118° E",
    mapPos: { x: 520, y: 58 },
    excerpt:
      "Trading highway tunnels for the Bergen Line and Flåmsbana—climbing granite plateaus before dropping steeply to mirror-still fjord water.",
    pullQuote:
      "Every wooden halt along the Hardangervidda plateau feels less like a transit stop and more like an invitation to step off with a thermos.",
    body: [
      "Leaving Bergen under coastal mist, the morning train climbs steadily past birch valleys until granite lakes replace spruce forests. At Finse—accessible only by rail or trail—snowdrifts linger well into July beside the station platform.",
      "Changing at Myrdal onto the Flåm Railway drops you nearly 900 meters through twenty hand-cut tunnels. Rather than rushing the connection back out, stay overnight in Aurland where electric ferries glide silently between steep fjord walls.",
      "Walk the old postal road along the river in the late afternoon light, when waterfall spray catches low sun and freight bells echo across the valley."
    ],
    tip: "Book window seats on the left heading east from Bergen and reserve a bicycle rental at Finse for the downhill Rallarvegen ride.",
    baseLikes: 47
  },
  {
    id: "dolomites-alta-via",
    title: "Above the Clouds on the Dolomites’ Pale Ridges",
    region: "Europe",
    category: "Mountains",
    tags: ["Europe", "Mountains"],
    location: "Dolomites, Italy",
    date: "Nov 29, 2026",
    isoDate: "2026-11-29",
    readTime: "6 min read",
    readMinutes: 6,
    author: "Luca Rossi",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Jagged alpine mountain peaks under twilight sky in the Dolomites",
    fallbackClass: "fallback-media-europe",
    season: "Summer · Autumn",
    seasons: ["Summer", "Autumn"],
    pace: "Challenging",
    budget: "$95–135 / day",
    transit: "Regional Bus & Trail",
    coords: "46.5405° N, 12.1357° E",
    mapPos: { x: 534, y: 107 },
    excerpt:
      "High-altitude rifugios, limestone towers glowing pink at dusk, and crisp mountain air along Italy’s Alta Via trails.",
    pullQuote:
      "You trade hotel lobbies for wool blankets, steaming bowls of barley soup, and boots lined up neatly by a woodstove.",
    body: [
      "The Dolomites don’t resemble the rest of the Alps. Their pale dolomitic limestone catches low afternoon sun and turns coral-orange in a phenomenon locals call enrosadira.",
      "Spending the night in a mountain rifugio transforms a day hike into an immersion. Conversations shift effortlessly between hikers sharing topo maps and trail conditions over dinner.",
      "Wake early for the ridge traverse above Seceda before afternoon clouds roll up from the valley. Even in late summer, pack a windproof shell for sudden temperature drops at 2,500 meters."
    ],
    tip: "Book mountain rifugios 2–3 months ahead for July–September and always carry a headlamp and reusable water flask.",
    baseLikes: 38
  },
  {
    id: "morocco-atlas-rail",
    title: "Overnight Trains and Cedar Smoke Across the Atlas",
    region: "Africa",
    category: "Africa",
    tags: ["Africa", "Rail", "Food & Culture"],
    location: "Marrakech to Fès, Morocco",
    date: "Nov 23, 2026",
    isoDate: "2026-11-23",
    readTime: "8 min read",
    readMinutes: 8,
    author: "Nadia Benali",
    image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Warm terracotta walls and shadowed courtyard arches in Morocco",
    fallbackClass: "fallback-media-africa",
    season: "Spring · Autumn",
    seasons: ["Spring", "Autumn"],
    pace: "Moderate",
    budget: "$55–85 / day",
    transit: "ONCF Rail & Grand Taxi",
    coords: "31.6295° N, 7.9811° W",
    mapPos: { x: 478, y: 157 },
    excerpt:
      "Connecting Marrakech’s palm oases to the medieval alleys of Fès by rail, with a highland detour through Middle Atlas cedar forests.",
    pullQuote:
      "Between train junctions, Morocco unfolds at the pace of mint tea poured from shoulder height and bread pulled straight from communal ovens.",
    body: [
      "Morocco’s rail spine links imperial cities with surprising grace. Boarding the morning train north out of Marrakech, red earthen plains slowly yield to olive groves and rolling foothills.",
      "Break the journey in Meknes or climb south into Azrou’s cedar groves, where cool mountain air smells of woodsmoke and resin. Local shared taxis bridge the high valleys between train corridors.",
      "Arrive in Fès just before dusk, when call-to-prayer echoes across rooftop terraces and copper workshops along Seffarine Square pack away their hammers for the evening."
    ],
    tip: "Reserve first-class ONCF seats a day ahead for longer legs, and stay inside a courtyard riad a short walk from the medina gates.",
    baseLikes: 45
  },
  {
    id: "oaxaca-markets",
    title: "Smoke, Mole, and Morning Markets in Oaxaca",
    region: "Americas",
    category: "Food & Culture",
    tags: ["Americas", "Food & Culture"],
    location: "Oaxaca, Mexico",
    date: "Nov 18, 2026",
    isoDate: "2026-11-18",
    readTime: "5 min read",
    readMinutes: 5,
    author: "Elena Morales",
    image: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Colorful colonial street and artisan textiles in Oaxaca, Mexico",
    fallbackClass: "fallback-media-americas",
    season: "Autumn · Winter",
    seasons: ["Autumn", "Winter"],
    pace: "Leisurely",
    budget: "$50–75 / day",
    transit: "Colectivo & Foot",
    coords: "17.0732° N, 96.7266° W",
    mapPos: { x: 231, y: 206 },
    excerpt:
      "Tracing heirloom corn, stone-ground cacao, and vibrant textiles through Mercado 20 de Noviembre and surrounding valley villages.",
    pullQuote:
      "In Oaxaca, every village dye pot and mole recipe carries a distinct valley accent you can taste and see.",
    body: [
      "In Oaxaca, mornings begin with the aroma of roasting cacao beans and woodsmoke drifting from clay comales. At Mercado 20 de Noviembre, vendors ladle foamy hot chocolate into clay mugs alongside fresh pan de yema.",
      "Beyond the central market, a short colectivo ride takes you to Teotitlán del Valle, where families still dye wool yarn with cochineal, indigo, and wild marigold petals.",
      "Give yourself unhurried afternoons to wander Jalatlaco’s cobblestone streets, pause at neighborhood galleries, and taste regional moles that vary from village to village."
    ],
    tip: "Visit Tlacolula’s Sunday market early in the morning for barbacoa and handmade pottery straight from valley artisans.",
    baseLikes: 51
  },
  {
    id: "lisbon-atlantic",
    title: "Salt Air and Tile Facades Along Lisbon’s Coast",
    region: "Europe",
    category: "Coastal",
    tags: ["Europe", "Coastal", "Rail"],
    location: "Lisbon, Portugal",
    date: "Nov 4, 2026",
    isoDate: "2026-11-04",
    readTime: "5 min read",
    readMinutes: 5,
    author: "Clara Mendes",
    image: "https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Sunlit terracotta rooftops and tram tracks overlooking the river in Lisbon",
    fallbackClass: "fallback-media-europe",
    season: "Spring · Autumn",
    seasons: ["Spring", "Autumn"],
    pace: "Leisurely",
    budget: "$90–125 / day",
    transit: "Tram & Coastal Train",
    coords: "38.7223° N, 9.1393° W",
    mapPos: { x: 475, y: 133 },
    excerpt:
      "Following the Tagus estuary from Alfama’s tiled staircases to windswept Atlantic cliffs just thirty minutes west by train.",
    pullQuote:
      "Every steep staircase in Alfama opens onto a miradouro where laundry flutters above terracotta roofs and ferries cross the Tagus.",
    body: [
      "Lisbon rewards travelers who walk without a strict map. Glazed azulejo tiles catch shifting river light down narrow alleys where neighborhood grocers still stack crates on the pavement.",
      "When the afternoon heat peaks, hop on the coastal train from Cais do Sodré toward Cascais and Sintra’s western cliffs. Within half an hour, city tram bells give way to Atlantic surf.",
      "Stay for sunset near Cabo da Roca or a quiet seafood tasca back in Santos, where grilled sardines and chilled vinho verde close the day."
    ],
    tip: "Wear shoes with good grip—Lisbon’s polished limestone calçada pavements get surprisingly slick even when dry.",
    baseLikes: 29
  },
  {
    id: "patagonia-granite",
    title: "Chasing Patagonian Wind Beneath Fitz Roy",
    region: "Americas",
    category: "Americas",
    tags: ["Americas", "Mountains"],
    location: "El Chaltén, Argentina",
    date: "Oct 22, 2026",
    isoDate: "2026-10-22",
    readTime: "8 min read",
    readMinutes: 8,
    author: "Tomás Vega",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Sunbeams filtering through southern beech forest in Patagonia",
    fallbackClass: "fallback-media-americas",
    season: "Summer",
    seasons: ["Summer"],
    pace: "Challenging",
    budget: "$80–115 / day",
    transit: "Long-Distance Bus & Foot",
    coords: "49.3315° S, 72.8863° W",
    mapPos: { x: 298, y: 431 },
    excerpt:
      "Four seasons in a single afternoon on the trails out of El Chaltén, where lenga forests open onto glacial lagoons.",
    pullQuote:
      "Patagonia teaches humility fast—build buffer days into your itinerary so the mountains choose the morning you climb.",
    body: [
      "You can leave El Chaltén under calm blue skies and meet 70 km/h gusts by the time you reach Laguna de los Tres. That unpredictability is half the magic of walking straight from town into Los Glaciares.",
      "The trail winds through gnarled lenga beech forests before climbing a steep moraine to reveal Mount Fitz Roy’s granite spires mirrored in turquoise meltwater.",
      "Plan an extra buffer day in town so you can wait out passing storms—and celebrate clear mornings with warm empanadas back on Avenida San Martín."
    ],
    tip: "Download offline trail maps before leaving El Calafate; mobile signal disappears quickly once you enter the national park.",
    baseLikes: 64
  },
  {
    id: "milford-fiordland",
    title: "Fjord Mist and Tramping Huts on the Milford Track",
    region: "Oceania",
    category: "Oceania",
    tags: ["Oceania", "Mountains", "Coastal"],
    location: "Fiordland, New Zealand",
    date: "Oct 16, 2026",
    isoDate: "2026-10-16",
    readTime: "7 min read",
    readMinutes: 7,
    author: "Kiriata Ngata",
    image: "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Misty glacier-carved fjord peaks and beech forest in New Zealand",
    fallbackClass: "fallback-media-oceania",
    season: "Summer · Autumn",
    seasons: ["Summer", "Autumn"],
    pace: "Moderate",
    budget: "$120–165 / day",
    transit: "Lake Ferry & Tramping Track",
    coords: "44.8012° S, 167.7811° E",
    mapPos: { x: 966, y: 417 },
    excerpt:
      "Four days on foot through temperate rainforest, suspension bridges, and glacier-carved valleys ending at Milford Sound.",
    pullQuote:
      "When Fiordland rain arrives, thousands of temporary ribbon waterfalls appear along black granite walls within the hour.",
    body: [
      "A small boat across Lake Te Anau drops walkers at Glade Wharf with zero road access ahead. From the first footbridge, mossy silver beech trees swallow city noise completely.",
      "By day three, the switchbacks up Mackinnon Pass open onto sweeping views of hanging glaciers and Cirque basins carved during the last ice age. Evenings unfold inside communal DOC huts over camp stoves and card games.",
      "On the final morning, the valley narrows into Milford Sound, where kayaks and ferry boats trace dark water beneath Mitre Peak."
    ],
    tip: "Great Walk hut passes open months in advance; bring lightweight gaiters and a dry bag inside your pack for Fiordland downpours.",
    baseLikes: 53
  },
  {
    id: "jeju-coastal-path",
    title: "Volcanic Shores and Tangerine Orchards on Jeju",
    region: "Asia",
    category: "Coastal",
    tags: ["Asia", "Coastal"],
    location: "Jeju Island, South Korea",
    date: "Oct 10, 2026",
    isoDate: "2026-10-10",
    readTime: "6 min read",
    readMinutes: 6,
    author: "Jisoo Park",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Clear turquoise waves meeting a quiet volcanic shoreline at sunrise",
    fallbackClass: "fallback-media-asia",
    season: "Spring · Autumn",
    seasons: ["Spring", "Autumn"],
    pace: "Moderate",
    budget: "$70–100 / day",
    transit: "Coastal Bus & Olle Trail",
    coords: "33.4996° N, 126.5312° E",
    mapPos: { x: 851, y: 151 },
    excerpt:
      "Walking sections of the Jeju Olle Trail past black basalt walls, coastal lighthouses, and family-run seafood kitchens.",
    pullQuote:
      "Ringed by black basalt stone walls and emerald coves, Jeju Island feels built from the ground up for walkers.",
    body: [
      "The Jeju Olle Trail links 27 coastal and inland routes marked by blue and orange ribbons—making multi-day walking accessible without a car or heavy pack.",
      "Along Route 7, the path hugs jagged lava cliffs before passing quiet fishing harbors where haenyeo divers sort the morning’s sea urchin and abalone catch.",
      "Inland, autumn brings bright tangerine harvests and misty cedar forests around Hallasan’s lower slopes—ideal for a slow three-day loop."
    ],
    tip: "Pick up an Olle Trail passport at the airport visitor desk and use local buses to hop smoothly between trailheads.",
    baseLikes: 33
  },
  {
    id: "caucasus-georgia-rail",
    title: "Clay Pots, Polyphony, and Night Trains Across Georgia",
    region: "Asia",
    category: "Food & Culture",
    tags: ["Asia", "Europe", "Rail", "Food & Culture"],
    location: "Tbilisi to Batumi, Georgia",
    date: "Oct 4, 2026",
    isoDate: "2026-10-04",
    readTime: "7 min read",
    readMinutes: 7,
    author: "Nino Beridze",
    image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Carved wooden balconies and mountain backdrop in Tbilisi, Georgia",
    fallbackClass: "fallback-media-asia",
    season: "Spring · Autumn",
    seasons: ["Spring", "Autumn"],
    pace: "Leisurely",
    budget: "$45–70 / day",
    transit: "Day Train & Marshrutka",
    coords: "41.7151° N, 44.8271° E",
    mapPos: { x: 625, y: 123 },
    excerpt:
      "From Tbilisi’s sulfur bathhouses and Kakheti qvevri wine cellars to subtropical tea hills along the Black Sea railway.",
    pullQuote:
      "Hospitality in Georgia moves at table speed—an amber wine toast easily stretches a twenty-minute stop into an afternoon.",
    body: [
      "Morning trains rolling west out of Tbilisi trace the Kura River past medieval brick fortresses and stone viaducts before climbing toward the Surami Pass.",
      "Stop midway in Kutaisi to sample Imeretian herb-stuffed khachapuri fresh from wood-fired ovens, then follow gravel lanes up to family qvevri cellars where amber wine ferments underground in beeswax-lined clay vessels.",
      "By late afternoon, the rail line drops into humid Black Sea air near Batumi, where botanical gardens overhang quiet pebble beaches."
    ],
    tip: "Reserve Georgian Railway tickets online a few days ahead and carry small lari notes for village marshrutkas and roadside fruit stalls.",
    baseLikes: 49
  },
  {
    id: "scottish-highland-rail",
    title: "Peat Smoke and Sea Lochs on the West Highland Line",
    region: "Europe",
    category: "Rail",
    tags: ["Europe", "Rail", "Coastal", "Mountains"],
    location: "Fort William to Skye, Scotland",
    date: "Sep 26, 2026",
    isoDate: "2026-09-26",
    readTime: "6 min read",
    readMinutes: 6,
    author: "Callum MacLeod",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Misty mountain loch and heather hills in the Scottish Highlands",
    fallbackClass: "fallback-media-europe",
    season: "Spring · Summer",
    seasons: ["Spring", "Summer"],
    pace: "Moderate",
    budget: "$105–145 / day",
    transit: "West Highland Rail & Ferry",
    coords: "56.8198° N, 5.1052° W",
    mapPos: { x: 486, y: 72 },
    excerpt:
      "Crossing Rannoch Moor’s peat bogs by train to Mallaig, then catching the small CalMac ferry onto the Isle of Skye.",
    pullQuote:
      "Across Rannoch Moor there are no roads—only heather, dark lochans, and steel rails floating on brushwood and granite.",
    body: [
      "North of Loch Lomond, the West Highland Line leaves pavement behind. For forty kilometers across Rannoch Moor, the train glides past stag herds and mirror-flat peat pools before descending beside Glenfinnan Viaduct.",
      "In Mallaig’s working fishing harbor, grab hot Cullen skink soup at the pier before boarding the Armadale ferry across the Sound of Sleat to Skye.",
      "Base yourself in a stone bothy or village guesthouse near Elgol, where quiet coastal paths look straight across to the jagged Cuillin Ridge."
    ],
    tip: "Request a stop at Corrour—Britain’s highest mainline station—for a scenic afternoon walk around Loch Ossian before catching the evening train.",
    baseLikes: 56
  },
  {
    id: "karoo-mountain-pass",
    title: "Red Sandstone Passes and Rooibos Farms in the Klein Karoo",
    region: "Africa",
    category: "Africa",
    tags: ["Africa", "Mountains", "Food & Culture"],
    location: "Montagu & Swartberg, South Africa",
    date: "Sep 14, 2026",
    isoDate: "2026-09-14",
    readTime: "7 min read",
    readMinutes: 7,
    author: "Thabo Mokoena",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Warm desert mountain ridges and dry valley pass at golden hour in South Africa",
    fallbackClass: "fallback-media-africa",
    season: "Spring · Autumn",
    seasons: ["Spring", "Autumn"],
    pace: "Moderate",
    budget: "$65–95 / day",
    transit: "Regional Coach & Gravel Pass",
    coords: "33.7867° S, 20.1206° E",
    mapPos: { x: 556, y: 378 },
    excerpt:
      "Winding through folded red-rock canyons, orchard valleys, and stargazing plains beyond the Cape’s coastal fog.",
    pullQuote:
      "Once you cross Kogmanskloof, coastal mist vanishes behind ochre cliffs and the air smells faintly of wild sage and sun-baked stone.",
    body: [
      "Two hours east of Cape Town, the road threads through a stone tunnel into Montagu, a whitewashed valley town ringed by folded sandstone walls and natural hot springs.",
      "Continuing deeper along Route 62, dry-stone Swartberg passes climb nearly 1,600 meters over hand-built 19th-century retaining walls before dropping into Prince Albert’s olive and fig orchards.",
      "Evenings in the Karoo belong to slow wood-fired potjies and sky-wide constellations completely free of city glow."
    ],
    tip: "Check weather before crossing Swartberg Pass in winter, and pack warm layers—desert nights drop sharply after sunset.",
    baseLikes: 41
  }
];

const ROUTE_CORRIDORS = [
  ["lisbon-atlantic", "morocco-atlas-rail"],
  ["morocco-atlas-rail", "karoo-mountain-pass"],
  ["morocco-atlas-rail", "dolomites-alta-via"],
  ["dolomites-alta-via", "bergen-flam-rail"],
  ["bergen-flam-rail", "scottish-highland-rail"],
  ["dolomites-alta-via", "caucasus-georgia-rail"],
  ["oaxaca-markets", "patagonia-granite"],
  ["jeju-coastal-path", "kyoto-dawn"],
  ["kyoto-dawn", "milford-fiordland"]
];

const FLARE_PRESETS = {
  vivid: { spread: 0.08, tilt: 7, velocityBoost: 1.0, edgeZone: 0.34 },
  subtle: { spread: 0.035, tilt: 3, velocityBoost: 0.6, edgeZone: 0.28 },
  off: { spread: 0, tilt: 0, velocityBoost: 0, edgeZone: 0.34 }
};

const STORAGE_KEYS = {
  THEME: "nomad_journal_theme",
  SAVED: "nomad_journal_saved",
  LIKES: "nomad_journal_likes",
  FONT_SIZE: "nomad_journal_font_size",
  FONT_STYLE: "nomad_journal_font_style",
  NEWSLETTER: "nomad_journal_newsletter_email",
  FLARE: "nomad_journal_flare_config"
};

const FONT_SIZES = ["sm", "md", "lg"];

const state = {
  category: "all",
  season: "all",
  pace: "all",
  sort: "newest",
  search: "",
  savedOnly: false,
  atlasRegion: "all",
  selectedAtlasId: STORIES[0].id,
  savedIds: new Set(loadJson(STORAGE_KEYS.SAVED, [])),
  likedIds: new Set(loadJson(STORAGE_KEYS.LIKES, [])),
  fontSize: loadString(STORAGE_KEYS.FONT_SIZE, "md", FONT_SIZES),
  fontStyle: loadString(STORAGE_KEYS.FONT_STYLE, "sans", ["sans", "serif"]),
  activeStoryId: null,
  lastFocusedEl: null
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function loadString(key, fallback, allowed) {
  try {
    const val = localStorage.getItem(key);
    return val && allowed.includes(val) ? val : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

function saveString(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors
  }
}

// DOM References
const els = {
  html: document.documentElement,
  themeToggle: document.getElementById("theme-toggle"),
  savedFilterBtn: document.getElementById("saved-filter-btn"),
  savedCount: document.getElementById("saved-count"),
  statDispatches: document.getElementById("stat-dispatches"),
  atlasSection: document.getElementById("atlas"),
  atlasRegionBtns: document.querySelectorAll("[data-atlas-region]"),
  atlasRoutes: document.getElementById("atlas-routes"),
  atlasPinsLayer: document.getElementById("atlas-pins-layer"),
  atlasInspector: document.getElementById("atlas-inspector"),
  filterPills: document.querySelectorAll(".filter-pill"),
  seasonFilter: document.getElementById("season-filter"),
  paceFilter: document.getElementById("pace-filter"),
  sortSelect: document.getElementById("sort-select"),
  flarePreset: document.getElementById("flare-preset"),
  flareCustomizeToggle: document.getElementById("flare-customize-toggle"),
  flareCustomizer: document.getElementById("flare-customizer"),
  flareSpread: document.getElementById("flare-spread"),
  flareSpreadVal: document.getElementById("flare-spread-val"),
  flareTilt: document.getElementById("flare-tilt"),
  flareTiltVal: document.getElementById("flare-tilt-val"),
  flareVelocity: document.getElementById("flare-velocity"),
  flareVelocityVal: document.getElementById("flare-velocity-val"),
  flareResetBtn: document.getElementById("flare-reset-btn"),
  clearControlsBtn: document.getElementById("clear-controls-btn"),
  searchInput: document.getElementById("search-input"),
  articlesGrid: document.getElementById("articles-grid"),
  resultsCount: document.getElementById("results-count"),
  emptyState: document.getElementById("empty-state"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),
  quickSearchBtns: document.querySelectorAll("[data-quick-search]"),
  focusPinBtns: document.querySelectorAll("[data-focus-pin]"),
  collectionBtns: document.querySelectorAll("[data-collection-tag]"),
  newsletterForm: document.getElementById("newsletter-form"),
  newsletterEmail: document.getElementById("newsletter-email"),
  newsletterFeedback: document.getElementById("newsletter-feedback"),
  mobileMenuOpen: document.getElementById("mobile-menu-open"),
  mobileMenuClose: document.getElementById("mobile-menu-close"),
  mobileDrawer: document.getElementById("mobile-drawer"),
  drawerLinks: document.querySelectorAll(".drawer-link"),
  modal: document.getElementById("story-modal"),
  modalCloseBtn: document.getElementById("modal-close-btn"),
  modalScrollBody: document.getElementById("modal-scroll-body"),
  readingProgressBar: document.getElementById("reading-progress-bar"),
  fontSizeDec: document.getElementById("font-size-dec"),
  fontSizeInc: document.getElementById("font-size-inc"),
  fontFamilyToggle: document.getElementById("font-family-toggle"),
  modalCategory: document.getElementById("modal-category"),
  modalReadTime: document.getElementById("modal-read-time"),
  modalCoverBox: document.getElementById("modal-cover-box"),
  modalImage: document.getElementById("modal-image"),
  modalFallbackCoords: document.getElementById("modal-fallback-coords"),
  modalFallbackPlace: document.getElementById("modal-fallback-place"),
  modalTitle: document.getElementById("modal-title"),
  modalAuthor: document.getElementById("modal-author"),
  modalLocation: document.getElementById("modal-location"),
  modalDate: document.getElementById("modal-date"),
  specSeason: document.getElementById("spec-season"),
  specPace: document.getElementById("spec-pace"),
  specBudget: document.getElementById("spec-budget"),
  specTransit: document.getElementById("spec-transit"),
  specCoords: document.getElementById("spec-coords"),
  modalProse: document.getElementById("modal-prose"),
  modalTip: document.getElementById("modal-tip"),
  modalRelatedList: document.getElementById("modal-related-list"),
  modalLikeBtn: document.getElementById("modal-like-btn"),
  modalLikeCount: document.getElementById("modal-like-count"),
  modalBookmarkBtn: document.getElementById("modal-bookmark-btn"),
  modalBookmarkLabel: document.getElementById("modal-bookmark-label"),
  modalShareBtn: document.getElementById("modal-share-btn"),
  modalShareLabel: document.getElementById("modal-share-label")
};

// Theme Initialization
function initTheme() {
  const stored = loadString(STORAGE_KEYS.THEME, "", ["light", "dark"]);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = stored || (prefersDark ? "dark" : "light");
  applyTheme(theme);
}

function applyTheme(theme) {
  els.html.setAttribute("data-theme", theme);
  els.themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  saveString(STORAGE_KEYS.THEME, theme);
}

// Reader Typography Preferences
function applyReaderTypography() {
  els.modalProse.setAttribute("data-font-size", state.fontSize);
  els.modalProse.setAttribute("data-font-style", state.fontStyle);

  const sizeIdx = FONT_SIZES.indexOf(state.fontSize);
  els.fontSizeDec.disabled = sizeIdx <= 0;
  els.fontSizeInc.disabled = sizeIdx >= FONT_SIZES.length - 1;

  const isSerif = state.fontStyle === "serif";
  els.fontFamilyToggle.setAttribute("aria-pressed", String(isSerif));
  els.fontFamilyToggle.textContent = isSerif ? "Sans" : "Serif";
}

// Helpers
function getStoryLikes(story) {
  return story.baseLikes + (state.likedIds.has(story.id) ? 1 : 0);
}

function hasActiveFilters() {
  return (
    state.category !== "all" ||
    state.season !== "all" ||
    state.pace !== "all" ||
    state.search.trim() !== "" ||
    state.savedOnly
  );
}

function syncCategoryPills() {
  els.filterPills.forEach((btn) => {
    const isActive = (btn.dataset.category || "all") === state.category;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
}

function resetAllFilters() {
  state.category = "all";
  state.season = "all";
  state.pace = "all";
  state.search = "";
  state.savedOnly = false;
  els.searchInput.value = "";
  els.seasonFilter.value = "all";
  els.paceFilter.value = "all";
  syncCategoryPills();
  updateSavedBadge();
  renderStories();
}

// Interactive Dispatch Atlas
function renderAtlasRoutes() {
  const svgNs = "http://www.w3.org/2000/svg";
  els.atlasRoutes.innerHTML = "";

  ROUTE_CORRIDORS.forEach(([fromId, toId]) => {
    const a = STORIES.find((s) => s.id === fromId);
    const b = STORIES.find((s) => s.id === toId);
    if (!a || !b) return;

    const midX = (a.mapPos.x + b.mapPos.x) / 2;
    const dist = Math.hypot(b.mapPos.x - a.mapPos.x, b.mapPos.y - a.mapPos.y);
    const arcLift = Math.min(68, Math.max(18, dist * 0.16));
    const ctrlY = Math.max(14, Math.min(a.mapPos.y, b.mapPos.y) - arcLift);

    const path = document.createElementNS(svgNs, "path");
    path.setAttribute("d", `M ${a.mapPos.x} ${a.mapPos.y} Q ${midX} ${ctrlY} ${b.mapPos.x} ${b.mapPos.y}`);
    path.setAttribute("class", "map-route-arc");

    if (state.selectedAtlasId === fromId || state.selectedAtlasId === toId) {
      path.classList.add("is-highlighted");
    }
    els.atlasRoutes.appendChild(path);
  });
}

function renderAtlasPins() {
  els.atlasPinsLayer.innerHTML = "";

  STORIES.forEach((story) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "atlas-pin";
    btn.style.left = `${(story.mapPos.x / 1000) * 100}%`;
    btn.style.top = `${(story.mapPos.y / 460) * 100}%`;
    btn.dataset.atlasId = story.id;
    btn.setAttribute("aria-label", `${story.location}: ${story.title}`);

    const matchesRegion = state.atlasRegion === "all" || story.region === state.atlasRegion;
    if (!matchesRegion) {
      btn.classList.add("is-dimmed");
    }
    if (story.id === state.selectedAtlasId) {
      btn.classList.add("is-active");
    }

    const dot = document.createElement("span");
    dot.className = "atlas-pin-dot";
    dot.setAttribute("aria-hidden", "true");

    const tooltip = document.createElement("span");
    tooltip.className = "atlas-pin-tooltip";
    tooltip.textContent = story.location;

    btn.appendChild(dot);
    btn.appendChild(tooltip);
    els.atlasPinsLayer.appendChild(btn);
  });
}

function renderAtlasInspector() {
  const story = STORIES.find((s) => s.id === state.selectedAtlasId) || STORIES[0];
  if (!story) return;

  els.atlasInspector.innerHTML = "";

  const top = document.createElement("div");
  top.className = "inspector-top";

  const meta = document.createElement("div");
  meta.className = "inspector-meta";

  const pill = document.createElement("span");
  pill.className = "tag-pill";
  pill.textContent = story.region;

  const coords = document.createElement("span");
  coords.className = "inspector-coords";
  coords.textContent = story.coords;

  meta.append(pill, coords);

  const loc = document.createElement("div");
  loc.className = "inspector-location";
  loc.textContent = story.location;

  const title = document.createElement("h3");
  title.className = "inspector-title";
  title.textContent = story.title;

  const excerpt = document.createElement("p");
  excerpt.className = "inspector-excerpt";
  excerpt.textContent = story.excerpt;

  const specs = document.createElement("dl");
  specs.className = "inspector-specs";

  [
    ["Best Season", story.season],
    ["Pace", story.pace],
    ["Budget", story.budget],
    ["Transit", story.transit]
  ].forEach(([label, val]) => {
    const wrap = document.createElement("div");
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = val;
    wrap.append(dt, dd);
    specs.appendChild(wrap);
  });

  top.append(meta, loc, title, excerpt, specs);

  const actions = document.createElement("div");
  actions.className = "inspector-actions";

  const filterBtn = document.createElement("button");
  filterBtn.type = "button";
  filterBtn.className = "btn-secondary";
  filterBtn.textContent = `Filter ${story.region}`;
  filterBtn.addEventListener("click", () => {
    state.category = story.region;
    state.savedOnly = false;
    syncCategoryPills();
    updateSavedBadge();
    renderStories();
    document.getElementById("stories").scrollIntoView({ behavior: "smooth" });
  });

  const openBtn = document.createElement("button");
  openBtn.type = "button";
  openBtn.className = "btn-primary";
  openBtn.textContent = "Open Dispatch";
  openBtn.addEventListener("click", () => {
    openStoryModal(story.id, openBtn);
  });

  actions.append(filterBtn, openBtn);
  els.atlasInspector.append(top, actions);
}

function selectAtlasStory(storyId) {
  if (!STORIES.some((s) => s.id === storyId)) return;
  state.selectedAtlasId = storyId;
  renderAtlasRoutes();
  renderAtlasPins();
  renderAtlasInspector();
}

function setAtlasRegion(region) {
  state.atlasRegion = region;
  els.atlasRegionBtns.forEach((btn) => {
    btn.classList.toggle("active", (btn.dataset.atlasRegion || "all") === region);
  });

  if (region !== "all") {
    const current = STORIES.find((s) => s.id === state.selectedAtlasId);
    if (!current || current.region !== region) {
      const firstInRegion = STORIES.find((s) => s.region === region);
      if (firstInRegion) {
        state.selectedAtlasId = firstInRegion.id;
      }
    }
  }

  renderAtlasRoutes();
  renderAtlasPins();
  renderAtlasInspector();
}

// Filtering, Sorting & Rendering Stories
function getFilteredStories() {
  const query = state.search.trim().toLowerCase();

  const filtered = STORIES.filter((story) => {
    if (state.savedOnly && !state.savedIds.has(story.id)) {
      return false;
    }
    if (state.category !== "all" && !story.tags.includes(state.category)) {
      return false;
    }
    if (state.season !== "all" && !story.seasons.includes(state.season)) {
      return false;
    }
    if (state.pace !== "all" && story.pace !== state.pace) {
      return false;
    }
    if (query) {
      const haystack = `${story.title} ${story.location} ${story.category} ${story.region} ${story.transit} ${story.excerpt} ${story.author}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });

  filtered.sort((a, b) => {
    if (state.sort === "liked") {
      return getStoryLikes(b) - getStoryLikes(a);
    }
    if (state.sort === "shortest") {
      return a.readMinutes - b.readMinutes;
    }
    if (state.sort === "longest") {
      return b.readMinutes - a.readMinutes;
    }
    return b.isoDate.localeCompare(a.isoDate);
  });

  return filtered;
}

function updateSavedBadge() {
  els.savedCount.textContent = String(state.savedIds.size);
  els.savedFilterBtn.setAttribute("aria-pressed", String(state.savedOnly));
}

function renderStories() {
  const filtered = getFilteredStories();
  els.articlesGrid.innerHTML = "";
  els.resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "dispatch" : "dispatches"}`;
  els.clearControlsBtn.hidden = !hasActiveFilters();

  if (filtered.length === 0) {
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;
  const fragment = document.createDocumentFragment();

  filtered.forEach((story) => {
    const isSaved = state.savedIds.has(story.id);
    const card = document.createElement("article");
    card.className = "story-card";
    card.setAttribute("data-flare", "");

    card.innerHTML = `
      <div class="card-media ${story.fallbackClass}">
        <img src="${story.image}" alt="${story.imageAlt}" loading="lazy" onerror="this.classList.add('is-broken')" />
        <div class="media-fallback-label" aria-hidden="true">
          <span class="fallback-coords">${story.coords}</span>
          <span class="fallback-place">${story.location}</span>
        </div>
        <button
          type="button"
          class="card-bookmark"
          data-bookmark-id="${story.id}"
          aria-pressed="${isSaved}"
          aria-label="${isSaved ? "Remove from saved stories" : "Save story"}"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
          </svg>
        </button>
      </div>
      <div class="card-body">
        <div class="meta-row">
          <span class="tag-pill">${story.category}</span>
          <span aria-hidden="true">•</span>
          <time datetime="${story.isoDate}">${story.date}</time>
          <span aria-hidden="true">•</span>
          <span>${story.readTime}</span>
        </div>
        <h3 class="card-title">${story.title}</h3>
        <p class="card-excerpt">${story.excerpt}</p>
        <div class="card-specs" aria-label="Trip specs">
          <span class="spec-chip">${story.season}</span>
          <span class="spec-chip">${story.pace}</span>
          <span class="spec-chip">${story.transit}</span>
        </div>
        <div class="card-footer">
          <span class="card-location">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            ${story.location}
          </span>
          <button type="button" class="read-link" data-open-story="${story.id}">
            Read Guide
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </div>
    `;

    fragment.appendChild(card);
  });

  els.articlesGrid.appendChild(fragment);
  if (typeof flareEngine !== "undefined") {
    flareEngine.refresh();
  }
}

function toggleBookmark(storyId) {
  if (state.savedIds.has(storyId)) {
    state.savedIds.delete(storyId);
  } else {
    state.savedIds.add(storyId);
  }
  saveJson(STORAGE_KEYS.SAVED, Array.from(state.savedIds));
  updateSavedBadge();
  renderStories();

  if (state.activeStoryId === storyId) {
    syncModalActions(storyId);
  }
}

function toggleLike(storyId) {
  if (state.likedIds.has(storyId)) {
    state.likedIds.delete(storyId);
  } else {
    state.likedIds.add(storyId);
  }
  saveJson(STORAGE_KEYS.LIKES, Array.from(state.likedIds));
  syncModalActions(storyId);
  if (state.sort === "liked") {
    renderStories();
  }
}

// Reader Modal Logic
function updateReadingProgress() {
  const el = els.modalScrollBody;
  const maxScroll = el.scrollHeight - el.clientHeight;
  const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (el.scrollTop / maxScroll) * 100)) : 0;
  els.readingProgressBar.style.width = `${pct.toFixed(1)}%`;
}

function syncModalActions(storyId) {
  const story = STORIES.find((item) => item.id === storyId);
  if (!story) return;

  const isLiked = state.likedIds.has(storyId);
  const isSaved = state.savedIds.has(storyId);

  els.modalLikeBtn.setAttribute("aria-pressed", String(isLiked));
  els.modalLikeCount.textContent = String(getStoryLikes(story));

  els.modalBookmarkBtn.setAttribute("aria-pressed", String(isSaved));
  els.modalBookmarkLabel.textContent = isSaved ? "Saved" : "Save Story";
}

function getRelatedStories(currentStory) {
  return STORIES.filter((s) => s.id !== currentStory.id)
    .map((s) => {
      let score = 0;
      if (s.region === currentStory.region) score += 2;
      s.tags.forEach((tag) => {
        if (currentStory.tags.includes(tag)) score += 1;
      });
      return { story: s, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((entry) => entry.story);
}

function renderRelatedStories(currentStory) {
  els.modalRelatedList.innerHTML = "";
  const related = getRelatedStories(currentStory);

  related.forEach((rel) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "related-card";
    btn.addEventListener("click", () => {
      openStoryModal(rel.id, btn, { preserveFocusTarget: true });
    });

    const meta = document.createElement("span");
    meta.className = "related-card-meta";
    meta.textContent = `${rel.location} • ${rel.readTime}`;

    const title = document.createElement("span");
    title.className = "related-card-title";
    title.textContent = rel.title;

    btn.append(meta, title);
    els.modalRelatedList.appendChild(btn);
  });
}

function openStoryModal(storyId, triggerEl, options = {}) {
  const story = STORIES.find((item) => item.id === storyId);
  if (!story) return;

  state.activeStoryId = storyId;
  if (!options.preserveFocusTarget) {
    state.lastFocusedEl = triggerEl || document.activeElement;
  }

  els.modalCategory.textContent = story.category;
  els.modalReadTime.textContent = story.readTime;
  els.modalCoverBox.className = `modal-cover ${story.fallbackClass}`;
  els.modalFallbackCoords.textContent = story.coords;
  els.modalFallbackPlace.textContent = story.location;

  els.modalImage.classList.remove("is-broken");
  els.modalImage.src = story.image;
  els.modalImage.alt = story.imageAlt;
  els.modalImage.onerror = () => {
    els.modalImage.classList.add("is-broken");
  };

  els.modalTitle.textContent = story.title;
  els.modalAuthor.textContent = story.author;
  els.modalLocation.textContent = story.location;
  els.modalDate.textContent = story.date;

  els.specSeason.textContent = story.season;
  els.specPace.textContent = story.pace;
  els.specBudget.textContent = story.budget;
  els.specTransit.textContent = story.transit;
  els.specCoords.textContent = story.coords;

  els.modalProse.innerHTML = "";
  story.body.forEach((paragraph, index) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    els.modalProse.appendChild(p);

    if (index === 0 && story.pullQuote) {
      const quote = document.createElement("blockquote");
      quote.className = "modal-pullquote";
      quote.textContent = `“${story.pullQuote}”`;
      els.modalProse.appendChild(quote);
    }
  });

  els.modalTip.textContent = story.tip;
  els.modalShareLabel.textContent = "Copy Link";
  renderRelatedStories(story);
  syncModalActions(storyId);

  els.modalScrollBody.scrollTop = 0;
  updateReadingProgress();

  els.modal.hidden = false;
  document.body.classList.add("modal-open");
  els.modalCloseBtn.focus();

  if (!options.skipHashUpdate) {
    const targetHash = `#story/${storyId}`;
    if (window.location.hash !== targetHash) {
      history.replaceState(null, "", targetHash);
    }
  }
}

function closeStoryModal(options = {}) {
  if (els.modal.hidden) return;
  els.modal.hidden = true;
  document.body.classList.remove("modal-open");
  state.activeStoryId = null;

  if (!options.skipHashUpdate && window.location.hash.startsWith("#story/")) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }

  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
    state.lastFocusedEl.focus();
  }
}

function handleHashRoute() {
  const hash = window.location.hash || "";
  if (hash.startsWith("#story/")) {
    const id = hash.slice("#story/".length).trim();
    if (STORIES.some((s) => s.id === id)) {
      openStoryModal(id, null, { skipHashUpdate: true });
    }
  } else if (!els.modal.hidden) {
    closeStoryModal({ skipHashUpdate: true });
  }
}

// Mobile Drawer
function openDrawer() {
  els.mobileDrawer.hidden = false;
  els.mobileMenuOpen.setAttribute("aria-expanded", "true");
  document.body.classList.add("modal-open");
  els.mobileMenuClose.focus();
}

function closeDrawer() {
  if (els.mobileDrawer.hidden) return;
  els.mobileDrawer.hidden = true;
  els.mobileMenuOpen.setAttribute("aria-expanded", "false");
  document.body.classList.remove("modal-open");
  els.mobileMenuOpen.focus();
}

// Event Listeners
els.themeToggle.addEventListener("click", () => {
  const current = els.html.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

els.savedFilterBtn.addEventListener("click", () => {
  state.savedOnly = !state.savedOnly;
  updateSavedBadge();
  renderStories();
});

els.atlasRegionBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    setAtlasRegion(btn.dataset.atlasRegion || "all");
  });
});

els.atlasPinsLayer.addEventListener("click", (event) => {
  const pin = event.target.closest("[data-atlas-id]");
  if (pin) {
    selectAtlasStory(pin.dataset.atlasId);
  }
});

els.focusPinBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.focusPin;
    if (id) {
      selectAtlasStory(id);
    }
  });
});

els.filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    state.category = pill.dataset.category || "all";
    syncCategoryPills();
    renderStories();
  });
});

els.seasonFilter.addEventListener("change", (event) => {
  state.season = event.target.value;
  renderStories();
});

els.paceFilter.addEventListener("change", (event) => {
  state.pace = event.target.value;
  renderStories();
});

els.sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderStories();
});

els.searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderStories();
});

els.clearControlsBtn.addEventListener("click", resetAllFilters);
els.resetFiltersBtn.addEventListener("click", resetAllFilters);

els.quickSearchBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const term = btn.dataset.quickSearch || "";
    state.category = "all";
    state.season = "all";
    state.pace = "all";
    state.savedOnly = false;
    state.search = term;
    els.searchInput.value = term;
    els.seasonFilter.value = "all";
    els.paceFilter.value = "all";
    syncCategoryPills();
    updateSavedBadge();
    renderStories();
    document.getElementById("stories").scrollIntoView({ behavior: "smooth" });
  });
});

document.addEventListener("click", (event) => {
  const openBtn = event.target.closest("[data-open-story]");
  if (openBtn) {
    openStoryModal(openBtn.dataset.openStory, openBtn);
    return;
  }

  const bookmarkBtn = event.target.closest("[data-bookmark-id]");
  if (bookmarkBtn) {
    toggleBookmark(bookmarkBtn.dataset.bookmarkId);
  }
});

els.modalScrollBody.addEventListener("scroll", updateReadingProgress);

els.fontSizeDec.addEventListener("click", () => {
  const idx = FONT_SIZES.indexOf(state.fontSize);
  if (idx > 0) {
    state.fontSize = FONT_SIZES[idx - 1];
    saveString(STORAGE_KEYS.FONT_SIZE, state.fontSize);
    applyReaderTypography();
  }
});

els.fontSizeInc.addEventListener("click", () => {
  const idx = FONT_SIZES.indexOf(state.fontSize);
  if (idx < FONT_SIZES.length - 1) {
    state.fontSize = FONT_SIZES[idx + 1];
    saveString(STORAGE_KEYS.FONT_SIZE, state.fontSize);
    applyReaderTypography();
  }
});

els.fontFamilyToggle.addEventListener("click", () => {
  state.fontStyle = state.fontStyle === "serif" ? "sans" : "serif";
  saveString(STORAGE_KEYS.FONT_STYLE, state.fontStyle);
  applyReaderTypography();
});

els.modalCloseBtn.addEventListener("click", () => closeStoryModal());
els.modal.addEventListener("click", (event) => {
  if (event.target === els.modal) {
    closeStoryModal();
  }
});

els.modalLikeBtn.addEventListener("click", () => {
  if (state.activeStoryId) {
    toggleLike(state.activeStoryId);
  }
});

els.modalBookmarkBtn.addEventListener("click", () => {
  if (state.activeStoryId) {
    toggleBookmark(state.activeStoryId);
  }
});

els.modalShareBtn.addEventListener("click", async () => {
  if (!state.activeStoryId) return;
  const shareUrl = `${window.location.origin}${window.location.pathname}#story/${state.activeStoryId}`;
  let copied = false;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(shareUrl);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (!copied) {
    const temp = document.createElement("input");
    temp.value = shareUrl;
    document.body.appendChild(temp);
    temp.select();
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    document.body.removeChild(temp);
  }

  els.modalShareLabel.textContent = copied ? "Link Copied!" : `#story/${state.activeStoryId}`;
  window.setTimeout(() => {
    if (state.activeStoryId) {
      els.modalShareLabel.textContent = "Copy Link";
    }
  }, 2200);
});

els.mobileMenuOpen.addEventListener("click", openDrawer);
els.mobileMenuClose.addEventListener("click", closeDrawer);
els.mobileDrawer.addEventListener("click", (event) => {
  if (event.target === els.mobileDrawer) {
    closeDrawer();
  }
});
els.drawerLinks.forEach((link) => {
  link.addEventListener("click", closeDrawer);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeStoryModal();
    closeDrawer();
  }
});

window.addEventListener("hashchange", handleHashRoute);

els.newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = els.newsletterEmail.value.trim();
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!isValid) {
    els.newsletterFeedback.textContent = "Please enter a valid email address.";
    els.newsletterFeedback.classList.add("error");
    els.newsletterEmail.focus();
    return;
  }

  saveString(STORAGE_KEYS.NEWSLETTER, email);
  els.newsletterFeedback.classList.remove("error");
  els.newsletterFeedback.textContent = `Subscribed (${email})! Your first Sunday dispatch is on the way.`;
  els.newsletterForm.reset();
});

// Custom Scroll Flare Engine (Motion FX: Flare inspired)
function loadFlareConfig() {
  const saved = loadJson(STORAGE_KEYS.FLARE, null);
  if (saved && typeof saved === "object" && FLARE_PRESETS[saved.preset || "vivid"]) {
    return {
      preset: saved.preset || "vivid",
      spread: typeof saved.spread === "number" ? saved.spread : FLARE_PRESETS.vivid.spread,
      tilt: typeof saved.tilt === "number" ? saved.tilt : FLARE_PRESETS.vivid.tilt,
      velocityBoost: typeof saved.velocityBoost === "number" ? saved.velocityBoost : FLARE_PRESETS.vivid.velocityBoost,
      edgeZone: typeof saved.edgeZone === "number" ? saved.edgeZone : FLARE_PRESETS.vivid.edgeZone
    };
  }
  return { preset: "vivid", ...FLARE_PRESETS.vivid };
}

function createScrollFlareEngine() {
  let config = loadFlareConfig();
  let nodes = [];
  let stateMap = new WeakMap();
  let lastScrollY = window.scrollY || 0;
  let smoothedVelocity = 0;
  let rafId = null;

  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function smoothstep(t) {
    const c = Math.max(0, Math.min(1, t));
    return c * c * (3 - 2 * c);
  }

  function resetNodeStyles(el) {
    el.style.setProperty("--flare-sx", "1");
    el.style.setProperty("--flare-sy", "1");
    el.style.setProperty("--flare-rx", "0deg");
    el.style.setProperty("--flare-ty", "0px");
    stateMap.set(el, { sx: 1, sy: 1, rx: 0, ty: 0 });
  }

  function syncBodyFlag() {
    const isOff = config.preset === "off" || (config.spread === 0 && config.tilt === 0);
    document.body.classList.toggle("flare-disabled", isOff);
  }

  function syncControlsUI() {
    if (els.flarePreset) {
      els.flarePreset.value = config.preset;
    }
    if (els.flareSpread && els.flareSpreadVal) {
      els.flareSpread.value = String(config.spread);
      els.flareSpreadVal.textContent = config.spread.toFixed(2);
    }
    if (els.flareTilt && els.flareTiltVal) {
      els.flareTilt.value = String(config.tilt);
      els.flareTiltVal.textContent = `${config.tilt}°`;
    }
    if (els.flareVelocity && els.flareVelocityVal) {
      els.flareVelocity.value = String(config.velocityBoost);
      els.flareVelocityVal.textContent = `${config.velocityBoost.toFixed(1)}x`;
    }
    syncBodyFlag();
  }

  function step() {
    rafId = null;
    const currentY = window.scrollY || 0;
    const rawDelta = Math.max(-90, Math.min(90, currentY - lastScrollY));
    lastScrollY = currentY;
    smoothedVelocity += (rawDelta - smoothedVelocity) * 0.24;

    const disabled =
      prefersReducedMotion() ||
      config.preset === "off" ||
      document.body.classList.contains("modal-open") ||
      (config.spread === 0 && config.tilt === 0);

    const vh = window.innerHeight || 800;
    const zonePx = Math.max(120, vh * (config.edgeZone || 0.34));
    const velNorm = Math.min(1.6, Math.abs(smoothedVelocity) / 26) * config.velocityBoost;

    let maxDiff = Math.abs(smoothedVelocity);

    nodes.forEach((el) => {
      if (disabled) {
        resetNodeStyles(el);
        return;
      }

      const rect = el.getBoundingClientRect();
      if (rect.bottom < -160 || rect.top > vh + 160) {
        resetNodeStyles(el);
        return;
      }

      const center = rect.top + rect.height * 0.5;
      const bottomDist = center - (vh - zonePx);
      const topDist = zonePx - center;

      const bottomEase = bottomDist > 0 ? smoothstep(bottomDist / zonePx) : 0;
      const topEase = topDist > 0 ? smoothstep(topDist / zonePx) : 0;

      const edgeIntensity = Math.max(bottomEase, topEase);
      const dir = bottomEase >= topEase ? 1 : -1;

      const amp = 0.65 + velNorm;
      const targetSx = 1 + config.spread * edgeIntensity * amp;
      const targetSy = 1 - config.spread * edgeIntensity * amp * 0.2;
      const targetRx = dir * config.tilt * edgeIntensity * (0.55 + velNorm);
      const targetTy = -dir * edgeIntensity * (3 + velNorm * 5);

      const prev = stateMap.get(el) || { sx: 1, sy: 1, rx: 0, ty: 0 };
      const lerp = 0.22;
      const sx = prev.sx + (targetSx - prev.sx) * lerp;
      const sy = prev.sy + (targetSy - prev.sy) * lerp;
      const rx = prev.rx + (targetRx - prev.rx) * lerp;
      const ty = prev.ty + (targetTy - prev.ty) * lerp;

      maxDiff = Math.max(
        maxDiff,
        Math.abs(targetSx - sx) * 100,
        Math.abs(targetRx - rx),
        Math.abs(targetTy - ty)
      );

      stateMap.set(el, { sx, sy, rx, ty });
      el.style.setProperty("--flare-sx", sx.toFixed(4));
      el.style.setProperty("--flare-sy", sy.toFixed(4));
      el.style.setProperty("--flare-rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--flare-ty", `${ty.toFixed(2)}px`);
    });

    if (!disabled && maxDiff > 0.03) {
      rafId = window.requestAnimationFrame(step);
    }
  }

  function schedule() {
    if (rafId === null && typeof window.requestAnimationFrame === "function") {
      rafId = window.requestAnimationFrame(step);
    }
  }

  function refresh() {
    nodes = Array.from(document.querySelectorAll("[data-flare]"));
    schedule();
  }

  function setConfig(partial, persist = true) {
    config = { ...config, ...partial };
    if (persist) {
      saveJson(STORAGE_KEYS.FLARE, config);
    }
    syncControlsUI();
    schedule();
  }

  function applyPreset(presetName) {
    const preset = FLARE_PRESETS[presetName] || FLARE_PRESETS.vivid;
    setConfig({ preset: presetName, ...preset });
  }

  function reset() {
    applyPreset("vivid");
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });

  syncControlsUI();
  refresh();

  return { refresh, setConfig, applyPreset, reset, getConfig: () => ({ ...config }) };
}

const flareEngine = createScrollFlareEngine();

if (els.flarePreset) {
  els.flarePreset.addEventListener("change", (event) => {
    flareEngine.applyPreset(event.target.value);
  });
}

if (els.flareCustomizeToggle && els.flareCustomizer) {
  els.flareCustomizeToggle.addEventListener("click", () => {
    const isHidden = els.flareCustomizer.hidden;
    els.flareCustomizer.hidden = !isHidden;
    els.flareCustomizeToggle.setAttribute("aria-expanded", String(isHidden));
  });
}

if (els.flareSpread) {
  els.flareSpread.addEventListener("input", (event) => {
    flareEngine.setConfig({ preset: "vivid", spread: parseFloat(event.target.value) });
  });
}

if (els.flareTilt) {
  els.flareTilt.addEventListener("input", (event) => {
    flareEngine.setConfig({ preset: "vivid", tilt: parseFloat(event.target.value) });
  });
}

if (els.flareVelocity) {
  els.flareVelocity.addEventListener("input", (event) => {
    flareEngine.setConfig({ preset: "vivid", velocityBoost: parseFloat(event.target.value) });
  });
}

if (els.flareResetBtn) {
  els.flareResetBtn.addEventListener("click", () => {
    flareEngine.reset();
  });
}

els.collectionBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const tag = btn.dataset.collectionTag || "all";
    state.category = tag;
    state.season = "all";
    state.pace = "all";
    state.savedOnly = false;
    state.search = "";
    els.searchInput.value = "";
    els.seasonFilter.value = "all";
    els.paceFilter.value = "all";
    syncCategoryPills();
    updateSavedBadge();
    renderStories();
    document.getElementById("stories").scrollIntoView({ behavior: "smooth" });
  });
});

// Initialize
initTheme();
applyReaderTypography();
if (els.statDispatches) {
  els.statDispatches.textContent = String(STORIES.length);
}
try {
  const existingNewsletter = localStorage.getItem(STORAGE_KEYS.NEWSLETTER);
  if (existingNewsletter) {
    els.newsletterFeedback.textContent = `Subscribed as ${existingNewsletter}.`;
  }
} catch {
  // Ignore storage errors
}
updateSavedBadge();
renderAtlasRoutes();
renderAtlasPins();
renderAtlasInspector();
renderStories();
handleHashRoute();

