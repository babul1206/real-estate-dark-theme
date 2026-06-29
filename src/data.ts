import { Property, Lead, InteractionLog, ScheduledVisit } from './types';

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'villa-leclat',
    title: "Villa L'Éclat",
    price: "$12,400,000",
    priceNum: 12400000,
    currency: "USD",
    location: "Côte d'Azur, FR",
    city: "Côte d'Azur",
    country: "France",
    category: "Villas",
    beds: 5,
    baths: 6,
    size: "8.5k sqft",
    status: "Ready",
    description: "A breathtaking glass villa perched on a cliff edge overlooking the Mediterranean Sea at dusk. The architecture features clean horizontal lines and expansive floor-to-ceiling windows glowing with warm champagne interior lighting. The surrounding landscape is rugged yet manicured, bathed in deep indigo evening light. Includes a premium smart home automation hub, infinity pool with salt-filtration, private access beach road, and a fully equipped staff annex.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuADtUO7g2Drvro3pbSbAOs814jNwcxx8uo7dljIR__tzI0frSLw9Dx4GKipkErNi488eXOxeiatXmeirWbs6DPdJcQUg_tctWnUHz14r70KSUyQZTM8D7xVac9Dp7Tdgf1T4IIHhxGT98MR9j-ctNFJ9ur-kBdn0UeRZzlgjYw4ovKtxhQcZc1XWiC4mBXmlPsNogy2Vym-rSlAyoTTGtmzpYLfofO5aI2-AJRZrWhmIOW-fGgGVi3f31z-D7d4yqXRum0MuUZx9lGB",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuADtUO7g2Drvro3pbSbAOs814jNwcxx8uo7dljIR__tzI0frSLw9Dx4GKipkErNi488eXOxeiatXmeirWbs6DPdJcQUg_tctWnUHz14r70KSUyQZTM8D7xVac9Dp7Tdgf1T4IIHhxGT98MR9j-ctNFJ9ur-kBdn0UeRZzlgjYw4ovKtxhQcZc1XWiC4mBXmlPsNogy2Vym-rSlAyoTTGtmzpYLfofO5aI2-AJRZrWhmIOW-fGgGVi3f31z-D7d4yqXRum0MuUZx9lGB",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDIFqWgHgktIgwtjtzhLEN46_8Y59lWAlnMZA9D3vJuvKh2FsSWTiqqqURbwM7VKxovmWHv66JCFNuwZ8j6nvRuaun92rFoa3lmlGYUNawdyWzv83yO-b6vqdKjtseOBM10JEvpFqGAjPdD8DgkwfN-wBkI7u17XxMmRKsASFjp-7yVADuSRQOSZRhg5Z-OwISqXjIkzVlLfndLBpG6Bws_5ex8qZqSTomLHo7Sx4npQrULg3qQjvNCWAHAIzf3X7wOyzb7YC0QwJwF",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB9DtnbKbf78RtnTmKcr9x9-Zu60b22k2fhIZ2L4gYlyUp-0gNFbjFToACVgIeG1wiBj1W8Gr-lUT_DxSJgRadrXr4CYZjngmWdLCqZeWxW8WxgOrXha_fSDqFzZSseH6J7BAV8JUjiGqs4DIXKWOnVGoXrTfq5BYYnAFBFEJfZxlhmXPTS4f-QDU-m-5aPN7pBE4k6TeyQSaqFflugk4eo6IuLWXo6tCvpkJY66hqN5j7uJunJaM8lqNHic1lsd_J2BnXFazPr-Sel"
    ],
    amenities: ["Infinity Pool", "Private Beach", "Wine Cellar", "Smart Automation", "Chef's Kitchen", "Helipad Access"],
    connectivity: [
      { name: "Beach Access", distance: "0.1 km", icon: "pool" },
      { name: "Nice Airport (NCE)", distance: "24 km", icon: "flight" },
      { name: "Monaco Heliport", distance: "18 km", icon: "local_taxi" }
    ],
    unitsLeft: 1
  },
  {
    id: 'zenith-spire',
    title: "Zenith Spire",
    price: "$8,250,000",
    priceNum: 8250000,
    currency: "USD",
    location: "Shibuya, JP",
    city: "Tokyo",
    country: "Japan",
    category: "Penthouses",
    beds: 3,
    baths: 4,
    size: "6.1k sqft",
    status: "Ready",
    description: "An ultra-modern, brutalist-inspired penthouse interior in Tokyo, featuring high ceilings and panoramic views of the city skyline at night. The design uses dark marble surfaces, rich ebony wood, and brushed gold accents. The space is illuminated by architectural pin lights and the ambient glow of the urban neon lights through the glass walls.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBA7jLzRQCHFKY2o1YFOjeoEssRkT9aZIx0FZpfy0JYxjbDsCvl41opLsuXm-gLDuFtBOAw9dwGc2T_e9G4tJJtjn7C5fh6FD3cTHvDm-aTQ4uL7F-2Kv6vFstfKZUnQVPOlNIg9D3vJPSNy7k1_2NLXLjg3lkkhy4PXf1Tiro62mJgfuHKNjgfiMM4G63PzY3a9QFXFYmpBYSbDfDkKFDgA7sq8A40fOZjPOJ7jjAzaQDj9ynFoNT7FF-m1NvOBcehqCgi-OyliogT",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBA7jLzRQCHFKY2o1YFOjeoEssRkT9aZIx0FZpfy0JYxjbDsCvl41opLsuXm-gLDuFtBOAw9dwGc2T_e9G4tJJtjn7C5fh6FD3cTHvDm-aTQ4uL7F-2Kv6vFstfKZUnQVPOlNIg9D3vJPSNy7k1_2NLXLjg3lkkhy4PXf1Tiro62mJgfuHKNjgfiMM4G63PzY3a9QFXFYmpBYSbDfDkKFDgA7sq8A40fOZjPOJ7jjAzaQDj9ynFoNT7FF-m1NvOBcehqCgi-OyliogT",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDIFqWgHgktIgwtjtzhLEN46_8Y59lWAlnMZA9D3vJuvKh2FsSWTiqqqURbwM7VKxovmWHv66JCFNuwZ8j6nvRuaun92rFoa3lmlGYUNawdyWzv83yO-b6vqdKjtseOBM10JEvpFqGAjPdD8DgkwfN-wBkI7u17XxMmRKsASFjp-7yVADuSRQOSZRhg5Z-OwISqXjIkzVlLfndLBpG6Bws_5ex8qZqSTomLHo7Sx4npQrULg3qQjvNCWAHAIzf3X7wOyzb7YC0QwJwF"
    ],
    amenities: ["Private Lift", "Zen Garden", "Onsen-style Tub", "Whiskey Vault", "24/7 Security Concierge"],
    connectivity: [
      { name: "Shibuya Crossing", distance: "0.5 km", icon: "train" },
      { name: "Haneda Airport (HND)", distance: "16 km", icon: "flight" }
    ],
    unitsLeft: 2
  },
  {
    id: 'obsidian-estate',
    title: "The Obsidian Estate",
    price: "$15,200,000",
    priceNum: 15200000,
    currency: "USD",
    location: "Beverly Hills, CA",
    city: "Beverly Hills",
    country: "United States",
    category: "Villas",
    beds: 6,
    baths: 7,
    size: "10.4k sqft",
    status: "Ready",
    matchPercent: 98,
    description: "A detailed macro shot of a sleek modern home facade with limestone walls and bronze window frames. The lighting is soft morning sun, creating elegant shadows. Featuring automated retractable panels, solar power harvesting glass, a private screening room, subterranean 8-car garage, and sweeping hillside views.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDT__4OJJYKUnVE-2HNAUcQpUNBEBztP1ArDlQ4SzjZhrXXPfThUPIVehZEGUzAqwtR_C5DCP8iW6XOXENPxm8-00AqB7WMDOrwVlLmF1KMOatR9_1DSxfKAiwpRZ4yxyvdDpFxLbUhVroSs7scoqd-Ziztj-q8RHEvC3M3HOd92ByEhe8TcsYyDnZ9C8WnytdtxQfAQMsf9M0JmeBjxgOF5CRSZzB5IxMJ6EobBzqzrgHyuL8sHcQjHF8seuaiEp7-VUAJ_hxU0fJJ",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDT__4OJJYKUnVE-2HNAUcQpUNBEBztP1ArDlQ4SzjZhrXXPfThUPIVehZEGUzAqwtR_C5DCP8iW6XOXENPxm8-00AqB7WMDOrwVlLmF1KMOatR9_1DSxfKAiwpRZ4yxyvdDpFxLbUhVroSs7scoqd-Ziztj-q8RHEvC3M3HOd92ByEhe8TcsYyDnZ9C8WnytdtxQfAQMsf9M0JmeBjxgOF5CRSZzB5IxMJ6EobBzqzrgHyuL8sHcQjHF8seuaiEp7-VUAJ_hxU0fJJ"
    ],
    amenities: ["Home Cinema", "Subterranean Garage", "Limestone Finishes", "Solar Glass", "Retractable Walls"],
    connectivity: [
      { name: "Rodeo Drive", distance: "2.1 km", icon: "store" },
      { name: "LAX Airport", distance: "19 km", icon: "flight" }
    ],
    unitsLeft: 1
  },
  {
    id: 'azure-bay-view',
    title: "Azure Bay View",
    price: "$6,800,000",
    priceNum: 6800000,
    currency: "USD",
    location: "Dubai, UAE",
    city: "Dubai",
    country: "UAE",
    category: "Coastal",
    beds: 4,
    baths: 5,
    size: "5.5k sqft",
    status: "Ready",
    matchPercent: 94,
    description: "A serene indoor-outdoor swimming pool area with infinity edges and polished concrete floors. Champagne gold accents are seen on the poolside lounge chairs, providing panoramic Palm Jumeirah vistas and cutting edge salt-air climate control.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCyBvF4q5WXirnEPTjLtMNcyaftv5EnqL5u4tTPqNewaoVt518znhntyV_MPuVKXtQAfrk4klQzyl5AreuoJN6jftlYr0k-D9-9DU8HcKsVZnOV21Tdn-Lf-PN0hbQ8-WBKlgemgXYyMkBGktgcbwGiXILjpNi3En6Fx_XM8PifGkiL92vAT8ecKKkee9VferATZROewqZ9KVvtsxAt_vybbXuvp5PxM7GRhvp-jPZmlvH2Pk9GNQnjFSiXKGIzNzP2D_TGpRObTys-",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCyBvF4q5WXirnEPTjLtMNcyaftv5EnqL5u4tTPqNewaoVt518znhntyV_MPuVKXtQAfrk4klQzyl5AreuoJN6jftlYr0k-D9-9DU8HcKsVZnOV21Tdn-Lf-PN0hbQ8-WBKlgemgXYyMkBGktgcbwGiXILjpNi3En6Fx_XM8PifGkiL92vAT8ecKKkee9VferATZROewqZ9KVvtsxAt_vybbXuvp5PxM7GRhvp-jPZmlvH2Pk9GNQnjFSiXKGIzNzP2D_TGpRObTys-"
    ],
    amenities: ["Infinity Pool", "Polished Concrete Floors", "Champagne Gold Accents", "Private Mooring", "Smart Thermostat"],
    connectivity: [
      { name: "Palm Marina", distance: "0.2 km", icon: "pool" },
      { name: "Dubai Mall", distance: "15 km", icon: "store" }
    ],
    unitsLeft: 3
  },
  {
    id: 'obsidian-heights',
    title: "The Obsidian Heights",
    price: "$12,500,000",
    priceNum: 12500000,
    currency: "USD",
    location: "Dubai Marina, UAE",
    city: "Dubai Marina",
    country: "UAE",
    category: "Penthouses",
    beds: 5,
    baths: 6,
    size: "9.2k sqft",
    status: "Ready",
    description: "A hyper-realistic architectural visualization of a luxury glass penthouse at sunset. The lighting is warm and golden, reflecting off sleek black steel frames and expansive glass walls. The scene evokes a mood of exclusive high-end real estate, with champagne gold accents in the interior decor visible through the glass.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAg5Qs1tE3J_roTiv7RvPYDWFlwmUrEGPfrI0pW9nbrdQEr6VIFGU_MgeIG1aiOTEZegPS3e_tI0FzaH79Q4vrP_bBLjvBqhIidj9_iW-QbQsItroKseJveDwr1mQPzmehAW5W0HB48EiBMeDoRISBsc6nJAe7-3YqakDZCBF3JmJPnfsfs4CtdOKPKG6-BFzImVp6YZHgipsDMetBLLanaKnyiYX8ePpwbmn2-vYion5tNHVTIvJxeIdaYy9OUDjphQf4oTZ1F4lC3",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAg5Qs1tE3J_roTiv7RvPYDWFlwmUrEGPfrI0pW9nbrdQEr6VIFGU_MgeIG1aiOTEZegPS3e_tI0FzaH79Q4vrP_bBLjvBqhIidj9_iW-QbQsItroKseJveDwr1mQPzmehAW5W0HB48EiBMeDoRISBsc6nJAe7-3YqakDZCBF3JmJPnfsfs4CtdOKPKG6-BFzImVp6YZHgipsDMetBLLanaKnyiYX8ePpwbmn2-vYion5tNHVTIvJxeIdaYy9OUDjphQf4oTZ1F4lC3"
    ],
    amenities: ["Black Steel Frames", "Rooftop Deck", "Private Spa", "Panoramic Marina Views", "Glass Elevator"],
    connectivity: [
      { name: "Dubai Marina Walk", distance: "0.1 km", icon: "location_on" },
      { name: "Yacht Club", distance: "0.4 km", icon: "pool" }
    ],
    unitsLeft: 2
  },
  {
    id: 'ethereal-gardens',
    title: "Ethereal Gardens",
    price: "$8,200,000",
    priceNum: 8200000,
    currency: "USD",
    location: "New York Central, NY",
    city: "New York",
    country: "United States",
    category: "Commercial",
    beds: 4,
    baths: 4,
    size: "6.8k sqft",
    status: "Under Construction",
    description: "A futuristic luxury skyscraper in the heart of a metropolitan city at twilight. The cranes are lit with soft white lights, and the building's skeleton shows premium glass and steel textures. The atmosphere is sophisticated and visionary, with a deep indigo sky transitioning to orange on the horizon.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVKQ2YFuRDZcYQozfDssp9drI6eK50uHCXis69sdPiCCUYWKtKsIGId5GaX49BVsMwd5Wxxb0-jk4YjqZJ01FESikh-PL42tA-sn4L_3jAyTmx0qhmNeug2x6bVZEhtskGW_kpgG0ELm_JKdpHm1_EZUiFH8K_GQlo0go1yHyNh8a83BCbcm95InJisgN56Ft9X6XntP-vtcsWotnWIBl5WrjLA-m463TB3nbMdgFvknyNNFaR-_xBsVzgajzqDJHA0wt6UiDSbzJZ",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAVKQ2YFuRDZcYQozfDssp9drI6eK50uHCXis69sdPiCCUYWKtKsIGId5GaX49BVsMwd5Wxxb0-jk4YjqZJ01FESikh-PL42tA-sn4L_3jAyTmx0qhmNeug2x6bVZEhtskGW_kpgG0ELm_JKdpHm1_EZUiFH8K_GQlo0go1yHyNh8a83BCbcm95InJisgN56Ft9X6XntP-vtcsWotnWIBl5WrjLA-m463TB3nbMdgFvknyNNFaR-_xBsVzgajzqDJHA0wt6UiDSbzJZ"
    ],
    amenities: ["Central HVAC", "Lobby Atrium", "Solar Facade", "Underground Parking", "Smart Meeting Rooms"],
    connectivity: [
      { name: "Central Park", distance: "0.3 km", icon: "nature_people" },
      { name: "Grand Central Station", distance: "1.2 km", icon: "train" }
    ],
    soldPercent: 65
  },
  {
    id: 'obsidian-horizon',
    title: "The Obsidian Horizon Villa",
    price: "$12,450,000",
    priceNum: 12450000,
    currency: "USD",
    location: "Emerald Hills, Dubai Hills Estate",
    city: "Dubai Hills Estate",
    country: "UAE",
    category: "Villas",
    beds: 5,
    baths: 6,
    size: "8.2k sqft",
    status: "Verified Luxury",
    description: "Experience the pinnacle of architectural excellence at The Obsidian Horizon. This bespoke villa is a masterclass in modernism, featuring a seamless blend of natural stone, high-performance glass, and integrated AI-driven smart systems. Designed for the discerning investor, every square foot exudes a sense of weightless luxury and quiet authority. From the private gallery entrance to the rooftop observatory, this residence is more than a home—it's a statement of visionary living.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxhUfnFC9baxcypdweM-4tg0IYjXkH0EAstlYoqjVRfe1d0oM5Iu9Zf-eh4CPVOte8DfbUAMWjRA-jON4JYe606B6XEKkSVyFVfVOR3cfpBzd1D5JOF019dz9wex5VULbZbmSLcPD-l9VOFzuqapzGrVUEI39VbKvBkMrPCfcDiMBstXd7R_D9P--lzZQhI0Eu9CINHFByfnRWSqPlW-aQeb0SEuNKmZ9hQ0KzOH0W7Nfhtz3RgJDdwWzGZQWqGqNYwZuBPXB6kFDR",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAxhUfnFC9baxcypdweM-4tg0IYjXkH0EAstlYoqjVRfe1d0oM5Iu9Zf-eh4CPVOte8DfbUAMWjRA-jON4JYe606B6XEKkSVyFVfVOR3cfpBzd1D5JOF019dz9wex5VULbZbmSLcPD-l9VOFzuqapzGrVUEI39VbKvBkMrPCfcDiMBstXd7R_D9P--lzZQhI0Eu9CINHFByfnRWSqPlW-aQeb0SEuNKmZ9hQ0KzOH0W7Nfhtz3RgJDdwWzGZQWqGqNYwZuBPXB6kFDR",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDIFqWgHgktIgwtjtzhLEN46_8Y59lWAlnMZA9D3vJuvKh2FsSWTiqqqURbwM7VKxovmWHv66JCFNuwZ8j6nvRuaun92rFoa3lmlGYUNawdyWzv83yO-b6vqdKjtseOBM10JEvpFqGAjPdD8DgkwfN-wBkI7u17XxMmRKsASFjp-7yVADuSRQOSZRhg5Z-OwISqXjIkzVlLfndLBpG6Bws_5ex8qZqSTomLHo7Sx4npQrULg3qQjvNCWAHAIzf3X7wOyzb7YC0QwJwF",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB9DtnbKbf78RtnTmKcr9x9-Zu60b22k2fhIZ2L4gYlyUp-0gNFbjFToACVgIeG1wiBj1W8Gr-lUT_DxSJgRadrXr4CYZjngmWdLCqZeWxW8WxgOrXha_fSDqFzZSseH6J7BAV8JUjiGqs4DIXKWOnVGoXrTfq5BYYnAFBFEJfZxlhmXPTS4f-QDU-m-5aPN7pBE4k6TeyQSaqFflugk4eo6IuLWXo6tCvpkJY66hqN5j7uJunJaM8lqNHic1lsd_J2BnXFazPr-Sel"
    ],
    amenities: ["Infinity Pool", "Private Gym", "AI Concierge", "Home Cinema", "Smart Lighting", "Spa Suite"],
    connectivity: [
      { name: "Wellington Academy", distance: "1.2 km", icon: "school" },
      { name: "Metro Station Central", distance: "0.8 km", icon: "train" },
      { name: "International Airport", distance: "15.4 km", icon: "flight" }
    ],
    unitsLeft: 2
  },
  {
    id: 'azure-bay-penthouse',
    title: "Azure Bay Penthouse",
    price: "$18,400,000",
    priceNum: 18400000,
    currency: "USD",
    location: "Miami Beach, FL",
    city: "Miami Beach",
    country: "United States",
    category: "Coastal",
    beds: 5,
    baths: 6,
    size: "7.8k sqft",
    status: "Ready",
    matchPercent: 98,
    description: "An incredible waterfront penthouse located in prime Miami Beach. Featuring sprawling open floor plans optimized for breathtaking sunrise views and morning light. Floor-to-ceiling high impact storm glass panels open completely to offer unmatched Atlantic panoramas. Private dock and yacht moorage included.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHBL6DmcjXJ8S0nx_Bc2JaJIkrv1F6OiHctEYxybG-LpUCb2jWSYLUvPXSh0EjeBl1IY7JNmpqM7Gr8ckh6iWsxV1hYhIXYvJi31P4RSQET_m14Y2Pf3x3T-CfYX6-T7f2o40BmieWtG4L4Fedi7PMZ9wMec-DNkI80MMwUqhiaENmpwTfWqDv8O2BU5rnussQOQd1Sc3M6c-pAhUY1aHdSLqIAvsj8O83Y7ZxCjHbtXx0ygJQswG4pfHNqiXFMAP0DKNN5ua4wDmp",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCHBL6DmcjXJ8S0nx_Bc2JaJIkrv1F6OiHctEYxybG-LpUCb2jWSYLUvPXSh0EjeBl1IY7JNmpqM7Gr8ckh6iWsxV1hYhIXYvJi31P4RSQET_m14Y2Pf3x3T-CfYX6-T7f2o40BmieWtG4L4Fedi7PMZ9wMec-DNkI80MMwUqhiaENmpwTfWqDv8O2BU5rnussQOQd1Sc3M6c-pAhUY1aHdSLqIAvsj8O83Y7ZxCjHbtXx0ygJQswG4pfHNqiXFMAP0DKNN5ua4wDmp"
    ],
    amenities: ["Oceanfront Balcony", "Storm-Proof Glass", "Private Yacht Berth", "Chef's Pantry", "Home Automation"],
    connectivity: [
      { name: "Miami Beach Marina", distance: "0.5 km", icon: "pool" },
      { name: "Ocean Drive", distance: "1.0 km", icon: "location_on" }
    ],
    unitsLeft: 1
  },
  {
    id: 'villa-mariposa',
    title: "Villa Mariposa",
    price: "€14,500,000",
    priceNum: 14500000,
    currency: "EUR",
    location: "Marbella, Spain",
    city: "Marbella",
    country: "Spain",
    category: "Villas",
    beds: 6,
    baths: 8,
    size: "850m²",
    status: "Ready",
    description: "A luxurious modern villa at dusk, with glowing architectural lighting reflecting in an infinity pool. The structure features floor-to-ceiling glass walls, sleek concrete lines, and warm wood accents. The sky is a deep twilight blue, creating a serene and exclusive atmosphere. Located in Marbella's most exclusive gated sector.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHBL6DmcjXJ8S0nx_Bc2JaJIkrv1F6OiHctEYxybG-LpUCb2jWSYLUvPXSh0EjeBl1IY7JNmpqM7Gr8ckh6iWsxV1hYhIXYvJi31P4RSQET_m14Y2Pf3x3T-CfYX6-T7f2o40BmieWtG4L4Fedi7PMZ9wMec-DNkI80MMwUqhiaENmpwTfWqDv8O2BU5rnussQOQd1Sc3M6c-pAhUY1aHdSLqIAvsj8O83Y7ZxCjHbtXx0ygJQswG4pfHNqiXFMAP0DKNN5ua4wDmp",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCHBL6DmcjXJ8S0nx_Bc2JaJIkrv1F6OiHctEYxybG-LpUCb2jWSYLUvPXSh0EjeBl1IY7JNmpqM7Gr8ckh6iWsxV1hYhIXYvJi31P4RSQET_m14Y2Pf3x3T-CfYX6-T7f2o40BmieWtG4L4Fedi7PMZ9wMec-DNkI80MMwUqhiaENmpwTfWqDv8O2BU5rnussQOQd1Sc3M6c-pAhUY1aHdSLqIAvsj8O83Y7ZxCjHbtXx0ygJQswG4pfHNqiXFMAP0DKNN5ua4wDmp"
    ],
    amenities: ["Spa Complex", "Wine Cellar", "Infinity Pool", "Gated Security", "Retractable Glass Roof"],
    connectivity: [
      { name: "Puerto Banús", distance: "4.5 km", icon: "store" },
      { name: "Marbella Club Hotel", distance: "3.2 km", icon: "hotel" }
    ],
    unitsLeft: 1
  },
  {
    id: 'heights-estate',
    title: "The Heights Estate",
    price: "$22,000,000",
    priceNum: 22000000,
    currency: "USD",
    location: "Beverly Hills, CA",
    city: "Beverly Hills",
    country: "United States",
    category: "Villas",
    beds: 8,
    baths: 10,
    size: "1,200m²",
    status: "Ready",
    description: "A stunning white minimalist mansion overlooking the hills and city basin. The architecture features clean lines, expansive terraces, and large windows that frame spectacular sunset views. The bright sunlight creates high contrast and deep shadows, giving the scene a vibrant, prestigious look.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdy40aLdUlp5iuIxstCvZB06C3b2amiDgN4DqW5nmETdqdb2a7wyYVYZXc-KlIHX8zAiyyhNlrAwYua9jBuTW8wa_OmAPK4cOv2rCDwcFCBaZZ1R7qo83td5Ildeo99cF0VWgOzqCRnNc4_JZWk9sAV7ajxrEsS7TyrTUi9v88mr8LPMaOl1cydLXMkiTIKjOYSB3U2NbcNx5Z0-JiwWicjWBzFBDVOrPuYJGuL6wJhOMwScryZ1RioqRjLSwTGXD1BZUBciMdvtXr",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCdy40aLdUlp5iuIxstCvZB06C3b2amiDgN4DqW5nmETdqdb2a7wyYVYZXc-KlIHX8zAiyyhNlrAwYua9jBuTW8wa_OmAPK4cOv2rCDwcFCBaZZ1R7qo83td5Ildeo99cF0VWgOzqCRnNc4_JZWk9sAV7ajxrEsS7TyrTUi9v88mr8LPMaOl1cydLXMkiTIKjOYSB3U2NbcNx5Z0-JiwWicjWBzFBDVOrPuYJGuL6wJhOMwScryZ1RioqRjLSwTGXD1BZUBciMdvtXr"
    ],
    amenities: ["Private Tennis Court", "10-Car Subterranean Auto Gallery", "Commercial Kitchen", "Guest House", "Rooftop Helipad"],
    connectivity: [
      { name: "Sunset Boulevard", distance: "1.0 km", icon: "location_on" },
      { name: "LAX Airport", distance: "21 km", icon: "flight" }
    ],
    unitsLeft: 1
  }
];

export const INITIAL_LEADS: Lead[] = [
  { id: 'lead-1', name: "Johnathan Doe", initials: "JD", matchPercent: 95, preferredType: "Ultra-Luxury Condo", status: "Active Search" },
  { id: 'lead-2', name: "Sarah Vanderbilt", initials: "SV", matchPercent: 88, preferredType: "Penthouse Search", status: "Arranging Visit" },
  { id: 'lead-3', name: "Alexei Volkov", initials: "AV", matchPercent: 92, preferredType: "Coastal Estate", status: "Awaiting Feedback" }
];

export const INITIAL_INTERACTIONS: InteractionLog[] = [
  {
    id: 'int-1',
    sender: "AI Assistant",
    message: "Handled inquiry for The Obsidian Heights. Prospect requested floor plan for Unit 402. Email sent automatically.",
    time: "2m ago",
    isAI: true
  },
  {
    id: 'int-2',
    sender: "Agent Mark",
    message: "Scheduled a private viewing for Johnathan Doe on Saturday. AI follow-up confirmed availability.",
    time: "1h ago",
    isAI: false
  },
  {
    id: 'int-3',
    sender: "AI Assistant",
    message: "Analyzed Alexander's portfolio. Matched 98% compatibility with Azure Bay Penthouse. Recommendation pushed to client dashboard.",
    time: "3h ago",
    isAI: true
  }
];

export const INITIAL_VISITS: ScheduledVisit[] = [
  {
    id: 'visit-1',
    propertyName: "Azure Bay Penthouse",
    time: "10:30 AM",
    date: "Tomorrow, Oct 14",
    type: "Private Tour",
    agentName: "Elena Rossi",
    agentImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGHsAjdP2qevS0ngmXChRh_Z_lg9xo0QGP_u-VYSR9u1faFm5I_PzXJtP-p4UedUVa0RTUun_npn6-PxKaY7M-44h1KMVC6n_ASQUBOpYGRlRH9ea0oLadzWPd-uzBdRvBE1BYmNOBPOfnN1N7jT2_5TdsTycabt-7gYGX2IdpFmj6S_lQqj_8sjEtZj6qO7fXjGxTceJ4qRQlTgqV7ExBhWB3U0wtxVPF0IiHDGLuCoIsRdnwvUCB9fxoj48xi0UaEjDhtz6EzDb4"
  },
  {
    id: 'visit-2',
    propertyName: "Zenith Loft",
    time: "2:00 PM",
    date: "Oct 18",
    type: "Follow-up",
    agentName: "Marcus Thorne",
    agentImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCf1DIzOe2alPuXbyoeS0ir70xiBhAhxqsTsjuLZSfzVMmDnI0uezMnkHdxwrp3Wbx7HBhCqpV8CfVvY0PUOJdl-8GF3Q7IJAQDckSKWTMAaBnWIws6kiNfFDTGkmyvxV393sa3jfcAGNih8g7igD_ae0wpUjpa4X5_H5AvXWMgUZhdHsFvjcXqvgNFPB8pt-nICRcINFd-dMGHl5_tQGTUKLo531GxKf11a50YA1krd9m_AVaCv-_5pCF3KbHTD4klGTIwQGoogCTC"
  },
  {
    id: 'visit-3',
    propertyName: "The Glass House",
    time: "11:00 AM",
    date: "Oct 22",
    type: "Initial Viewing",
    agentName: "Elena Rossi",
    agentImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGHsAjdP2qevS0ngmXChRh_Z_lg9xo0QGP_u-VYSR9u1faFm5I_PzXJtP-p4UedUVa0RTUun_npn6-PxKaY7M-44h1KMVC6n_ASQUBOpYGRlRH9ea0oLadzWPd-uzBdRvBE1BYmNOBPOfnN1N7jT2_5TdsTycabt-7gYGX2IdpFmj6S_lQqj_8sjEtZj6qO7fXjGxTceJ4qRQlTgqV7ExBhWB3U0wtxVPF0IiHDGLuCoIsRdnwvUCB9fxoj48xi0UaEjDhtz6EzDb4"
  }
];
