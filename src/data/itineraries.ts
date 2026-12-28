export interface ItineraryDay {
  day: number;
  title: string;
  route: string;
  driveTime: string;
  overnight: string;
  summary: string;
  highlights: string[];
}

export interface ItineraryFAQ {
  question: string;
  answer: string;
}

export interface Itinerary {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  duration: string;
  daysCount: number;
  route: string;
  targetAudience: string;
  targetMarkets: string[];
  seoKeyword: string;
  category: "Classic" | "Highlands" | "Heritage" | "Coast" | "Wildlife" | "Spiritual" | "Luxury";
  heroImage: string;
  heroAlt: string;
  overview: string;
  suitableFor: string[];
  bestTimeToVisit: {
    summary: string;
    seasons: string[];
  };
  importantInfo: string[];
  days: ItineraryDay[];
  faqs: ItineraryFAQ[];
  relatedSlugs: string[];
}

export const ITINERARIES: Itinerary[] = [
  {
    slug: "classic-sri-lanka-discovery",
    number: "01",
    title: "Classic Sri Lanka Discovery",
    shortTitle: "Classic Sri Lanka Discovery",
    seoTitle: "Sri Lanka 7 Day Itinerary | Classic Sri Lanka Discovery Private Tour",
    metaDescription:
      "Explore the ultimate Sri Lanka 7 day itinerary with a private chauffeur: Colombo Airport, Sigiriya, Dambulla, Kandy, Nuwara Eliya, Ella & Colombo. Book on WhatsApp.",
    duration: "7 Days / 6 Nights",
    daysCount: 7,
    route: "Colombo Airport → Sigiriya → Dambulla → Kandy → Nuwara Eliya → Ella → Colombo",
    targetAudience: "First-time international visitors seeking culture, tea country, and iconic scenery",
    targetMarkets: ["United Kingdom", "United States", "France", "Italy", "India", "Malaysia"],
    seoKeyword: "Sri Lanka 7 day itinerary",
    category: "Classic",
    heroImage: "/images/destinations/sigiriya.jpg",
    heroAlt: "Aerial view of Sigiriya Lion Rock Fortress surrounded by lush Sri Lankan jungle",
    overview:
      "Designed for first-time international visitors, this 7-day private chauffeur itinerary connects Sri Lanka's Cultural Triangle, royal hill capital of Kandy, emerald tea estates of Nuwara Eliya, and the dramatic mountain passes of Ella in one seamless loop from Colombo Airport.",
    suitableFor: [
      "First-time visitors to Sri Lanka wanting the essential highlights without rushing",
      "Couples, solo travellers, and families seeking a private English-speaking driver",
      "Travellers who want flexibility to combine the Kandy–Ella scenic train with private car comfort",
    ],
    bestTimeToVisit: {
      summary:
        "Year-round destination with regional dry windows; January to April offers the most consistent sunshine across both the Cultural Triangle and Hill Country.",
      seasons: [
        "December – April: Ideal dry weather across Kandy, Nuwara Eliya, Ella, and the West Coast.",
        "May – September: Cultural Triangle (Sigiriya & Dambulla) remains dry and sunny, while the highlands experience refreshing afternoon showers.",
        "July – August: Kandy Esala Perahera festival season—book accommodation and transport early.",
      ],
    },
    importantInfo: [
      "Modest dress (shoulders and knees covered) is required at Dambulla Cave Temple and the Temple of the Tooth in Kandy.",
      "Climb Sigiriya Rock early (around 07:00 AM) to avoid midday heat and tour crowds.",
      "Your private chauffeur can drop you at Nanu Oya or Kandy railway station with your luggage and meet you at Ella station.",
    ],
    days: [
      {
        day: 1,
        title: "Arrival at Colombo Airport (CMB) & Transfer to Sigiriya",
        route: "Bandaranaike International Airport → Sigiriya",
        driveTime: "3.5 to 4 hours (approx. 150 km)",
        overnight: "Sigiriya / Habarana",
        summary:
          "Your private Go Kandy Taxi chauffeur meets you in the arrivals hall at Colombo Airport. Travel northeast into the lush Cultural Triangle, stopping for fresh king coconut along the way before checking into your Sigiriya hotel.",
        highlights: [
          "24/7 flight-tracked airport meet & greet",
          "Optional Pinnawala or Kurunegala refreshment stop",
          "Evening sunset view of Lion Rock from afar",
        ],
      },
      {
        day: 2,
        title: "Sigiriya Lion Rock & Village Experience",
        route: "Sigiriya → Pidurangala → Minneriya (Optional)",
        driveTime: "30–45 minutes local transfers",
        overnight: "Sigiriya / Habarana",
        summary:
          "Ascend the 5th-century UNESCO-listed Sigiriya Lion Rock Fortress in the cool morning light. In the afternoon, choose between a traditional bullock-cart & catamaran village lunch or an elephant-watching jeep safari in Minneriya or Kaudulla National Park.",
        highlights: [
          "Sigiriya Frescoes, Mirror Wall & Summit Palace Ruins",
          "Authentic Sri Lankan rural village lunch",
          "Optional afternoon wild elephant safari",
        ],
      },
      {
        day: 3,
        title: "Dambulla Golden Cave Temple to Royal Kandy",
        route: "Sigiriya → Dambulla → Matale Spice Garden → Kandy",
        driveTime: "2.5 to 3 hours (approx. 90 km)",
        overnight: "Kandy",
        summary:
          "Visit the 1st-century BCE Dambulla Cave Temple complex, home to over 150 Buddha statues and vibrant ceiling murals. Continue south via Matale's aromatic spice gardens to Kandy, Sri Lanka's last royal capital.",
        highlights: [
          "Dambulla Royal Cave Temple (UNESCO)",
          "Matale Spice & Herbal Garden tour",
          "Evening visit to the Temple of the Sacred Tooth Relic & Kandyan Dance",
        ],
      },
      {
        day: 4,
        title: "Kandy Botanical Gardens & Ascent to Tea Country",
        route: "Kandy → Peradeniya → Ramboda Falls → Nuwara Eliya",
        driveTime: "2.5 to 3 hours (approx. 80 km)",
        overnight: "Nuwara Eliya",
        summary:
          "Stroll through the Royal Botanical Gardens in Peradeniya before winding upward into the cool highlands. Pause at Ramboda Falls and tour a working Ceylon tea factory before arriving in colonial-era Nuwara Eliya.",
        highlights: [
          "Peradeniya Royal Botanical Gardens",
          "Ramboda Falls viewpoint",
          "Guided Ceylon tea plantation & tasting",
          "Gregory Lake evening promenade",
        ],
      },
      {
        day: 5,
        title: "Scenic Highland Journey to Ella",
        route: "Nuwara Eliya (Nanu Oya) → Ella",
        driveTime: "2.5 hours by private car (or 3 hours by scenic train)",
        overnight: "Ella",
        summary:
          "Board the iconic highland train from Nanu Oya to Ella while your chauffeur transports your luggage safely by road to meet you at Ella Station—or enjoy the scenic mountain drive with waterfall stops.",
        highlights: [
          "World-famous highland train journey option",
          "Walk across the Nine Arch Bridge in Demodara",
          "Sunset views from Ella's cafés",
        ],
      },
      {
        day: 6,
        title: "Little Adam's Peak, Ravana Falls & Westward Drive",
        route: "Ella → Ravana Falls → Colombo / Negombo",
        driveTime: "5.5 to 6 hours via Southern Expressway",
        overnight: "Colombo or Negombo",
        summary:
          "Hike the gentle ridge of Little Adam's Peak at sunrise and pause at thundering Ravana Falls. Travel smoothly back toward Colombo or coastal Negombo for your final evening in Sri Lanka.",
        highlights: [
          "Little Adam's Peak morning hike",
          "Ravana Falls photo stop",
          "Galle Face Green & Colombo city highlights",
        ],
      },
      {
        day: 7,
        title: "Colombo Departure Transfer",
        route: "Colombo / Negombo → Bandaranaike International Airport (CMB)",
        driveTime: "30 to 60 minutes",
        overnight: "Departure",
        summary:
          "Depending on your flight schedule, enjoy last-minute Ceylon tea shopping in Colombo before your private chauffeur transfers you comfortably to the airport terminal.",
        highlights: [
          "Punctual airport drop-off 3 hours prior to departure",
          "Flexible souvenir or dining stop if time permits",
        ],
      },
    ],
    faqs: [
      {
        question: "Can we finish this 7-day itinerary at a beach hotel in Galle or Bentota instead of Colombo?",
        answer:
          "Yes! On Day 6, instead of driving straight to Colombo, your chauffeur can drop you in Galle, Unawatuna, Mirissa, or Bentota if you are extending your stay by the ocean.",
      },
      {
        question: "Are attraction entrance tickets included in the vehicle quote?",
        answer:
          "Our quotes cover your private air-conditioned vehicle, English-speaking chauffeur, fuel, highway tolls, and driver accommodation. Attraction tickets are paid directly at site counters so you have total freedom over what you enter.",
      },
    ],
    relatedSlugs: [
      "hill-country-escape",
      "cultural-triangle-ancient-kingdoms",
      "grand-sri-lanka-island-loop",
    ],
  },
  {
    slug: "hill-country-escape",
    number: "02",
    title: "Hill Country Escape",
    shortTitle: "Hill Country Escape",
    seoTitle: "Sri Lanka Hill Country Tour | Kandy, Nuwara Eliya & Ella 5-Day Itinerary",
    metaDescription:
      "Experience our 5-day Hill Country Escape: Kandy, Nuwara Eliya, Horton Plains & World's End, Ella Nine Arch Bridge, and Ravana Falls with a private driver.",
    duration: "5 Days / 4 Nights",
    daysCount: 5,
    route: "Kandy → Nuwara Eliya → Horton Plains → Ella → Ravana Falls",
    targetAudience: "Nature lovers, hikers, and European travellers from the UK, France, and Italy",
    targetMarkets: ["United Kingdom", "France", "Italy"],
    seoKeyword: "Kandy Nuwara Eliya Ella 5 day tour",
    category: "Highlands",
    heroImage: "/images/destinations/hero-ella.jpg",
    heroAlt: "Train crossing the Nine Arch Bridge amidst lush green hills in Ella, Sri Lanka",
    overview:
      "Crafted especially for travellers from the UK, France, and Italy who love cool mountain air, misty cloud forests, and scenic trails. Journey from cultural Kandy through manicured Ceylon tea valleys to Horton Plains' dramatic World's End cliff and the laid-back ridges of Ella.",
    suitableFor: [
      "Hikers and nature enthusiasts drawn to cool highland climates",
      "Photographers seeking tea plantations, waterfalls, and the Nine Arch Bridge",
      "Travellers already in Kandy or arriving via Colombo who want a dedicated mountain escape",
    ],
    bestTimeToVisit: {
      summary:
        "January to May and August to September provide the clearest morning views at World's End and comfortable hiking temperatures.",
      seasons: [
        "January – May: Crisp mornings, minimal mist at Horton Plains before 09:30 AM.",
        "August – September: Ideal late-summer highland window for UK and European visitors.",
        "October – December: Lush green landscapes with afternoon mist; pack a light rain jacket.",
      ],
    },
    importantInfo: [
      "Horton Plains National Park requires an early 05:30 AM departure from Nuwara Eliya so you reach World's End before valley clouds rise around 10:00 AM.",
      "Pack a warm fleece or light jacket—evening temperatures in Nuwara Eliya (1,868 m) often dip to 10–14°C.",
      "Plastic bottles and polythene are strictly checked at the Horton Plains gate; carry reusable flasks.",
    ],
    days: [
      {
        day: 1,
        title: "Kandy Cultural Heritage & Lakefront",
        route: "Kandy City & Peradeniya",
        driveTime: "Local Kandy transfers (15–30 minutes)",
        overnight: "Kandy",
        summary:
          "Begin in Kandy with a morning walk beneath giant bamboo and palm avenues at Peradeniya Royal Botanical Gardens, followed by an afternoon viewpoint drive and evening visit to the Temple of the Sacred Tooth Relic.",
        highlights: [
          "Temple of the Sacred Tooth Relic (Sri Dalada Maligawa)",
          "Peradeniya Royal Botanical Gardens",
          "Arthur's Seat panoramic Kandy Lake viewpoint",
        ],
      },
      {
        day: 2,
        title: "Waterfalls & Tea Estates to Nuwara Eliya",
        route: "Kandy → Ramboda Falls → Nuwara Eliya",
        driveTime: "2.5 to 3 hours (approx. 78 km)",
        overnight: "Nuwara Eliya",
        summary:
          "Ascend winding mountain roads past terraced tea bushes. Stop at a working tea factory to learn how Sri Lanka's famous Orange Pekoe and Silver Tips are crafted, then explore 'Little England' around Gregory Lake.",
        highlights: [
          "Ramboda Falls cascade",
          "Ceylon tea estate & factory tour",
          "Victoria Park & colonial post office in Nuwara Eliya",
        ],
      },
      {
        day: 3,
        title: "Horton Plains National Park & World's End",
        route: "Nuwara Eliya → Horton Plains → Nuwara Eliya / Nanu Oya",
        driveTime: "1 hour each way (approx. 32 km)",
        overnight: "Nuwara Eliya",
        summary:
          "Depart early with a picnic breakfast for Horton Plains UNESCO Cloud Forest. Walk the 9.5 km loop past Baker's Falls and stand at the dramatic 880-metre sheer drop of World's End.",
        highlights: [
          "World's End escarpment viewpoint",
          "Baker's Falls & Mini World's End",
          "Sambar deer and endemic highland birdlife",
        ],
      },
      {
        day: 4,
        title: "Scenic Train or Drive to Ella & Nine Arch Bridge",
        route: "Nuwara Eliya → Ella",
        driveTime: "2 hours by car / 3 hours by train",
        overnight: "Ella",
        summary:
          "Travel through Haputale's ridge to Ella. Walk through eucalyptus woods to the iconic Nine Arch Bridge to watch the blue highland train glide across the stone viaduct.",
        highlights: [
          "Nine Arch Bridge in Demodara",
          "Halpewatte Tea Factory panoramic terrace",
          "Relaxed evening in Ella town",
        ],
      },
      {
        day: 5,
        title: "Little Adam's Peak, Ravana Falls & Onward Transfer",
        route: "Ella → Ravana Falls → Kandy / Colombo / South Coast",
        driveTime: "3.5–5.5 hours depending on drop-off",
        overnight: "End of Tour (Flexible Drop-off)",
        summary:
          "Catch golden morning light atop Little Adam's Peak, then descend via Ravana Falls. Your chauffeur transfers you onward to Colombo, Kandy, Yala, or the Southern Coast.",
        highlights: [
          "Little Adam's Peak sunrise ridge walk",
          "Ravana Falls & Ravana Cave stop",
          "Flexible onward drop-off across Sri Lanka",
        ],
      },
    ],
    faqs: [
      {
        question: "Can this tour start from Colombo Airport instead of Kandy?",
        answer:
          "Yes, we can pick you up directly from Colombo Airport (CMB) and transfer you straight to Kandy on Day 1 or add an extra night.",
      },
      {
        question: "Is the Horton Plains hike difficult?",
        answer:
          "The 9.5 km circular trail is mostly flat grassland with one rocky descent near Baker's Falls, taking about 3 to 3.5 hours at a relaxed pace.",
      },
    ],
    relatedSlugs: [
      "classic-sri-lanka-discovery",
      "luxury-honeymoon-scenic-retreat",
      "kandy-cultural-city-pinnawala",
    ],
  },
  {
    slug: "cultural-triangle-ancient-kingdoms",
    number: "03",
    title: "Cultural Triangle & Ancient Kingdoms",
    shortTitle: "Cultural Triangle Kingdoms",
    seoTitle: "Sri Lanka Cultural Triangle Tour | Anuradhapura, Polonnaruwa & Sigiriya 6 Days",
    metaDescription:
      "Discover Sri Lanka's UNESCO Ancient Kingdoms in 6 days with a private chauffeur: Anuradhapura, Mihintale, Sigiriya, Polonnaruwa, Dambulla & Kandy.",
    duration: "6 Days / 5 Nights",
    daysCount: 6,
    route: "Colombo Airport → Anuradhapura → Sigiriya → Polonnaruwa → Dambulla → Kandy",
    targetAudience: "History enthusiasts and cultural travellers from France, Italy, UK, and US",
    targetMarkets: ["France", "Italy", "United Kingdom", "United States"],
    seoKeyword: "Sri Lanka Cultural Triangle 6 day tour",
    category: "Heritage",
    heroImage: "/images/destinations/anuradhapura.jpg",
    heroAlt: "Ancient Ruwanwelisaya Stupa in the sacred city of Anuradhapura, Sri Lanka",
    overview:
      "Walk through 2,500 years of Sinhalese civilization across Sri Lanka's UNESCO Cultural Triangle. From the towering brick stupas of Anuradhapura and sacred Mihintale to Polonnaruwa's granite Buddha statues and Sigiriya's sky palace, travel effortlessly with a knowledgeable local driver.",
    suitableFor: [
      "History, archaeology, and UNESCO heritage enthusiasts",
      "Cultural travellers from Europe and North America",
      "Photographers drawn to ancient architecture and golden-hour stupas",
    ],
    bestTimeToVisit: {
      summary:
        "January to September offers predominantly dry, sunny conditions ideal for exploring open-air archaeological parks.",
      seasons: [
        "January – April & May – September: Best dry-zone conditions across Anuradhapura, Polonnaruwa, and Sigiriya.",
        "October – December: Northeast monsoon brings periodic showers and lush greenery around ancient reservoirs.",
      ],
    },
    importantInfo: [
      "Remove shoes and hats at sacred Buddhist sites like Sri Maha Bodhi and Ruwanwelisaya—carry thick socks for warm stone courtyards.",
      "Polonnaruwa's vast ruins are ideal for exploring by bicycle or private car between temple clusters.",
    ],
    days: [
      {
        day: 1,
        title: "Colombo Airport to Anuradhapura",
        route: "CMB Airport → Anuradhapura",
        driveTime: "4 to 4.5 hours (approx. 175 km)",
        overnight: "Anuradhapura",
        summary:
          "Meet your private chauffeur at Colombo Airport and head north to Sri Lanka's first ancient capital, established in the 4th century BCE.",
        highlights: [
          "Evening sunset at Ruwanwelisaya Great Stupa",
          "Sacred Jaya Sri Maha Bodhi tree",
        ],
      },
      {
        day: 2,
        title: "Anuradhapura Sacred City & Mihintale",
        route: "Anuradhapura → Mihintale → Sigiriya",
        driveTime: "2 hours total",
        overnight: "Sigiriya",
        summary:
          "Explore Jetavanaramaya, Abhayagiri, and Kuttam Pokuna twin ponds before climbing the granite steps of Mihintale, the cradle of Buddhism in Sri Lanka. Continue to Sigiriya.",
        highlights: [
          "Anuradhapura UNESCO archaeological park",
          "Mihintale hilltop stupa",
        ],
      },
      {
        day: 3,
        title: "Medieval Capital of Polonnaruwa",
        route: "Sigiriya → Polonnaruwa → Sigiriya",
        driveTime: "1 hour each way (approx. 55 km)",
        overnight: "Sigiriya",
        summary:
          "Spend the morning exploring the 12th-century ruins of Polonnaruwa, including the Royal Palace, circular Vatadage, and the awe-inspiring rock-carved Buddhas of Gal Vihara.",
        highlights: [
          "Gal Vihara granite sculptures",
          "Polonnaruwa Vatadage & Parakrama Samudra",
          "Optional afternoon Minneriya elephant safari",
        ],
      },
      {
        day: 4,
        title: "Sigiriya Lion Rock Fortress",
        route: "Sigiriya → Pidurangala",
        driveTime: "15 minutes local",
        overnight: "Sigiriya",
        summary:
          "Climb Sigiriya Lion Rock at 07:00 AM, admiring King Kashyapa's water gardens, frescoes, and lion paws. Relax at your eco-lodge or hike Pidurangala Rock at sunset.",
        highlights: [
          "Sigiriya Rock Fortress summit",
          "Pidurangala panoramic sunset",
        ],
      },
      {
        day: 5,
        title: "Dambulla Cave Temple to Kandy",
        route: "Sigiriya → Dambulla → Kandy",
        driveTime: "2.5 to 3 hours",
        overnight: "Kandy",
        summary:
          "Visit the Dambulla Golden Temple's five painted caves and travel south to Kandy for an evening Kandyan cultural performance and Temple of the Tooth visit.",
        highlights: [
          "Dambulla Cave Temple (UNESCO)",
          "Temple of the Sacred Tooth Relic",
        ],
      },
      {
        day: 6,
        title: "Kandy Gardens & Colombo Airport Drop-off",
        route: "Kandy → Peradeniya → CMB Airport / Colombo",
        driveTime: "3 to 3.5 hours",
        overnight: "Departure",
        summary:
          "Enjoy a morning stroll through Peradeniya Royal Botanical Gardens before your chauffeur transfers you smoothly to Colombo or the airport.",
        highlights: [
          "Peradeniya Royal Botanical Gardens",
          "Comfortable airport transfer",
        ],
      },
    ],
    faqs: [
      {
        question: "Can we combine this Cultural Triangle tour with Ella or the beach?",
        answer:
          "Yes, many guests extend this 6-day heritage route with 2–3 days in Ella or Trincomalee/Galle.",
      },
    ],
    relatedSlugs: [
      "classic-sri-lanka-discovery",
      "east-coast-trincomalee-pasikudah",
      "grand-sri-lanka-island-loop",
    ],
  },
  {
    slug: "southern-coast-galle-fort",
    number: "04",
    title: "Southern Coast & Galle Fort Retreat",
    shortTitle: "Southern Coast & Galle Fort",
    seoTitle: "Southern Sri Lanka Tour 5 Days | Galle Fort, Mirissa & Bentota Private Driver",
    metaDescription:
      "Explore Sri Lanka's sun-kissed south coast in 5 days with a private chauffeur: Bentota, Galle Dutch Fort, Unawatuna, Mirissa whale watching & Weligama.",
    duration: "5 Days / 4 Nights",
    daysCount: 5,
    route: "Colombo → Bentota → Galle Fort → Unawatuna → Mirissa → Colombo Airport",
    targetAudience: "Beach lovers, families, and coastal explorers from UK, France, US & Malaysia",
    targetMarkets: ["United Kingdom", "France", "United States", "Malaysia"],
    seoKeyword: "Galle Fort and South Coast 5 day tour",
    category: "Coast",
    heroImage: "/images/destinations/galle-fort.jpg",
    heroAlt: "Historic Galle Dutch Fort lighthouse and coastal ramparts in southern Sri Lanka",
    overview:
      "Unwind along Sri Lanka's golden southern coastline while enjoying effortless door-to-door transfers. Discover Dutch-colonial Galle Fort, mangrove river safaris in Bentota, stilt fishermen at Koggala, and seasonal blue whale watching off Mirissa.",
    suitableFor: [
      "Couples and families seeking boutique beaches and colonial charm",
      "Travellers wanting easy Southern Expressway access from Colombo Airport",
      "Surfers, snorkelers, and sunset lovers",
    ],
    bestTimeToVisit: {
      summary:
        "November to April is peak southwest coast season with calm turquoise seas, golden sunsets, and active whale-watching tours.",
      seasons: [
        "November – April: Calm ocean swimming, prime Mirissa blue whale season, and sunny evenings on Galle Fort ramparts.",
        "May – October: Southwest monsoon brings larger surf swells; Galle Fort remains atmospheric with great boutique hotel rates.",
      ],
    },
    importantInfo: [
      "The Southern Expressway connects Colombo Airport to Galle in roughly 2 to 2.5 hours.",
      "Whale watching boats depart Mirissa Harbour around 06:30 AM—your driver will have you there on time.",
    ],
    days: [
      {
        day: 1,
        title: "Colombo to Bentota River & Coast",
        route: "CMB Airport / Colombo → Bentota",
        driveTime: "1.5 to 2 hours via expressway",
        overnight: "Bentota",
        summary:
          "Travel south to Bentota for a serene Madu River mangrove boat safari, visiting cinnamon islands and peaceful lagoon channels.",
        highlights: [
          "Madu Ganga mangrove boat safari",
          "Geoffrey Bawa's Lunuganga Estate (optional)",
          "Sunset along Bentota Beach",
        ],
      },
      {
        day: 2,
        title: "Coastal Drive to UNESCO Galle Fort",
        route: "Bentota → Kosgoda → Hikkaduwa → Galle Fort",
        driveTime: "1.5 hours",
        overnight: "Galle Fort",
        summary:
          "Visit a sea turtle conservation hatchery and Hikkaduwa's coral bay before entering the 17th-century walled town of Galle Fort, filled with cobblestone lanes, cafés, and ocean ramparts.",
        highlights: [
          "Galle Dutch Fort & Flag Rock sunset walk",
          "Utrecht Bastion & Galle Lighthouse",
          "Boutique shopping & dining inside the Fort",
        ],
      },
      {
        day: 3,
        title: "Unawatuna, Jungle Beach & Koggala",
        route: "Galle → Unawatuna → Weligama → Mirissa",
        driveTime: "45 minutes",
        overnight: "Mirissa",
        summary:
          "Spend the morning swimming in Unawatuna's sheltered bay, spot traditional stilt fishermen along the coast, and settle into palm-fringed Mirissa.",
        highlights: [
          "Unawatuna & Jungle Beach",
          "Coconut Tree Hill sunset in Mirissa",
        ],
      },
      {
        day: 4,
        title: "Mirissa Whale Watching & Coastal Leisure",
        route: "Mirissa Local",
        driveTime: "15 minutes harbour transfer",
        overnight: "Mirissa / Weligama",
        summary:
          "Head out at dawn (Nov–Apr) to spot blue whales and spinner dolphins in the deep Indian Ocean trench, then enjoy fresh grilled seafood or beginner surfing in Weligama.",
        highlights: [
          "Morning whale & dolphin excursion (seasonal)",
          "Weligama Bay surf or beach relaxation",
        ],
      },
      {
        day: 5,
        title: "Expressway Return to Colombo / Airport",
        route: "Mirissa → Southern Expressway → Colombo / CMB Airport",
        driveTime: "2.5 to 3 hours",
        overnight: "Departure",
        summary:
          "Glide smoothly north along the Southern Expressway straight to Colombo city or Bandaranaike International Airport.",
        highlights: [
          "Fast expressway airport transfer",
          "Optional Colombo city stop",
        ],
      },
    ],
    faqs: [
      {
        question: "Can we add a Yala National Park safari from Mirissa?",
        answer:
          "Yes! Yala and Udawalawe are just 2 to 2.5 hours east of Mirissa, making it easy to add a 1-night safari extension.",
      },
    ],
    relatedSlugs: [
      "wildlife-yala-safari-expedition",
      "luxury-honeymoon-scenic-retreat",
      "grand-sri-lanka-island-loop",
    ],
  },
  {
    slug: "ramayana-trail-spiritual-sri-lanka",
    number: "05",
    title: "Ramayana Trail & Spiritual Sri Lanka",
    shortTitle: "Ramayana Trail Sri Lanka",
    seoTitle: "Sri Lanka Ramayana Tour 6 Days | Munneswaram, Seetha Amman & Ravana Falls",
    metaDescription:
      "Embark on a respectful 6-day Ramayana Trail in Sri Lanka with a private chauffeur: Munneswaram, Manavari, Kandy, Seetha Amman Temple, Hakgala & Kataragama.",
    duration: "6 Days / 5 Nights",
    daysCount: 6,
    route: "Colombo → Munneswaram → Kandy → Nuwara Eliya → Ella → Kataragama → Colombo",
    targetAudience: "Pilgrims and cultural families from India and Malaysia",
    targetMarkets: ["India", "Malaysia"],
    seoKeyword: "Sri Lanka Ramayana tour package",
    category: "Spiritual",
    heroImage: "/images/destinations/nuwara-eliya.jpg",
    heroAlt: "Misty green hills and tea valleys of Nuwara Eliya along Sri Lanka's Ramayana Trail",
    overview:
      "A thoughtfully paced pilgrimage across Sri Lanka's most revered Ramayana heritage sites. Travel in comfort with an experienced local chauffeur who understands temple timings, vegetarian dining preferences, and serene mountain routes.",
    suitableFor: [
      "Families, seniors, and spiritual travellers from India and Malaysia",
      "Groups seeking vegetarian-friendly stops and respectful temple schedules",
    ],
    bestTimeToVisit: {
      summary:
        "Year-round pilgrimage route; December to April and July to August offer pleasant conditions across Nuwara Eliya and Kataragama.",
      seasons: [
        "December – April: Clear mountain mornings at Seetha Amman Temple and Hakgala.",
        "July – August: Vibrant Esala festival atmosphere in Kandy and Kataragama.",
      ],
    },
    importantInfo: [
      "Modest temple attire is required at all Hindu kovils and Buddhist shrines.",
      "Let us know if your group prefers pure vegetarian (Satvik/South or North Indian) restaurant recommendations along the route.",
    ],
    days: [
      {
        day: 1,
        title: "Colombo Airport, Munneswaram & Manavari to Kandy",
        route: "CMB Airport → Chilaw (Munneswaram & Manavari) → Kandy",
        driveTime: "4.5 hours total",
        overnight: "Kandy",
        summary:
          "Visit the ancient Munneswaram Shiva Temple and Manavari Temple—where Lord Rama installed the first Ramalingam—before continuing inland to Kandy.",
        highlights: [
          "Munneswaram Temple darshan",
          "Manavari Ramalingam Shrine",
        ],
      },
      {
        day: 2,
        title: "Kandy Heritage & Ramboda Sri Bhakta Hanuman Temple",
        route: "Kandy → Ramboda → Nuwara Eliya",
        driveTime: "3 hours",
        overnight: "Nuwara Eliya",
        summary:
          "Visit the Temple of the Sacred Tooth Relic in Kandy, then ascend to the hilltop Sri Bhakta Hanuman Temple in Ramboda overlooking lush valleys.",
        highlights: [
          "Sri Bhakta Hanuman Temple, Ramboda",
          "Ramboda Falls & Gayatri Peedam",
        ],
      },
      {
        day: 3,
        title: "Seetha Amman Temple, Ashoka Vatika & Divurumpola",
        route: "Nuwara Eliya → Seetha Eliya → Hakgala → Ella",
        driveTime: "2.5 to 3 hours",
        overnight: "Ella",
        summary:
          "Offer prayers at the colourful Seetha Amman Temple beside the stream, walk through Hakgala Botanical Gardens (Ashoka Vatika), and visit Divurumpola Temple before arriving in Ella.",
        highlights: [
          "Seetha Amman Temple",
          "Hakgala Botanical Gardens (Ashoka Vatika)",
          "Divurumpola Agni Pariksha site",
        ],
      },
      {
        day: 4,
        title: "Ravana Falls, Ravana Cave & Kataragama",
        route: "Ella → Ravana Falls → Kataragama",
        driveTime: "2.5 to 3 hours",
        overnight: "Kataragama / Tissamaharama",
        summary:
          "Stop at Ravana Falls and Ravana Cave, then descend to sacred Kataragama Temple, revered by Hindus, Buddhists, and indigenous Vedda communities alike.",
        highlights: [
          "Ravana Falls & Cave",
          "Evening Pooja at Ruhunu Maha Kataragama Devalaya",
        ],
      },
      {
        day: 5,
        title: "Southern Coast via Ussangoda & Galle",
        route: "Kataragama → Ussangoda → Rumassala → Colombo",
        driveTime: "4.5 to 5 hours via expressway",
        overnight: "Colombo",
        summary:
          "Pass Ussangoda's red-earth plateau and Rumassala (linked to Sanjeevani mountain herbs) near Galle before returning to Colombo for evening prayers at Panchamuga Anjaneyar Temple.",
        highlights: [
          "Rumassala Peace Pagoda & coastal headland",
          "Panchamuga Anjaneyar Temple, Colombo",
        ],
      },
      {
        day: 6,
        title: "Colombo Sightseeing & Airport Departure",
        route: "Colombo → CMB Airport",
        driveTime: "45 minutes",
        overnight: "Departure",
        summary:
          "Enjoy relaxed shopping in Colombo before your private transfer to Bandaranaike International Airport.",
        highlights: [
          "Kelaniya Raja Maha Vihara (optional)",
          "Punctual airport drop-off",
        ],
      },
    ],
    faqs: [
      {
        question: "Can we add Sigiriya or Trincomalee Koneswaram Temple to this Ramayana itinerary?",
        answer:
          "Yes! Extending to 7 or 8 days allows you to include Sigiriya and the cliffside Thirukoneswaram Temple in Trincomalee.",
      },
    ],
    relatedSlugs: [
      "kandy-cultural-city-pinnawala",
      "classic-sri-lanka-discovery",
      "east-coast-trincomalee-pasikudah",
    ],
  },
  {
    slug: "wildlife-yala-safari-expedition",
    number: "06",
    title: "Wildlife & Yala Safari Expedition",
    shortTitle: "Wildlife & Yala Safari",
    seoTitle: "Sri Lanka Wildlife Safari Tour 6 Days | Udawalawe, Yala & Mirissa",
    metaDescription:
      "Track leopards in Yala, wild elephants in Udawalawe, and blue whales off Mirissa on this 6-day Sri Lanka wildlife private chauffeur expedition.",
    duration: "6 Days / 5 Nights",
    daysCount: 6,
    route: "Colombo → Pinnawala → Kandy → Udawalawe → Yala → Mirissa → Colombo",
    targetAudience: "Wildlife photographers, families, and adventure travellers from US, UK & Europe",
    targetMarkets: ["United States", "United Kingdom", "France", "Italy"],
    seoKeyword: "Sri Lanka Yala wildlife safari 6 day itinerary",
    category: "Wildlife",
    heroImage: "/images/destinations/yala-safari.jpg",
    heroAlt: "Coastal wildlife landscape in Yala National Park, Sri Lanka",
    overview:
      "Experience Sri Lanka's extraordinary biodiversity—from gentle Asian elephants in Udawalawe and leopards in Yala National Park to marine giants off Mirissa—connected seamlessly by your private Go Kandy Taxi chauffeur.",
    suitableFor: [
      "Wildlife enthusiasts and nature photographers",
      "Families with children who love safaris and ocean wildlife",
    ],
    bestTimeToVisit: {
      summary:
        "February to July is optimal for Yala & Udawalawe wildlife sightings as waterholes recede; note Yala Block 1 usually closes for annual maintenance in September.",
      seasons: [
        "February – July: Dry season concentrates leopards, elephants, and sloth bears around waterholes.",
        "November – April: Best combination of Yala safaris and Mirissa blue whale watching.",
      ],
    },
    importantInfo: [
      "4x4 safari jeeps inside Yala and Udawalawe are arranged locally at park gates; we coordinate trusted naturalist jeep drivers for you.",
      "Yala Block 1 typically closes for ~4 weeks around September–October; during that window, Blocks 3/5 or Udawalawe/Wilpattu remain open.",
    ],
    days: [
      {
        day: 1,
        title: "Colombo Airport to Pinnawala & Kandy",
        route: "CMB Airport → Pinnawala → Kandy",
        driveTime: "3.5 hours total",
        overnight: "Kandy",
        summary:
          "Witness rescued elephants bathing in the Ma Oya river at Pinnawala before ascending to scenic Kandy.",
        highlights: ["Pinnawala river bathing", "Kandy Lake evening walk"],
      },
      {
        day: 2,
        title: "Highlands to Udawalawe Elephant Country",
        route: "Kandy → Nuwara Eliya / Hatton → Udawalawe",
        driveTime: "4.5 to 5 hours",
        overnight: "Udawalawe",
        summary:
          "Cross the central highlands toward the southern plains and visit the Udawalawe Elephant Transit Home for the afternoon feeding of orphaned calves.",
        highlights: [
          "Scenic highland tea valley drive",
          "Udawalawe Elephant Transit Home",
        ],
      },
      {
        day: 3,
        title: "Udawalawe Morning Safari & Transfer to Yala",
        route: "Udawalawe National Park → Tissamaharama (Yala)",
        driveTime: "2 hours after safari",
        overnight: "Yala / Tissamaharama",
        summary:
          "Take a dawn 4x4 jeep safari through Udawalawe's open grasslands—famous for large wild elephant herds—then continue east to Yala.",
        highlights: [
          "3–4 hour Udawalawe 4x4 safari",
          "Tissa Wewa sunset birdlife",
        ],
      },
      {
        day: 4,
        title: "Yala National Park Leopard Safari",
        route: "Yala National Park → Mirissa",
        driveTime: "2.5 hours after safari",
        overnight: "Mirissa",
        summary:
          "Enter Yala at 06:00 AM to track the elusive Sri Lankan leopard, sloth bears, spotted deer, and peacocks. In the afternoon, drive along the southern coast to Mirissa.",
        highlights: [
          "Early-morning Yala 4x4 leopard safari",
          "Coastal drive to Mirissa",
        ],
      },
      {
        day: 5,
        title: "Mirissa Blue Whale Safari & Galle Fort",
        route: "Mirissa → Galle Fort",
        driveTime: "45 minutes",
        overnight: "Galle Fort",
        summary:
          "Spot blue whales on a morning ocean excursion (Nov–Apr) before spending a relaxing evening inside UNESCO-listed Galle Fort.",
        highlights: [
          "Indian Ocean whale watching (seasonal)",
          "Galle Fort ramparts at sunset",
        ],
      },
      {
        day: 6,
        title: "Expressway Transfer to Colombo Airport",
        route: "Galle → Southern Expressway → CMB Airport",
        driveTime: "2.5 hours",
        overnight: "Departure",
        summary:
          "Enjoy a relaxed breakfast in Galle Fort before your direct expressway transfer to Colombo Airport.",
        highlights: ["Stress-free expressway airport arrival"],
      },
    ],
    faqs: [
      {
        question: "Should we do a morning or full-day safari in Yala?",
        answer:
          "A morning safari (06:00–10:30 AM) is ideal for most guests, while serious wildlife photographers often choose a full-day safari.",
      },
    ],
    relatedSlugs: [
      "southern-coast-galle-fort",
      "grand-sri-lanka-island-loop",
      "classic-sri-lanka-discovery",
    ],
  },
  {
    slug: "grand-sri-lanka-island-loop",
    number: "07",
    title: "Grand Sri Lanka Island Loop",
    shortTitle: "Grand Island Loop (12 Days)",
    seoTitle: "12 Day Sri Lanka Itinerary | Grand Island Loop Private Chauffeur Tour",
    metaDescription:
      "The complete 12-day Sri Lanka itinerary with your private driver: Sigiriya, Polonnaruwa, Kandy, Nuwara Eliya, Ella, Yala Safari, Mirissa & Galle Fort.",
    duration: "12 Days / 11 Nights",
    daysCount: 12,
    route: "Colombo → Sigiriya → Polonnaruwa → Kandy → Nuwara Eliya → Ella → Yala → Mirissa → Galle → Colombo",
    targetAudience: "Long-haul international travellers from the US, UK, France, and Italy",
    targetMarkets: ["United States", "United Kingdom", "France", "Italy"],
    seoKeyword: "Sri Lanka 12 day itinerary private driver",
    category: "Classic",
    heroImage: "/images/destinations/polonnaruwa.jpg",
    heroAlt: "Ancient Vatadage circular stone temple in Polonnaruwa, Sri Lanka",
    overview:
      "For travellers with nearly two weeks to immerse themselves in Sri Lanka, this unhurried 12-day grand loop weaves together ancient UNESCO capitals, misty tea trails, scenic train rides, big-game safaris, and southern beaches—with one dedicated chauffeur from touchdown to takeoff.",
    suitableFor: [
      "Long-haul travellers from the US, UK, and Europe wanting the complete island experience",
      "Families and couples who prefer 2-night stays without constant packing",
    ],
    bestTimeToVisit: {
      summary:
        "December to April is the golden window when the Cultural Triangle, Hill Country, Yala, and South Coast all enjoy favourable weather.",
      seasons: [
        "December – April: Peak all-island dry season for the West/South coasts and Highlands.",
        "July – August: Great summer holiday window; swap Mirissa for East Coast beaches if desired.",
      ],
    },
    importantInfo: [
      "Having the same private chauffeur for all 12 days means your luggage stays securely in the vehicle during train rides and sightseeing.",
      "Every 2-night stop is paced so you can enjoy boutique hotels and pool time between drives.",
    ],
    days: [
      { day: 1, title: "Arrive CMB Airport → Negombo Lagoon", route: "CMB → Negombo", driveTime: "20 mins", overnight: "Negombo", summary: "Rest after your international flight by the Indian Ocean.", highlights: ["Airport meet & greet", "Negombo sunset beach"] },
      { day: 2, title: "Negombo → Sigiriya Cultural Triangle", route: "Negombo → Sigiriya", driveTime: "3.5 hrs", overnight: "Sigiriya", summary: "Head inland to lush Sigiriya and enjoy an evening nature walk.", highlights: ["Scenic countryside drive"] },
      { day: 3, title: "Sigiriya Lion Rock & Polonnaruwa", route: "Sigiriya → Polonnaruwa → Sigiriya", driveTime: "2 hrs total", overnight: "Sigiriya", summary: "Morning climb of Sigiriya followed by Polonnaruwa's ancient ruins or a Minneriya safari.", highlights: ["Sigiriya Rock", "Polonnaruwa Gal Vihara"] },
      { day: 4, title: "Dambulla Caves → Royal Kandy", route: "Sigiriya → Dambulla → Kandy", driveTime: "2.5 hrs", overnight: "Kandy", summary: "Explore Dambulla Cave Temple and arrive in Kandy for the evening Tooth Relic ceremony.", highlights: ["Dambulla Caves", "Temple of the Tooth"] },
      { day: 5, title: "Kandy Gardens & Cultural Heritage", route: "Kandy Local", driveTime: "30 mins", overnight: "Kandy", summary: "Peradeniya Royal Botanical Gardens, Gem Museum, and Kandy Lake.", highlights: ["Peradeniya Gardens", "Kandyan Dance"] },
      { day: 6, title: "Kandy → Nuwara Eliya Tea Country", route: "Kandy → Ramboda → Nuwara Eliya", driveTime: "2.5 hrs", overnight: "Nuwara Eliya", summary: "Ascend past waterfalls and tour a historic Ceylon tea estate.", highlights: ["Ramboda Falls", "Tea factory tasting"] },
      { day: 7, title: "Scenic Train to Ella", route: "Nanu Oya → Ella", driveTime: "3 hrs train", overnight: "Ella", summary: "Ride one of the world's most scenic railways while your driver brings your bags.", highlights: ["Hill-country train", "Nine Arch Bridge"] },
      { day: 8, title: "Ella Peaks & Waterfalls", route: "Ella Local", driveTime: "30 mins", overnight: "Ella", summary: "Hike Little Adam's Peak and relax in Ella's mountain cafés.", highlights: ["Little Adam's Peak", "Ravana Falls"] },
      { day: 9, title: "Ella → Yala National Park", route: "Ella → Yala", driveTime: "2.5 hrs", overnight: "Yala", summary: "Descend from the mountains to the southern wilderness for an afternoon or next-dawn safari.", highlights: ["Scenic descent", "Safari lodge stay"] },
      { day: 10, title: "Yala Dawn Safari → Mirissa Beach", route: "Yala → Mirissa", driveTime: "2.5 hrs", overnight: "Mirissa", summary: "Track leopards and elephants at sunrise, then unwind on Mirissa's golden bay.", highlights: ["Yala 4x4 Safari", "Mirissa beach"] },
      { day: 11, title: "Mirissa → UNESCO Galle Fort", route: "Mirissa → Galle Fort", driveTime: "45 mins", overnight: "Galle Fort", summary: "Whale watching (seasonal) and sunset strolls along Galle Fort's colonial ramparts.", highlights: ["Galle Fort ramparts", "Boutique dining"] },
      { day: 12, title: "Galle → Colombo Airport Departure", route: "Galle → CMB Airport", driveTime: "2.5 hrs", overnight: "Departure", summary: "Smooth Southern Expressway transfer back to Colombo Airport.", highlights: ["Direct expressway transfer"] },
    ],
    faqs: [
      {
        question: "Can we extend or shorten this 12-day loop to 10 or 14 days?",
        answer:
          "Absolutely. Every Go Kandy Taxi itinerary is 100% customizable—message us on WhatsApp with your flight dates and we'll tailor the exact pace.",
      },
    ],
    relatedSlugs: [
      "classic-sri-lanka-discovery",
      "luxury-honeymoon-scenic-retreat",
      "wildlife-yala-safari-expedition",
    ],
  },
  {
    slug: "east-coast-trincomalee-pasikudah",
    number: "08",
    title: "East Coast & Trincomalee Escape",
    shortTitle: "East Coast & Trincomalee",
    seoTitle: "Trincomalee & East Coast Sri Lanka Tour 6 Days | Nilaveli & Pasikudah",
    metaDescription:
      "Escape the monsoon from May to October on our 6-day East Coast Sri Lanka tour: Sigiriya, Trincomalee, Nilaveli Beach, Pigeon Island & Pasikudah.",
    duration: "6 Days / 5 Nights",
    daysCount: 6,
    route: "Colombo → Sigiriya → Trincomalee (Nilaveli) → Pasikudah → Kandy → Colombo",
    targetAudience: "Summer holidaymakers (May–Oct) from UK, France, Malaysia, and Pakistan",
    targetMarkets: ["United Kingdom", "France", "Malaysia", "Pakistan"],
    seoKeyword: "Trincomalee East Coast Sri Lanka 6 day tour",
    category: "Coast",
    heroImage: "/images/destinations/trincomalee.jpg",
    heroAlt: "Turquoise waters and palm-lined sands of Nilaveli Beach in Trincomalee, Sri Lanka",
    overview:
      "When the southwest coast experiences summer monsoon swells between May and October, Sri Lanka's East Coast shines with glass-calm turquoise bays. Combine Sigiriya's Lion Rock and Kandy's heritage with snorkeling at Pigeon Island and tranquil days in Nilaveli and Pasikudah.",
    suitableFor: [
      "European & UK summer holiday travellers (June–September)",
      "Families and snorkelers seeking calm, shallow turquoise beaches",
    ],
    bestTimeToVisit: {
      summary:
        "May to October is the premier East Coast season with sunny skies, flat seas, and blue whale/dolphin sightings off Trincomalee.",
      seasons: [
        "May – October: Calmest ocean swimming at Nilaveli and Pasikudah, ideal for Pigeon Island snorkeling.",
        "November – April: Northeast monsoon brings rougher east-coast seas; consider our Southern Coast itinerary instead.",
      ],
    },
    importantInfo: [
      "Boat transfers from Nilaveli Beach to Pigeon Island Marine National Park take around 15 minutes.",
      "Thirukoneswaram Temple sits atop Swami Rock—wear modest attire and watch for friendly spotted deer on the headland.",
    ],
    days: [
      { day: 1, title: "Colombo Airport → Sigiriya", route: "CMB → Sigiriya", driveTime: "3.5–4 hrs", overnight: "Sigiriya", summary: "Transfer from Colombo Airport to the Cultural Triangle.", highlights: ["Relaxed arrival in Sigiriya"] },
      { day: 2, title: "Sigiriya Rock → Trincomalee", route: "Sigiriya → Trincomalee (Nilaveli)", driveTime: "2.5 hrs", overnight: "Nilaveli / Trincomalee", summary: "Climb Sigiriya at dawn, then drive northeast to the white sands of Nilaveli.", highlights: ["Sigiriya Fortress", "Nilaveli Beach sunset"] },
      { day: 3, title: "Pigeon Island Snorkeling & Koneswaram Temple", route: "Nilaveli → Pigeon Island → Trincomalee", driveTime: "30 mins", overnight: "Nilaveli / Trincomalee", summary: "Snorkel among reef sharks and sea turtles at Pigeon Island, then visit cliffside Thirukoneswaram Temple.", highlights: ["Pigeon Island Marine Park", "Fort Frederick & Koneswaram"] },
      { day: 4, title: "Coastal Drive to Pasikudah Bay", route: "Trincomalee → Pasikudah", driveTime: "2 hrs", overnight: "Pasikudah", summary: "Travel south along the scenic eastern lagoons to Pasikudah's famous shallow reef-protected bay.", highlights: ["Pasikudah turquoise bay"] },
      { day: 5, title: "Pasikudah → Kandy", route: "Pasikudah → Mahiyanganaya → Kandy", driveTime: "4 hrs", overnight: "Kandy", summary: "Ascend the dramatic 18-hairpin route through lush foothills to Kandy.", highlights: ["Kandy Temple of the Tooth"] },
      { day: 6, title: "Kandy → Colombo Airport", route: "Kandy → CMB Airport", driveTime: "3–3.5 hrs", overnight: "Departure", summary: "Morning tea stop and comfortable transfer to Colombo Airport.", highlights: ["Punctual airport drop-off"] },
    ],
    faqs: [
      {
        question: "Is Trincomalee good in July and August?",
        answer:
          "Yes! July and August are peak dry-season months on Sri Lanka's East Coast, making Nilaveli and Pasikudah ideal for summer holidays.",
      },
    ],
    relatedSlugs: [
      "cultural-triangle-ancient-kingdoms",
      "classic-sri-lanka-discovery",
      "kandy-cultural-city-pinnawala",
    ],
  },
  {
    slug: "kandy-cultural-city-pinnawala",
    number: "09",
    title: "Kandy Heritage, Pinnawala & Tea Country",
    shortTitle: "Kandy & Pinnawala (3 Days)",
    seoTitle: "Kandy 3 Day Tour Package | Pinnawala, Temple of the Tooth & Ramboda Falls",
    metaDescription:
      "Short 3-day private tour from Colombo Airport to Pinnawala Elephant Orphanage, Kandy Temple of the Tooth, Peradeniya Gardens & Ramboda Tea Country.",
    duration: "3 Days / 2 Nights",
    daysCount: 3,
    route: "Colombo Airport → Pinnawala → Kandy → Ramboda Falls → Colombo",
    targetAudience: "Short-break travellers and families from India, Pakistan, and Malaysia",
    targetMarkets: ["India", "Pakistan", "Malaysia"],
    seoKeyword: "Kandy 3 day tour from Colombo",
    category: "Heritage",
    heroImage: "/images/destinations/kandy.jpg",
    heroAlt: "Temple of the Sacred Tooth Relic beside Kandy Lake in Sri Lanka",
    overview:
      "Short on time? Experience the very best of central Sri Lanka in just three effortless days—from elephants bathing at Pinnawala and Kandy's sacred UNESCO heritage to misty tea valleys and Ramboda Falls.",
    suitableFor: [
      "Weekend and short-break visitors from India, Pakistan, Malaysia, and the Middle East",
      "Business travellers extending a Colombo trip into the hills",
    ],
    bestTimeToVisit: {
      summary:
        "Accessible year-round; December to April and July to August offer the brightest Kandy weather.",
      seasons: [
        "December – April: Warm days and cool Kandy evenings.",
        "July – August: Experience Kandy's famous Esala Perahera pageant.",
      ],
    },
    importantInfo: [
      "Pinnawala river bathing typically takes place twice daily (around 10:00 AM and 02:00 PM)—we time your pickup accordingly.",
    ],
    days: [
      {
        day: 1,
        title: "Colombo Airport → Pinnawala → Kandy",
        route: "CMB Airport → Pinnawala → Kandy",
        driveTime: "3.5 hours total",
        overnight: "Kandy",
        summary:
          "Meet your chauffeur at Colombo Airport, stop at Pinnawala to watch elephants in the Ma Oya river, and arrive in Kandy for a traditional cultural dance and Temple of the Tooth visit.",
        highlights: ["Pinnawala elephants", "Temple of the Tooth", "Kandyan cultural show"],
      },
      {
        day: 2,
        title: "Peradeniya Gardens, Tea Estate & Ramboda Falls",
        route: "Kandy → Peradeniya → Ramboda → Kandy",
        driveTime: "2.5 hours total",
        overnight: "Kandy",
        summary:
          "Walk through Peradeniya Royal Botanical Gardens, then take a scenic day excursion up to Ramboda Falls and a working Ceylon tea factory before returning to Kandy.",
        highlights: ["Peradeniya Botanical Gardens", "Ramboda Falls", "Ceylon tea tasting"],
      },
      {
        day: 3,
        title: "Kandy Viewpoint, Gem Museum & Colombo Transfer",
        route: "Kandy → Colombo / CMB Airport",
        driveTime: "3 to 3.5 hours",
        overnight: "Departure",
        summary:
          "Visit Bahirawakanda Buddha Statue overlooking Kandy, browse Ceylon sapphires and local crafts, and transfer smoothly back to Colombo or the airport.",
        highlights: ["Kandy panoramic viewpoint", "Colombo airport drop-off"],
      },
    ],
    faqs: [
      {
        question: "Can we do this as a 1-day or 2-day Kandy tour instead?",
        answer:
          "Yes, we offer 1-day Kandy city & Pinnawala tours as well as 2-day overnight options—just message us on WhatsApp.",
      },
    ],
    relatedSlugs: [
      "hill-country-escape",
      "ramayana-trail-spiritual-sri-lanka",
      "classic-sri-lanka-discovery",
    ],
  },
  {
    slug: "luxury-honeymoon-scenic-retreat",
    number: "10",
    title: "Romantic Sri Lanka & Boutique Tea Trails",
    shortTitle: "Romantic Tea Trails & Coast",
    seoTitle: "Sri Lanka Honeymoon Itinerary 8 Days | Tea Country, Ella & Galle Fort",
    metaDescription:
      "An intimate 8-day Sri Lanka honeymoon and luxury private chauffeur itinerary through Kandy, Hatton tea bungalows, Ella, Tangalle & Galle Fort.",
    duration: "8 Days / 7 Nights",
    daysCount: 8,
    route: "Negombo → Kandy → Hatton / Nuwara Eliya → Ella → Tangalle → Galle Fort → Colombo",
    targetAudience: "Honeymooners and couples from UK, US, Italy, France, and India",
    targetMarkets: ["United Kingdom", "United States", "Italy", "France", "India"],
    seoKeyword: "Sri Lanka 8 day honeymoon itinerary",
    category: "Luxury",
    heroImage: "/images/destinations/dambulla.jpg",
    heroAlt: "Serene cultural heritage and scenic landscapes of Sri Lanka",
    overview:
      "Crafted for honeymooners and couples seeking unhurried elegance. Pair boutique tea-planter bungalows in the misty highlands and scenic rail journeys with secluded golden beaches in Tangalle and candlelit evenings inside Galle Fort.",
    suitableFor: [
      "Honeymooners, anniversary trips, and boutique luxury travellers",
      "Couples who want a discreet, courteous private chauffeur and executive SUV/sedan",
    ],
    bestTimeToVisit: {
      summary:
        "December to April is the quintessential honeymoon season across the tea highlands, Tangalle, and Galle Fort.",
      seasons: [
        "December – April: Sunny southern beaches, calm seas, and crisp mountain mornings.",
        "May – November: Lush misty tea estates and serene off-peak boutique villa stays.",
      ],
    },
    importantInfo: [
      "Upgrade to an Executive SUV or spacious touring sedan for maximum legroom on winding highland roads.",
      "We gladly coordinate surprise floral stops or scenic sunset detours on request.",
    ],
    days: [
      { day: 1, title: "Arrival & Negombo Coastal Sanctuary", route: "CMB → Negombo", driveTime: "20 mins", overnight: "Negombo", summary: "Gentle arrival transfer to a boutique beach or lagoon resort.", highlights: ["Private airport welcome"] },
      { day: 2, title: "Negombo → Kandy Boutique Hills", route: "Negombo → Kandy", driveTime: "3 hrs", overnight: "Kandy", summary: "Drive into the cultural hills for a private garden stroll and evening Temple of the Tooth visit.", highlights: ["Peradeniya Gardens", "Kandy Lake"] },
      { day: 3, title: "Kandy → Hatton / Nuwara Eliya Tea Trails", route: "Kandy → Hatton / Nuwara Eliya", driveTime: "2.5 hrs", overnight: "Hatton / Nuwara Eliya", summary: "Check into a heritage tea bungalow overlooking Castlereagh Reservoir or Gregory Lake.", highlights: ["Private tea tasting", "Highland sunset"] },
      { day: 4, title: "Scenic Highland Train to Ella", route: "Hatton / Nanu Oya → Ella", driveTime: "3–4 hrs train", overnight: "Ella", summary: "Sip Ceylon tea as the train winds past waterfalls and cloud forests into Ella.", highlights: ["Nine Arch Bridge", "Mountain-view dining"] },
      { day: 5, title: "Ella → Secluded Tangalle Coast", route: "Ella → Tangalle", driveTime: "3 hrs", overnight: "Tangalle", summary: "Descend to Tangalle's palm-lined coves for uncrowded Indian Ocean tranquillity.", highlights: ["Secluded southern beaches"] },
      { day: 6, title: "Tangalle Coastal Leisure", route: "Tangalle Local", driveTime: "At leisure", overnight: "Tangalle", summary: "A full day at leisure by the ocean, with optional Rekawa turtle-watching at night.", highlights: ["Spa & ocean relaxation"] },
      { day: 7, title: "Tangalle → Historic Galle Fort", route: "Tangalle → Galle Fort", driveTime: "1.5 hrs", overnight: "Galle Fort", summary: "Spend your final evening dining in a restored Dutch-era courtyard inside Galle Fort.", highlights: ["Galle Fort ramparts", "Boutique shopping"] },
      { day: 8, title: "Galle → Colombo Airport", route: "Galle → CMB Airport", driveTime: "2.5 hrs", overnight: "Departure", summary: "Direct Southern Expressway transfer to your international departure.", highlights: ["Seamless airport drop-off"] },
    ],
    faqs: [
      {
        question: "Do you arrange hotels or only the private chauffeur and vehicle?",
        answer:
          "We specialize in private chauffeur-driven transport and can either work with hotels you've already booked or recommend trusted boutique stays along the route.",
      },
    ],
    relatedSlugs: [
      "hill-country-escape",
      "southern-coast-galle-fort",
      "grand-sri-lanka-island-loop",
    ],
  },
];

export function getItineraryBySlug(slug: string): Itinerary | undefined {
  return ITINERARIES.find((item) => item.slug === slug);
}
