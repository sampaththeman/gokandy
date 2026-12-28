export const SITE_CONFIG = {
  name: "Go Kandy Taxi & Tours",
  shortName: "Go Kandy Taxi",
  url: "https://gokandytaxi.com",
  phoneDisplay: "+94 71 920 8165",
  phoneRaw: "94719208165",
  telHref: "tel:+94719208165",
  email: "info@gokandytaxi.com",
  address: "325A William Gopallawa Mawatha, Kandy 21000, Sri Lanka",
  geo: {
    latitude: 7.2914,
    longitude: 80.6354,
  },
  hours: "Open 24 Hours, 7 Days a Week",
  googleRating: {
    ratingValue: 4.8,
    reviewCount: 20,
    writeReviewUrl:
      "https://search.google.com/local/writereview?placeid=ChIJa97FKJpo4zoR3OltZqiz1og",
  },
  social: {
    facebook: "https://www.facebook.com/gokandytaxi",
    instagram: "https://www.instagram.com/gokandytaxi",
    twitter: "https://twitter.com/gokandytaxi",
    linkedin: "https://www.linkedin.com/company/gokandytaxi",
    tripadvisor:
      "https://www.tripadvisor.com/Attraction_Review-g304138-d19351057-Reviews-Go_Kandy_Taxi-Kandy_Kandy_District_Central_Province.html",
  },
} as const;

export const GENUINE_TESTIMONIALS = [
  {
    id: "tony",
    author: "Tony",
    source: "Verified Customer Review",
    quote:
      "Excellent driver. Mr. Thilanka Ray is a very competent driver and made our journey very enjoyable through his very gentle behaviour. Professional and punctual service!",
  },
  {
    id: "alina",
    author: "Alina",
    source: "Verified Customer Review",
    quote:
      "It was a wonderful experience especially when we used this service. The safety and hygiene levels were good and very prompt service. Highly recommend Go Kandy Taxi!",
  },
] as const;

export const VEHICLES = [
  {
    id: "sedan",
    name: "Private Sedan",
    examples: "Toyota Axio / Prius / Honda Grace or similar",
    passengers: "1–3 Passengers",
    luggage: "2 Large Suitcases + 2 Cabin Bags",
    idealFor: "Couples, solo travellers, and business airport transfers",
    features: [
      "Dual-zone air conditioning",
      "Complimentary bottled water",
      "English-speaking chauffeur",
      "Smooth highway & hill-country handling",
    ],
    image: "/images/destinations/kandy.jpg",
  },
  {
    id: "suv",
    name: "Executive SUV",
    examples: "Honda Vezel / Toyota CH-R / Mitsubishi Outlander or similar",
    passengers: "1–4 Passengers",
    luggage: "3–4 Suitcases",
    idealFor: "Hill country routes, wildlife park approaches, and extra legroom",
    features: [
      "Elevated ground clearance",
      "Spacious cabin for long drives",
      "Complimentary bottled water & tissues",
      "USB charging ports",
    ],
    image: "/images/destinations/nuwara-eliya.jpg",
  },
  {
    id: "van",
    name: "Family Van / MUV",
    examples: "Toyota KDH High-Roof / Nissan Caravan or similar",
    passengers: "4–8 Passengers",
    luggage: "6–8 Large Suitcases",
    idealFor: "Families, small groups, and multi-day Sri Lanka round tours",
    features: [
      "Reclining captain & bench seating",
      "Rear dual-zone climate control",
      "Generous luggage compartment",
      "Child seats available on request",
    ],
    image: "/images/destinations/hero-ella.jpg",
  },
  {
    id: "minicoach",
    name: "Touring Mini-Coach",
    examples: "Toyota Coaster / Rosa Mini-Bus or similar",
    passengers: "9–20 Passengers",
    luggage: "Dedicated Rear Luggage Bay",
    idealFor: "Extended family reunions, photography groups, and bespoke tours",
    features: [
      "Dedicated chauffeur + optional tour assistant",
      "Panoramic touring windows",
      "Full air conditioning",
      "Flexible multi-stop custom routing",
    ],
    image: "/images/destinations/sigiriya.jpg",
  },
] as const;

export const DESTINATIONS = [
  {
    slug: "kandy",
    name: "Kandy",
    region: "Cultural Capital",
    tagline: "Sacred Temple of the Tooth, Royal Botanical Gardens & misty lakefront.",
    travelFromCmb: "3 to 3.5 hours from Colombo Airport (CMB)",
    bestTime: "December to April & July to August (Esala Perahera)",
    image: "/images/destinations/kandy.jpg",
    highlights: [
      "Sri Dalada Maligawa (Temple of the Sacred Tooth Relic)",
      "Peradeniya Royal Botanical Gardens",
      "Kandy Lake & Upper Lake Drive viewpoint",
      "Kandyan Cultural Dance performance",
    ],
  },
  {
    slug: "sigiriya",
    name: "Sigiriya & Dambulla",
    region: "Cultural Triangle",
    tagline: "5th-century Lion Rock sky fortress, frescoes, and golden cave temples.",
    travelFromCmb: "3.5 to 4 hours from Colombo Airport / 2.5 hours from Kandy",
    bestTime: "January to September (dry cultural triangle season)",
    image: "/images/destinations/sigiriya.jpg",
    highlights: [
      "Sigiriya Lion Rock UNESCO Fortress",
      "Pidurangala Rock sunrise viewpoint",
      "Dambulla Royal Cave Temple",
      "Minneriya / Kaudulla Elephant Gathering",
    ],
  },
  {
    slug: "ella",
    name: "Ella",
    region: "Uva Highlands",
    tagline: "Nine Arch Bridge, emerald tea ridges, and Little Adam's Peak.",
    travelFromCmb: "5.5 to 6 hours from Colombo / 3.5 hours from Kandy by road",
    bestTime: "January to May (clear mountain mornings)",
    image: "/images/destinations/hero-ella.jpg",
    highlights: [
      "Nine Arch Bridge train crossing",
      "Little Adam's Peak & Ella Rock hikes",
      "Ravana Falls & Ravana Cave",
      "Scenic Kandy–Ella hill-country drive or train",
    ],
  },
  {
    slug: "nuwara-eliya",
    name: "Nuwara Eliya",
    region: "Tea Country",
    tagline: "Ceylon tea estates, misty waterfalls, and Horton Plains National Park.",
    travelFromCmb: "4.5 to 5 hours from Colombo / 2.5 hours from Kandy",
    bestTime: "February to May & August to September",
    image: "/images/destinations/nuwara-eliya.jpg",
    highlights: [
      "Ceylon Tea Estate & Factory tasting",
      "Horton Plains & World's End plateau",
      "Gregory Lake & Victoria Park",
      "Ramboda Falls & Seetha Amman Temple",
    ],
  },
  {
    slug: "galle",
    name: "Galle & South Coast",
    region: "Southern Province",
    tagline: "17th-century Dutch Fort ramparts, golden bays, and whale watching.",
    travelFromCmb: "2 to 2.5 hours via Southern Expressway from Colombo Airport",
    bestTime: "November to April (calm southwest seas)",
    image: "/images/destinations/galle-fort.jpg",
    highlights: [
      "Galle Dutch Fort UNESCO Ramparts & Lighthouse",
      "Unawatuna & Bentota golden beaches",
      "Mirissa seasonal blue whale watching",
      "Koggala stilt fishermen & turtle conservation",
    ],
  },
  {
    slug: "yala",
    name: "Yala & Udawalawe",
    region: "Wildlife Reserves",
    tagline: "Leopard territories, wild Asian elephant herds, and coastal lagoons.",
    travelFromCmb: "5 hours from Colombo / 2.5 hours from Ella",
    bestTime: "February to July (high wildlife visibility in dry season)",
    image: "/images/destinations/yala-safari.jpg",
    highlights: [
      "Yala National Park 4x4 jeep safari",
      "Udawalawe Elephant Transit Home & park",
      "Sloth bears, mugger crocodiles & migratory birds",
      "Seamless Ella-to-South-Coast safari stopover",
    ],
  },
  {
    slug: "anuradhapura",
    name: "Anuradhapura & Polonnaruwa",
    region: "Ancient Kingdoms",
    tagline: "Sacred Sri Maha Bodhi, towering brick stupas, and medieval stone carvings.",
    travelFromCmb: "4 to 4.5 hours from Colombo Airport",
    bestTime: "January to September",
    image: "/images/destinations/anuradhapura.jpg",
    highlights: [
      "Jaya Sri Maha Bodhi & Ruwanwelisaya Stupa",
      "Mihintale birthplace of Sri Lankan Buddhism",
      "Polonnaruwa Gal Vihara & Royal Palace",
      "Ancient irrigation reservoirs (Wewa)",
    ],
  },
  {
    slug: "trincomalee",
    name: "Trincomalee & East Coast",
    region: "Eastern Seaboard",
    tagline: "Powder-white Nilaveli sands, Pigeon Island coral reefs, and Koneswaram.",
    travelFromCmb: "5.5 hours from Colombo / 3.5 hours from Kandy",
    bestTime: "May to October (East Coast dry & calm season)",
    image: "/images/destinations/trincomalee.jpg",
    highlights: [
      "Nilaveli & Uppuveli pristine beaches",
      "Pigeon Island Marine National Park",
      "Thirukoneswaram Cliffside Temple",
      "Pasikudah shallow turquoise bay",
    ],
  },
] as const;

export const HOMEPAGE_FAQS = [
  {
    question: "How much is a private taxi from Colombo Airport (CMB) to Kandy?",
    answer:
      "A private airport transfer from Bandaranaike International Airport (CMB) to Kandy typically ranges between 10,000 LKR and 15,000 LKR depending on your chosen vehicle type (sedan, SUV, or family van) and arrival time. Message us on WhatsApp with your flight details for an exact, all-inclusive quote with no hidden charges.",
  },
  {
    question: "Are your drivers English-speaking and experienced with international travellers?",
    answer:
      "Yes. All Go Kandy Taxi chauffeurs are verified local Sri Lankan drivers who speak English, know the island's mountain roads and cultural sites intimately, and regularly host guests from the UK, US, Europe, India, Pakistan, and Malaysia.",
  },
  {
    question: "Can I customize an itinerary or add extra sightseeing stops along the way?",
    answer:
      "Absolutely. Every tour and transfer is 100% private. Whether you want to stop at a tea factory between Kandy and Nuwara Eliya, visit Pinnawala on the way from the airport, or pause for photos at viewpoints, your itinerary adapts to your pace.",
  },
  {
    question: "Do you provide 24/7 Colombo Airport pickups even for late-night flights?",
    answer:
      "Yes, we operate 24 hours a day, 7 days a week. Our chauffeur tracks your flight arrival at Bandaranaike International Airport (CMB) and meets you in the arrivals hall with a name board, even if your flight is delayed.",
  },
  {
    question: "How do I confirm my booking with Go Kandy Taxi?",
    answer:
      "Simply send your route, travel dates, and passenger count via our WhatsApp enquiry form or directly to +94 71 920 8165. We confirm availability, vehicle options, and transparent pricing promptly without requiring complicated prepayment portals.",
  },
  {
    question: "Should I take the Kandy to Ella scenic train or go by private car?",
    answer:
      "Many travellers enjoy the best of both worlds: your private chauffeur drops you at Kandy or Nanu Oya station with your luggage safely in the car, and meets you at Ella station! Or, if train tickets are sold out, we drive the stunning mountain route with stops at waterfalls and tea estates.",
  },
] as const;
