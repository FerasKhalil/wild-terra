export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface Adventure {
  slug: string;
  title: string;
  location: string;
  country: string;
  duration: string;
  durationDays: number;
  price: number;
  image: string;
  description: string;
  style: "Original" | "Premium" | "Comfort" | "Basic";
  physicalRating: number;
  rating: number;
  reviewCount: number;
  nextAvailable: string;
  tags: string[];
  groupSize: string;
  highlights: string[];
  included: string[];
  notIncluded: string[];
  itinerary: ItineraryDay[];
}

export const adventures: Adventure[] = [
  {
    slug: "jordan-discovery",
    title: "Program 1",
    location: "Amman - Wadi Rum - Aqaba - Petra",
    country: "Jordan",
    duration: "8 Days",
    durationDays: 8,
    price: 1895,
    image: "/images/hero/discover_jordan.webp",
    description:
      "Uncover the magic of Jordan on this 8-day adventure through ancient cities, vast deserts, and rose-red canyons. Walk the narrow Siq into Petra, float in the Dead Sea, camp under the stars in Wadi Rum, and explore the vibrant streets of Amman. This trip blends history, culture, and natural beauty for an unforgettable Middle Eastern journey.",
    style: "Original",
    physicalRating: 3,
    rating: 4.8,
    reviewCount: 214,
    nextAvailable: "15 Jan 2027",
    tags: ["Explorer", "Cultural"],
    groupSize: "Max 12",
    highlights: [
      "Walk through the Siq to Petra's iconic Treasury",
      "Camp under the stars in a Bedouin desert camp in Wadi Rum",
      "Float in the mineral-rich waters of the Dead Sea",
      "Explore the ancient Roman city of Jerash",
      "Taste authentic Jordanian cuisine with a local family",
      "Watch the sunset from Amman's Citadel",
    ],
    included: [
      "7 nights accommodation (hotels & desert camp)",
      "All ground transportation in an air-conditioned vehicle",
      "English-speaking local guide throughout",
      "Daily breakfast & 3 dinners",
      "Entrance fees to all listed sites",
      "Airport transfers",
    ],
    notIncluded: [
      "International flights",
      "Travel insurance",
      "Lunches & tips",
      "Personal expenses",
    ],
    itinerary: [
      { day: 1, title: "Jerash, Ajloun", description: "Explore the remarkably well-preserved Roman city of Jerash with its grand plazas, temples, and colonnaded streets, then visit Ajloun Castle for panoramic views and medieval history." },
      { day: 2, title: "Roman Theatre, the Citadel, walking tour of downtown", description: "Tour Amman's historic Citadel for ancient ruins and museum views, walk through the Roman Theatre in the city center, and explore traditional downtown markets and cafes." },
      { day: 3, title: "Madaba, Mount Nebo, the Baptism Site, Dead Sea (overnight stay)", description: "Visit Madaba's famous 6th-century mosaic map, stand on Mount Nebo for biblical panoramic views, explore the Baptism Site on the Jordan River, then unwind floating in the Dead Sea's mineral-rich waters." },
      { day: 4, title: "Visit to Petra (overnight stay)", description: "Walk through the dramatic Siq gorge into Petra, emerging at the iconic Treasury, then explore the Royal Tombs, Roman theater, and Monastery before an overnight stay in Wadi Musa." },
      { day: 5, title: "Wadi Rum (overnight stay)", description: "Journey into the vast Wadi Rum desert for a 4x4 jeep tour through sandstone canyons, natural bridges, and ancient inscriptions, ending with an overnight stay in a Bedouin camp under the stars." },
      { day: 6, title: "Aqaba (overnight stay)", description: "Travel to Jordan's Red Sea port of Aqaba for snorkeling among coral reefs and marine life, or relax on the shore before an overnight stay at a coastal resort." },
      { day: 7, title: "Free day in Aqaba (overnight stay)", description: "Enjoy a leisurely day in Aqaba — optional water activities, beach time, or exploring the city's restaurants and markets with an overnight stay." },
      { day: 8, title: "Dead Sea", description: "Spend the day at the Dead Sea — the Earth's lowest point — floating effortlessly in buoyant saltwater, enjoying mud baths and mineral treatments at a resort overlooking the water." },
      { day: 9, title: "Departure to the airport", description: "Transfer to Queen Alia International Airport in Amman for departure, concluding the Jordanian adventure." },
    ],
  },
  {
    slug: "explore-jordan",
    title: "Program 2",
    location: "Amman - Wadi Rum - Petra - Madaba",
    country: "Jordan",
    duration: "10 Days",
    durationDays: 10,
    price: 2250,
    image: "/images/hero/explore_jordan.webp",
    description:
      "Dive deeper into Jordan with this comprehensive 10-day journey. Beyond the highlights of Petra and Wadi Rum, explore the mosaic city of Madaba, hike through Dana Nature Reserve, and float in the mineral-rich Dead Sea. With local guides and authentic experiences, this trip brings Jordan's rich heritage to life.",
    style: "Original",
    physicalRating: 3,
    rating: 4.9,
    reviewCount: 178,
    nextAvailable: "12 Jan 2027",
    tags: ["Explorer", "Walking & trekking"],
    groupSize: "Max 12",
    highlights: [
      "Hike through the stunning Dana Biosphere Reserve",
      "Sleep under the stars in a luxury Wadi Rum desert camp",
      "Explore Petra's lesser-known back trails with a local guide",
      "Float in the Dead Sea and visit Biblical sites",
      "Experience a traditional Bedouin cooking class",
      "Visit the ancient mosaics of Madaba",
    ],
    included: [
      "9 nights accommodation (hotels, eco-lodge & desert camp)",
      "All ground transportation",
      "English-speaking local guide",
      "Daily breakfast, 4 lunches & 4 dinners",
      "All entrance fees",
      "Airport transfers",
    ],
    notIncluded: [
      "International flights",
      "Travel insurance",
      "Tips & personal expenses",
    ],
    itinerary: [
      { day: 1, title: "Tour of As-Salt; tour of Amman (Roman Theatre, Citadel)", description: "Explore the historic town of As-Salt with its traditional architecture, then continue to Amman for a tour of the Citadel hill with ancient ruins and museum, plus the Roman Theatre in the city center." },
      { day: 2, title: "Jerash, Ajloun, Umm Qais", description: "Discover the ancient Roman city of Jerash with its plazas and temples, visit Ajloun Castle for medieval history and views, then explore Umm Qais for its Greco-Roman ruins and overlooking the Sea of Galilee." },
      { day: 3, title: "Madaba, Mount Nebo, Shobak, Petra (overnight stay)", description: "View Madaba's 6th-century mosaic map, stand on Mount Nebo for biblical landviews, visit the crusader Shobak Castle, then journey to Petra for an overnight stay inside the ancient city." },
      { day: 4, title: "Visit to Petra (overnight stay)", description: "Enter Petra through the Siq gorge to see the Treasury, then explore the Royal Tombs, Roman theater, Monastery, and other facades with an overnight stay in Wadi Musa." },
      { day: 5, title: "Little Petra, Wadi Rum (overnight stay)", description: "Hike to Little Petra (Siq al-Barid) to see painted caves and rock formations, then continue to Wadi Rum for a desert jeep tour and overnight stay in a Bedouin camp." },
      { day: 6, title: "Aqaba (overnight stay)", description: "Travel to Aqaba on the Red Sea for snorkeling among coral reefs and tropical fish, or relax on the beach before an overnight stay at a resort." },
      { day: 7, title: "Free day in Aqaba (overnight stay)", description: "Spend a relaxed day in Aqaba — optional activities include kayaking, glass-bottom boat tours, exploring the marine park, or enjoying the resort amenities with an overnight stay." },
      { day: 8, title: "Dead Sea", description: "Arrive at the Dead Sea for floating in its hyper-saline waters, applying mineral-rich mud, and enjoying resort spa facilities with an overnight stay." },
      { day: 9, title: "Free day at the Dead Sea (overnight stay)", description: "Enjoy a second day at the Dead Sea — optional walks along the shoreline, more spa treatments, or simply relaxing buoyant waters with an overnight stay at the resort." },
      { day: 10, title: "Departure to the airport", description: "Transfer to Queen Alia International Airport in Amman for the flight home, concluding the Jordan exploration." },
    ],
  },
  {
    slug: "premium-jordan",
    title: "Program 3",
    location: "Amman - Wadi Rum - Petra - Dead Sea",
    country: "Jordan",
    duration: "9 Days",
    durationDays: 9,
    price: 3495,
    image: "/images/hero/premium_jordan.webp",
    description:
      "Experience Jordan in comfort with premium accommodation, private transfers, and exclusive access. Stay in a luxury desert camp in Wadi Rum, enjoy a private guided tour of Petra by candlelight, and unwind at a 5-star Dead Sea resort. This is Jordan elevated to its finest.",
    style: "Premium",
    physicalRating: 2,
    rating: 4.9,
    reviewCount: 92,
    nextAvailable: "10 Jan 2027",
    tags: ["Explorer", "Premium"],
    groupSize: "Max 8",
    highlights: [
      "Stay in a luxury bubble tent in Wadi Rum",
      "Private after-hours guided tour of Petra",
      "5-star Dead Sea resort with private beach",
      "Private chef dinner in a Bedouin setting",
      "Helicopter or hot air balloon option over Wadi Rum",
      "Personal travel concierge throughout the trip",
    ],
    included: [
      "8 nights in 5-star and luxury boutique hotels",
      "Private air-conditioned vehicle with driver",
      "Private English-speaking guide",
      "All meals (breakfast, lunch & dinner)",
      "All entrance fees and exclusive experiences",
      "Airport VIP transfers",
      "Complimentary welcome hamper",
    ],
    notIncluded: [
      "International flights",
      "Travel insurance",
      "Optional balloon/helicopter excursion",
      "Tips",
    ],
    itinerary: [
      { day: 1, title: "Jerash, Ajloun, and a tour of Amman (Roman Theatre, Citadel)", description: "Explore the remarkably well-preserved Roman city of Jerash with its grand plazas, temples, and colonnaded streets, then visit Ajloun Castle for panoramic views and medieval history, followed by a tour of Amman's Roman Theatre and Citadel." },
      { day: 2, title: "Madaba, Mount Nebo, Karak, and Petra (overnight stay)", description: "Visit Madaba's 6th-century mosaic map, stand on Mount Nebo for biblical panoramic views, explore the crusader Kerak Castle, then journey to Petra for an overnight stay inside the ancient city." },
      { day: 3, title: "Visit to Petra (overnight stay)", description: "Walk through the dramatic Siq gorge into Petra, emerging at the iconic Treasury, then explore the Royal Tombs, Roman theater, Monastery, and other ancient facades with an overnight stay in Wadi Musa." },
      { day: 4, title: "Little Petra and Wadi Rum (overnight stay)", description: "Hike to Little Petra (Siq al-Barid) to see painted caves and rock formations, then continue to Wadi Rum for a 4x4 jeep tour through sandstone canyons and natural bridges, ending with an overnight stay in a Bedouin camp under the stars." },
      { day: 5, title: "Aqaba (overnight stay)", description: "Travel to Jordan's Red Sea port of Aqaba for snorkeling among coral reefs and marine life, or relax on the shore before an overnight stay at a coastal resort." },
      { day: 6, title: "Free day in Aqaba (overnight stay)", description: "Enjoy a leisurely day in Aqaba — optional water activities, beach time, or exploring the city's restaurants and markets with an overnight stay at a resort." },
      { day: 7, title: "Dead Sea", description: "Spend the day at the Dead Sea — the Earth's lowest point — floating effortlessly in buoyant saltwater, enjoying mud baths and mineral treatments at a 5-star resort overlooking the water." },
      { day: 8, title: "Free day at the Dead Sea (overnight stay)", description: "Enjoy a second day at the Dead Sea — optional walks along the shoreline, more spa treatments, or simply relaxing in the buoyant waters with an overnight stay at the resort." },
      { day: 9, title: "Departure to the airport", description: "Private transfer to Queen Alia International Airport in Amman for departure, concluding the premium Jordanian adventure." },
    ],
  },
];

export const allStyles = ["Original", "Premium", "Comfort", "Basic"] as const;
export const allPhysicalRatings = [1, 2, 3, 4, 5] as const;
export const allCountries = [...new Set(adventures.map((a) => a.country))] as const;