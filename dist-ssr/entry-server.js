import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useState, useRef, useEffect, useMemo } from "react";
import { renderToString } from "react-dom/server";
const PROJECTS = [
  {
    "slug": "eldeco-live-by-the-greens",
    "name": "Eldeco Live By The Greens",
    "area": "Noida",
    "location": "Sector 150, Noida",
    "config": "2 & 3 BR Apartments",
    "status": "Ongoing",
    "rera": "PI-UPRERAPRJ15172, PII-UPRERAPRJ121123, PIII-UPRERAPRJ575706",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-live-by-the-greens",
    "overview": "A nature-inspired residential project in Sports City, Sector 150, Noida — the low-density, green sector of Noida. The official Eldeco page describes expansive greens, a large clubhouse, recreational and sporting facilities, river views and the nearby CricKingdom by Rohit Sharma academy.",
    "amenities": [
      "Clubhouse",
      "Cricket Pitch",
      "Gym",
      "Swimming Pool",
      "Half Basketball Court",
      "Jogging Track",
      "Lawn Tennis Court",
      "Grass Sloped Seating"
    ],
    "locationAdv": [
      [
        "RPS International School",
        "4 km"
      ],
      [
        "Upcoming Jewar International Airport",
        "20 km"
      ],
      [
        "Noida Sector 148 Metro Station (Aqua Line)",
        "3–4 km"
      ],
      [
        "KR Mangalam World School",
        "3–4 km"
      ],
      [
        "Greater Valley School & Noida Educational Area",
        "4–5 km"
      ],
      [
        "Noida–Greater Noida Expressway",
        "4–5 km"
      ]
    ],
    "extraLabel": "Master Plan",
    "images": {
      "hero": "/assets/images/projects/eldeco-live-by-the-greens/hero.webp",
      "gallery": [
        "/assets/images/projects/eldeco-live-by-the-greens/gallery-1.webp",
        "/assets/images/projects/eldeco-live-by-the-greens/gallery-2.webp",
        "/assets/images/projects/eldeco-live-by-the-greens/gallery-3.webp",
        "/assets/images/projects/eldeco-live-by-the-greens/gallery-4.webp",
        "/assets/images/projects/eldeco-live-by-the-greens/gallery-5.webp",
        "/assets/images/projects/eldeco-live-by-the-greens/gallery-6.webp"
      ],
      "extra": "/assets/images/projects/eldeco-live-by-the-greens/masterplan.jpg"
    },
    "faqs": [
      {
        "q": "What is the price of Eldeco Live By The Greens?",
        "a": "The price of Eldeco Live By The Greens (Sector 150, Noida) is on request. Call or WhatsApp us on +91 8799756026 to get the current price, payment plan and available units for the 2 & 3 BR Apartments residences."
      },
      {
        "q": "What is the RERA registration number of Eldeco Live By The Greens?",
        "a": "Eldeco Live By The Greens is registered with UP RERA under number PI-UPRERAPRJ15172, PII-UPRERAPRJ121123, PIII-UPRERAPRJ575706. Please verify the registration at up-rera.in before booking."
      },
      {
        "q": "Where is Eldeco Live By The Greens located and how well connected is it?",
        "a": "Eldeco Live By The Greens is located at Sector 150, Noida. Key location advantages listed for the project: 4 km — RPS International School; 20 km — Upcoming Jewar International Airport; 3–4 km — Noida Sector 148 Metro Station (Aqua Line); 3–4 km — KR Mangalam World School."
      },
      {
        "q": "What configurations are available at Eldeco Live By The Greens?",
        "a": "Eldeco Live By The Greens offers 2 & 3 BR Apartments. The project status is Ongoing. Message us on WhatsApp at +91 8799756026 for floor plans and current availability."
      },
      {
        "q": "What amenities does Eldeco Live By The Greens offer?",
        "a": "Amenities at Eldeco Live By The Greens include Clubhouse, Cricket Pitch, Gym, Swimming Pool, Half Basketball Court and Jogging Track. The full official amenities list is given in the Amenities section of this page."
      },
      {
        "q": "How can I book a site visit for Eldeco Live By The Greens?",
        "a": "Call or WhatsApp +91 8799756026 and our team will arrange and accompany your site visit to Eldeco Live By The Greens, Sector 150, Noida. You can also enquire through the form on this page — enquiries are answered on WhatsApp."
      }
    ],
    "related": [
      "eldeco-aamantran",
      "eldeco-edge",
      "eldeco-inspire",
      "eldeco-magnolia-park",
      "eldeco-the-studio",
      "eldeco-sylvan-view",
      "eldeco-olympia",
      "eldeco-utopia",
      "eldeco-the-klasse",
      "eldeco-ananda"
    ],
    "completedHtml": null
  },
  {
    "slug": "eldeco-la-vida-bella",
    "name": "Eldeco La Vida Bella",
    "area": "Greater Noida",
    "location": "Sector 12, Greater Noida",
    "config": "3 & 4 BR Premium Residences",
    "status": "Ongoing",
    "rera": "UPRERAPRJ136219/04/2024",
    "launch": "26 April 2024",
    "official": "https://www.eldecogroup.com/residential/eldeco-la-vida-bella",
    "overview": "Premium 3 & 4 bedroom residences in Sector 12, Greater Noida (Noida Extension side), launched on 26 April 2024 as per the official Eldeco page. The project centres on a lifestyle club with a rooftop swimming pool and a wide range of sports and wellness amenities.",
    "amenities": [
      "Lifestyle Club",
      "Rooftop Swimming Pool",
      "Gym",
      "Yoga & Meditation Zone",
      "Amphitheatre",
      "Multipurpose Court",
      "Table Tennis",
      "Badminton Court",
      "Kid's Play Area",
      "Party Hall",
      "Multi-tier Security",
      "Aerobics",
      "Billiards",
      "Cricket Pitch",
      "Fitness Court",
      "Open Chess",
      "Pavilion Stage & Lawn",
      "Pet Park",
      "Pickleball Court",
      "Squash Court"
    ],
    "locationAdv": [
      [
        "Noida–Greater Noida Link Road",
        "0.1 km"
      ],
      [
        "Yotta Data Centre",
        "2 km"
      ],
      [
        "Proposed Metro Station",
        "3 km"
      ],
      [
        "GD Goenka International School",
        "3.2 km"
      ],
      [
        "Knowledge Park V",
        "5 km"
      ],
      [
        "Ace City Square",
        "6 km"
      ]
    ],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-la-vida-bella/hero.webp",
      "gallery": [
        "/assets/images/projects/eldeco-la-vida-bella/gallery-1.webp",
        "/assets/images/projects/eldeco-la-vida-bella/gallery-2.webp",
        "/assets/images/projects/eldeco-la-vida-bella/gallery-3.webp",
        "/assets/images/projects/eldeco-la-vida-bella/gallery-4.webp",
        "/assets/images/projects/eldeco-la-vida-bella/gallery-5.webp",
        "/assets/images/projects/eldeco-la-vida-bella/gallery-6.webp"
      ],
      "extra": ""
    },
    "faqs": [
      {
        "q": "What is the price of Eldeco La Vida Bella?",
        "a": "The price of Eldeco La Vida Bella (Sector 12, Greater Noida) is on request. Call or WhatsApp us on +91 8799756026 to get the current price, payment plan and available units for the 3 & 4 BR Premium Residences residences."
      },
      {
        "q": "What is the RERA registration number of Eldeco La Vida Bella?",
        "a": "Eldeco La Vida Bella is registered with UP RERA under number UPRERAPRJ136219/04/2024. Please verify the registration at up-rera.in before booking."
      },
      {
        "q": "Where is Eldeco La Vida Bella located and how well connected is it?",
        "a": "Eldeco La Vida Bella is located at Sector 12, Greater Noida. Key location advantages listed for the project: 0.1 km — Noida–Greater Noida Link Road; 2 km — Yotta Data Centre; 3 km — Proposed Metro Station; 3.2 km — GD Goenka International School."
      },
      {
        "q": "What configurations are available at Eldeco La Vida Bella?",
        "a": "Eldeco La Vida Bella offers 3 & 4 BR Premium Residences. The project status is Ongoing. Message us on WhatsApp at +91 8799756026 for floor plans and current availability."
      },
      {
        "q": "What amenities does Eldeco La Vida Bella offer?",
        "a": "Amenities at Eldeco La Vida Bella include Lifestyle Club, Rooftop Swimming Pool, Gym, Yoga & Meditation Zone, Amphitheatre and Multipurpose Court. The full official amenities list is given in the Amenities section of this page."
      },
      {
        "q": "How can I book a site visit for Eldeco La Vida Bella?",
        "a": "Call or WhatsApp +91 8799756026 and our team will arrange and accompany your site visit to Eldeco La Vida Bella, Sector 12, Greater Noida. You can also enquire through the form on this page — enquiries are answered on WhatsApp."
      }
    ],
    "related": [
      "eldeco-7-peaks-residences",
      "eldeco-mystic-greens",
      "eldeco-golf-view-apartments",
      "eldeco-the-castle",
      "eldeco-riviera",
      "eldeco-residency-greens",
      "eldeco-green-meadows"
    ],
    "completedHtml": null
  },
  {
    "slug": "eldeco-7-peaks-residences",
    "name": "Eldeco 7 Peaks Residences",
    "area": "Greater Noida",
    "location": "Omicron 1A, Greater Noida",
    "config": "3 & 4 BR Oxy-rich Residences",
    "status": "New Launch",
    "rera": "UPRERAPRJ106523/01/2026",
    "launch": "28 January 2026",
    "official": "https://www.eldecogroup.com/residential/eldeco-7-peaks-residences",
    "overview": "Seven towers of 3 & 4 bedroom 'Oxy-rich' residences in Omicron 1A, Greater Noida, launched on 28 January 2026 as per the official Eldeco page. Landscaped courts, orchard and reflexology gardens and a leisure park shape the project, funded and mortgaged with Tata Capital Housing Finance Limited as noted on the official page.",
    "amenities": [
      "Grand Entrance",
      "Courtyard Garden",
      "Reflexology Path",
      "Orchard Garden",
      "Kid's Play Area",
      "Skating Circuit",
      "Cycling Track",
      "Pavilion Stage & Lawn",
      "Senior Citizen Garden",
      "Outdoor Gym",
      "Jogging Track",
      "Leisure Park",
      "Party Lawn",
      "Yoga & Meditation Zone",
      "Bonfire Pit",
      "CCTV Security",
      "Outdoor Sitting Area",
      "Rain Garden"
    ],
    "locationAdv": [
      [
        "Fortis Hospital",
        "4 km"
      ],
      [
        "Delta 1 Metro Station",
        "6 km"
      ],
      [
        "Yamuna Expressway",
        "7 km"
      ],
      [
        "Noida–Greater Noida Expressway",
        "7 km"
      ],
      [
        "Pari Chowk Metro Station",
        "7.7 km"
      ],
      [
        "Buddh International Circuit",
        "17.5 km"
      ]
    ],
    "extraLabel": "Master Plan",
    "images": {
      "hero": "/assets/images/projects/eldeco-7-peaks-residences/hero.webp",
      "gallery": [
        "/assets/images/projects/eldeco-7-peaks-residences/gallery-1.webp",
        "/assets/images/projects/eldeco-7-peaks-residences/gallery-2.webp",
        "/assets/images/projects/eldeco-7-peaks-residences/gallery-3.webp",
        "/assets/images/projects/eldeco-7-peaks-residences/gallery-4.webp",
        "/assets/images/projects/eldeco-7-peaks-residences/gallery-5.webp",
        "/assets/images/projects/eldeco-7-peaks-residences/gallery-6.webp"
      ],
      "extra": "/assets/images/projects/eldeco-7-peaks-residences/masterplan.webp"
    },
    "faqs": [
      {
        "q": "What is the price of Eldeco 7 Peaks Residences?",
        "a": "The price of Eldeco 7 Peaks Residences (Omicron 1A, Greater Noida) is on request. Call or WhatsApp us on +91 8799756026 to get the current price, payment plan and available units for the 3 & 4 BR Oxy-rich Residences residences."
      },
      {
        "q": "What is the RERA registration number of Eldeco 7 Peaks Residences?",
        "a": "Eldeco 7 Peaks Residences is registered with UP RERA under number UPRERAPRJ106523/01/2026. Please verify the registration at up-rera.in before booking."
      },
      {
        "q": "Where is Eldeco 7 Peaks Residences located and how well connected is it?",
        "a": "Eldeco 7 Peaks Residences is located at Omicron 1A, Greater Noida. Key location advantages listed for the project: 4 km — Fortis Hospital; 6 km — Delta 1 Metro Station; 7 km — Yamuna Expressway; 7 km — Noida–Greater Noida Expressway."
      },
      {
        "q": "What configurations are available at Eldeco 7 Peaks Residences?",
        "a": "Eldeco 7 Peaks Residences offers 3 & 4 BR Oxy-rich Residences. The project status is New Launch. Message us on WhatsApp at +91 8799756026 for floor plans and current availability."
      },
      {
        "q": "What amenities does Eldeco 7 Peaks Residences offer?",
        "a": "Amenities at Eldeco 7 Peaks Residences include Grand Entrance, Courtyard Garden, Reflexology Path, Orchard Garden, Kid's Play Area and Skating Circuit. The full official amenities list is given in the Amenities section of this page."
      },
      {
        "q": "How can I book a site visit for Eldeco 7 Peaks Residences?",
        "a": "Call or WhatsApp +91 8799756026 and our team will arrange and accompany your site visit to Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida. You can also enquire through the form on this page — enquiries are answered on WhatsApp."
      }
    ],
    "related": [
      "eldeco-la-vida-bella",
      "eldeco-mystic-greens",
      "eldeco-golf-view-apartments",
      "eldeco-the-castle",
      "eldeco-riviera",
      "eldeco-residency-greens",
      "eldeco-green-meadows"
    ],
    "completedHtml": null
  },
  {
    "slug": "eldeco-quintessence",
    "name": "Eldeco Quintessence",
    "area": "Greater Noida",
    "location": "Sigma 3, Greater Noida",
    "config": "3 & 4 BHK Apartments",
    "status": "New Launch",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-quintessence",
    "overview": "3 & 4 BHK apartments in Sigma 3, Greater Noida, as listed on the official Eldeco Group project page. The official page highlights a swimming pool, kids pool, sports courts, gym, creche and a kid's play area, with Fortis Hospital 4 km away and the Delta 1 and Pari Chowk metro stations 6 km away. Price and RERA details are not published on the official page yet — enquire on call or WhatsApp for the latest update.",
    "amenities": [
      "Swimming Pool",
      "Kids Pool",
      "Table Tennis",
      "Badminton Court",
      "Squash Court",
      "Pickleball Court",
      "Gym",
      "Creche",
      "Aerobics",
      "Kid's Play Area"
    ],
    "locationAdv": [
      [
        "Fortis Hospital",
        "4 km"
      ],
      [
        "Delta 1 Metro Station",
        "6 km"
      ],
      [
        "Pari Chowk Metro Station",
        "6 km"
      ],
      [
        "Yamuna Expressway",
        "7 km"
      ],
      [
        "Noida-Greater Noida Expressway",
        "7 km"
      ],
      [
        "Buddh International Circuit",
        "15 km"
      ]
    ],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-quintessence/gallery-1.webp",
      "gallery": [
        "/assets/images/projects/eldeco-quintessence/gallery-1.webp",
        "/assets/images/projects/eldeco-quintessence/gallery-2.webp",
        "/assets/images/projects/eldeco-quintessence/gallery-3.webp"
      ],
      "extra": ""
    },
    "faqs": [
      {
        "q": "What is the price of Eldeco Quintessence?",
        "a": "The price of Eldeco Quintessence (Sigma 3, Greater Noida) is on request — no price is published on the official Eldeco Group project page yet. Call or WhatsApp us on +91 8799756026 to get the latest price, payment plan and availability for the 3 & 4 BHK Apartments."
      },
      {
        "q": "What is the RERA registration number of Eldeco Quintessence?",
        "a": "No RERA registration number is published on the official Eldeco Group project page for Eldeco Quintessence yet. Please verify the latest registration status at up-rera.in before booking, or call or WhatsApp us on +91 8799756026 for the current update."
      },
      {
        "q": "Where is Eldeco Quintessence located and how well connected is it?",
        "a": "Eldeco Quintessence is located at Sigma 3, Greater Noida. Location advantages listed on the official Eldeco page: Fortis Hospital 4 km; Delta 1 Metro Station 6 km; Pari Chowk Metro Station 6 km; Yamuna Expressway 7 km; Noida-Greater Noida Expressway 7 km; Buddh International Circuit 15 km."
      },
      {
        "q": "What configurations does Eldeco Quintessence offer?",
        "a": "As per the official Eldeco Group project page, Eldeco Quintessence offers 3 & 4 BHK Apartments in Sigma 3, Greater Noida, with amenities including a swimming pool, kids pool, table tennis, badminton, squash and pickleball courts, gym, creche, aerobics and a kid's play area. Floor plans are shared on WhatsApp on enquiry."
      }
    ],
    "related": [
      "eldeco-7-peaks-residences",
      "eldeco-la-vida-bella",
      "eldeco-mystic-greens",
      "eldeco-golf-view-apartments"
    ],
    "completedHtml": null
  },
  {
    "slug": "eldeco-echoes-of-eden",
    "name": "Eldeco Echoes Of Eden",
    "area": "Yamuna Expressway",
    "location": "Sector 22D, Yamuna Expressway, Greater Noida",
    "config": "3 BR VRV Air Conditioned Homes",
    "status": "New Launch",
    "rera": "UPRERAPRJ125342/02/2026",
    "launch": "27 February 2026",
    "official": "https://www.eldecogroup.com/residential/eldeco-echoes-of-eden",
    "overview": "3 bedroom VRV air-conditioned homes at GH-01B/1, Sector 22D on the Yamuna Expressway, launched on 27 February 2026 as per the official Eldeco page. The layout plan is approved by YEIDA, and the project sits minutes from Jaypee Sports City and the Buddha International Circuit.",
    "amenities": [
      "Convenience Retail",
      "Landscape Hangout Area",
      "Multipurpose Court",
      "Amphitheatre",
      "Peripheral Greens",
      "Palm Tree Avenue",
      "Kids Swing Area",
      "CCTV Security",
      "Open Gym",
      "Power Backup",
      "School Bus Waiting Area"
    ],
    "locationAdv": [
      [
        "Jaypee Sports City",
        "0.5 km"
      ],
      [
        "Sardar Patel Vidyalaya (Jaypee Group)",
        "1.1 km"
      ],
      [
        "Buddha International Circuit",
        "3 km"
      ],
      [
        "Kailash Hospital",
        "4.5 km"
      ],
      [
        "Gaurs International School",
        "5.3 km"
      ],
      [
        "Galgotias University",
        "5.9 km"
      ]
    ],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-echoes-of-eden/hero.webp",
      "gallery": [
        "/assets/images/projects/eldeco-echoes-of-eden/gallery-1.webp",
        "/assets/images/projects/eldeco-echoes-of-eden/gallery-2.webp",
        "/assets/images/projects/eldeco-echoes-of-eden/gallery-3.webp",
        "/assets/images/projects/eldeco-echoes-of-eden/gallery-4.webp",
        "/assets/images/projects/eldeco-echoes-of-eden/gallery-5.webp",
        "/assets/images/projects/eldeco-echoes-of-eden/gallery-6.webp"
      ],
      "extra": ""
    },
    "faqs": [
      {
        "q": "What is the price of Eldeco Echoes Of Eden?",
        "a": "The price of Eldeco Echoes Of Eden (Sector 22D, Yamuna Expressway, Greater Noida) is on request. Call or WhatsApp us on +91 8799756026 to get the current price, payment plan and available units for the 3 BR VRV Air Conditioned Homes residences."
      },
      {
        "q": "What is the RERA registration number of Eldeco Echoes Of Eden?",
        "a": "Eldeco Echoes Of Eden is registered with UP RERA under number UPRERAPRJ125342/02/2026. Please verify the registration at up-rera.in before booking."
      },
      {
        "q": "Where is Eldeco Echoes Of Eden located and how well connected is it?",
        "a": "Eldeco Echoes Of Eden is located at Sector 22D, Yamuna Expressway, Greater Noida. Key location advantages listed for the project: 0.5 km — Jaypee Sports City; 1.1 km — Sardar Patel Vidyalaya (Jaypee Group); 3 km — Buddha International Circuit; 4.5 km — Kailash Hospital."
      },
      {
        "q": "What configurations are available at Eldeco Echoes Of Eden?",
        "a": "Eldeco Echoes Of Eden offers 3 BR VRV Air Conditioned Homes. The project status is New Launch. Message us on WhatsApp at +91 8799756026 for floor plans and current availability."
      },
      {
        "q": "What amenities does Eldeco Echoes Of Eden offer?",
        "a": "Amenities at Eldeco Echoes Of Eden include Convenience Retail, Landscape Hangout Area, Multipurpose Court, Amphitheatre, Peripheral Greens and Palm Tree Avenue. The full official amenities list is given in the Amenities section of this page."
      },
      {
        "q": "How can I book a site visit for Eldeco Echoes Of Eden?",
        "a": "Call or WhatsApp +91 8799756026 and our team will arrange and accompany your site visit to Eldeco Echoes Of Eden, Sector 22D, Yamuna Expressway, Greater Noida. You can also enquire through the form on this page — enquiries are answered on WhatsApp."
      }
    ],
    "related": [
      "eldeco-whispers-of-wonder",
      "eldeco-ballads-of-bliss"
    ],
    "completedHtml": null
  },
  {
    "slug": "eldeco-whispers-of-wonder",
    "name": "Eldeco Whispers Of Wonder",
    "area": "Yamuna Expressway",
    "location": "Sector 22D, Yamuna Expressway, Greater Noida",
    "config": "3 BR VRV Air Conditioned Homes",
    "status": "New Launch",
    "rera": "UPRERAPRJ752382/09/2025",
    "launch": "2 September 2025",
    "official": "https://www.eldecogroup.com/residential/eldeco-whispers-of-wonder",
    "overview": "3 bedroom VRV air-conditioned homes in Sector 22D on the Yamuna Expressway, launched on 2 September 2025 as per the official Eldeco page. A double-height multipurpose hall, mini football court, box cricket and a palm tree avenue headline the amenity list. The project is funded and mortgaged with PNB Housing Finance Limited as noted on the official page.",
    "amenities": [
      "Convenience Retail",
      "Open Gym",
      "Peripheral Greens",
      "School Bus Waiting Area",
      "Palm Tree Avenue",
      "Multipurpose Court",
      "Amphitheatre",
      "Kid's Play Area",
      "Squash Court",
      "Swimming Pool",
      "Box Cricket",
      "Mini Football Court",
      "Prefunction Hall",
      "Double-Height Multipurpose Hall",
      "Gym",
      "Pool Table Room"
    ],
    "locationAdv": [
      [
        "Jaypee Sports City",
        "0.5 km"
      ],
      [
        "Sardar Patel Vidyalaya (Jaypee Group)",
        "1.1 km"
      ],
      [
        "Buddh International Circuit",
        "3 km"
      ],
      [
        "Krishna Hospital",
        "4.5 km"
      ],
      [
        "Gaurs International School",
        "5.3 km"
      ],
      [
        "Galgotias University",
        "5.9 km"
      ]
    ],
    "extraLabel": "Master Plan",
    "images": {
      "hero": "/assets/images/projects/eldeco-whispers-of-wonder/hero.webp",
      "gallery": [
        "/assets/images/projects/eldeco-whispers-of-wonder/gallery-1.webp",
        "/assets/images/projects/eldeco-whispers-of-wonder/gallery-2.webp",
        "/assets/images/projects/eldeco-whispers-of-wonder/gallery-3.webp",
        "/assets/images/projects/eldeco-whispers-of-wonder/gallery-4.webp",
        "/assets/images/projects/eldeco-whispers-of-wonder/gallery-5.webp",
        "/assets/images/projects/eldeco-whispers-of-wonder/gallery-6.webp"
      ],
      "extra": "/assets/images/projects/eldeco-whispers-of-wonder/masterplan.webp"
    },
    "faqs": [
      {
        "q": "What is the price of Eldeco Whispers Of Wonder?",
        "a": "The price of Eldeco Whispers Of Wonder (Sector 22D, Yamuna Expressway, Greater Noida) is on request. Call or WhatsApp us on +91 8799756026 to get the current price, payment plan and available units for the 3 BR VRV Air Conditioned Homes residences."
      },
      {
        "q": "What is the RERA registration number of Eldeco Whispers Of Wonder?",
        "a": "Eldeco Whispers Of Wonder is registered with UP RERA under number UPRERAPRJ752382/09/2025. Please verify the registration at up-rera.in before booking."
      },
      {
        "q": "Where is Eldeco Whispers Of Wonder located and how well connected is it?",
        "a": "Eldeco Whispers Of Wonder is located at Sector 22D, Yamuna Expressway, Greater Noida. Key location advantages listed for the project: 0.5 km — Jaypee Sports City; 1.1 km — Sardar Patel Vidyalaya (Jaypee Group); 3 km — Buddh International Circuit; 4.5 km — Krishna Hospital."
      },
      {
        "q": "What configurations are available at Eldeco Whispers Of Wonder?",
        "a": "Eldeco Whispers Of Wonder offers 3 BR VRV Air Conditioned Homes. The project status is New Launch. Message us on WhatsApp at +91 8799756026 for floor plans and current availability."
      },
      {
        "q": "What amenities does Eldeco Whispers Of Wonder offer?",
        "a": "Amenities at Eldeco Whispers Of Wonder include Convenience Retail, Open Gym, Peripheral Greens, School Bus Waiting Area, Palm Tree Avenue and Multipurpose Court. The full official amenities list is given in the Amenities section of this page."
      },
      {
        "q": "How can I book a site visit for Eldeco Whispers Of Wonder?",
        "a": "Call or WhatsApp +91 8799756026 and our team will arrange and accompany your site visit to Eldeco Whispers Of Wonder, Sector 22D, Yamuna Expressway, Greater Noida. You can also enquire through the form on this page — enquiries are answered on WhatsApp."
      }
    ],
    "related": [
      "eldeco-echoes-of-eden",
      "eldeco-ballads-of-bliss"
    ],
    "completedHtml": null
  },
  {
    "slug": "eldeco-ballads-of-bliss",
    "name": "Eldeco Ballads Of Bliss",
    "area": "Yamuna Expressway",
    "location": "Sector 22D, Yamuna Expressway, Greater Noida",
    "config": "3 BR Air Conditioned Premium Residences",
    "status": "New Launch",
    "rera": "UPRERAPRJ921261/05/2025",
    "launch": "21 May 2025",
    "official": "https://www.eldecogroup.com/residential/eldeco-ballads-of-bliss",
    "overview": "Premium air-conditioned 3 bedroom residences in Sector 22D on the Yamuna Expressway, launched on 21 May 2025 as per the official Eldeco page, with a swimming pool, squash court, box cricket and a reading room among its amenities.",
    "amenities": [
      "Open Gym",
      "Kid's Play Area",
      "Amphitheatre",
      "Multipurpose Court",
      "CCTV Security",
      "Party Hall",
      "Squash Court",
      "Box Cricket",
      "Swimming Pool",
      "Gym",
      "Power Backup",
      "Peripheral Greens",
      "Pool Table Room",
      "Reading Room"
    ],
    "locationAdv": [
      [
        "Sardar Patel Vidyalaya",
        "1.1 km"
      ],
      [
        "Buddha International Circuit",
        "5.1 km"
      ],
      [
        "Kalash Hospital",
        "5.6 km"
      ],
      [
        "Noida International Airport",
        "32.5 km"
      ]
    ],
    "extraLabel": "Master Plan",
    "images": {
      "hero": "/assets/images/projects/eldeco-ballads-of-bliss/hero.webp",
      "gallery": [
        "/assets/images/projects/eldeco-ballads-of-bliss/gallery-1.webp",
        "/assets/images/projects/eldeco-ballads-of-bliss/gallery-2.webp",
        "/assets/images/projects/eldeco-ballads-of-bliss/gallery-3.webp",
        "/assets/images/projects/eldeco-ballads-of-bliss/gallery-4.webp"
      ],
      "extra": "/assets/images/projects/eldeco-ballads-of-bliss/masterplan.webp"
    },
    "faqs": [
      {
        "q": "What is the price of Eldeco Ballads Of Bliss?",
        "a": "The price of Eldeco Ballads Of Bliss (Sector 22D, Yamuna Expressway, Greater Noida) is on request. Call or WhatsApp us on +91 8799756026 to get the current price, payment plan and available units for the 3 BR Air Conditioned Premium Residences residences."
      },
      {
        "q": "What is the RERA registration number of Eldeco Ballads Of Bliss?",
        "a": "Eldeco Ballads Of Bliss is registered with UP RERA under number UPRERAPRJ921261/05/2025. Please verify the registration at up-rera.in before booking."
      },
      {
        "q": "Where is Eldeco Ballads Of Bliss located and how well connected is it?",
        "a": "Eldeco Ballads Of Bliss is located at Sector 22D, Yamuna Expressway, Greater Noida. Key location advantages listed for the project: 1.1 km — Sardar Patel Vidyalaya; 5.1 km — Buddha International Circuit; 5.6 km — Kalash Hospital; 32.5 km — Noida International Airport."
      },
      {
        "q": "What configurations are available at Eldeco Ballads Of Bliss?",
        "a": "Eldeco Ballads Of Bliss offers 3 BR Air Conditioned Premium Residences. The project status is New Launch. Message us on WhatsApp at +91 8799756026 for floor plans and current availability."
      },
      {
        "q": "What amenities does Eldeco Ballads Of Bliss offer?",
        "a": "Amenities at Eldeco Ballads Of Bliss include Open Gym, Kid's Play Area, Amphitheatre, Multipurpose Court, CCTV Security and Party Hall. The full official amenities list is given in the Amenities section of this page."
      },
      {
        "q": "How can I book a site visit for Eldeco Ballads Of Bliss?",
        "a": "Call or WhatsApp +91 8799756026 and our team will arrange and accompany your site visit to Eldeco Ballads Of Bliss, Sector 22D, Yamuna Expressway, Greater Noida. You can also enquire through the form on this page — enquiries are answered on WhatsApp."
      }
    ],
    "related": [
      "eldeco-echoes-of-eden",
      "eldeco-whispers-of-wonder"
    ],
    "completedHtml": null
  },
  {
    "slug": "eldeco-aamantran",
    "name": "Eldeco Aamantran",
    "area": "Noida",
    "location": "Sector 119, Noida",
    "config": "2–4 BR Apartments",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-aamantran",
    "overview": "Eldeco Aamantran is a completed Eldeco Group residential project at Sector 119, Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-aamantran/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco Aamantran ready to move?",
        "a": "Yes. Eldeco Aamantran is a completed Eldeco Group residential project at Sector 119, Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco Aamantran?",
        "a": "The price in Eldeco Aamantran is on request — resale prices depend on the specific unit, its configuration (2–4 BR Apartments), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco Aamantran located?",
        "a": "Eldeco Aamantran is located at Sector 119, Noida. Sector 119 is one of Noida's established residential sectors, a settled neighbourhood of group-housing societies with daily-needs markets, schools and healthcare in the surrounding sectors. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco Aamantran or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (2–4 BR Apartments) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-live-by-the-greens",
      "eldeco-edge",
      "eldeco-inspire",
      "eldeco-magnolia-park",
      "eldeco-the-studio",
      "eldeco-sylvan-view",
      "eldeco-olympia",
      "eldeco-utopia",
      "eldeco-the-klasse",
      "eldeco-ananda"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector 119 is one of Noida's established residential sectors, a settled neighbourhood of group-housing societies with daily-needs markets, schools and healthcare in the surrounding sectors. It connects towards the Noida–Greater Noida side and the FNG corridor, which keeps both Noida's commercial sectors and Greater Noida within practical reach for daily commuters.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco Aamantran, the starting point is the 2–4 BR Apartments layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector 119</h2><p class="p-lead">Sector 119 is one of Noida's established residential sectors, a settled neighbourhood of group-housing societies with daily-needs markets, schools and healthcare in the surrounding sectors. It connects towards the Noida–Greater Noida side and the FNG corridor, which keeps both Noida's commercial sectors and Greater Noida within practical reach for daily commuters.</p><p class="p-lead">Eldeco Aamantran is an address in this neighbourhood — 2–4 BR Apartments at Sector 119, Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco Aamantran is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (2–4 BR Apartments), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco Aamantran, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-edge",
    "name": "Eldeco Edge",
    "area": "Noida",
    "location": "Sector 119, Noida",
    "config": "1–2 BR Apartments",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-edge",
    "overview": "Eldeco Edge is a completed Eldeco Group residential project at Sector 119, Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-edge/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco Edge ready to move?",
        "a": "Yes. Eldeco Edge is a completed Eldeco Group residential project at Sector 119, Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco Edge?",
        "a": "The price in Eldeco Edge is on request — resale prices depend on the specific unit, its configuration (1–2 BR Apartments), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco Edge located?",
        "a": "Eldeco Edge is located at Sector 119, Noida. Sector 119 is one of Noida's established residential sectors, a settled neighbourhood of group-housing societies with daily-needs markets, schools and healthcare in the surrounding sectors. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco Edge or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (1–2 BR Apartments) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-live-by-the-greens",
      "eldeco-aamantran",
      "eldeco-inspire",
      "eldeco-magnolia-park",
      "eldeco-the-studio",
      "eldeco-sylvan-view",
      "eldeco-olympia",
      "eldeco-utopia",
      "eldeco-the-klasse",
      "eldeco-ananda"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector 119 is one of Noida's established residential sectors, a settled neighbourhood of group-housing societies with daily-needs markets, schools and healthcare in the surrounding sectors. It connects towards the Noida–Greater Noida side and the FNG corridor, which keeps both Noida's commercial sectors and Greater Noida within practical reach for daily commuters.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco Edge, the starting point is the 1–2 BR Apartments layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector 119</h2><p class="p-lead">Sector 119 is one of Noida's established residential sectors, a settled neighbourhood of group-housing societies with daily-needs markets, schools and healthcare in the surrounding sectors. It connects towards the Noida–Greater Noida side and the FNG corridor, which keeps both Noida's commercial sectors and Greater Noida within practical reach for daily commuters.</p><p class="p-lead">Eldeco Edge is an address in this neighbourhood — 1–2 BR Apartments at Sector 119, Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco Edge is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (1–2 BR Apartments), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco Edge, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-inspire",
    "name": "Eldeco Inspire",
    "area": "Noida",
    "location": "Sector 119, Noida",
    "config": "2–3 BR + Study Apartments",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-inspire",
    "overview": "Eldeco Inspire is a completed Eldeco Group residential project at Sector 119, Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-inspire/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco Inspire ready to move?",
        "a": "Yes. Eldeco Inspire is a completed Eldeco Group residential project at Sector 119, Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco Inspire?",
        "a": "The price in Eldeco Inspire is on request — resale prices depend on the specific unit, its configuration (2–3 BR + Study Apartments), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco Inspire located?",
        "a": "Eldeco Inspire is located at Sector 119, Noida. Sector 119 is one of Noida's established residential sectors, a settled neighbourhood of group-housing societies with daily-needs markets, schools and healthcare in the surrounding sectors. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco Inspire or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (2–3 BR + Study Apartments) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-live-by-the-greens",
      "eldeco-aamantran",
      "eldeco-edge",
      "eldeco-magnolia-park",
      "eldeco-the-studio",
      "eldeco-sylvan-view",
      "eldeco-olympia",
      "eldeco-utopia",
      "eldeco-the-klasse",
      "eldeco-ananda"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector 119 is one of Noida's established residential sectors, a settled neighbourhood of group-housing societies with daily-needs markets, schools and healthcare in the surrounding sectors. It connects towards the Noida–Greater Noida side and the FNG corridor, which keeps both Noida's commercial sectors and Greater Noida within practical reach for daily commuters.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco Inspire, the starting point is the 2–3 BR + Study Apartments layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector 119</h2><p class="p-lead">Sector 119 is one of Noida's established residential sectors, a settled neighbourhood of group-housing societies with daily-needs markets, schools and healthcare in the surrounding sectors. It connects towards the Noida–Greater Noida side and the FNG corridor, which keeps both Noida's commercial sectors and Greater Noida within practical reach for daily commuters.</p><p class="p-lead">Eldeco Inspire is an address in this neighbourhood — 2–3 BR + Study Apartments at Sector 119, Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco Inspire is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (2–3 BR + Study Apartments), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco Inspire, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-magnolia-park",
    "name": "Eldeco Magnolia Park",
    "area": "Noida",
    "location": "Sector 119, Noida",
    "config": "Residential Apartments",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-magnolia-park",
    "overview": "Eldeco Magnolia Park is a completed Eldeco Group residential project at Sector 119, Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-magnolia-park/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco Magnolia Park ready to move?",
        "a": "Yes. Eldeco Magnolia Park is a completed Eldeco Group residential project at Sector 119, Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco Magnolia Park?",
        "a": "The price in Eldeco Magnolia Park is on request — resale prices depend on the specific unit, its configuration (Residential Apartments), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco Magnolia Park located?",
        "a": "Eldeco Magnolia Park is located at Sector 119, Noida. Sector 119 is one of Noida's established residential sectors, a settled neighbourhood of group-housing societies with daily-needs markets, schools and healthcare in the surrounding sectors. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco Magnolia Park or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (Residential Apartments) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-live-by-the-greens",
      "eldeco-aamantran",
      "eldeco-edge",
      "eldeco-inspire",
      "eldeco-the-studio",
      "eldeco-sylvan-view",
      "eldeco-olympia",
      "eldeco-utopia",
      "eldeco-the-klasse",
      "eldeco-ananda"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector 119 is one of Noida's established residential sectors, a settled neighbourhood of group-housing societies with daily-needs markets, schools and healthcare in the surrounding sectors. It connects towards the Noida–Greater Noida side and the FNG corridor, which keeps both Noida's commercial sectors and Greater Noida within practical reach for daily commuters.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco Magnolia Park, the starting point is the Residential Apartments layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector 119</h2><p class="p-lead">Sector 119 is one of Noida's established residential sectors, a settled neighbourhood of group-housing societies with daily-needs markets, schools and healthcare in the surrounding sectors. It connects towards the Noida–Greater Noida side and the FNG corridor, which keeps both Noida's commercial sectors and Greater Noida within practical reach for daily commuters.</p><p class="p-lead">Eldeco Magnolia Park is an address in this neighbourhood — Residential Apartments at Sector 119, Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco Magnolia Park is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (Residential Apartments), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco Magnolia Park, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-the-studio",
    "name": "Eldeco The Studio",
    "area": "Noida",
    "location": "Sector 93A, Expressway, Noida",
    "config": "Studio Apartments",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-the-studio",
    "overview": "Eldeco The Studio is a completed Eldeco Group residential project at Sector 93A, Expressway, Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-the-studio/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco The Studio ready to move?",
        "a": "Yes. Eldeco The Studio is a completed Eldeco Group residential project at Sector 93A, Expressway, Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco The Studio?",
        "a": "The price in Eldeco The Studio is on request — resale prices depend on the specific unit, its configuration (Studio Apartments), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco The Studio located?",
        "a": "Eldeco The Studio is located at Sector 93A, Expressway, Noida. Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco The Studio or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (Studio Apartments) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-live-by-the-greens",
      "eldeco-aamantran",
      "eldeco-edge",
      "eldeco-inspire",
      "eldeco-magnolia-park",
      "eldeco-sylvan-view",
      "eldeco-olympia",
      "eldeco-utopia",
      "eldeco-the-klasse",
      "eldeco-ananda"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. The expressway puts Noida's Sector 18 commercial district and the Mahamaya Flyover side within a straight drive, and the sector is surrounded by other established expressway-facing societies, schools and offices.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco The Studio, the starting point is the Studio Apartments layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector 93A</h2><p class="p-lead">Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. The expressway puts Noida's Sector 18 commercial district and the Mahamaya Flyover side within a straight drive, and the sector is surrounded by other established expressway-facing societies, schools and offices.</p><p class="p-lead">Eldeco The Studio is an address in this neighbourhood — Studio Apartments at Sector 93A, Expressway, Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco The Studio is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (Studio Apartments), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco The Studio, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-sylvan-view",
    "name": "Eldeco Sylvan View",
    "area": "Noida",
    "location": "Sector 93A, Expressway, Noida",
    "config": "3–4 BR Duplex Penthouses",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-sylvan-view",
    "overview": "Eldeco Sylvan View is a completed Eldeco Group residential project at Sector 93A, Expressway, Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-sylvan-view/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco Sylvan View ready to move?",
        "a": "Yes. Eldeco Sylvan View is a completed Eldeco Group residential project at Sector 93A, Expressway, Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco Sylvan View?",
        "a": "The price in Eldeco Sylvan View is on request — resale prices depend on the specific unit, its configuration (3–4 BR Duplex Penthouses), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco Sylvan View located?",
        "a": "Eldeco Sylvan View is located at Sector 93A, Expressway, Noida. Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco Sylvan View or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (3–4 BR Duplex Penthouses) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-live-by-the-greens",
      "eldeco-aamantran",
      "eldeco-edge",
      "eldeco-inspire",
      "eldeco-magnolia-park",
      "eldeco-the-studio",
      "eldeco-olympia",
      "eldeco-utopia",
      "eldeco-the-klasse",
      "eldeco-ananda"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. The expressway puts Noida's Sector 18 commercial district and the Mahamaya Flyover side within a straight drive, and the sector is surrounded by other established expressway-facing societies, schools and offices.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco Sylvan View, the starting point is the 3–4 BR Duplex Penthouses layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector 93A</h2><p class="p-lead">Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. The expressway puts Noida's Sector 18 commercial district and the Mahamaya Flyover side within a straight drive, and the sector is surrounded by other established expressway-facing societies, schools and offices.</p><p class="p-lead">Eldeco Sylvan View is an address in this neighbourhood — 3–4 BR Duplex Penthouses at Sector 93A, Expressway, Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco Sylvan View is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (3–4 BR Duplex Penthouses), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco Sylvan View, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-olympia",
    "name": "Eldeco Olympia",
    "area": "Noida",
    "location": "Sector 93A, Expressway, Noida",
    "config": "2–3 BR Luxury Apartments & Penthouses",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-olympia",
    "overview": "Eldeco Olympia is a completed Eldeco Group residential project at Sector 93A, Expressway, Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-olympia/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco Olympia ready to move?",
        "a": "Yes. Eldeco Olympia is a completed Eldeco Group residential project at Sector 93A, Expressway, Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco Olympia?",
        "a": "The price in Eldeco Olympia is on request — resale prices depend on the specific unit, its configuration (2–3 BR Luxury Apartments & Penthouses), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco Olympia located?",
        "a": "Eldeco Olympia is located at Sector 93A, Expressway, Noida. Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco Olympia or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (2–3 BR Luxury Apartments & Penthouses) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-live-by-the-greens",
      "eldeco-aamantran",
      "eldeco-edge",
      "eldeco-inspire",
      "eldeco-magnolia-park",
      "eldeco-the-studio",
      "eldeco-sylvan-view",
      "eldeco-utopia",
      "eldeco-the-klasse",
      "eldeco-ananda"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. The expressway puts Noida's Sector 18 commercial district and the Mahamaya Flyover side within a straight drive, and the sector is surrounded by other established expressway-facing societies, schools and offices.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco Olympia, the starting point is the 2–3 BR Luxury Apartments & Penthouses layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector 93A</h2><p class="p-lead">Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. The expressway puts Noida's Sector 18 commercial district and the Mahamaya Flyover side within a straight drive, and the sector is surrounded by other established expressway-facing societies, schools and offices.</p><p class="p-lead">Eldeco Olympia is an address in this neighbourhood — 2–3 BR Luxury Apartments & Penthouses at Sector 93A, Expressway, Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco Olympia is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (2–3 BR Luxury Apartments & Penthouses), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco Olympia, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-utopia",
    "name": "Eldeco Utopia",
    "area": "Noida",
    "location": "Sector 93A, Expressway, Noida",
    "config": "Premium Residences",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-utopia",
    "overview": "Eldeco Utopia is a completed Eldeco Group residential project at Sector 93A, Expressway, Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-utopia/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco Utopia ready to move?",
        "a": "Yes. Eldeco Utopia is a completed Eldeco Group residential project at Sector 93A, Expressway, Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco Utopia?",
        "a": "The price in Eldeco Utopia is on request — resale prices depend on the specific unit, its configuration (Premium Residences), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco Utopia located?",
        "a": "Eldeco Utopia is located at Sector 93A, Expressway, Noida. Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco Utopia or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (Premium Residences) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-live-by-the-greens",
      "eldeco-aamantran",
      "eldeco-edge",
      "eldeco-inspire",
      "eldeco-magnolia-park",
      "eldeco-the-studio",
      "eldeco-sylvan-view",
      "eldeco-olympia",
      "eldeco-the-klasse",
      "eldeco-ananda"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. The expressway puts Noida's Sector 18 commercial district and the Mahamaya Flyover side within a straight drive, and the sector is surrounded by other established expressway-facing societies, schools and offices.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco Utopia, the starting point is the Premium Residences layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector 93A</h2><p class="p-lead">Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. The expressway puts Noida's Sector 18 commercial district and the Mahamaya Flyover side within a straight drive, and the sector is surrounded by other established expressway-facing societies, schools and offices.</p><p class="p-lead">Eldeco Utopia is an address in this neighbourhood — Premium Residences at Sector 93A, Expressway, Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco Utopia is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (Premium Residences), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco Utopia, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-the-klasse",
    "name": "Eldeco The Klasse",
    "area": "Noida",
    "location": "Sector 93A, Expressway, Noida",
    "config": "Premium Residences",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-the-klasse",
    "overview": "Eldeco The Klasse is a completed Eldeco Group residential project at Sector 93A, Expressway, Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-the-klasse/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco The Klasse ready to move?",
        "a": "Yes. Eldeco The Klasse is a completed Eldeco Group residential project at Sector 93A, Expressway, Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco The Klasse?",
        "a": "The price in Eldeco The Klasse is on request — resale prices depend on the specific unit, its configuration (Premium Residences), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco The Klasse located?",
        "a": "Eldeco The Klasse is located at Sector 93A, Expressway, Noida. Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco The Klasse or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (Premium Residences) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-live-by-the-greens",
      "eldeco-aamantran",
      "eldeco-edge",
      "eldeco-inspire",
      "eldeco-magnolia-park",
      "eldeco-the-studio",
      "eldeco-sylvan-view",
      "eldeco-olympia",
      "eldeco-utopia",
      "eldeco-ananda"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. The expressway puts Noida's Sector 18 commercial district and the Mahamaya Flyover side within a straight drive, and the sector is surrounded by other established expressway-facing societies, schools and offices.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco The Klasse, the starting point is the Premium Residences layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector 93A</h2><p class="p-lead">Sector 93A sits along the Noida–Greater Noida Expressway, one of the city's most developed residential corridors. The expressway puts Noida's Sector 18 commercial district and the Mahamaya Flyover side within a straight drive, and the sector is surrounded by other established expressway-facing societies, schools and offices.</p><p class="p-lead">Eldeco The Klasse is an address in this neighbourhood — Premium Residences at Sector 93A, Expressway, Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco The Klasse is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (Premium Residences), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco The Klasse, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-ananda",
    "name": "Eldeco Ananda",
    "area": "Noida",
    "location": "Sector 48, Noida",
    "config": "Premium Homes",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-ananda",
    "overview": "Eldeco Ananda is a completed Eldeco Group residential project at Sector 48, Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-ananda/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco Ananda ready to move?",
        "a": "Yes. Eldeco Ananda is a completed Eldeco Group residential project at Sector 48, Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco Ananda?",
        "a": "The price in Eldeco Ananda is on request — resale prices depend on the specific unit, its configuration (Premium Homes), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco Ananda located?",
        "a": "Eldeco Ananda is located at Sector 48, Noida. Sector 48 is a central Noida residential sector, close to the City Centre side and the Sector 18 commercial district. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco Ananda or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (Premium Homes) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-live-by-the-greens",
      "eldeco-aamantran",
      "eldeco-edge",
      "eldeco-inspire",
      "eldeco-magnolia-park",
      "eldeco-the-studio",
      "eldeco-sylvan-view",
      "eldeco-olympia",
      "eldeco-utopia",
      "eldeco-the-klasse"
    ],
    "completedHtml": {
      "overviewExtra": '<p class="p-lead">Sector 48 is a central Noida residential sector, close to the City Centre side and the Sector 18 commercial district. It is a low-density, largely built-up neighbourhood with markets, schools and metro connectivity on the Blue Line corridor in the surrounding sectors.</p>\n<p class="p-lead">For buyers and tenants looking at Eldeco Ananda, the starting point is the Premium Homes layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>',
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Living in Sector 48</h2><p class="p-lead">Sector 48 is a central Noida residential sector, close to the City Centre side and the Sector 18 commercial district. It is a low-density, largely built-up neighbourhood with markets, schools and metro connectivity on the Blue Line corridor in the surrounding sectors.</p><p class="p-lead">Eldeco Ananda is an address in this neighbourhood — Premium Homes at Sector 48, Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>'
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco Ananda is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (Premium Homes), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco Ananda, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-mystic-greens",
    "name": "Eldeco Mystic Greens",
    "area": "Greater Noida",
    "location": "Sector Omicron 1, Greater Noida",
    "config": "2 & 3 BR Apartments",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-mystic-greens",
    "overview": "Eldeco Mystic Greens is a completed Eldeco Group residential project at Sector Omicron 1, Greater Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-mystic-greens/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco Mystic Greens ready to move?",
        "a": "Yes. Eldeco Mystic Greens is a completed Eldeco Group residential project at Sector Omicron 1, Greater Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco Mystic Greens?",
        "a": "The price in Eldeco Mystic Greens is on request — resale prices depend on the specific unit, its configuration (2 & 3 BR Apartments), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco Mystic Greens located?",
        "a": "Eldeco Mystic Greens is located at Sector Omicron 1, Greater Noida. Sector Omicron 1 is a residential pocket of Greater Noida near the Pari Chowk side, the city's main commercial and transit hub. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco Mystic Greens or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (2 & 3 BR Apartments) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-la-vida-bella",
      "eldeco-7-peaks-residences",
      "eldeco-golf-view-apartments",
      "eldeco-the-castle",
      "eldeco-riviera",
      "eldeco-residency-greens",
      "eldeco-green-meadows"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector Omicron 1 is a residential pocket of Greater Noida near the Pari Chowk side, the city's main commercial and transit hub. The surrounding Alpha and Beta sectors hold schools, markets and hospitals, and the Aqua Line metro and the Noida–Greater Noida Expressway serve the area.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco Mystic Greens, the starting point is the 2 & 3 BR Apartments layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector Omicron 1</h2><p class="p-lead">Sector Omicron 1 is a residential pocket of Greater Noida near the Pari Chowk side, the city's main commercial and transit hub. The surrounding Alpha and Beta sectors hold schools, markets and hospitals, and the Aqua Line metro and the Noida–Greater Noida Expressway serve the area.</p><p class="p-lead">Eldeco Mystic Greens is an address in this neighbourhood — 2 & 3 BR Apartments at Sector Omicron 1, Greater Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco Mystic Greens is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (2 & 3 BR Apartments), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco Mystic Greens, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-golf-view-apartments",
    "name": "Eldeco Golf View Apartments",
    "area": "Greater Noida",
    "location": "Sector Omega 1, Greater Noida",
    "config": "Residential Apartments",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-golf-view-apartments",
    "overview": "Eldeco Golf View Apartments is a completed Eldeco Group residential project at Sector Omega 1, Greater Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-golf-view-apartments/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco Golf View Apartments ready to move?",
        "a": "Yes. Eldeco Golf View Apartments is a completed Eldeco Group residential project at Sector Omega 1, Greater Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco Golf View Apartments?",
        "a": "The price in Eldeco Golf View Apartments is on request — resale prices depend on the specific unit, its configuration (Residential Apartments), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco Golf View Apartments located?",
        "a": "Eldeco Golf View Apartments is located at Sector Omega 1, Greater Noida. Sector Omega 1 is a green, low-density residential pocket of Greater Noida near the city's golf-course greens and the Pari Chowk commercial belt. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco Golf View Apartments or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (Residential Apartments) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-la-vida-bella",
      "eldeco-7-peaks-residences",
      "eldeco-mystic-greens",
      "eldeco-the-castle",
      "eldeco-riviera",
      "eldeco-residency-greens",
      "eldeco-green-meadows"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector Omega 1 is a green, low-density residential pocket of Greater Noida near the city's golf-course greens and the Pari Chowk commercial belt. Wide roads, parks and established neighbouring sectors make it a quieter alternative to the denser expressway corridors, while remaining connected to Noida via the expressway.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco Golf View Apartments, the starting point is the Residential Apartments layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector Omega 1</h2><p class="p-lead">Sector Omega 1 is a green, low-density residential pocket of Greater Noida near the city's golf-course greens and the Pari Chowk commercial belt. Wide roads, parks and established neighbouring sectors make it a quieter alternative to the denser expressway corridors, while remaining connected to Noida via the expressway.</p><p class="p-lead">Eldeco Golf View Apartments is an address in this neighbourhood — Residential Apartments at Sector Omega 1, Greater Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco Golf View Apartments is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (Residential Apartments), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco Golf View Apartments, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-the-castle",
    "name": "Eldeco The Castle",
    "area": "Greater Noida",
    "location": "Sector Pi, Greater Noida",
    "config": "3 BHK Residential Apartments",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-the-castle",
    "overview": "Eldeco The Castle is a completed Eldeco Group residential project at Sector Pi, Greater Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-the-castle/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco The Castle ready to move?",
        "a": "Yes. Eldeco The Castle is a completed Eldeco Group residential project at Sector Pi, Greater Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco The Castle?",
        "a": "The price in Eldeco The Castle is on request — resale prices depend on the specific unit, its configuration (3 BHK Residential Apartments), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco The Castle located?",
        "a": "Eldeco The Castle is located at Sector Pi, Greater Noida. Sector Pi lies in eastern Greater Noida, in the Pari Chowk–Kasna side of the city. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco The Castle or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (3 BHK Residential Apartments) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-la-vida-bella",
      "eldeco-7-peaks-residences",
      "eldeco-mystic-greens",
      "eldeco-golf-view-apartments",
      "eldeco-riviera",
      "eldeco-residency-greens",
      "eldeco-green-meadows"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector Pi lies in eastern Greater Noida, in the Pari Chowk–Kasna side of the city. It is an established residential sector with schools, markets and the city's commercial belt in the surrounding area, connected to Noida through the Noida–Greater Noida Expressway and the link road network.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco The Castle, the starting point is the 3 BHK Residential Apartments layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector Pi</h2><p class="p-lead">Sector Pi lies in eastern Greater Noida, in the Pari Chowk–Kasna side of the city. It is an established residential sector with schools, markets and the city's commercial belt in the surrounding area, connected to Noida through the Noida–Greater Noida Expressway and the link road network.</p><p class="p-lead">Eldeco The Castle is an address in this neighbourhood — 3 BHK Residential Apartments at Sector Pi, Greater Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco The Castle is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (3 BHK Residential Apartments), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco The Castle, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-riviera",
    "name": "Eldeco Riviera",
    "area": "Greater Noida",
    "location": "Sector Pi, Greater Noida",
    "config": "2 & 3 BHK Apartments",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-riviera",
    "overview": "Eldeco Riviera is a completed Eldeco Group residential project at Sector Pi, Greater Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-riviera/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco Riviera ready to move?",
        "a": "Yes. Eldeco Riviera is a completed Eldeco Group residential project at Sector Pi, Greater Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco Riviera?",
        "a": "The price in Eldeco Riviera is on request — resale prices depend on the specific unit, its configuration (2 & 3 BHK Apartments), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco Riviera located?",
        "a": "Eldeco Riviera is located at Sector Pi, Greater Noida. Sector Pi lies in eastern Greater Noida, in the Pari Chowk–Kasna side of the city. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco Riviera or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (2 & 3 BHK Apartments) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-la-vida-bella",
      "eldeco-7-peaks-residences",
      "eldeco-mystic-greens",
      "eldeco-golf-view-apartments",
      "eldeco-the-castle",
      "eldeco-residency-greens",
      "eldeco-green-meadows"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector Pi lies in eastern Greater Noida, in the Pari Chowk–Kasna side of the city. It is an established residential sector with schools, markets and the city's commercial belt in the surrounding area, connected to Noida through the Noida–Greater Noida Expressway and the link road network.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco Riviera, the starting point is the 2 & 3 BHK Apartments layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector Pi</h2><p class="p-lead">Sector Pi lies in eastern Greater Noida, in the Pari Chowk–Kasna side of the city. It is an established residential sector with schools, markets and the city's commercial belt in the surrounding area, connected to Noida through the Noida–Greater Noida Expressway and the link road network.</p><p class="p-lead">Eldeco Riviera is an address in this neighbourhood — 2 & 3 BHK Apartments at Sector Pi, Greater Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco Riviera is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (2 & 3 BHK Apartments), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco Riviera, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-residency-greens",
    "name": "Eldeco Residency Greens",
    "area": "Greater Noida",
    "location": "Sector Pi, Greater Noida",
    "config": "Residential Apartments",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-residency-greens",
    "overview": "Eldeco Residency Greens is a completed Eldeco Group residential project at Sector Pi, Greater Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-residency-greens/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco Residency Greens ready to move?",
        "a": "Yes. Eldeco Residency Greens is a completed Eldeco Group residential project at Sector Pi, Greater Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco Residency Greens?",
        "a": "The price in Eldeco Residency Greens is on request — resale prices depend on the specific unit, its configuration (Residential Apartments), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco Residency Greens located?",
        "a": "Eldeco Residency Greens is located at Sector Pi, Greater Noida. Sector Pi lies in eastern Greater Noida, in the Pari Chowk–Kasna side of the city. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco Residency Greens or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (Residential Apartments) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-la-vida-bella",
      "eldeco-7-peaks-residences",
      "eldeco-mystic-greens",
      "eldeco-golf-view-apartments",
      "eldeco-the-castle",
      "eldeco-riviera",
      "eldeco-green-meadows"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector Pi lies in eastern Greater Noida, in the Pari Chowk–Kasna side of the city. It is an established residential sector with schools, markets and the city's commercial belt in the surrounding area, connected to Noida through the Noida–Greater Noida Expressway and the link road network.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco Residency Greens, the starting point is the Residential Apartments layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector Pi</h2><p class="p-lead">Sector Pi lies in eastern Greater Noida, in the Pari Chowk–Kasna side of the city. It is an established residential sector with schools, markets and the city's commercial belt in the surrounding area, connected to Noida through the Noida–Greater Noida Expressway and the link road network.</p><p class="p-lead">Eldeco Residency Greens is an address in this neighbourhood — Residential Apartments at Sector Pi, Greater Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco Residency Greens is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (Residential Apartments), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco Residency Greens, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  },
  {
    "slug": "eldeco-green-meadows",
    "name": "Eldeco Green Meadows",
    "area": "Greater Noida",
    "location": "Sector Pi, Greater Noida",
    "config": "Residential Apartments",
    "status": "Completed",
    "rera": "",
    "launch": "",
    "official": "https://www.eldecogroup.com/residential/eldeco-green-meadows",
    "overview": "Eldeco Green Meadows is a completed Eldeco Group residential project at Sector Pi, Greater Noida, listed under Completed Projects on the official Eldeco Group website. For resale, rental or current availability enquiries, contact us on call or WhatsApp.",
    "amenities": [],
    "locationAdv": [],
    "extraLabel": "",
    "images": {
      "hero": "/assets/images/projects/eldeco-green-meadows/hero.webp",
      "gallery": [],
      "extra": ""
    },
    "faqs": [
      {
        "q": "Is Eldeco Green Meadows ready to move?",
        "a": "Yes. Eldeco Green Meadows is a completed Eldeco Group residential project at Sector Pi, Greater Noida, listed under Completed Projects on the official Eldeco Group website. Homes here are available through resale, and rental units come up from time to time."
      },
      {
        "q": "What is the price of a home in Eldeco Green Meadows?",
        "a": "The price in Eldeco Green Meadows is on request — resale prices depend on the specific unit, its configuration (Residential Apartments), floor and furnishing. Call or WhatsApp us on +91 8799756026 to get the asking price for the units currently available."
      },
      {
        "q": "Where is Eldeco Green Meadows located?",
        "a": "Eldeco Green Meadows is located at Sector Pi, Greater Noida. Sector Pi lies in eastern Greater Noida, in the Pari Chowk–Kasna side of the city. Enquire on call or WhatsApp for directions and to arrange a site visit."
      },
      {
        "q": "How can I enquire about Eldeco Green Meadows or arrange a visit?",
        "a": "Call us on +91 8799756026 or use the WhatsApp button on this page. Tell us the configuration you are looking for (Residential Apartments) and whether you want to buy or rent, and we will confirm availability and schedule your visit."
      }
    ],
    "related": [
      "eldeco-la-vida-bella",
      "eldeco-7-peaks-residences",
      "eldeco-mystic-greens",
      "eldeco-golf-view-apartments",
      "eldeco-the-castle",
      "eldeco-riviera",
      "eldeco-residency-greens"
    ],
    "completedHtml": {
      "overviewExtra": `<p class="p-lead">Sector Pi lies in eastern Greater Noida, in the Pari Chowk–Kasna side of the city. It is an established residential sector with schools, markets and the city's commercial belt in the surrounding area, connected to Noida through the Noida–Greater Noida Expressway and the link road network.</p>
<p class="p-lead">For buyers and tenants looking at Eldeco Green Meadows, the starting point is the Residential Apartments layouts already delivered here. Resale and rental availability in a completed project changes frequently, so confirm the live options on call or WhatsApp before planning a visit.</p>`,
      "locality": {
        "attrs": 'id="locality" class="p-sec"',
        "html": `<div class="wrap"><h2 class="p-heading">Living in Sector Pi</h2><p class="p-lead">Sector Pi lies in eastern Greater Noida, in the Pari Chowk–Kasna side of the city. It is an established residential sector with schools, markets and the city's commercial belt in the surrounding area, connected to Noida through the Noida–Greater Noida Expressway and the link road network.</p><p class="p-lead">Eldeco Green Meadows is an address in this neighbourhood — Residential Apartments at Sector Pi, Greater Noida. Because the project is complete and occupied, day-to-day conveniences, society maintenance and the actual living experience can be seen as they are during a site visit, rather than imagined from a brochure.</p></div>`
      },
      "resale": {
        "attrs": 'id="resale" class="p-sec p-loc-sec"',
        "html": '<div class="wrap"><h2 class="p-heading">Resale, Rental &amp; Availability</h2>\n<p class="p-lead">Eldeco Green Meadows is a completed Eldeco Group project, so there is no developer inventory on sale here — homes change hands through resale, and units also come up for rent from time to time. Availability depends on the configuration (Residential Apartments), the tower and floor, and whether a unit is furnished, so current options are confirmed on enquiry rather than listed as fixed stock.</p>\n<p class="p-lead">Tell us your configuration and budget on call or WhatsApp, and we will confirm which resale or rental options are currently available in Eldeco Green Meadows, share the asking price or rent for those specific units, and arrange a visit so you can inspect the actual home and the society before deciding.</p></div>'
      }
    }
  }
];
const CONTENT = {
  "home": {
    "title": "Eldeco Group Projects in Noida, Greater Noida & Yamuna Expressway |  ",
    "desc": "Explore Eldeco Group residential projects in Noida, Greater Noida & Yamuna Expressway — Live By The Greens, La Vida Bella, 7 Peaks, Echoes of Eden, Whispers of Wonder, Ballads of Bliss & more. RERA details, price on request, enquire on WhatsApp.",
    "ogImage": "https://www.eldecogrp.com/assets/images/projects/eldeco-live-by-the-greens/hero.webp",
    "graph": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://www.eldecogrp.com/#website",
          "url": "https://www.eldecogrp.com/",
          "name": "Eldeco Group Projects —  ",
          "inLanguage": "en-IN",
          "potentialAction": {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": "https://www.eldecogrp.com/?q={search_term_string}"
            },
            "query-input": "required name=search_term_string"
          }
        },
        {
          "@type": [
            "Organization",
            "RealEstateAgent"
          ],
          "@id": "https://www.eldecogrp.com/#organization",
          "name": "Eldeco Group Projects —  ",
          "url": "https://www.eldecogrp.com/",
          "logo": "https://www.eldecogrp.com/assets/images/logo/eldeco-logo.png",
          "image": "https://www.eldecogrp.com/assets/images/logo/eldeco-logo.png",
          "telephone": "+91-8799756026",
          "areaServed": [
            "Noida",
            "Greater Noida",
            "Yamuna Expressway"
          ],
          "description": "  for Eldeco Group projects in Noida, Greater Noida and Yamuna Expressway. This is not the official Eldeco Group website."
        },
        {
          "@type": "ItemList",
          "@id": "https://www.eldecogrp.com/projects.html#projects",
          "name": "Eldeco Group Projects in Noida, Greater Noida & Yamuna Expressway",
          "numberOfItems": 23,
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Eldeco Live By The Greens",
              "url": "https://www.eldecogrp.com/projects/eldeco-live-by-the-greens.html"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Eldeco La Vida Bella",
              "url": "https://www.eldecogrp.com/projects/eldeco-la-vida-bella.html"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Eldeco 7 Peaks Residences",
              "url": "https://www.eldecogrp.com/projects/eldeco-7-peaks-residences.html"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "Eldeco Echoes Of Eden",
              "url": "https://www.eldecogrp.com/projects/eldeco-echoes-of-eden.html"
            },
            {
              "@type": "ListItem",
              "position": 5,
              "name": "Eldeco Whispers Of Wonder",
              "url": "https://www.eldecogrp.com/projects/eldeco-whispers-of-wonder.html"
            },
            {
              "@type": "ListItem",
              "position": 6,
              "name": "Eldeco Ballads Of Bliss",
              "url": "https://www.eldecogrp.com/projects/eldeco-ballads-of-bliss.html"
            },
            {
              "@type": "ListItem",
              "position": 7,
              "name": "Eldeco Aamantran",
              "url": "https://www.eldecogrp.com/projects/eldeco-aamantran.html"
            },
            {
              "@type": "ListItem",
              "position": 8,
              "name": "Eldeco Edge",
              "url": "https://www.eldecogrp.com/projects/eldeco-edge.html"
            },
            {
              "@type": "ListItem",
              "position": 9,
              "name": "Eldeco Inspire",
              "url": "https://www.eldecogrp.com/projects/eldeco-inspire.html"
            },
            {
              "@type": "ListItem",
              "position": 10,
              "name": "Eldeco Magnolia Park",
              "url": "https://www.eldecogrp.com/projects/eldeco-magnolia-park.html"
            },
            {
              "@type": "ListItem",
              "position": 11,
              "name": "Eldeco The Studio",
              "url": "https://www.eldecogrp.com/projects/eldeco-the-studio.html"
            },
            {
              "@type": "ListItem",
              "position": 12,
              "name": "Eldeco Sylvan View",
              "url": "https://www.eldecogrp.com/projects/eldeco-sylvan-view.html"
            },
            {
              "@type": "ListItem",
              "position": 13,
              "name": "Eldeco Olympia",
              "url": "https://www.eldecogrp.com/projects/eldeco-olympia.html"
            },
            {
              "@type": "ListItem",
              "position": 14,
              "name": "Eldeco Utopia",
              "url": "https://www.eldecogrp.com/projects/eldeco-utopia.html"
            },
            {
              "@type": "ListItem",
              "position": 15,
              "name": "Eldeco The Klasse",
              "url": "https://www.eldecogrp.com/projects/eldeco-the-klasse.html"
            },
            {
              "@type": "ListItem",
              "position": 16,
              "name": "Eldeco Ananda",
              "url": "https://www.eldecogrp.com/projects/eldeco-ananda.html"
            },
            {
              "@type": "ListItem",
              "position": 17,
              "name": "Eldeco Mystic Greens",
              "url": "https://www.eldecogrp.com/projects/eldeco-mystic-greens.html"
            },
            {
              "@type": "ListItem",
              "position": 18,
              "name": "Eldeco Golf View Apartments",
              "url": "https://www.eldecogrp.com/projects/eldeco-golf-view-apartments.html"
            },
            {
              "@type": "ListItem",
              "position": 19,
              "name": "Eldeco The Castle",
              "url": "https://www.eldecogrp.com/projects/eldeco-the-castle.html"
            },
            {
              "@type": "ListItem",
              "position": 20,
              "name": "Eldeco Riviera",
              "url": "https://www.eldecogrp.com/projects/eldeco-riviera.html"
            },
            {
              "@type": "ListItem",
              "position": 21,
              "name": "Eldeco Residency Greens",
              "url": "https://www.eldecogrp.com/projects/eldeco-residency-greens.html"
            },
            {
              "@type": "ListItem",
              "position": 22,
              "name": "Eldeco Green Meadows",
              "url": "https://www.eldecogrp.com/projects/eldeco-green-meadows.html"
            },
            {
              "@type": "ListItem",
              "position": 23,
              "name": "Eldeco Quintessence",
              "url": "https://www.eldecogrp.com/projects/eldeco-quintessence.html"
            }
          ]
        }
      ]
    }
  },
  "areas": [
    {
      "slug": "noida",
      "area": "Noida",
      "title": "Eldeco Projects in Noida — Flats in Sector 150, 93A, 119 & More |  ",
      "desc": "Explore Eldeco Group projects in Noida — Live By The Greens in Sector 150 (ongoing) plus completed Eldeco homes in Sector 119, Sector 93A Expressway and Sector 48. RERA details, price on request, enquire on WhatsApp.",
      "ogImage": "https://www.eldecogrp.com/assets/images/projects/eldeco-live-by-the-greens/hero.webp",
      "h1": "Eldeco Projects in Noida",
      "lead": "11 Eldeco Group residential projects in Noida — with official RERA details, amenities, location advantages and price on request.",
      "introHtml": "<p>Eldeco Group — North India&#x27;s trusted developer since 1985, with 200+ projects delivered and 30,000+ happy families — has 11 residential projects listed in Noida. The current offering is Eldeco Live By The Greens in Sector 150, Noida&#x27;s low-density green sector, offering 2 &amp; 3 BR apartments (RERA: PI-UPRERAPRJ15172, PII-UPRERAPRJ121123, PIII-UPRERAPRJ575706). Sector 150 sits 3–4 km from the Noida Sector 148 Metro Station (Aqua Line) and the Noida–Greater Noida Expressway, and about 20 km from the upcoming Jewar (Noida International) Airport.</p><p>Eldeco&#x27;s completed Noida portfolio covers Sector 119 (Aamantran, Edge, Inspire and Magnolia Park), Sector 93A on the Expressway (The Studio, Sylvan View, Olympia, Utopia and The Klasse) and Sector 48 (Ananda) — configurations range from studio and 1–2 BR apartments to 3–4 BR duplex penthouses. Compare every project below and enquire on WhatsApp for resale/availability updates, floor plans and site visits.</p>"
    },
    {
      "slug": "greater-noida",
      "area": "Greater Noida",
      "title": "Eldeco Projects in Greater Noida — Flats in Sector 12, Omicron 1A & Sector Pi |  ",
      "desc": "Explore Eldeco Group projects in Greater Noida — La Vida Bella in Sector 12, new-launch 7 Peaks Residences in Omicron 1A, plus completed homes in Omicron 1, Omega 1 and Sector Pi. RERA details, price on request, enquire on WhatsApp.",
      "ogImage": "https://www.eldecogrp.com/assets/images/projects/eldeco-la-vida-bella/hero.webp",
      "h1": "Eldeco Projects in Greater Noida",
      "lead": "9 Eldeco Group residential projects in Greater Noida — with official RERA details, amenities, location advantages and price on request.",
      "introHtml": "<p>Eldeco Group — developing homes across North India since 1985, with 200+ projects delivered and 30,000+ happy families — has 8 residential projects listed in Greater Noida. The ongoing Eldeco La Vida Bella in Sector 12 offers 3 &amp; 4 BR premium residences (RERA: UPRERAPRJ136219/04/2024), just 0.1 km from the Noida–Greater Noida Link Road and 5 km from Knowledge Park V. The new-launch Eldeco 7 Peaks Residences in Omicron 1A offers 3 &amp; 4 BR oxy-rich residences (RERA: UPRERAPRJ106523/01/2026), 6 km from Delta 1 Metro Station and 7.7 km from Pari Chowk Metro Station.</p><p>Eldeco&#x27;s completed Greater Noida projects include Mystic Greens (Omicron 1), Golf View Apartments (Omega 1) and The Castle, Riviera, Residency Greens and Green Meadows in Sector Pi. Compare configurations, amenities and location advantages on each project page, and enquire on WhatsApp for the latest price and availability.</p>"
    },
    {
      "slug": "yamuna-expressway",
      "area": "Yamuna Expressway",
      "title": "Eldeco Projects on Yamuna Expressway — New Launch Flats in Sector 22D near Jewar Airport |  ",
      "desc": "Explore Eldeco Group new-launch projects on Yamuna Expressway — Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss in Sector 22D, near Jaypee Sports City and Buddha International Circuit. RERA details, price on request, enquire on WhatsApp.",
      "ogImage": "https://www.eldecogrp.com/assets/images/projects/eldeco-echoes-of-eden/hero.webp",
      "h1": "Eldeco Projects on Yamuna Expressway",
      "lead": "3 Eldeco Group residential projects in Yamuna Expressway — with official RERA details, amenities, location advantages and price on request.",
      "introHtml": "<p>Eldeco Group has launched three residential projects in Sector 22D on the Yamuna Expressway, Greater Noida — Eldeco Echoes Of Eden (RERA: UPRERAPRJ125342/02/2026), Eldeco Whispers Of Wonder (RERA: UPRERAPRJ752382/09/2025) and Eldeco Ballads Of Bliss (RERA: UPRERAPRJ921261/05/2025). All three offer 3 BR air-conditioned homes in a fast-growing corridor shaped by the upcoming Noida International Airport.</p><p>Sector 22D sits 0.5 km from Jaypee Sports City and about 3 km from the Buddha International Circuit, with Gaurs International School (5.3 km), Galgotias University (5.9 km) and Kailash Hospital (4.5 km) in the neighbourhood. Ballads Of Bliss lists the Noida International Airport at 32.5 km. Compare the three projects below and enquire on WhatsApp for prices, floor plans and site visits.</p>"
    }
  ],
  "about": {
    "title": "About Eldeco Group | Since 1985, 200+ Projects Delivered",
    "desc": "About Eldeco Group — North India developer since 1985 with 200+ projects delivered and 30,000+ families. Noida, Greater Noida & Yamuna Expressway projects via an  .",
    "ogImage": "https://www.eldecogrp.com/assets/images/logo/eldeco-logo.png"
  },
  "contact": {
    "title": "Contact Us | Eldeco Projects Noida — Call & WhatsApp 8799756026",
    "desc": "Contact our team for Eldeco Group projects in Noida, Greater Noida & Yamuna Expressway. Call or WhatsApp +91 8799756026 for price, floor plans and site visits.",
    "ogImage": "https://www.eldecogrp.com/assets/images/logo/eldeco-logo.png"
  },
  "notFound": {
    "title": "Page Not Found | Eldeco Projects",
    "desc": "The page you are looking for does not exist.",
    "ogImage": "https://www.eldecogrp.com/assets/images/logo/eldeco-logo.png"
  },
  "imageDims": {
    "/assets/images/projects/eldeco-live-by-the-greens/hero.webp": [
      1920,
      1080
    ],
    "/assets/images/projects/eldeco-la-vida-bella/hero.webp": [
      1920,
      1080
    ],
    "/assets/images/projects/eldeco-7-peaks-residences/hero.webp": [
      1920,
      1080
    ],
    "/assets/images/projects/eldeco-echoes-of-eden/hero.webp": [
      2e3,
      1193
    ],
    "/assets/images/projects/eldeco-whispers-of-wonder/hero.webp": [
      825,
      608
    ],
    "/assets/images/projects/eldeco-ballads-of-bliss/hero.webp": [
      1920,
      1080
    ],
    "/assets/images/projects/eldeco-aamantran/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-edge/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-inspire/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-magnolia-park/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-the-studio/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-sylvan-view/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-olympia/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-utopia/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-the-klasse/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-ananda/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-mystic-greens/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-golf-view-apartments/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-the-castle/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-riviera/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-residency-greens/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-green-meadows/hero.webp": [
      1084,
      835
    ],
    "/assets/images/projects/eldeco-quintessence/gallery-1.webp": [
      1400,
      732
    ],
    "/assets/images/projects/completed-banner.webp": [
      1258,
      817
    ]
  },
  "areaSlugs": {
    "Noida": "noida",
    "Greater Noida": "greater-noida",
    "Yamuna Expressway": "yamuna-expressway"
  }
};
const STATUS_ORDER = { "New Launch": 0, Ongoing: 1, Completed: 2 };
const byStatus = (a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
function bhkSet(config) {
  const set = /* @__PURE__ */ new Set();
  const range = config.match(/(\d)\s*[–-]\s*(\d)\s*(?:BR|BHK)/i);
  if (range) {
    for (let n = Number(range[1]); n <= Number(range[2]); n++) set.add(n);
    return set;
  }
  for (const m of config.matchAll(/(\d)\s*(?:&|BR|BHK)/gi)) set.add(Number(m[1]));
  return set;
}
const isNewLaunch = (p) => p.status === "New Launch";
const isLive = (p) => p.status === "New Launch" || p.status === "Ongoing";
const inArea = (area) => (p) => p.area === area;
const hasBhk = (n) => (p) => bhkSet(p.config).has(n);
const isResidential = () => true;
const isCommercial = () => false;
function pick(filter) {
  return PROJECTS.filter(filter).sort(byStatus);
}
const NOIDA_2BHK_FAQS = [
  {
    q: "What is the price of a 2 BHK flat in Noida?",
    a: "The price of a 2 BHK flat in Noida varies based on the location, project, configuration and possession status. For the latest price and availability, you can get in touch with our team on 8799756026."
  },
  {
    q: "Which sectors are best for buying a 2 BHK flat in Noida?",
    a: "Sector 150, Sector 119 and the Noida Expressway belt (including Sector 93A) are the locations where Eldeco 2 BHK options are available on this page. The right sector depends on your budget, workplace connectivity and whether you want an ongoing or a ready-to-move home."
  },
  {
    q: "Are ready-to-move 2 BHK flats available in Noida?",
    a: "Yes — completed Eldeco projects in Sector 119 and Sector 93A may have ready-to-move or resale 2 BHK options, subject to current availability. Call or WhatsApp 8799756026 to check before planning a visit."
  },
  {
    q: "Which Eldeco projects offer 2 BHK apartments in Noida?",
    a: "Eldeco Live By The Greens (Sector 150, ongoing), Eldeco Aamantran, Eldeco Edge and Eldeco Inspire (Sector 119, completed) and Eldeco Olympia (Sector 93A Expressway, completed) offer 2 BHK configurations."
  },
  {
    q: "What are the key things to check before buying a 2 BHK apartment?",
    a: "Check the project's RERA registration at up-rera.in, carpet area, total cost including stamp duty and registration, possession or occupancy status, maintenance charges and connectivity to metro, schools and hospitals."
  }
];
const NOIDA_3BHK_FAQS = [
  {
    q: "What is the price of a 3 BHK flat in Noida?",
    a: "The price of a 3 BHK flat in Noida varies based on the location, project, configuration and possession status. Prices on this page are on request — for the latest price and availability, get in touch with our team on 8799756026."
  },
  {
    q: "Which sectors are best for buying a 3 BHK flat in Noida?",
    a: "Sector 150 (ongoing Live By The Greens), Sector 119 (completed Aamantran and Inspire) and Sector 93A Expressway (completed Olympia and Sylvan View) are the locations where Eldeco 3 BHK options are available on this page."
  },
  {
    q: "Are ready-to-move 3 BHK flats available in Noida?",
    a: "Yes — completed Eldeco projects in Sector 119 and Sector 93A may have ready-to-move or resale 3 BHK options, subject to current availability. Call or WhatsApp 8799756026 to check before planning a visit."
  },
  {
    q: "Which Eldeco projects offer 3 BHK apartments in Noida?",
    a: "Eldeco Live By The Greens (Sector 150, ongoing), Eldeco Aamantran and Eldeco Inspire (Sector 119, completed), and Eldeco Sylvan View and Eldeco Olympia (Sector 93A Expressway, completed) offer 3 BHK configurations."
  },
  {
    q: "What are the key things to check before buying a 3 BHK apartment?",
    a: "Check the project's RERA registration at up-rera.in, carpet area, total cost including stamp duty and registration, possession or occupancy status, maintenance charges and connectivity to metro, schools and hospitals."
  }
];
const GREATER_NOIDA_3BHK_FAQS = [
  {
    q: "What is the price of a 3 BHK flat in Greater Noida?",
    a: "The price of a 3 BHK flat in Greater Noida varies based on the location, project, configuration and possession status. Prices on this page are on request — for the latest price and availability, get in touch with our team on 8799756026."
  },
  {
    q: "Which Eldeco 3 BHK projects are new launches in Greater Noida?",
    a: "Eldeco 7 Peaks Residences in Omicron 1A and Eldeco Quintessence in Sigma 3 are the new launch 3 BHK projects on this page. Eldeco La Vida Bella in Sector 12 is ongoing."
  },
  {
    q: "Are ready-to-move 3 BHK flats available in Greater Noida?",
    a: "Yes — completed Eldeco projects in Sector Omicron 1 and Sector Pi may have ready-to-move or resale 3 BHK options, subject to current availability. Call or WhatsApp 8799756026 to check before planning a visit."
  },
  {
    q: "Which Eldeco projects offer 3 BHK apartments in Greater Noida?",
    a: "Eldeco 7 Peaks Residences (Omicron 1A, new launch), Eldeco Quintessence (Sigma 3, new launch), Eldeco La Vida Bella (Sector 12, ongoing), Eldeco Mystic Greens (Sector Omicron 1, completed), and Eldeco The Castle and Eldeco Riviera (Sector Pi, completed) offer 3 BHK configurations."
  },
  {
    q: "What are the key things to check before buying a 3 BHK apartment?",
    a: "Check the project's RERA registration at up-rera.in, carpet area, total cost including stamp duty and registration, possession or occupancy status, maintenance charges and connectivity to metro, schools and hospitals."
  }
];
const LANDING_PAGES = [
  {
    slug: "eldeco-new-launch-projects-in-greater-noida",
    label: "Eldeco New Launch Projects in Greater Noida",
    h1: "Eldeco New Launch Projects in Greater Noida",
    title: "Eldeco New Launch Projects in Greater Noida — 7 Peaks & Quintessence |  ",
    desc: "Eldeco new launch projects in Greater Noida — 7 Peaks Residences in Omicron 1A (RERA UPRERAPRJ106523/01/2026) and Eldeco Quintessence, 3 & 4 BHK apartments in Sigma 3. Price on request; enquire on WhatsApp for floor plans and site visits.",
    lead: "The latest Eldeco Group launches in Greater Noida, with official details and price on request.",
    matches: () => pick((p) => isNewLaunch(p) && inArea("Greater Noida")(p)),
    matchHeading: "New Launch Eldeco Projects in Greater Noida",
    intro: (m) => `<p>Right now there are <strong>${m.length} Eldeco new launch projects in Greater Noida</strong> on our list — <strong>Eldeco 7 Peaks Residences</strong> in Omicron 1A, offering 3 &amp; 4 BR residences (launched 28 January 2026, RERA UPRERAPRJ106523/01/2026), and <strong>Eldeco Quintessence</strong> in Sigma 3, offering 3 &amp; 4 BHK apartments (price and RERA details are not published on the official page yet). Prices are on request — call or WhatsApp us on <strong>8799756026</strong> for the latest price, floor plans, payment plan and a site visit.</p><p>We list only real, officially announced Eldeco projects on this page. If a new Eldeco launch is announced in Greater Noida, it will appear here; meanwhile, the ongoing Greater Noida project and the new launches on the Yamuna Expressway below are the closest alternatives.</p>`,
    alternatives: () => pick((p) => p.status === "Ongoing" && inArea("Greater Noida")(p) || isNewLaunch(p) && inArea("Yamuna Expressway")(p)),
    altHeading: "Also Worth a Look — Ongoing in Greater Noida & New Launches on Yamuna Expressway"
  },
  {
    slug: "eldeco-new-launch-projects-in-noida",
    label: "Eldeco New Launch Projects in Noida",
    h1: "Eldeco New Launch Projects in Noida",
    title: "Eldeco New Launch Projects in Noida — Latest Status & Nearest Options |  ",
    desc: "Looking for an Eldeco new launch in Noida? There is no Eldeco new-launch project in Noida right now — see the ongoing Live By The Greens in Sector 150 and new launches in Greater Noida & Yamuna Expressway. Price on request.",
    lead: "An honest status update on Eldeco new launches in Noida — and the nearest real options.",
    matches: () => pick((p) => isNewLaunch(p) && inArea("Noida")(p)),
    matchHeading: "New Launch Eldeco Projects in Noida",
    emptyText: "There is no Eldeco new-launch project in Noida at the moment. The most recent Eldeco project in Noida is the ongoing Live By The Greens in Sector 150, and Eldeco's current new launches are in Greater Noida and on the Yamuna Expressway — all of them are listed below. Call or WhatsApp 8799756026 and we will inform you as soon as a new Eldeco launch is announced in Noida.",
    intro: () => `<p>Many buyers ask us for an <strong>Eldeco new launch in Noida</strong>. To be straightforward: <strong>Eldeco does not have a new-launch project in Noida right now.</strong> Rather than fill this page with unrelated projects, we have listed the nearest real Eldeco options below — the ongoing project in Noida itself, and the current new launches in Greater Noida and on the Yamuna Expressway.</p><p>Prices for all of these are on request. Call or WhatsApp <strong>8799756026</strong> for prices, floor plans and site visits, or to be notified when Eldeco announces its next Noida launch.</p>`,
    alternatives: () => pick((p) => p.status === "Ongoing" && inArea("Noida")(p) || isNewLaunch(p)),
    altHeading: "Nearest Alternatives — Ongoing in Noida & Current New Launches Nearby"
  },
  {
    slug: "eldeco-new-launch-projects-in-yamuna-expressway",
    label: "Eldeco New Launch Projects in Yamuna Expressway",
    h1: "Eldeco New Launch Projects in Yamuna Expressway",
    title: "Eldeco New Launch Projects in Yamuna Expressway — Sector 22D Flats near Jewar Airport |  ",
    desc: "3 Eldeco new launch projects on Yamuna Expressway — Echoes Of Eden, Whispers Of Wonder & Ballads Of Bliss, 3 BR homes in Sector 22D. RERA details, price on request, enquire on WhatsApp.",
    lead: "3 Eldeco Group new-launch projects in Sector 22D, Yamuna Expressway — with official RERA details and price on request.",
    matches: () => pick((p) => isNewLaunch(p) && inArea("Yamuna Expressway")(p)),
    matchHeading: "New Launch Eldeco Projects on Yamuna Expressway",
    intro: (m) => `<p>Eldeco Group has <strong>${m.length} new launch projects on the Yamuna Expressway</strong>, all in Sector 22D — <strong>Echoes Of Eden</strong>, <strong>Whispers Of Wonder</strong> and <strong>Ballads Of Bliss</strong>, each offering 3 BR homes with VRV air conditioning. All three are RERA-registered; the RERA number of each project is given on its detail page and can be verified at up-rera.in.</p><p>Prices are on request. Call or WhatsApp <strong>8799756026</strong> for the latest price, floor plans, payment plan and a site visit to Sector 22D.</p>`,
    alternatives: () => pick((p) => isLive(p) && !inArea("Yamuna Expressway")(p)),
    altHeading: "Also Worth a Look — Eldeco Ongoing & New Launch Projects in Noida and Greater Noida"
  },
  {
    slug: "3-bhk-flats-in-noida",
    label: "3 BHK Flats in Noida",
    h1: "3 BHK Flats in Noida  ",
    title: "3 BHK Flats in Noida   — Sector 150, 119 & 93A Options |  ",
    desc: "Eldeco 3 BHK flats in Noida — ongoing Live By The Greens in Sector 150 plus completed 3 BHK options in Sector 119 and Sector 93A Expressway. Price on request; enquire on WhatsApp.",
    lead: "Every Eldeco project in Noida that offers a 3 BHK configuration — ongoing first, then completed.",
    matches: () => pick((p) => inArea("Noida")(p) && hasBhk(3)(p)),
    matchHeading: "Eldeco Projects in Noida with 3 BHK Flats",
    intro: (m) => {
      const live = m.filter(isLive).length;
      return `<p>There are <strong>${m.length} Eldeco projects in Noida with a 3 BHK option</strong> on our list. Of these, <strong>${live} is ongoing</strong> — Live By The Greens in Sector 150 (2 &amp; 3 BR) — and the remaining ${m.length - live} are completed projects in Sector 119 and Sector 93A Expressway, where 3 BHK units may be available in resale or ready-to-move inventory. Each card below shows the project status clearly.</p><p>Prices are on request and availability in completed projects changes often — call or WhatsApp <strong>8799756026</strong> to check current 3 BHK availability and price before planning a visit.</p>`;
    },
    alternatives: () => pick((p) => isLive(p) && !inArea("Noida")(p) && hasBhk(3)(p)),
    altHeading: "Also Worth a Look — Ongoing & New Launch 3 BHK Options in Greater Noida and Yamuna Expressway"
  },
  {
    slug: "4-bhk-flats-in-noida",
    label: "4 BHK Flats in Noida",
    h1: "4 BHK Flats in Noida  ",
    title: "4 BHK Flats in Noida   — Sector 119 & 93A Options |  ",
    desc: "Eldeco 4 BHK flats in Noida — Aamantran in Sector 119 and Sylvan View duplex penthouses in Sector 93A, both completed, plus ongoing 4 BR options in Greater Noida. Price on request; enquire on WhatsApp.",
    lead: "Every Eldeco project in Noida that offers a 4 BHK configuration, with the nearest ongoing alternatives.",
    matches: () => pick((p) => inArea("Noida")(p) && hasBhk(4)(p)),
    matchHeading: "Eldeco Projects in Noida with 4 BHK Flats",
    intro: (m) => `<p>There are <strong>${m.length} Eldeco projects in Noida with a 4 BHK option</strong> on our list — Aamantran in Sector 119 (2–4 BR) and Sylvan View in Sector 93A Expressway (3–4 BR duplex penthouses). <strong>Both are completed projects</strong>, so a 4 BHK here would be a ready-to-move or resale unit, subject to availability. There is currently no ongoing or new-launch Eldeco project in Noida offering 4 BHK.</p><p>If you want a fresh 4 BHK booking, the ongoing and new-launch 4 BR options in Greater Noida below are the nearest alternatives. Prices are on request — call or WhatsApp <strong>8799756026</strong> to check 4 BHK availability.</p>`,
    alternatives: () => pick((p) => isLive(p) && !inArea("Noida")(p) && hasBhk(4)(p)),
    altHeading: "Nearest Alternatives — Ongoing & New Launch 4 BHK Options in Greater Noida"
  },
  {
    slug: "residential-projects-in-noida",
    label: "Residential Projects in Noida",
    h1: "Residential Projects in Noida  ",
    title: "Residential Projects in Noida   Group — All 11 Projects |  ",
    desc: "All 11 Eldeco residential projects in Noida — ongoing Live By The Greens in Sector 150 and completed homes in Sector 119, Sector 93A Expressway & Sector 48. RERA details, price on request, enquire on WhatsApp.",
    lead: "All 11 Eldeco Group residential projects in Noida — ongoing first, then completed.",
    matches: () => pick((p) => inArea("Noida")(p) && isResidential()),
    matchHeading: "All Eldeco Residential Projects in Noida",
    intro: (m) => {
      const live = m.filter(isLive).length;
      return `<p>Eldeco Group has <strong>${m.length} residential projects in Noida</strong> on our list. <strong>${live} is ongoing</strong> — Live By The Greens in Sector 150, with 2 &amp; 3 BR apartments — and the other ${m.length - live} are completed residential projects across Sector 119, Sector 93A Expressway and Sector 48, covering studio apartments to duplex penthouses.</p><p>Every project below links to its detail page with configuration, amenities and location advantages. Prices are on request — call or WhatsApp <strong>8799756026</strong> for price, availability and site visits.</p>`;
    },
    alternatives: null,
    altHeading: null
  },
  {
    slug: "2-bhk-flats-in-noida",
    label: "2 BHK Flats in Noida",
    h1: "2 BHK Flats in Noida  ",
    title: "2 BHK Flats in Noida   — Sector 150, 119 & 93A Options |  ",
    desc: "Eldeco 2 BHK flats in Noida — ongoing Live By The Greens in Sector 150 plus completed 2 BHK options in Sector 119 and Sector 93A Expressway. Price on request; enquire on WhatsApp.",
    lead: "Every Eldeco project in Noida that offers a 2 BHK configuration — ongoing first, then completed.",
    matches: () => pick((p) => inArea("Noida")(p) && hasBhk(2)(p)),
    matchHeading: "Eldeco Projects in Noida with 2 BHK Flats",
    intro: (m) => {
      const live = m.filter(isLive).length;
      return `<p>There are <strong>${m.length} Eldeco projects in Noida with a 2 BHK option</strong> on our list. Of these, <strong>${live} is ongoing</strong> — Live By The Greens in Sector 150 (2 &amp; 3 BR) — and the remaining ${m.length - live} are completed projects in Sector 119 and Sector 93A Expressway, where 2 BHK units may be available in resale or ready-to-move inventory. Each card below shows the project status clearly.</p><p>Prices are on request and availability in completed projects changes often — call or WhatsApp <strong>8799756026</strong> to check current 2 BHK availability and price before planning a visit.</p>`;
    },
    alternatives: () => pick((p) => isLive(p) && !inArea("Noida")(p) && hasBhk(2)(p)),
    altHeading: "Also Worth a Look — Ongoing & New Launch 2 BHK Options Nearby"
  },
  {
    slug: "3-bhk-flats-in-greater-noida",
    label: "3 BHK Flats in Greater Noida",
    h1: "3 BHK Flats in Greater Noida  ",
    title: "3 BHK Flats in Greater Noida   — New Launch, Ongoing & Completed |  ",
    desc: "Eldeco 3 BHK flats in Greater Noida — new launches 7 Peaks Residences (Omicron 1A) and Quintessence (Sigma 3), ongoing La Vida Bella, plus completed options. Price on request; enquire on WhatsApp.",
    lead: "Every Eldeco project in Greater Noida that offers a 3 BHK configuration — new launch first, then ongoing and completed.",
    matches: () => pick((p) => inArea("Greater Noida")(p) && hasBhk(3)(p)),
    matchHeading: "Eldeco Projects in Greater Noida with 3 BHK Flats",
    intro: (m) => {
      const nl = m.filter(isNewLaunch).length;
      const live = m.filter(isLive).length;
      return `<p>There are <strong>${m.length} Eldeco projects in Greater Noida with a 3 BHK option</strong> on our list. <strong>${nl} are new launches</strong> — 7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3 — <strong>${live - nl} is ongoing</strong> (La Vida Bella, Sector 12), and the remaining ${m.length - live} are completed projects in Omicron 1 and Sector Pi, where 3 BHK units may be available in resale or ready-to-move inventory.</p><p>Prices are on request — call or WhatsApp <strong>8799756026</strong> for the latest 3 BHK price, floor plans, payment plan and a site visit.</p>`;
    },
    alternatives: () => pick((p) => isLive(p) && !inArea("Greater Noida")(p) && hasBhk(3)(p)),
    altHeading: "Also Worth a Look — Ongoing & New Launch 3 BHK Options in Noida and Yamuna Expressway"
  },
  {
    slug: "4-bhk-flats-in-greater-noida",
    label: "4 BHK Flats in Greater Noida",
    h1: "4 BHK Flats in Greater Noida  ",
    title: "4 BHK Flats in Greater Noida   — 7 Peaks, Quintessence & La Vida Bella |  ",
    desc: "Eldeco 4 BHK flats in Greater Noida — new launches 7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3, plus ongoing La Vida Bella in Sector 12. Price on request; enquire on WhatsApp.",
    lead: "Every Eldeco project in Greater Noida that offers a 4 BHK configuration — new launch first, then ongoing.",
    matches: () => pick((p) => inArea("Greater Noida")(p) && hasBhk(4)(p)),
    matchHeading: "Eldeco Projects in Greater Noida with 4 BHK Flats",
    intro: (m) => {
      const nl = m.filter(isNewLaunch).length;
      return `<p>There are <strong>${m.length} Eldeco projects in Greater Noida with a 4 BHK option</strong> on our list, and all of them are live projects — <strong>${nl} new launches</strong> (7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3) and the ongoing La Vida Bella in Sector 12. There is no completed Eldeco project in Greater Noida with a 4 BHK configuration on our list.</p><p>Prices are on request — call or WhatsApp <strong>8799756026</strong> for the latest 4 BHK price, floor plans, payment plan and a site visit.</p>`;
    },
    alternatives: () => pick((p) => isLive(p) && !inArea("Greater Noida")(p) && hasBhk(4)(p)),
    altHeading: "Also Worth a Look — Ongoing & New Launch 4 BHK Options Nearby"
  },
  {
    slug: "residential-projects-in-greater-noida",
    label: "Residential Projects in Greater Noida",
    h1: "Residential Projects in Greater Noida",
    title: "Residential Projects in Greater Noida — Eldeco New Launch, Ongoing & Completed Homes |  ",
    desc: "All 9 Eldeco residential projects in Greater Noida — new launches 7 Peaks Residences (Omicron 1A) and Quintessence (Sigma 3), ongoing La Vida Bella in Sector 12, plus completed homes in Sector Pi, Omicron 1 & Omega 1. Price on request; enquire on WhatsApp.",
    lead: "All 9 Eldeco Group residential projects in Greater Noida — new launch and ongoing first, then completed.",
    matches: () => pick((p) => inArea("Greater Noida")(p) && isResidential()),
    matchHeading: "All Eldeco Residential Projects in Greater Noida",
    intro: (m) => {
      const nl = m.filter(isNewLaunch).length;
      const live = m.filter(isLive).length;
      return `<p>Eldeco Group has <strong>${m.length} residential projects in Greater Noida</strong> on our list. <strong>${nl} are new launches</strong> — 7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3 — <strong>${live - nl} is ongoing</strong> (La Vida Bella, Sector 12), and the other ${m.length - live} are completed residential projects across Sector Pi, Sector Omicron 1 and Sector Omega 1.</p><p>Every project below links to its detail page with configuration, amenities and location advantages. Prices are on request — call or WhatsApp <strong>8799756026</strong> for price, availability and site visits.</p>`;
    },
    alternatives: null,
    altHeading: null
  },
  {
    slug: "residential-projects-in-yamuna-expressway",
    label: "Residential Projects in Yamuna Expressway",
    h1: "Residential Projects in Yamuna Expressway",
    title: "Residential Projects in Yamuna Expressway — Eldeco New Launch Homes in Sector 22D |  ",
    desc: "Eldeco residential projects on Yamuna Expressway — 3 new launch 3 BHK homes in Sector 22D: Echoes Of Eden, Whispers Of Wonder & Ballads Of Bliss, near Jewar Airport. RERA details, price on request; enquire on WhatsApp.",
    lead: "All 3 Eldeco Group residential projects on the Yamuna Expressway — new launch 3 BHK homes in Sector 22D.",
    matches: () => pick((p) => inArea("Yamuna Expressway")(p) && isResidential()),
    matchHeading: "All Eldeco Residential Projects on Yamuna Expressway",
    intro: (m) => `<p>Eldeco Group has <strong>${m.length} residential projects on the Yamuna Expressway</strong> on our list, all new launches in Sector 22D — <strong>Echoes Of Eden</strong>, <strong>Whispers Of Wonder</strong> and <strong>Ballads Of Bliss</strong>, each offering 3 BHK homes. All three are RERA-registered; the RERA number of each project is given on its detail page and can be verified at up-rera.in.</p><p>Every project below links to its detail page with configuration, amenities and location advantages. Prices are on request — call or WhatsApp <strong>8799756026</strong> for price, floor plans and a site visit to Sector 22D.</p>`,
    alternatives: null,
    altHeading: null
  },
  {
    slug: "upcoming-eldeco-projects-2027",
    label: "Upcoming Eldeco Projects 2027",
    h1: "Upcoming Eldeco Projects to Watch in 2027",
    title: "Upcoming Eldeco Projects 2027 — New Launches in Greater Noida & Yamuna Expressway |  ",
    desc: "Upcoming Eldeco projects to watch in 2027 — current new launches 7 Peaks Residences, Quintessence, Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss. Price on request; enquire on WhatsApp.",
    lead: "Eldeco's current new-launch projects in Greater Noida and on the Yamuna Expressway — the upcoming options to watch in 2027.",
    matches: () => pick(isNewLaunch),
    matchHeading: "Eldeco New Launch Projects to Watch in 2027",
    intro: (m) => `<p>If you are planning a home purchase in <strong>2027</strong>, these are the <strong>${m.length} Eldeco new-launch projects</strong> currently on our list — <strong>7 Peaks Residences</strong> (Omicron 1A, Greater Noida), <strong>Eldeco Quintessence</strong> (Sigma 3, Greater Noida), and <strong>Echoes Of Eden</strong>, <strong>Whispers Of Wonder</strong> and <strong>Ballads Of Bliss</strong> in Sector 22D on the Yamuna Expressway.</p><p>To be straightforward: Eldeco has not officially announced a separate list of 2027 launches, and we do not publish rumoured launch dates. The projects below are the real, officially listed new launches you can enquire about today; if Eldeco announces a new project for 2027, it will be added here. Prices are on request and RERA details are given on each project page where officially published — call or WhatsApp <strong>8799756026</strong> for price, floor plans and site visits, or to be notified of the next Eldeco launch.</p>`,
    alternatives: () => pick((p) => p.status === "Ongoing"),
    altHeading: "Also Worth a Look — Ongoing Eldeco Projects"
  },
  {
    slug: "commercial-projects",
    label: "Commercial Projects",
    h1: "Eldeco Commercial Projects",
    title: "Eldeco Commercial Projects in Noida, Greater Noida & Yamuna Expressway |  ",
    desc: "Eldeco commercial projects — we currently have no commercial project listed in Noida, Greater Noida or Yamuna Expressway. Call or WhatsApp 8799756026 for commercial requirements, or explore Eldeco residential options.",
    lead: "An honest update on Eldeco commercial projects in Noida, Greater Noida and Yamuna Expressway.",
    matches: () => pick(isCommercial),
    matchHeading: "Eldeco Commercial Projects",
    emptyText: "We currently have no Eldeco commercial project listed in Noida, Greater Noida or on the Yamuna Expressway. All 23 Eldeco projects on this website are residential. If you have a commercial requirement — shop, office or showroom space — call or WhatsApp 8799756026 and we will check what is available and get back to you. The residential options below are listed only as alternatives in case they are useful.",
    intro: () => `<p>Buyers regularly ask us about <strong>Eldeco commercial projects</strong> — shops, offices and showroom space in Noida, Greater Noida and on the Yamuna Expressway. To be straightforward: <strong>we do not have any Eldeco commercial project on our list at the moment.</strong> Every Eldeco project featured on this website is residential, and we would rather tell you that plainly than fill this page with unrelated listings.</p><p>If you share your commercial requirement with us on call or WhatsApp at <strong>8799756026</strong> — location, size and budget — we will check current availability and inform you. Meanwhile, Eldeco's ongoing and new-launch residential projects are listed below.</p>`,
    alternatives: () => pick(isLive),
    altHeading: "Residential Alternatives — Eldeco Ongoing & New Launch Projects"
  }
];
const landingBySlug = Object.fromEntries(LANDING_PAGES.map((p) => [p.slug, p]));
const BLOGS = [
  {
    slug: "eldeco-7-peaks-residences-omicron-1a-greater-noida",
    projectSlug: "eldeco-7-peaks-residences",
    title: "Eldeco 7 Peaks Residences, Omicron 1A Greater Noida: Is This Your Next Dream Home?",
    metaTitle: "Eldeco 7 Peaks Residences Omicron 1A Greater Noida — 3 & 4 BHK, Price & RERA | Eldeco Blogs",
    desc: "Eldeco 7 Peaks Residences in Omicron 1A, Greater Noida offers 3 & 4 BHK oxy-rich homes across seven towers. Launched 28 January 2026, RERA UPRERAPRJ106523/01/2026, price on request — location, amenities and FAQs inside.",
    date: "2026-12-22",
    dateLabel: "22 December 2026",
    cover: "/assets/images/blogs/eldeco-7-peaks-residences-cover.webp",
    coverAlt: "Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida — a new perspective on luxury living, artistic impression",
    excerpt: "Eldeco 7 Peaks Residences brings 3 & 4 BHK oxy-rich homes to Omicron 1A, Greater Noida, with courtyard and orchard gardens, jogging and cycling tracks and a leisure park. Here are the verified project details, location advantages and RERA registration.",
    faqs: [
      { q: "Where is Eldeco 7 Peaks Residences located?", a: "The project is situated in Sector Omicron 1A, Greater Noida, Uttar Pradesh." },
      { q: "Is Eldeco 7 Peaks suitable for family living?", a: "Its spacious apartment configurations, landscaped areas and planned recreational facilities may appeal to families seeking a comfortable residential environment." },
      { q: "Is Eldeco 7 Peaks RERA registered?", a: "Yes. The published UP RERA registration number is UPRERAPRJ106523/01/2026. Buyers should verify the registration and declared completion timeline on the UP RERA portal." },
      { q: "How can I get the latest Eldeco 7 Peaks price and brochure?", a: "Visit our website or contact our property enquiry team on 8799756026 to request the latest pricing, brochure, floor plans and availability. The price is on request." }
    ],
    bodyHtml: `
<p>Buying a home is about much more than choosing an apartment with a good floor plan. You want a neighbourhood where your children can grow, your parents can enjoy peaceful mornings, and you can return after a busy day to a comfortable living space.</p>
<p>This is one of the reasons why many homebuyers are exploring Greater Noida for their next home. Its wider roads, planned residential sectors and green surroundings offer a different living experience from the busier parts of Delhi NCR.</p>
<p>Among the residential developments attracting attention is <strong>Eldeco 7 Peaks Residences</strong>, located in Sector Omicron 1A, Greater Noida. With spacious 3 and 4 BHK homes, generous balconies and nature-inspired architecture, the project focuses on creating a more comfortable everyday living experience.</p>
<p>But what makes this project different, and should it be on your property shortlist? Let's take a closer look.</p>

<h2>Eldeco 7 Peaks Greater Noida – Project Overview</h2>
<p>Spread across approximately 7.5 acres, Eldeco 7 Peaks features seven standalone residential towers inspired by seven famous mountain peaks around the world.</p>
<p>Instead of focusing only on apartment interiors, the development places importance on natural light, ventilation, outdoor spaces and the overall residential environment.</p>
<table style="width:100%;table-layout:fixed;word-break:break-word">
  <tbody>
    <tr><th>Project Name</th><td>Eldeco 7 Peaks Residences</td></tr>
    <tr><th>Developer</th><td>Eldeco Group</td></tr>
    <tr><th>Location</th><td>Omicron 1A, Greater Noida</td></tr>
    <tr><th>Configuration</th><td>3 &amp; 4 BHK Residences</td></tr>
    <tr><th>Project Area</th><td>Approx. 7.5 Acres</td></tr>
    <tr><th>Total Towers</th><td>7</td></tr>
    <tr><th>Launch Date</th><td>28 January 2026</td></tr>
    <tr><th>Price</th><td>On Request</td></tr>
    <tr><th>RERA Number</th><td>UPRERAPRJ106523/01/2026</td></tr>
  </tbody>
</table>
<p>For detailed project information, explore the <a href="/projects/eldeco-7-peaks-residences.html">Eldeco 7 Peaks Residences project page</a>.</p>

<h2>What Makes Eldeco 7 Peaks Different from Other Residential Projects?</h2>
<p>When comparing luxury apartments, it is easy to get distracted by attractive interiors and long lists of amenities. However, the way a residential community is planned can make a significant difference to your daily life.</p>
<p>Eldeco 7 Peaks incorporates open tower planning, spacious balconies and landscaped outdoor areas. The idea is to create homes that feel connected to their surroundings rather than enclosed within a crowded development.</p>
<p>For buyers searching for <strong>low-density residential projects in Greater Noida</strong>, these planning features are worth exploring during a site visit.</p>
<figure>
  <img loading="lazy" src="/assets/images/projects/eldeco-7-peaks-residences/gallery-4.webp" alt="Eldeco 7 Peaks Residences — pool deck and landscaped greens between towers, artistic impression" />
  <figcaption>Eldeco 7 Peaks Residences — artistic impression.</figcaption>
</figure>

<h2>Is Omicron 1A a Good Location to Buy a Flat in Greater Noida?</h2>
<p>A beautiful apartment means little if everyday travel becomes inconvenient. Omicron 1A offers access to several established parts of Greater Noida while maintaining a predominantly residential environment.</p>
<p>According to the developer's location information, important destinations include:</p>
<ul>
  <li>Fortis Hospital – 4 km</li>
  <li>Delta 1 Metro Station – 6 km</li>
  <li>Yamuna Expressway – 7 km</li>
  <li>Noida–Greater Noida Expressway – 7 km</li>
  <li>Pari Chowk Metro Station – 7.7 km</li>
  <li>Buddh International Circuit – 17.5 km</li>
</ul>
<p>For families searching for <strong>flats in Omicron 1 Greater Noida</strong>, the neighbourhood is worth visiting to assess road connectivity, nearby markets, schools and everyday commuting requirements.</p>
<p>You can also explore other <a href="/areas/greater-noida.html">Eldeco residential projects in Greater Noida</a> to compare different locations before making a decision.</p>

<h2>Choosing Between a 3 BHK and 4 BHK Home at Eldeco 7 Peaks</h2>
<h3>3 BHK Flats for Growing Families</h3>
<p>A 3 BHK apartment can be a practical choice for couples, working professionals and families with children. An additional bedroom can serve as a guest room, children's study or dedicated home office.</p>
<p>If you are looking for <strong>premium 3 BHK flats in Omicron 1A Greater Noida</strong>, compare the available layouts, usable carpet area and balcony dimensions rather than relying only on the advertised apartment size.</p>
<h3>4 BHK Apartments for Spacious Family Living</h3>
<p>For larger families or buyers upgrading from an existing apartment, a 4 BHK residence offers additional flexibility and privacy.</p>
<p>Before finalising a home, request the latest <strong>Eldeco 7 Peaks floor plan</strong> and consider how the layout fits your family's daily routine.</p>

<h2>A Lifestyle That Extends Beyond Your Apartment</h2>
<p>Imagine starting your morning with a walk through landscaped gardens, spending weekends outdoors with your children or enjoying a quiet evening surrounded by greenery.</p>
<p>The planned amenities at Eldeco 7 Peaks support these everyday experiences through facilities such as:</p>
<ul>
  <li>Landscaped courtyard and orchard gardens</li>
  <li>Jogging and cycling tracks</li>
  <li>Children's recreational areas</li>
  <li>Outdoor fitness facilities</li>
  <li>Yoga and meditation spaces</li>
  <li>Senior citizen gardens</li>
  <li>Leisure parks and outdoor seating</li>
  <li>Community lawns and social spaces</li>
</ul>
<p>These features may particularly appeal to families who prefer an active lifestyle without having to travel outside their residential community for every recreational activity.</p>
<figure>
  <img loading="lazy" src="/assets/images/projects/eldeco-7-peaks-residences/gallery-2.webp" alt="Eldeco 7 Peaks Residences — landscaped pool and clubhouse greens, artistic impression" />
  <figcaption>Eldeco 7 Peaks Residences — artistic impression.</figcaption>
</figure>

<h2>Eldeco 7 Peaks Price – What Should Buyers Know?</h2>
<p>The cost of buying an apartment involves more than its basic selling price. Floor preferences, parking, applicable taxes, maintenance deposits and other charges can influence your final budget.</p>
<p>If you are checking the <strong>Eldeco 7 Peaks 3 BHK or 4 BHK price</strong>, request a complete cost sheet along with the payment schedule and available inventory. The price is currently <strong>on request</strong>.</p>
<p>This will help you compare the project with other residential developments on a like-for-like basis.</p>

<h2>Other Eldeco Projects Worth Exploring Before You Decide</h2>
<p>Every homebuyer has different priorities. While Eldeco 7 Peaks may suit buyers looking for spacious homes in Omicron 1A, other Eldeco developments offer alternative locations and residential experiences.</p>
<h3>Eldeco Quintessence – Sigma 3, Greater Noida</h3>
<p>If you are considering another new residential launch with 3 and 4 BHK configurations, Eldeco Quintessence is worth comparing for its location, proposed amenities and apartment layouts.</p>
<p><a href="/projects/eldeco-quintessence.html">Explore Eldeco Quintessence →</a></p>
<h3>Eldeco La Vida Bella – Sector 12, Greater Noida</h3>
<p>Buyers who prefer the Greater Noida West side can explore Eldeco La Vida Bella, which offers premium 3 and 4 BHK residences.</p>
<p><a href="/projects/eldeco-la-vida-bella.html">Explore Eldeco La Vida Bella →</a></p>
<h3>Eldeco Live by the Greens – Sector 150, Noida</h3>
<p>For buyers who regularly commute towards Noida or prefer the Sector 150 neighbourhood, this development offers an alternative with 2 and 3 BHK apartments.</p>
<p><a href="/projects/eldeco-live-by-the-greens.html">Explore Eldeco Live by the Greens →</a></p>
<p><a href="/projects.html">Compare all Eldeco residential projects →</a></p>

<h2>Final Thoughts</h2>
<p>Finding the right home takes time, research and a clear understanding of your family's needs. Eldeco 7 Peaks Residences brings together spacious homes, outdoor living and a planned residential setting in Greater Noida.</p>
<p>If Omicron 1A fits your preferred location and budget, consider scheduling a site visit before making your final decision.</p>
<p>Explore more <a href="/">Eldeco projects in Noida and Greater Noida</a> and find a home that complements your lifestyle.</p>
<p><strong>For project enquiries, price lists and site visit assistance:</strong><br />
Call or WhatsApp: <a href="tel:+918799756026">+91 87997 56026</a><br />
Website: <a href="/">https://www.eldecogrp.com/</a></p>
<p><em>Disclaimer: This website is operated by an authorized real estate channel partner and is not the official Eldeco Group website. Project specifications, prices, amenities and availability are subject to change. Buyers should independently verify all information with the developer and <a href="https://www.up-rera.in/" target="_blank" rel="noopener">UP RERA</a>.</em></p>
`
  },
  {
    slug: "eldeco-whispers-of-wonder-sector-22d-yamuna-expressway",
    projectSlug: "eldeco-whispers-of-wonder",
    title: "Eldeco Whispers of Wonder: New Residential Launch in Sector 22D, Yamuna Expressway, Greater Noida",
    metaTitle: "Eldeco Whispers of Wonder Sector 22D Yamuna Expressway — 3 BR VRV Homes, Price & RERA | Eldeco Blogs",
    desc: "Eldeco Whispers of Wonder in Sector 22D, Yamuna Expressway, Greater Noida offers 3 BR VRV air-conditioned homes. Launched 2 September 2025, RERA UPRERAPRJ752382/09/2025, price on request — amenities, location and FAQs inside.",
    date: "2026-12-17",
    dateLabel: "17 December 2026",
    cover: "/assets/images/blogs/eldeco-whispers-of-wonder-sector-22d.webp",
    coverAlt: "Eldeco Whispers of Wonder, Sector 22D, Yamuna Expressway, Greater Noida — entrance and residential towers",
    excerpt: "Eldeco Whispers of Wonder brings 3 BR VRV air-conditioned homes to Sector 22D on the Yamuna Expressway, with a swimming pool, box cricket, mini football court, amphitheatre and palm tree avenue. Here are the verified project details, amenities, location advantages and RERA registration.",
    faqs: [
      {
        q: "Where is Eldeco Whispers of Wonder located?",
        a: "Eldeco Whispers of Wonder is located in Sector 22D, Yamuna Expressway, Greater Noida, Uttar Pradesh."
      },
      {
        q: "What apartment configurations are available?",
        a: "The project offers 3 BR VRV air-conditioned homes."
      },
      {
        q: "What is the RERA registration number?",
        a: "The project is registered under UP RERA with registration number UPRERAPRJ752382/09/2025."
      },
      {
        q: "What amenities are available?",
        a: "The project features a swimming pool, gym, open gym, squash court, box cricket, mini football court, amphitheatre, kids' play area, palm tree avenue and multipurpose hall, among other facilities."
      },
      {
        q: "What is the price of Eldeco Whispers of Wonder?",
        a: "The project price is available on request. Buyers can contact the sales team for the latest pricing and availability."
      },
      {
        q: "What are the nearby landmarks?",
        a: "Nearby destinations include Jaypee Sports City, Sardar Patel Vidyalaya, Buddh International Circuit, Krishna Hospital, Gaurs International School and Galgotias University."
      },
      {
        q: "How can I enquire about the project?",
        a: "Interested buyers can visit the official project information page or contact the sales team to request project details, floor plans, pricing information and a site visit."
      }
    ],
    bodyHtml: `
<p>The residential real estate landscape along the Yamuna Expressway is attracting attention as Greater Noida continues to develop its infrastructure and residential facilities. With growing interest in well-connected residential locations, homebuyers are exploring properties that offer modern amenities, comfortable living spaces and convenient access to everyday facilities.</p>
<p>Adding to the residential developments in this region is <strong>Eldeco Whispers of Wonder</strong>, a residential project by Eldeco Group located in <strong>Sector 22D, Yamuna Expressway, Greater Noida</strong>. The project offers <strong>3 BR VRV air-conditioned homes</strong>, combining contemporary residential planning with recreational facilities, landscaped surroundings and community spaces.</p>
<p>Homebuyers exploring <a href="/projects.html"><strong>Eldeco apartments</strong></a> in Greater Noida and the Yamuna Expressway region can also explore the developer's residential portfolio, which includes a range of completed, ongoing and newly launched residential developments.</p>
<p>Choosing an established residential community involves considering factors such as location, accessibility, recreational facilities and the surrounding neighbourhood. Buyers researching an <a href="/projects.html"><strong>Eldeco colony</strong></a> can explore different residential developments by the group to understand the available locations, configurations and lifestyle facilities.</p>

<h2>Eldeco Whispers of Wonder, Greater Noida – Project Overview</h2>
<p>Eldeco Whispers of Wonder is a residential development designed for homebuyers looking for modern living spaces in the Yamuna Expressway region. The project brings together air-conditioned residences, recreational facilities and landscaped outdoor areas to support a comfortable residential lifestyle.</p>
<p>Located in Sector 22D, the development offers access to several educational institutions, healthcare facilities and recreational destinations in Greater Noida.</p>
<p><strong>Project Details:</strong></p>
<figure><img src="/assets/images/blogs/eldeco-whispers-of-wonder-project-details.webp" alt="Eldeco Whispers of Wonder project details — Developer: Eldeco Group; Location: Sector 22D, Yamuna Expressway, Greater Noida; Property Type: Residential Apartments; Configuration: 3 BR VRV Air-Conditioned Homes; Project Status: New Launch; Launch Date: 2 September 2025; Price: On Request" width="1440" height="880" loading="lazy" style="width:100%;height:auto" /></figure>

<h2>A Modern Residential Concept with Thoughtfully Planned Spaces</h2>
<p>Modern residential developments are increasingly focusing on more than just apartment interiors. Recreational spaces, landscaped surroundings and community facilities are becoming important considerations for families choosing a new home.</p>
<p>Eldeco Whispers of Wonder brings together several lifestyle features, including landscaped green areas, a palm tree avenue, an amphitheatre and dedicated recreational facilities. These spaces provide residents with opportunities for relaxation, outdoor activities and community interaction.</p>
<p>Homebuyers researching residential communities, including <strong>Eldeco Towne</strong>, can explore different housing options and residential developments to understand the locations and facilities available across the Eldeco portfolio.</p>

<h2>Eldeco Whispers of Wonder – 3 BR VRV Air-Conditioned Homes</h2>
<p>One of the key residential offerings at Eldeco Whispers of Wonder is its 3 BR VRV air-conditioned home configuration.</p>
<p>VRV (Variable Refrigerant Volume) is an air-conditioning technology that regulates refrigerant flow according to cooling requirements. It is commonly used in modern buildings where flexible climate control is an important consideration.</p>
<p>For homebuyers exploring air-conditioned apartments in Greater Noida, understanding the cooling system, its specifications and maintenance requirements can help in making an informed decision.</p>

<h2>Lifestyle Amenities and Recreational Facilities</h2>
<p>Amenities play an important role in shaping the residential experience. Eldeco Whispers of Wonder includes a range of recreational, fitness and community facilities designed to support different lifestyle preferences.</p>
<p>The officially listed amenities include:</p>
<ul>
  <li><strong>Fitness facilities:</strong> Open gym and gymnasium.</li>
  <li><strong>Sports facilities:</strong> Squash court, multipurpose court, box cricket and mini football court.</li>
  <li><strong>Swimming pool:</strong> A dedicated swimming facility for recreation.</li>
  <li><strong>Outdoor spaces:</strong> Peripheral greens and palm tree avenue.</li>
  <li><strong>Community spaces:</strong> Amphitheatre and double-height multipurpose hall.</li>
  <li><strong>Children's facilities:</strong> Dedicated kids' play area.</li>
  <li><strong>Social recreation:</strong> Pool table room and pre-function hall.</li>
  <li><strong>Everyday convenience:</strong> Convenience retail and school bus waiting area.</li>
</ul>

<h2>Eldeco Group's Residential Portfolio</h2>
<p>Eldeco Group has developed several residential communities across Noida and Greater Noida. One example is <a href="/projects/eldeco-ananda.html"><strong>Eldeco Ananda apartments</strong></a>, a completed residential development located in Sector 48, Noida.</p>
<p>Exploring previously developed properties can help homebuyers understand the group's presence across different residential locations and the range of residential options available.</p>

<h2>About Eldeco Group</h2>
<p>Before selecting a residential property, homebuyers often research the developer's background, experience and completed developments. Those looking for information about the <a href="/about.html"><strong>Eldeco Group owner</strong></a>, its leadership and corporate background can explore the company's history and organisational information on the About Eldeco Group page.</p>
<p>The group has a presence across several North Indian cities and has developed residential townships, high-rise condominiums and other real estate developments.</p>

<h2>Eldeco Whispers of Wonder Location and Connectivity</h2>
<p>Location is one of the important factors homebuyers consider when selecting a residential property. Sector 22D, situated along the Yamuna Expressway in Greater Noida, provides access to several educational, healthcare and recreational destinations.</p>
<p>Nearby destinations include:</p>
<figure><img src="/assets/images/blogs/eldeco-whispers-of-wonder-nearby-distances.webp" alt="Eldeco Whispers of Wonder nearby destinations and approximate distances — Jaypee Sports City 0.5 km, Sardar Patel Vidyalaya (Jaypee Group) 1.1 km, Buddh International Circuit 3 km, Krishna Hospital 4.5 km, Gaurs International School 5.3 km, Galgotias University 5.9 km" width="1440" height="790" loading="lazy" style="width:100%;height:auto" /></figure>
<p>The Yamuna Expressway also provides regional road connectivity towards Greater Noida and Agra.</p>

<h2>Eldeco Whispers of Wonder Price and Booking Details</h2>
<p>The price of Eldeco Whispers of Wonder is currently listed as <strong>Price on Request</strong>.</p>
<p>Homebuyers interested in purchasing a 3 BR VRV air-conditioned residence can enquire about the following details:</p>
<ul>
  <li>Latest apartment pricing.</li>
  <li>Available residential units.</li>
  <li>Approved floor plans and apartment sizes.</li>
  <li>Payment plans and booking procedure.</li>
  <li>Applicable additional charges.</li>
  <li>Site visit arrangements.</li>
</ul>

<h2>RERA Registration and Project Details</h2>
<p>Eldeco Whispers of Wonder is registered under Uttar Pradesh RERA with registration number <strong>UPRERAPRJ752382/09/2025</strong>.</p>
<p>Prospective homebuyers should verify the project's registration details, approved plans, payment schedule and other relevant documents through the official <a href="https://www.up-rera.in/" target="_blank" rel="noopener">UP RERA portal</a> before making a booking.</p>

<h2>Is Eldeco Whispers of Wonder Worth Exploring?</h2>
<p>For homebuyers exploring residential properties along the Yamuna Expressway, Eldeco Whispers of Wonder offers a combination of 3 BR VRV air-conditioned homes, recreational facilities and a location in Sector 22D, Greater Noida.</p>
<p>Homebuyers interested in exploring more residential opportunities can browse the complete list of <a href="/projects.html"><strong>Eldeco projects</strong></a> across Noida, Greater Noida and the Yamuna Expressway. Comparing different developments, locations, apartment configurations and amenities can help buyers identify a property that suits their requirements.</p>
<p>To explore the project further, visit the <a href="/projects/eldeco-whispers-of-wonder.html">Eldeco Whispers of Wonder project page</a> and enquire about the latest availability and booking details.</p>

<h2>Explore Eldeco Whispers of Wonder</h2>
<p>Discover 3 BR VRV air-conditioned homes in Sector 22D, Yamuna Expressway, Greater Noida.</p>
<p>Visit the <a href="/projects/eldeco-whispers-of-wonder.html">project page</a> and enquire today for the latest project details, pricing and availability, or call or WhatsApp <strong>8799756026</strong>.</p>
`
  },
  {
    slug: "eldeco-quintessence-new-launch-greater-noida-2027",
    title: "Eldeco Quintessence: Upcoming Luxury Residential Launch in Sigma 3, Greater Noida",
    metaTitle: "Eldeco Quintessence New Launch in Greater Noida — 3 & 4 BHK in Sigma 3 | Eldeco Blogs",
    desc: "Eldeco Quintessence is a new-launch residential project in Sigma 3, Greater Noida, offering 3 & 4 BHK apartments with wellness-focused amenities. Price on request, RERA details coming soon — read the full overview.",
    date: "2026-12-12",
    dateLabel: "12 December 2026",
    cover: "/assets/images/projects/eldeco-quintessence/gallery-1.webp",
    coverAlt: "Eldeco Quintessence upcoming residential project in Sigma 3, Greater Noida — artistic impression",
    excerpt: "Eldeco Quintessence brings 3 & 4 BHK apartments to Sigma 3, Greater Noida, with a wellness-and-greenery concept, a swimming pool, sports courts, gym and creche. Here is what is officially known so far — and what is still to be confirmed.",
    faqs: [
      {
        q: "What is Eldeco Quintessence?",
        a: "Eldeco Quintessence is a new-launch premium residential project by Eldeco Group in Sector Sigma 3, Greater Noida, offering 3 & 4 BHK apartments, as listed on the official Eldeco Group project page."
      },
      {
        q: "What is the price of Eldeco Quintessence?",
        a: "The price is on request — no price is published on the official Eldeco Group project page yet. Call or WhatsApp 8799756026 for the latest price, payment plan and availability."
      },
      {
        q: "What apartment sizes are available at Eldeco Quintessence?",
        a: "The official page confirms 3 & 4 BHK configurations; exact apartment sizes and floor plans are not published yet and will be shared on enquiry once officially released."
      },
      {
        q: "Is Eldeco Quintessence RERA registered?",
        a: "No RERA registration number is published on the official project page yet (RERA: Coming Soon). Please verify the latest registration status at up-rera.in before booking."
      },
      {
        q: "Where is Eldeco Quintessence located?",
        a: "In Sector Sigma 3, Greater Noida — Fortis Hospital is 4 km away, Delta 1 and Pari Chowk metro stations are 6 km away, and the Yamuna Expressway and Noida–Greater Noida Expressway are 7 km away, as listed on the official project page."
      }
    ],
    bodyHtml: `
<p>Greater Noida's residential property market continues to evolve, with modern developments focusing increasingly on spacious homes, wellness, greenery and premium lifestyle experiences. Adding to the upcoming residential developments in the city is <strong>Eldeco Quintessence</strong>, a new-launch residential project by Eldeco Group in <strong>Sector Sigma 3, Greater Noida</strong>.</p>
<p>With <strong>3 and 4 BHK apartments</strong> and a concept built around wellness and greenery, the development is designed for families seeking a more spacious residential lifestyle in Greater Noida. This article summarises what is officially known about the project so far — and, just as importantly, what is still to be confirmed.</p>

<h2>Eldeco Quintessence, Greater Noida — Project Overview</h2>
<p>Eldeco Quintessence represents a residential concept where modern architecture meets nature, with contemporary apartments, landscaped surroundings and extensive recreational facilities. The official Eldeco Group project page highlights a swimming pool, kids pool, sports courts, gym, creche and a kid's play area.</p>
<table>
  <tbody>
    <tr><th>Project Name</th><td>Eldeco Quintessence</td></tr>
    <tr><th>Developer</th><td>Eldeco Group</td></tr>
    <tr><th>Location</th><td>Sector Sigma 3, Greater Noida</td></tr>
    <tr><th>Property Type</th><td>Premium Residential Apartments</td></tr>
    <tr><th>Configuration</th><td>3 &amp; 4 BHK Apartments</td></tr>
    <tr><th>Status</th><td>New Launch</td></tr>
    <tr><th>Price</th><td>Price on Request</td></tr>
    <tr><th>RERA Registration</th><td>Coming Soon — not published on the official page yet; verify at up-rera.in</td></tr>
  </tbody>
</table>
<p>Details such as apartment sizes, floor plans, tower count and the official launch schedule are not published on the official project page yet. As soon as Eldeco releases them, we will update this article and the <a href="/projects/eldeco-quintessence.html">Eldeco Quintessence project page</a>.</p>

<h2>A Residential Concept Inspired by Wellness and Greenery</h2>
<p>One of the distinctive aspects of Eldeco Quintessence is its wellness-oriented design philosophy. Unlike conventional residential developments that primarily focus on apartment sizes and building elevations, this project is planned to combine contemporary residential architecture with greenery, recreational spaces and facilities that support an active lifestyle.</p>
<p>Landscaped surroundings and open recreational spaces form part of the overall residential concept. For families exploring luxury apartments in Greater Noida, such planning can offer a balance between modern urban living and everyday comfort.</p>
<figure>
  <img loading="lazy" src="/assets/images/projects/eldeco-quintessence/gallery-3.webp" alt="Eldeco Quintessence, Sigma 3, Greater Noida — landscaped greens and residential towers, artistic impression" />
  <figcaption>Eldeco Quintessence, Sigma 3, Greater Noida — artistic impression.</figcaption>
</figure>

<h2>Eldeco Quintessence Apartment Configurations</h2>
<p>The development offers <strong>3 BHK and 4 BHK apartments</strong>, catering to different family sizes, lifestyle preferences and residential requirements. The larger 4 BHK residences are intended for bigger families and buyers seeking more spacious accommodation, with the additional bedroom offering flexibility for multigenerational living, guests, a private study or a dedicated home office.</p>
<p>Exact apartment sizes, carpet areas and floor plans are not published on the official page yet. Homebuyers searching for premium <a href="/3-bhk-flats-in-greater-noida.html">3 BHK flats in Greater Noida</a> or <a href="/4-bhk-flats-in-greater-noida.html">4 BHK flats in Greater Noida</a> can call or WhatsApp us on <strong>8799756026</strong> — we will share the approved floor plans as soon as they are officially released.</p>

<h2>Eldeco Quintessence Price</h2>
<p>The price of Eldeco Quintessence is <strong>on request</strong> — no price is published on the official Eldeco Group project page yet, and we do not publish indicative or rumoured rates as if they were official. When the official price is released, the total cost may additionally include applicable GST, preferential location charges, maintenance deposits, parking charges, stamp duty and registration fees, as specified by the developer.</p>
<p>For the latest verified pricing and availability, refer to the dedicated <a href="/projects/eldeco-quintessence.html">Eldeco Quintessence project page</a> or enquire on call or WhatsApp at <strong>8799756026</strong>.</p>

<h2>Lifestyle Amenities and Clubhouse Facilities</h2>
<p>The official project page lists lifestyle facilities including:</p>
<ul>
  <li>Swimming pool and kids pool</li>
  <li>Gym and aerobics spaces</li>
  <li>Badminton, squash and pickleball courts</li>
  <li>Table tennis facilities</li>
  <li>Kid's play area and creche</li>
  <li>Landscaped green spaces</li>
</ul>
<p>The final facilities and specifications will be subject to the approved project plans. For buyers comparing <a href="/upcoming-eldeco-projects-2027.html">upcoming Eldeco projects</a>, the quality and functionality of lifestyle amenities are important considerations when evaluating a development.</p>
<figure>
  <img loading="lazy" src="/assets/images/projects/eldeco-quintessence/gallery-2.webp" alt="Eldeco Quintessence, Sigma 3, Greater Noida — aerial view of towers, pool and greens, artistic impression" />
  <figcaption>Eldeco Quintessence — aerial artistic impression.</figcaption>
</figure>

<h2>Eldeco Quintessence Location and Connectivity</h2>
<p>Located in Sector Sigma 3, Greater Noida, the development sits within an established residential region of Delhi NCR, with access to healthcare facilities, metro stations and major expressways. According to the official project page, nearby connectivity includes:</p>
<table>
  <thead><tr><th>Nearby Destination</th><th>Approximate Distance</th></tr></thead>
  <tbody>
    <tr><td>Fortis Hospital</td><td>4 km</td></tr>
    <tr><td>Delta 1 Metro Station</td><td>6 km</td></tr>
    <tr><td>Pari Chowk Metro Station</td><td>6 km</td></tr>
    <tr><td>Yamuna Expressway</td><td>7 km</td></tr>
    <tr><td>Noida–Greater Noida Expressway</td><td>7 km</td></tr>
    <tr><td>Buddh International Circuit</td><td>15 km</td></tr>
  </tbody>
</table>
<p>Actual travel distances and commuting times should be checked independently. Buyers can also explore other <a href="/areas/greater-noida.html">Eldeco projects in Greater Noida</a> to compare locations and configurations.</p>

<h2>Launch Status — What Is Confirmed and What Is Not</h2>
<p>Eldeco Quintessence is listed as a <strong>new launch</strong> on the official Eldeco Group website. However, the official launch date, booking process, payment plans and allotment procedure have not been published yet, and no RERA registration number is shown on the official page at the time of writing.</p>
<p>Our advice is simple: review the project registration, approved floor plans and official pricing only after they are formally announced, and verify the RERA registration at <a href="https://www.up-rera.in/" target="_blank" rel="noopener">up-rera.in</a> before making any financial commitment. Call or WhatsApp <strong>8799756026</strong> and we will inform you as soon as the official details are released.</p>

<h2>Other Eldeco Residential Projects in Greater Noida</h2>
<p>Eldeco Quintessence is part of a wider residential portfolio across Greater Noida and its surrounding regions. Homebuyers researching new residential projects may also explore:</p>
<ul>
  <li><strong><a href="/projects/eldeco-7-peaks-residences.html">Eldeco 7 Peaks Residences</a></strong> — new launch in Omicron 1A, Greater Noida, offering 3 &amp; 4 BR residences.</li>
  <li><strong><a href="/projects/eldeco-la-vida-bella.html">Eldeco La Vida Bella</a></strong> — ongoing development in Sector 12, Greater Noida, offering 3 &amp; 4 BR premium residences.</li>
  <li><strong><a href="/projects/eldeco-echoes-of-eden.html">Eldeco Echoes of Eden</a></strong> — new launch in Sector 22D, Yamuna Expressway, offering 3 BR homes.</li>
</ul>
<p>Explore more <a href="/eldeco-new-launch-projects-in-greater-noida.html">Eldeco new launch projects in Greater Noida</a> to compare locations, configurations and amenities.</p>

<h2>Is Eldeco Quintessence Worth Considering?</h2>
<p>Eldeco Quintessence presents an upcoming residential concept for homebuyers looking for spacious apartments, lifestyle amenities and contemporary architecture in Greater Noida. Its wellness-inspired planning, sports and recreation facilities, and access to Greater Noida's connectivity corridors make it relevant to buyers researching premium residential options.</p>
<p>However, every property purchase should be evaluated based on verified project registration, approved carpet areas, total acquisition cost and construction timelines. Verify the details through the official UP RERA website before making any financial commitment.</p>

<h2>Final Thoughts</h2>
<p>Eldeco Quintessence is planned around a residential vision where modern architecture, wellness and greenery come together, with 3 &amp; 4 BHK apartments in Sigma 3, Greater Noida. As official details — floor plans, pricing and RERA registration — are released, they will provide greater clarity for buyers.</p>
<p>Visit our <a href="/projects/eldeco-quintessence.html">Eldeco Quintessence project page</a> for verified information and future updates, or call or WhatsApp <strong>8799756026</strong> to register your interest.</p>
`
  }
];
const blogBySlug = Object.fromEntries(BLOGS.map((b) => [b.slug, b]));
const SITE_CONFIG = {
  domain: "https://www.eldecogrp.com",
  phone: "8799756026",
  whatsapp: "918799756026",
  // EmailJS — enquiries are emailed via this service (fixed 2026-11-09).
  emailjs: {
    serviceId: "service_fkmfynb",
    templateId: "template_bdjcyq6",
    publicKey: "xLfYDZXLlR6IeQ-C6",
    apiUrl: "https://api.emailjs.com/api/v1.0/email/send"
  }
};
const DOMAIN = SITE_CONFIG.domain;
const PHONE = SITE_CONFIG.phone;
const WA = SITE_CONFIG.whatsapp;
function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function areaSlug(area) {
  return CONTENT.areaSlugs[area] || "noida";
}
function areaPageUrl(area) {
  return `/areas/${areaSlug(area)}.html`;
}
function areaPageName(area) {
  return area === "Yamuna Expressway" ? "Eldeco Projects on Yamuna Expressway" : `Eldeco Projects in ${area}`;
}
function projectCity(p) {
  const parts = p.location.split(",").map((s) => s.trim()).filter(Boolean);
  return parts.length ? parts[parts.length - 1] : p.area;
}
function firstRera(rera) {
  if (!rera) return "";
  return rera.split(",")[0].trim();
}
function projectTitle(p) {
  const withConfig = `${p.name} ${p.location} | ${p.config} — Price on Request`;
  if (withConfig.length <= 78) return withConfig;
  return `${p.name} ${p.location} | Price on Request`;
}
function projectDesc(p) {
  const rera = firstRera(p.rera);
  return `Explore ${p.name} at ${p.location} — ${p.config} .
     Status: ${p.status}.` + (rera ? ` RERA: ${rera}.` : "") + ` Price on Request. View floor plans, amenities, gallery & location advantages. Enquire: +91 8799756026.`;
}
function ldBreadcrumb(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, url], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: DOMAIN + url
    }))
  };
}
function projectBreadcrumbItems(p) {
  return [
    ["Home", "/"],
    [areaPageName(p.area), areaPageUrl(p.area)],
    [p.name, `/projects/${p.slug}.html`]
  ];
}
function projectListingLd(p, desc) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: p.name,
    url: `${DOMAIN}/projects/${p.slug}.html`,
    description: desc,
    address: {
      "@type": "PostalAddress",
      streetAddress: p.location,
      addressLocality: projectCity(p),
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN"
    },
    brand: { "@type": "Brand", name: "Eldeco Group" }
  };
  if (p.rera) ld.identifier = p.rera;
  return ld;
}
function faqLd(faqs2) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs2.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };
}
function imageDims(src) {
  const d = CONTENT.imageDims[src];
  return d ? { width: d[0], height: d[1] } : {};
}
function showToast(msg) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("app-toast", { detail: msg }));
  }
}
function trackConversion(eventName, params) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.trackConversion === "function") {
      window.trackConversion(eventName, params || {});
    } else {
      console.log("[track]", eventName, params || {});
    }
  } catch (e) {
  }
}
function enquiryWhatsAppUrl(project, d) {
  const lines = [
    `Hi, I am interested in ${project}.`,
    `Name: ${d.name || ""}`,
    `Mobile: ${d.phone || ""}`
  ];
  if (d.email) lines.push(`Email: ${d.email}`);
  if (d.interest) lines.push(`Interested in: ${d.interest}`);
  if (d.message) lines.push(`Message: ${d.message}`);
  return `https://wa.me/${WA}?text=${encodeURIComponent(lines.join("\n"))}`;
}
async function sendEnquiryEmail(project, d) {
  const e = SITE_CONFIG.emailjs;
  try {
    const res = await fetch(e.apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: e.serviceId,
        template_id: e.templateId,
        user_id: e.publicKey,
        template_params: {
          from_name: d.name || "",
          phone: d.phone || "",
          email: d.email || "",
          interest: d.interest || "",
          project,
          message: d.message || "",
          reply_to: d.email || ""
        }
      })
    });
    return res.ok;
  } catch (err) {
    return false;
  }
}
const HOME_FAQS = [
  {
    q: "Which Eldeco projects are available in Noida and Greater Noida?",
    a: "Explore projects such as Eldeco Live By The Greens (Sector 150, Noida), Eldeco La Vida Bella (Sector 12, Greater Noida), Eldeco 7 Peaks Residences (Omicron 1A) and Eldeco Quintessence (Sigma 3), plus three new launches in Sector 22D on Yamuna Expressway. This site lists 23 Eldeco projects across the three areas — confirm current unit availability before planning a visit."
  },
  {
    q: "What is the price of Eldeco flats in Noida?",
    a: "Prices for all projects on this site are on request, as the official Eldeco Group project pages do not publish prices. Call or WhatsApp +91 8799756026 to get the current price, payment plan and unit availability for any project."
  },
  {
    q: "Which Eldeco projects offer 2, 3 and 4 BHK apartments?",
    a: "Eldeco Live By The Greens in Sector 150, Noida offers 2 & 3 BHK homes. In Greater Noida, Eldeco La Vida Bella, Eldeco 7 Peaks Residences and Eldeco Quintessence offer 3 & 4 BHK residences, and the Yamuna Expressway projects in Sector 22D offer 3 BHK homes. Use the search and filters above, or the 2/3/4 BHK pages linked on this page, to compare configurations."
  },
  {
    q: "Are there new launch Eldeco projects on Yamuna Expressway?",
    a: "Yes — three new-launch projects in Sector 22D on Yamuna Expressway are listed here: Eldeco Echoes Of Eden, Eldeco Whispers Of Wonder and Eldeco Ballads Of Bliss. Enquire for the latest price, floor plans and availability."
  },
  {
    q: "How can I check a project's RERA registration?",
    a: "Each ongoing and new-launch project page on this site lists its UP RERA registration number as published on the official Eldeco Group project page. Please verify every registration independently on the UP RERA portal, up-rera.in, before booking."
  },
  {
    q: "How can I book a site visit?",
    a: "Call or WhatsApp +91 8799756026, or send the enquiry form on this page, and our team will arrange and accompany your site visit to any Eldeco project in Noida, Greater Noida or on Yamuna Expressway."
  },
  {
    q: "Is this the official Eldeco Group website?",
    a: "No. This   is operated by an   for Eldeco Group projects in Noida, Greater Noida and Yamuna Expressway — it is not the official Eldeco Group website. Project details here are sourced from the official Eldeco Group website, eldecogroup.com."
  }
];
const FEATURED = ["eldeco-live-by-the-greens", "eldeco-la-vida-bella", "eldeco-7-peaks-residences", "eldeco-quintessence"];
const bySlug$4 = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));
const wa$3 = (text) => `https://wa.me/${WA}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
const CSS$1 = `
.hp{--g:#064e35;--g2:#0a6b47;--dark:#053d2a;--ink:#123b2c;--muted:#4c5f57;--cream:#f7f4ec;--line:#e2e7dc;--gold:#c9a227;color:var(--ink);background:#fff;font-family:Montserrat,system-ui,sans-serif}
.hp *{box-sizing:border-box;min-width:0}
.hp img{max-width:100%;display:block}
.hp h1,.hp h2,.hp h3,.hp .serif{font-family:Marcellus,Georgia,serif;font-weight:400;color:var(--g);overflow-wrap:break-word}
.hp .wrap{max-width:1240px;width:calc(100% - 48px);margin:0 auto}
.hp a{text-decoration:none}
.hp .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 26px;border-radius:8px;font-weight:700;font-size:.98rem;border:1.5px solid var(--g);cursor:pointer;transition:.2s;text-align:center}
.hp .btn-solid{background:var(--g);color:#fff}.hp .btn-solid:hover{background:var(--g2)}
.hp .btn-outline{background:transparent;color:var(--g)}.hp .btn-outline:hover{background:#e9f2e7}
.hp .btn-gold{background:#e8c877;border-color:#e8c877;color:#123b2c}
.hp .btn-wa{background:transparent;border-color:#fff;color:#fff}
.hp .eyebrow{display:flex;align-items:center;gap:10px;font-weight:600;font-size:.95rem;color:var(--ink)}
.hp .eyebrow:before{content:"";width:3px;height:22px;background:var(--gold)}
.hp .gold-rule{width:64px;height:3px;background:var(--gold);margin:14px 0}
.hp section{padding:64px 0}
.hp .sec-head{text-align:center;max-width:900px;margin:0 auto 36px}
.hp .sec-head h2{font-size:2.5rem;margin:0}
.hp .sec-head .gold-rule{margin:14px auto}
.hp .sec-head p{font-size:1.06rem;line-height:1.6;margin:0}
/* header */
.hp-head{background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:50}
.hp-head .wrap{display:flex;align-items:center;gap:28px;padding:12px 0}
.hp-logo{line-height:1;color:var(--g)}
.hp-logo b{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:2rem;letter-spacing:2px;display:block}
.hp-logo span{display:flex;align-items:center;gap:8px;font-size:.68rem;letter-spacing:4px;font-weight:600;margin-top:3px}
.hp-logo span:before,.hp-logo span:after{content:"";height:1px;width:26px;background:var(--gold)}
.hp-nav{margin-left:auto;display:flex;align-items:center;gap:30px}
.hp-nav a{color:#1d2b24;font-weight:600;font-size:.98rem;padding:6px 0}
.hp-nav a.active{border-bottom:3px solid var(--gold)}
.hp-nav a:hover{color:var(--g2)}
.hp-nav .btn{padding:11px 24px}
.hp-burger{display:none;margin-left:auto;background:none;border:1.5px solid var(--g);border-radius:8px;color:var(--g);font-size:1.2rem;padding:6px 12px;cursor:pointer}
/* hero */
.hp-hero{background:linear-gradient(100deg,#f3f6ee 55%,#eef4ea);padding:0;overflow:hidden}
.hp-hero-grid{display:grid;grid-template-columns:minmax(0,44fr) minmax(0,56fr)}
.hp-hero-copy{padding:64px 24px 56px max(24px,calc((100vw - 1240px)/2));display:flex;flex-direction:column;justify-content:center}
.hp-hero-copy h1{font-size:3.1rem;line-height:1.14;margin:18px 0 0}
.hp-hero-copy h1 .sub{display:block;font-size:1.9rem;margin-top:8px}
.hp-hero-copy p{font-size:1.12rem;line-height:1.6;max-width:520px}
.hp-hero-btns{display:flex;gap:16px;flex-wrap:wrap;margin-top:10px}
.hp-hero-photo{height:100%;min-height:480px;object-fit:cover;width:100%;clip-path:polygon(9% 0,100% 0,100% 100%,0 100%)}
.hp-stats{background:var(--dark);color:#fff}
.hp-stats .wrap{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:26px 0}
.hp-stat{text-align:center;padding:4px 12px}
.hp-stat+.hp-stat{border-left:1px solid rgba(255,255,255,.35)}
.hp-stat b{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:2.1rem;display:block}
.hp-stat span{font-size:.95rem}
/* projects */
.hp-search{display:grid;grid-template-columns:minmax(0,1fr) 220px 220px 150px;gap:16px;margin-bottom:34px}
.hp-search input,.hp-search select{width:100%;padding:15px 16px;border:1.5px solid #c8d2c6;border-radius:8px;font:inherit;font-size:1rem;background:#fff;color:var(--ink)}
.hp-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
.hp-card{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#fff;display:flex;flex-direction:column;box-shadow:0 4px 18px rgba(6,78,53,.06)}
.hp-card-img{position:relative}
.hp-card-img img{width:100%;height:188px;object-fit:cover}
.hp-badge{position:absolute;top:12px;left:12px;background:#eef6e9;color:var(--g);border-radius:999px;padding:5px 14px;font-size:.82rem;font-weight:700}
.hp-card-body{padding:18px;display:flex;flex-direction:column;gap:8px;flex:1}
.hp-card-body h3{font-size:1.45rem;margin:0;line-height:1.2}
.hp-card-meta{color:#33463c;font-size:.98rem;display:flex;gap:8px;align-items:flex-start}
.hp-card-meta svg{flex:none;margin-top:2px}
.hp-card-price{border-top:1px solid #e7ddba;padding-top:12px;margin-top:auto}
.hp-card-price a{font-family:Marcellus,Georgia,serif;font-size:1.25rem;color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.hp-card .btn{width:100%;margin-top:12px}
.hp-viewall{text-align:center;margin-top:36px}
.hp-note{text-align:center;color:var(--muted);font-style:italic;margin-top:16px}
.hp-count{text-align:center;color:var(--muted);margin:-18px 0 22px;font-weight:600}
.hp-empty{border:2px dashed #cbd5cf;border-radius:14px;padding:36px;text-align:center;color:var(--muted)}
/* location + bhk cards */
.hp-cream{background:var(--cream)}
.hp-3grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
.hp-lcard{background:#fff;border-radius:14px;overflow:hidden;border:1px solid var(--line);display:flex;flex-direction:column}
.hp-lcard-img{position:relative}
.hp-lcard-img img{width:100%;height:220px;object-fit:cover}
.hp-illus{position:absolute;right:10px;bottom:10px;background:rgba(20,40,30,.72);color:#fff;font-size:.78rem;font-style:italic;padding:4px 10px;border-radius:4px}
.hp-lcard-body{padding:22px;display:flex;flex-direction:column;gap:10px;flex:1}
.hp-tag{align-self:flex-start;background:#f3e9c8;color:#6d5710;font-size:.75rem;font-weight:700;letter-spacing:2px;padding:5px 12px;border-radius:4px}
.hp-lcard-body h3{font-size:1.55rem;margin:0;line-height:1.2}
.hp-lcard-body p{margin:0;line-height:1.6;color:#33463c}
.hp-lcard-body .btn{margin-top:auto;width:100%}
.hp-textlinks{display:flex;justify-content:center;flex-wrap:wrap;gap:14px;margin-top:34px;font-weight:600}
.hp-textlinks a{color:var(--ink);text-decoration:underline;text-underline-offset:4px}
.hp-textlinks i{color:var(--gold);font-style:normal}
/* about + why */
.hp-split{display:grid;grid-template-columns:minmax(0,45fr) minmax(0,55fr);gap:56px;align-items:center}
.hp-photo{position:relative;border-radius:16px;overflow:hidden}
.hp-photo img{width:100%;height:100%;object-fit:cover}
.hp-about-photo img{height:600px}
.hp-about h2{font-size:2.7rem;margin:12px 0 0}
.hp-about h3{font-size:1.7rem;margin:18px 0 10px;color:var(--ink)}
.hp-about p{font-size:1.06rem;line-height:1.65}
.hp-about-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:26px 0}
.hp-about-stats div{padding:0 18px}
.hp-about-stats div:first-child{padding-left:0}
.hp-about-stats div+div{border-left:1px solid #d8cf9f}
.hp-about-stats b{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:1.9rem;color:var(--g);display:block}
.hp-about .btn{width:100%}
.hp-thirdparty{border-left:3px solid var(--gold);padding-left:14px;font-style:italic;color:#33463c;margin-top:22px}
.hp-why-grid{display:grid;grid-template-columns:minmax(0,34fr) minmax(0,66fr);gap:0;align-items:stretch}
.hp-why-photo{border-radius:0}
.hp-why-photo img{height:100%;min-height:560px}
.hp-why-copy{padding:8px 0 8px 56px}
.hp-why-copy h2{font-size:2.6rem;margin:0}
.hp-why-copy>p{font-size:1.08rem;line-height:1.6}
.hp-why-items{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:20px}
.hp-why-item{padding:22px 20px;border-top:1px solid #ddd6bd}
.hp-why-item:nth-child(-n+3){border-top:none}
.hp-why-item:not(:nth-child(3n+1)){border-left:1px solid #ddd6bd}
.hp-why-item svg{margin-bottom:10px}
.hp-why-item h3{font-size:1.3rem;margin:0 0 8px;color:var(--ink)}
.hp-why-item p{margin:0;line-height:1.55;color:#33463c}
.hp-why-foot{font-style:italic;color:#33463c;border-top:1px solid #ddd6bd;padding-top:16px}
/* faq */
.hp-faq-grid{display:grid;grid-template-columns:minmax(0,34fr) minmax(0,66fr);gap:56px}
.hp-faq-left h2{font-size:2.6rem;margin:0 0 16px;line-height:1.15}
.hp-faq-left p{font-size:1.06rem;line-height:1.65}
.hp-faq-photo{margin-top:24px}
.hp-faq-photo img{height:340px}
.hp-faq-item{border:1.5px solid #cfd8cc;border-radius:10px;margin-bottom:14px;overflow:hidden;background:#fff}
.hp-faq-q{width:100%;display:flex;justify-content:space-between;align-items:center;gap:16px;text-align:left;background:#fff;border:none;padding:18px 22px;font:inherit;font-weight:700;font-size:1.05rem;color:var(--ink);cursor:pointer}
.hp-faq-item.open .hp-faq-q{background:var(--g);color:#fff;font-family:Marcellus,Georgia,serif;font-weight:400;font-size:1.2rem}
.hp-faq-a{padding:18px 22px;line-height:1.65;color:#33463c}
.hp-faq-line{border-top:1px solid #ddd6bd;padding-top:16px;font-style:italic;color:#33463c}
/* form */
.hp-form-grid{display:grid;grid-template-columns:minmax(0,57fr) minmax(0,43fr);border-radius:0;overflow:hidden}
.hp-form-panel{background:var(--dark);color:#fff;padding:56px 56px 0;display:flex;flex-direction:column}
.hp-form-panel h2{color:#fff;font-size:2.7rem;margin:10px 0;line-height:1.15}
.hp-form-panel p{font-size:1.08rem;line-height:1.65;max-width:560px}
.hp-checks{list-style:none;padding:0;margin:14px 0 22px;display:grid;gap:14px;font-size:1.08rem}
.hp-checks li{display:flex;gap:12px;align-items:center}
.hp-checks i{flex:none;width:26px;height:26px;border:2px solid #e8c877;border-radius:50%;color:#e8c877;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-size:.85rem}
.hp-form-contact{display:flex;gap:18px;align-items:center;flex-wrap:wrap;margin-bottom:30px}
.hp-call{color:#fff;font-weight:700;font-size:1.1rem}
.hp-form-photo{margin:auto -56px 0;position:relative}
.hp-form-photo img{width:100%;height:210px;object-fit:cover}
.hp-form-side{background:#fff;padding:48px 44px}
.hp-form-side h2{font-size:2.3rem;margin:0}
.hp-form{display:grid;gap:16px;margin-top:8px}
.hp-form label{display:grid;gap:7px;font-weight:600;color:var(--ink)}
.hp-form input,.hp-form select{width:100%;padding:14px 16px;border:1.5px solid #c8d2c6;border-radius:8px;font:inherit;background:#fff;color:var(--ink)}
.hp-form .btn{width:100%;padding:16px;font-family:Marcellus,Georgia,serif;font-weight:400;font-size:1.25rem}
.hp-consent{display:flex!important;grid-template-columns:none;gap:10px;align-items:flex-start;font-weight:400!important;line-height:1.5}
.hp-consent input{width:auto;margin-top:4px}
.hp-form-note{color:var(--muted);margin:0}
/* footer */
.hp-foot{background:var(--dark);color:#e8efe9;padding:0 0 34px}
.hp-cta{display:flex;align-items:center;gap:24px;flex-wrap:wrap;padding:40px 0 34px;border-bottom:1px solid rgba(232,200,119,.5)}
.hp-cta h2{color:#fff;font-size:2.1rem;margin:0}
.hp-cta p{margin:6px 0 0;font-size:1.05rem}
.hp-cta-btns{margin-left:auto;display:flex;gap:16px;flex-wrap:wrap}
.hp-foot-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);gap:40px;padding:44px 0 30px}
.hp-foot h3{color:#fff;font-size:1.7rem;margin:0 0 6px}
.hp-foot h4{font-family:Marcellus,Georgia,serif;font-weight:400;color:#fff;font-size:1.35rem;margin:0 0 8px}
.hp-foot .gold-rule{margin:10px 0 16px}
.hp-foot ul{list-style:none;padding:0;margin:0;display:grid;gap:11px}
.hp-foot a{color:#e8efe9}
.hp-foot a:hover{color:#e8c877}
.hp-foot .gold-link{color:#e8c877;font-weight:700}
.hp-foot-brand p{line-height:1.65}
.hp-foot-brand .cp{color:#e8c877;font-style:italic;font-family:Marcellus,Georgia,serif;font-size:1.15rem}
.hp-disclaimer{border-top:1px solid rgba(255,255,255,.35);padding-top:22px;line-height:1.65}
.hp-legal{display:flex;gap:18px;flex-wrap:wrap;justify-content:space-between;border-top:1px solid rgba(255,255,255,.2);margin-top:20px;padding-top:18px}
.hp-legal .ext{display:flex;gap:16px;flex-wrap:wrap}
.hp-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:var(--dark);color:#fff;padding:14px 22px;border-radius:10px;z-index:99;box-shadow:0 8px 30px rgba(0,0,0,.3);max-width:calc(100% - 32px);text-align:center}
@media(max-width:1100px){
 .hp-nav{gap:18px}.hp-nav a{font-size:.92rem}
 .hp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .hp-search{grid-template-columns:minmax(0,1fr) 200px 200px}
 .hp-search .btn{grid-column:1/-1}
 .hp-why-items{grid-template-columns:repeat(2,minmax(0,1fr))}
 .hp-why-item{border-left:none!important;border-top:1px solid #ddd6bd!important}
 .hp-why-item:nth-child(-n+2){border-top:none!important}
}
@media(max-width:900px){
 .hp-nav{display:none;position:absolute;top:100%;left:0;right:0;background:#fff;flex-direction:column;align-items:flex-start;padding:18px 24px 24px;border-bottom:1px solid var(--line);gap:16px}
 .hp-nav.open{display:flex}
 .hp-burger{display:block}
 .hp-head{position:relative}
 .hp-hero-grid{grid-template-columns:minmax(0,1fr)}
 .hp-hero-copy{padding:44px 24px 36px}
 .hp-hero-photo{min-height:0;height:300px;clip-path:none}
 .hp-stats .wrap{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 0}
 .hp-stat:nth-child(3){border-left:none}
 .hp-3grid{grid-template-columns:minmax(0,1fr)}
 .hp-split,.hp-faq-grid{grid-template-columns:minmax(0,1fr);gap:36px}
 .hp-about-photo img{height:380px}
 .hp-why-grid{grid-template-columns:minmax(0,1fr)}
 .hp-why-photo img{min-height:0;height:320px}
 .hp-why-copy{padding:36px 0 0}
 .hp-form-grid{grid-template-columns:minmax(0,1fr)}
 .hp-form-panel{padding:44px 28px 0}
 .hp-form-photo{margin:auto -28px 0}
 .hp-foot-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .hp-cta-btns{margin-left:0}
}
@media(max-width:640px){
 .hp .wrap{width:calc(100% - 32px)}
 .hp section{padding:44px 0}
 .hp-sec-head h2,.hp-about h2,.hp-why-copy h2,.hp-faq-left h2{font-size:2rem}
 .hp-hero-copy h1{font-size:2.2rem}.hp-hero-copy h1 .sub{font-size:1.4rem}
 .hp-search{grid-template-columns:minmax(0,1fr)}
 .hp-grid{grid-template-columns:minmax(0,1fr)}
 .hp-card-img img{height:210px}
 .hp-why-items{grid-template-columns:minmax(0,1fr)}
 .hp-why-item{border-top:1px solid #ddd6bd!important}
 .hp-why-item:first-child{border-top:none!important}
 .hp-about-stats{grid-template-columns:minmax(0,1fr);gap:16px}
 .hp-about-stats div{padding:0;border-left:none!important}
 .hp-form-side{padding:36px 24px}
 .hp-form-panel h2{font-size:2.1rem}
 .hp-foot-grid{grid-template-columns:minmax(0,1fr)}
 .hp-logo b{font-size:1.6rem}
}
`;
const Icon = ({ d, size = 46 }) => /* @__PURE__ */ jsx("svg", { width: size, height: size, viewBox: "0 0 48 48", fill: "none", stroke: "#b98a1e", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: d.map((p, i) => /* @__PURE__ */ jsx("path", { d: p }, i)) });
const WHY = [
  { t: "Well-Planned Homes", p: "Compare practical 2, 3 and 4 BHK layouts for different family needs.", d: ["M6 22 24 7l18 15", "M11 20v20h26V20", "M20 40V29h8v11"] },
  { t: "Strategic Locations", p: "Explore homes across Noida, Greater Noida and Yamuna Expressway.", d: ["M24 42s-13-11-13-21a13 13 0 1 1 26 0c0 10-13 21-13 21Z", "M24 26a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"] },
  { t: "Lifestyle Amenities", p: "Review project-specific clubhouses, sports and recreation facilities.", d: ["M14 6v18M34 6v18M14 14h20", "M4 34c4-4 8-4 12 0s8 4 12 0 8-4 12 0", "M4 42c4-4 8-4 12 0s8 4 12 0 8-4 12 0"] },
  { t: "Green Open Spaces", p: "Look for landscaped gardens, walking paths and outdoor spaces.", d: ["M14 42V28M14 28a8 8 0 1 1 8-8", "M34 42V32M34 32a6 6 0 1 1 6-6", "M4 42h40"] },
  { t: "Everyday Connectivity", p: "Assess access to workplaces, schools, hospitals and major roads.", d: ["M14 42 22 6M34 42 26 6", "M24 36v-4M24 26v-4M24 16v-4"] },
  { t: "Informed Home Buying", p: "Compare floor plans, RERA details, prices and possession timelines.", d: ["M12 5h16l8 8v30H12Z", "M28 5v8h8", "m18 28 4 4 8-8"] }
];
function ProjectCardHp({ p }) {
  return /* @__PURE__ */ jsxs("article", { className: "hp-card", children: [
    /* @__PURE__ */ jsxs("div", { className: "hp-card-img", children: [
      /* @__PURE__ */ jsx("img", { src: p.images.hero, alt: `${p.name}, ${p.location}`, loading: "lazy" }),
      /* @__PURE__ */ jsx("span", { className: "hp-badge", children: p.status })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hp-card-body", children: [
      /* @__PURE__ */ jsx("h3", { children: p.name }),
      /* @__PURE__ */ jsxs("div", { className: "hp-card-meta", children: [
        /* @__PURE__ */ jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "#b98a1e", strokeWidth: "2", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 21s-7-6-7-11a7 7 0 1 1 14 0c0 5-7 11-7 11Z" }),
          /* @__PURE__ */ jsx("circle", { cx: "12", cy: "10", r: "2.6" })
        ] }),
        /* @__PURE__ */ jsx("span", { children: p.location })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "hp-card-meta", children: [
        /* @__PURE__ */ jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "#b98a1e", strokeWidth: "2", children: [
          /* @__PURE__ */ jsx("path", { d: "M4 21V8l8-5 8 5v13" }),
          /* @__PURE__ */ jsx("path", { d: "M2 21h20M10 21v-6h4v6" })
        ] }),
        /* @__PURE__ */ jsx("span", { children: p.config.replace(/\bBR\b/g, "BHK") })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "hp-card-price", children: /* @__PURE__ */ jsx("a", { href: "#enquire", "aria-label": `Get price details for ${p.name}`, children: "Price on Request" }) }),
      /* @__PURE__ */ jsx("a", { className: "btn btn-outline", href: `/projects/${p.slug}.html`, children: "View Project" })
    ] })
  ] });
}
function HomeForm() {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  async function onSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const form = formRef.current;
    const fd = new FormData(form);
    const location = (fd.get("location") || "").toString();
    const configuration = (fd.get("configuration") || "").toString();
    const d = {
      name: (fd.get("name") || "").toString(),
      phone: (fd.get("phone") || "").toString(),
      email: (fd.get("email") || "").toString(),
      interest: [location, configuration].filter(Boolean).join(" — "),
      message: [
        location ? `Preferred Location: ${location}` : "",
        configuration ? `Configuration: ${configuration}` : "",
        fd.get("consent") ? "Consent: Yes — call/SMS/email/WhatsApp." : ""
      ].filter(Boolean).join(" ")
    };
    const projectName = "General Enquiry — Eldeco Projects (Homepage)";
    setSending(true);
    const ok = await sendEnquiryEmail(projectName, d);
    if (ok) {
      trackConversion("generate_lead", { project: projectName });
      showToast("Thank you! Your enquiry has been sent — our team will contact you shortly.");
      form.reset();
    } else {
      trackConversion("generate_lead", { project: projectName });
      showToast("Couldn't send online — opening WhatsApp…");
      window.open(enquiryWhatsAppUrl(projectName, d), "_blank");
    }
    setSending(false);
  }
  return /* @__PURE__ */ jsxs("form", { ref: formRef, className: "hp-form", onSubmit, children: [
    /* @__PURE__ */ jsxs("label", { children: [
      "Full Name",
      /* @__PURE__ */ jsx("input", { type: "text", name: "name", required: true, placeholder: "Full Name", autoComplete: "name" })
    ] }),
    /* @__PURE__ */ jsxs("label", { children: [
      "Mobile Number",
      /* @__PURE__ */ jsx("input", { type: "tel", name: "phone", required: true, pattern: "[0-9]{10}", title: "Please enter a 10-digit mobile number", inputMode: "numeric", maxLength: "10", placeholder: "Mobile Number", autoComplete: "tel" })
    ] }),
    /* @__PURE__ */ jsxs("label", { children: [
      "Preferred Location",
      /* @__PURE__ */ jsxs("select", { name: "location", defaultValue: "", "aria-label": "Preferred Location", children: [
        /* @__PURE__ */ jsx("option", { value: "", children: "Select location" }),
        /* @__PURE__ */ jsx("option", { children: "Noida" }),
        /* @__PURE__ */ jsx("option", { children: "Greater Noida" }),
        /* @__PURE__ */ jsx("option", { children: "Yamuna Expressway" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("label", { children: [
      "Configuration",
      /* @__PURE__ */ jsxs("select", { name: "configuration", defaultValue: "", "aria-label": "Configuration", children: [
        /* @__PURE__ */ jsx("option", { value: "", children: "Select 2, 3 or 4 BHK" }),
        /* @__PURE__ */ jsx("option", { children: "2 BHK" }),
        /* @__PURE__ */ jsx("option", { children: "3 BHK" }),
        /* @__PURE__ */ jsx("option", { children: "4 BHK" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("label", { children: [
      "Email (optional)",
      /* @__PURE__ */ jsx("input", { type: "email", name: "email", placeholder: "Email (optional)", autoComplete: "email" })
    ] }),
    /* @__PURE__ */ jsx("button", { type: "submit", className: "btn btn-solid", disabled: sending, children: sending ? "Sending…" : "Request Project Details" }),
    /* @__PURE__ */ jsxs("label", { className: "hp-consent", children: [
      /* @__PURE__ */ jsx("input", { type: "checkbox", name: "consent", required: true }),
      /* @__PURE__ */ jsx("span", { children: "I agree to be contacted about my property enquiry." })
    ] })
  ] });
}
function HomePage() {
  const [q, setQ] = useState("");
  const [loc2, setLoc] = useState("");
  const [status, setStatus] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [navOpen, setNavOpen] = useState(false);
  const [toast, setToast] = useState("");
  const gridRef = useRef(null);
  useEffect(() => {
    let t;
    const onToast = (e) => {
      setToast(e.detail || "");
      clearTimeout(t);
      t = setTimeout(() => setToast(""), 4200);
    };
    window.addEventListener("app-toast", onToast);
    return () => {
      window.removeEventListener("app-toast", onToast);
      clearTimeout(t);
    };
  }, []);
  const filtering = Boolean(q.trim() || loc2 || status);
  const matches = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const txt = `${p.name} ${p.location} ${p.config} ${p.area} ${p.status}`.toLowerCase();
      return (!needle || txt.includes(needle)) && (!loc2 || p.area === loc2) && (!status || p.status === status);
    });
  }, [q, loc2, status]);
  const shown = filtering ? matches : expanded ? PROJECTS : FEATURED.map((s) => bySlug$4[s]).filter(Boolean);
  return /* @__PURE__ */ jsxs("div", { className: "hp", children: [
    /* @__PURE__ */ jsx("style", { children: CSS$1 }),
    /* @__PURE__ */ jsx("header", { className: "hp-head", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx("a", { className: "hp-logo", href: "/", "aria-label": "  ELDECO — Home", children: /* @__PURE__ */ jsx("img", { src: "/assets/images/logo/eldeco-logo.png", alt: "Eldeco Logo", width: "120", height: "40" }) }),
      /* @__PURE__ */ jsx("button", { className: "hp-burger", "aria-label": "Open menu", "aria-expanded": navOpen, onClick: () => setNavOpen(!navOpen), children: "☰" }),
      /* @__PURE__ */ jsxs("nav", { className: `hp-nav${navOpen ? " open" : ""}`, children: [
        /* @__PURE__ */ jsx("a", { href: "/", className: "active", children: "Home" }),
        /* @__PURE__ */ jsx("a", { href: "/projects.html", children: "Projects" }),
        /* @__PURE__ */ jsx("a", { href: "/areas/noida.html", children: "Noida" }),
        /* @__PURE__ */ jsx("a", { href: "/areas/greater-noida.html", children: "Greater Noida" }),
        /* @__PURE__ */ jsx("a", { href: "/areas/yamuna-expressway.html", children: "Yamuna Expressway" }),
        /* @__PURE__ */ jsx("a", { href: "/blogs.html", children: "Blogs" }),
        /* @__PURE__ */ jsx("a", { href: "/contact.html", children: "Contact" }),
        /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: "#enquire", children: "Enquire Now" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "hp-hero", children: [
      /* @__PURE__ */ jsxs("div", { className: "hp-hero-grid", children: [
        /* @__PURE__ */ jsxs("div", { className: "hp-hero-copy", children: [
          /* @__PURE__ */ jsxs("h1", { children: [
            "Eldeco Projects in Noida & Greater Noida ",
            /* @__PURE__ */ jsx("span", { className: "sub", children: "Including Yamuna Expressway" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsx("p", { children: "Explore new launches, ongoing residential projects and ready-to-move homes across prime locations." }),
          /* @__PURE__ */ jsxs("div", { className: "hp-hero-btns", children: [
            /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: "#projects", children: "Explore Projects" }),
            /* @__PURE__ */ jsx("a", { className: "btn btn-outline", href: "#enquire", children: "Get Price Details" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("img", { className: "hp-hero-photo", src: "/assets/images/home/hero.webp", alt: "Eldeco residential towers with landscaped greens in Noida" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "hp-stats", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
        /* @__PURE__ */ jsxs("div", { className: "hp-stat", children: [
          /* @__PURE__ */ jsx("b", { children: "Since 1985" }),
          /* @__PURE__ */ jsx("span", { children: "Developer legacy" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hp-stat", children: [
          /* @__PURE__ */ jsx("b", { children: "200+" }),
          /* @__PURE__ */ jsx("span", { children: "Projects Delivered" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hp-stat", children: [
          /* @__PURE__ */ jsx("b", { children: "30,000+" }),
          /* @__PURE__ */ jsx("span", { children: "Families" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hp-stat", children: [
          /* @__PURE__ */ jsx("b", { children: "23" }),
          /* @__PURE__ */ jsx("span", { children: "Regional projects listed" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("section", { id: "projects", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
        /* @__PURE__ */ jsx("h2", { children: "Explore Eldeco Residential Projects" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Explore Eldeco projects in ",
          /* @__PURE__ */ jsx("strong", { children: "Noida, Greater Noida" }),
          " and ",
          /* @__PURE__ */ jsx("strong", { children: "Yamuna Expressway" }),
          ". Compare ",
          /* @__PURE__ */ jsx("strong", { children: "2, 3 and 4 BHK flats" }),
          ", locations, project status and floor plans to find a home that fits your needs."
        ] })
      ] }),
      /* @__PURE__ */ jsxs(
        "form",
        {
          className: "hp-search",
          onSubmit: (e) => {
            var _a;
            e.preventDefault();
            (_a = gridRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth", block: "start" });
          },
          children: [
            /* @__PURE__ */ jsx("input", { type: "search", placeholder: "Search project or sector", "aria-label": "Search project or sector", value: q, onChange: (e) => setQ(e.target.value) }),
            /* @__PURE__ */ jsxs("select", { "aria-label": "Filter by location", value: loc2, onChange: (e) => setLoc(e.target.value), children: [
              /* @__PURE__ */ jsx("option", { value: "", children: "All Locations" }),
              /* @__PURE__ */ jsx("option", { children: "Noida" }),
              /* @__PURE__ */ jsx("option", { children: "Greater Noida" }),
              /* @__PURE__ */ jsx("option", { children: "Yamuna Expressway" })
            ] }),
            /* @__PURE__ */ jsxs("select", { "aria-label": "Filter by status", value: status, onChange: (e) => setStatus(e.target.value), children: [
              /* @__PURE__ */ jsx("option", { value: "", children: "All Status" }),
              /* @__PURE__ */ jsx("option", { children: "New Launch" }),
              /* @__PURE__ */ jsx("option", { children: "Ongoing" }),
              /* @__PURE__ */ jsx("option", { children: "Completed" })
            ] }),
            /* @__PURE__ */ jsx("button", { type: "submit", className: "btn btn-solid", children: "Search" })
          ]
        }
      ),
      filtering ? /* @__PURE__ */ jsxs("p", { className: "hp-count", role: "status", children: [
        matches.length,
        " project",
        matches.length === 1 ? "" : "s",
        " found",
        " · ",
        /* @__PURE__ */ jsx("a", { href: "#projects", onClick: (e) => {
          e.preventDefault();
          setQ("");
          setLoc("");
          setStatus("");
        }, children: "Clear search" })
      ] }) : null,
      /* @__PURE__ */ jsx("div", { ref: gridRef, children: shown.length ? /* @__PURE__ */ jsx("div", { className: "hp-grid", children: shown.map((p) => /* @__PURE__ */ jsx(ProjectCardHp, { p }, p.slug)) }) : /* @__PURE__ */ jsxs("div", { className: "hp-empty", children: [
        /* @__PURE__ */ jsx("h3", { children: "No projects match your search" }),
        /* @__PURE__ */ jsx("p", { children: "Try a different sector or configuration — or ask us on WhatsApp, we'll find the right Eldeco home for you." }),
        /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: wa$3("Hi, I am looking for an Eldeco project. Please help me find the right home."), target: "_blank", rel: "noopener", children: "Ask on WhatsApp" })
      ] }) }),
      !filtering ? /* @__PURE__ */ jsx("div", { className: "hp-viewall", children: expanded ? /* @__PURE__ */ jsx("a", { className: "btn btn-outline", href: "/projects.html", children: "View All Projects" }) : /* @__PURE__ */ jsx("button", { type: "button", className: "btn btn-outline", onClick: () => setExpanded(true), children: "View All Projects" }) }) : null,
      /* @__PURE__ */ jsx("p", { className: "hp-note", children: "   " })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "hp-cream", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
        /* @__PURE__ */ jsx("h2", { children: "Explore Eldeco Projects by Location" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "From established residential sectors to emerging neighbourhoods, compare Eldeco residential projects in ",
          /* @__PURE__ */ jsx("strong", { children: "Noida, Greater Noida" }),
          " and ",
          /* @__PURE__ */ jsx("strong", { children: "Yamuna Expressway" }),
          " to find the right location for your next home."
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "hp-3grid", children: [
        { tag: "NOIDA", img: "loc-noida", title: "Eldeco Projects in Noida", text: "Explore 2, 3 and 4 BHK homes across Sector 150, Sector 119 and other established residential locations.", href: "/areas/noida.html", label: "Explore Noida Projects →" },
        { tag: "GREATER NOIDA", img: "loc-gn", title: "Eldeco Projects in Greater Noida", text: "Discover premium apartments in Sector 12, Omicron 1A and Sigma 3, with options for modern family living.", href: "/areas/greater-noida.html", label: "Explore Greater Noida Projects →" },
        { tag: "YAMUNA EXPRESSWAY", img: "loc-ye", title: "Eldeco Projects on Yamuna Expressway", text: "Explore residential projects in Sector 22D along the Yamuna Expressway corridor.", href: "/areas/yamuna-expressway.html", label: "Explore Yamuna Expressway Projects →" }
      ].map((c) => /* @__PURE__ */ jsxs("article", { className: "hp-lcard", children: [
        /* @__PURE__ */ jsxs("div", { className: "hp-lcard-img", children: [
          /* @__PURE__ */ jsx("img", { src: `/assets/images/home/${c.img}.webp`, alt: `${c.title} —  `, loading: "lazy" }),
          /* @__PURE__ */ jsx("span", { className: "hp-illus", children: " " })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hp-lcard-body", children: [
          /* @__PURE__ */ jsx("span", { className: "hp-tag", children: c.tag }),
          /* @__PURE__ */ jsx("h3", { children: c.title }),
          /* @__PURE__ */ jsx("p", { children: c.text }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: c.href, children: c.label })
        ] })
      ] }, c.tag)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
        /* @__PURE__ */ jsx("h2", { children: "Find a Home That Fits Your Lifestyle" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Explore ",
          /* @__PURE__ */ jsx("strong", { children: "2 BHK, 3 BHK" }),
          " and ",
          /* @__PURE__ */ jsx("strong", { children: "4 BHK" }),
          " flats in ",
          /* @__PURE__ */ jsx("strong", { children: "Noida" }),
          " and ",
          /* @__PURE__ */ jsx("strong", { children: "Greater Noida" }),
          ". Compare layouts and find the right space for your family."
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "hp-3grid", children: [
        { img: "bhk2", title: "2 BHK Flats in Noida", text: "Well-planned homes for first-time buyers, couples and small families.", href: "/2-bhk-flats-in-noida.html", label: "Explore 2 BHK Flats →" },
        { img: "bhk3", title: "3 BHK Flats in Noida & Greater Noida", text: "Comfortable family homes with extra space for work, relaxation and everyday living.", href: "/3-bhk-flats-in-noida.html", label: "Explore 3 BHK Flats →" },
        { img: "bhk4", title: "4 BHK Flats in Noida & Greater Noida", text: "Spacious residences for families seeking larger layouts, privacy and modern comforts.", href: "/4-bhk-flats-in-noida.html", label: "Explore 4 BHK Flats →" }
      ].map((c) => /* @__PURE__ */ jsxs("article", { className: "hp-lcard", children: [
        /* @__PURE__ */ jsxs("div", { className: "hp-lcard-img", children: [
          /* @__PURE__ */ jsx("img", { src: `/assets/images/home/${c.img}.webp`, alt: `${c.title} —  `, loading: "lazy" }),
          /* @__PURE__ */ jsx("span", { className: "hp-illus", children: " " })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hp-lcard-body", children: [
          /* @__PURE__ */ jsx("h3", { children: c.title }),
          /* @__PURE__ */ jsx("p", { children: c.text }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: c.href, children: c.label })
        ] })
      ] }, c.img)) }),
      /* @__PURE__ */ jsxs("nav", { className: "hp-textlinks", "aria-label": "BHK pages", children: [
        /* @__PURE__ */ jsx("a", { href: "/2-bhk-flats-in-noida.html", children: "2 BHK in Noida" }),
        /* @__PURE__ */ jsx("i", { children: "|" }),
        /* @__PURE__ */ jsx("a", { href: "/3-bhk-flats-in-noida.html", children: "3 BHK in Noida" }),
        /* @__PURE__ */ jsx("i", { children: "|" }),
        /* @__PURE__ */ jsx("a", { href: "/3-bhk-flats-in-greater-noida.html", children: "3 BHK in Greater Noida" }),
        /* @__PURE__ */ jsx("i", { children: "|" }),
        /* @__PURE__ */ jsx("a", { href: "/4-bhk-flats-in-noida.html", children: "4 BHK in Noida" }),
        /* @__PURE__ */ jsx("i", { children: "|" }),
        /* @__PURE__ */ jsx("a", { href: "/4-bhk-flats-in-greater-noida.html", children: "4 BHK in Greater Noida" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "hp-cream", children: /* @__PURE__ */ jsxs("div", { className: "wrap hp-split", children: [
      /* @__PURE__ */ jsxs("div", { className: "hp-photo hp-about-photo", children: [
        /* @__PURE__ */ jsx("img", { src: "/assets/images/home/about.webp", alt: "Eldeco residential community with landscaped gardens —  ", loading: "lazy" }),
        /* @__PURE__ */ jsx("span", { className: "hp-illus", children: " " })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "hp-about", children: [
        /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "ABOUT THE DEVELOPER" }),
        /* @__PURE__ */ jsx("h2", { children: "About Eldeco Group" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx("h3", { children: "Four Decades of Real Estate Development" }),
        /* @__PURE__ */ jsx("p", { children: "Established in 1985, Eldeco Group has developed residential communities, townships and commercial properties across North India." }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Explore ",
          /* @__PURE__ */ jsx("strong", { children: "Eldeco residential projects in Noida, Greater Noida and Yamuna Expressway" }),
          ", including apartments designed for different family needs, lifestyles and budgets."
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hp-about-stats", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("b", { children: "Since 1985" }),
            /* @__PURE__ */ jsx("span", { children: "Real Estate Legacy" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("b", { children: "200+" }),
            /* @__PURE__ */ jsx("span", { children: "Projects Delivered" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("b", { children: "30,000+" }),
            /* @__PURE__ */ jsx("span", { children: "Customers" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: "/about.html", children: "Read More About Eldeco Group →" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { children: /* @__PURE__ */ jsxs("div", { className: "wrap hp-why-grid", children: [
      /* @__PURE__ */ jsxs("div", { className: "hp-photo hp-why-photo", children: [
        /* @__PURE__ */ jsx("img", { src: "/assets/images/home/why.webp", alt: "Eldeco clubhouse and landscaped greens —  ", loading: "lazy" }),
        /* @__PURE__ */ jsx("span", { className: "hp-illus", children: " " })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "hp-why-copy", children: [
        /* @__PURE__ */ jsx("h2", { children: "Why Choose an Eldeco Home?" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "When comparing ",
          /* @__PURE__ */ jsx("strong", { children: "residential projects in Noida and Greater Noida" }),
          ", consider everyday convenience, home layouts, connectivity and lifestyle amenities."
        ] }),
        /* @__PURE__ */ jsx("div", { className: "hp-why-items", children: WHY.map((w) => /* @__PURE__ */ jsxs("div", { className: "hp-why-item", children: [
          /* @__PURE__ */ jsx(Icon, { d: w.d }),
          /* @__PURE__ */ jsx("h3", { children: w.t }),
          /* @__PURE__ */ jsx("p", { children: w.p })
        ] }, w.t)) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "hp-cream", id: "faq", children: /* @__PURE__ */ jsxs("div", { className: "wrap hp-faq-grid", children: [
      /* @__PURE__ */ jsxs("div", { className: "hp-faq-left", children: [
        /* @__PURE__ */ jsx("span", { className: "eyebrow" }),
        /* @__PURE__ */ jsx("h2", { children: "Frequently Asked Questions" }),
        /* @__PURE__ */ jsx("p", { children: "Find answers about Eldeco residential projects, apartment configurations, pricing and site visits across Noida, Greater Noida and Yamuna Expressway." }),
        /* @__PURE__ */ jsxs("div", { className: "hp-photo hp-faq-photo", children: [
          /* @__PURE__ */ jsx("img", { src: "/assets/images/home/faq.webp", alt: "Eldeco apartment balconies and greens —  ", loading: "lazy" }),
          /* @__PURE__ */ jsx("span", { className: "hp-illus", children: " " })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { children: HOME_FAQS.map((f, i) => /* @__PURE__ */ jsxs("div", { className: `hp-faq-item${openFaq === i ? " open" : ""}`, children: [
        /* @__PURE__ */ jsxs("button", { type: "button", className: "hp-faq-q", "aria-expanded": openFaq === i, onClick: () => setOpenFaq(openFaq === i ? -1 : i), children: [
          /* @__PURE__ */ jsx("span", { children: f.q }),
          /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: openFaq === i ? "−" : "+" })
        ] }),
        openFaq === i ? /* @__PURE__ */ jsx("div", { className: "hp-faq-a", children: f.a }) : null
      ] }, f.q)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "enquire", style: { padding: 0 }, children: /* @__PURE__ */ jsxs("div", { className: "hp-form-grid", children: [
      /* @__PURE__ */ jsxs("div", { className: "hp-form-panel", children: [
        /* @__PURE__ */ jsx("div", { className: "gold-rule", style: { margin: 0 } }),
        /* @__PURE__ */ jsx("h2", { children: "Find Your Next Home with Confidence" }),
        /* @__PURE__ */ jsx("p", { children: "Interested in Eldeco projects in Noida, Greater Noida or Yamuna Expressway? Request the latest price details, floor plans and project availability, or schedule a site visit." }),
        /* @__PURE__ */ jsxs("ul", { className: "hp-checks", children: [
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("i", { children: "✓" }),
            " Request Price & Floor Plans"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("i", { children: "✓" }),
            " Check Unit Availability"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("i", { children: "✓" }),
            " Schedule a Site Visit"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hp-form-contact", children: [
          /* @__PURE__ */ jsx("a", { className: "hp-call", href: `tel:+91${PHONE}`, children: "📞 Call +91 87997 56026" }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-wa", href: wa$3("Hi, I am interested in Eldeco projects. Please share price details and availability."), target: "_blank", rel: "noopener", children: "Chat on WhatsApp" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hp-form-photo", children: [
          /* @__PURE__ */ jsx("img", { src: "/assets/images/home/form.webp", alt: "Landscaped gardens at an Eldeco residential project —  ", loading: "lazy" }),
          /* @__PURE__ */ jsx("span", { className: "hp-illus", children: " " })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "hp-form-side", children: [
        /* @__PURE__ */ jsx("h2", { children: "Express Your Interest" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx(HomeForm, {})
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("footer", { className: "hp-foot", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "hp-cta", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { children: "Looking for your next home?" }),
          /* @__PURE__ */ jsx("p", { children: "Get project details, pricing and site visit assistance." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hp-cta-btns", children: [
          /* @__PURE__ */ jsx("a", { className: "btn btn-gold", href: `tel:+91${PHONE}`, children: "📞 Call +91 87997 56026" }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-wa", href: wa$3("Hi, I am interested in Eldeco projects. Please share details."), target: "_blank", rel: "noopener", children: "WhatsApp Us" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "hp-foot-grid", children: [
        /* @__PURE__ */ jsxs("div", { className: "hp-foot-brand", children: [
          /* @__PURE__ */ jsx("h3", { children: "  ELDECO" }),
          /* @__PURE__ */ jsx("div", { className: "cp", children: " " }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsx("p", { children: "Explore Eldeco residential projects across Noida, Greater Noida and Yamuna Expressway." }),
          /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsxs("strong", { children: [
            "Call / WhatsApp: ",
            /* @__PURE__ */ jsx("a", { href: `tel:+91${PHONE}`, children: "+91 87997 56026" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { children: "Featured Projects" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsxs("ul", { children: [
            ["eldeco-live-by-the-greens", "eldeco-la-vida-bella", "eldeco-7-peaks-residences", "eldeco-quintessence", "eldeco-echoes-of-eden", "eldeco-whispers-of-wonder", "eldeco-ballads-of-bliss"].map((s) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: `/projects/${s}.html`, children: bySlug$4[s].name }) }, s)),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { className: "gold-link", href: "/projects.html", children: "View All 23 Projects →" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { children: "Explore by Location" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsxs("ul", { children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/areas/noida.html", children: "Projects in Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/areas/greater-noida.html", children: "Projects in Greater Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/areas/yamuna-expressway.html", children: "Projects on Yamuna Expressway" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/eldeco-new-launch-projects-in-greater-noida.html", children: "New Launch Projects" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/commercial-projects.html", children: "Commercial Projects" }) })
          ] }),
          /* @__PURE__ */ jsx("h4", { style: { marginTop: 26 }, children: "Quick Links" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsxs("ul", { children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/about.html", children: "About Eldeco Group" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/blogs.html", children: "Blogs" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/contact.html", children: "Contact Us" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { children: "Find Your Home" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsxs("ul", { children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/2-bhk-flats-in-noida.html", children: "2 BHK Flats in Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/3-bhk-flats-in-noida.html", children: "3 BHK Flats in Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/3-bhk-flats-in-greater-noida.html", children: "3 BHK Flats in Greater Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/4-bhk-flats-in-noida.html", children: "4 BHK Flats in Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/4-bhk-flats-in-greater-noida.html", children: "4 BHK Flats in Greater Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/residential-projects-in-noida.html", children: "Residential Projects in Noida" }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "hp-disclaimer", children: [
        /* @__PURE__ */ jsx("strong", { children: "Disclaimer:" }),
        " eldecogrp.com is operated by an   and is not the official Eldeco Group website. Project details, prices, availability and images are for reference and should be independently verified before purchase."
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "hp-legal", children: [
        /* @__PURE__ */ jsx("span", { children: "© 2026 eldecogrp.com" }),
        /* @__PURE__ */ jsx("span", { className: "ext", children: /* @__PURE__ */ jsx("a", { href: "https://www.up-rera.in/", target: "_blank", rel: "noopener", children: "Verify UP RERA ↗" }) })
      ] })
    ] }) }),
    toast ? /* @__PURE__ */ jsx("div", { className: "hp-toast", role: "status", "aria-live": "polite", children: toast }) : null
  ] });
}
const bySlug$3 = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));
const P$1 = bySlug$3["eldeco-live-by-the-greens"];
const LG_FAQS = [
  { q: "What is the price of Eldeco Live By The Greens?", a: "Prices are available on request and vary by unit, floor, phase and availability. Call or WhatsApp +91 8799756026 to request the latest cost sheet before booking." },
  { q: "Where is Eldeco Live By The Greens located?", a: "Eldeco Live By The Greens is in Sector 150, Noida — the Sports City area. Nearby landmarks listed for the project include RPS International School (4 km), Sector 148 Metro Station on the Aqua Line (3–4 km) and the Noida–Greater Noida Expressway (4–5 km). Distances are approximate; verify routes before travel." },
  { q: "What 2 BHK and 3 BHK configurations are offered?", a: "The project offers 2 & 3 BHK apartments in Sector 150, Noida. Floor plans are shared on WhatsApp on enquiry — message +91 8799756026 for layouts and current availability." },
  { q: "What is the phase-wise possession status?", a: "Eldeco Live By The Greens is an ongoing, phase-wise development. Registration, construction progress and possession details differ by phase — confirm the status of your selected phase on enquiry and on the UP RERA portal before booking." },
  { q: "How can I check the RERA registration details?", a: `The project is registered with UP RERA phase-wise: ${P$1.rera}. Please verify the registration and possession details independently at up-rera.in before booking.` },
  { q: "What amenities are available at the project?", a: "Amenities listed for the project include a clubhouse, cricket pitch, gym, swimming pool, half basketball court, jogging track, lawn tennis court and grass sloped seating. Availability and completion may vary by phase." },
  { q: "How can I get the floor plans and brochure?", a: "Use the Get Floor Plans on WhatsApp or Request Brochure buttons on this page, or call +91 8799756026 — floor plans, the master plan and the brochure are shared on enquiry." },
  { q: "How can I book a site visit?", a: "Fill the Book Your Site Visit form on this page with your preferred date, or call/WhatsApp +91 8799756026, and our team will arrange and accompany your visit to Sector 150, Noida. Visit appointments and unit availability are subject to confirmation." }
];
const CSS = `
.lg{--g:#064e35;--g2:#0a6b47;--dark:#053d2a;--ink:#123b2c;--muted:#4c5f57;--cream:#f7f4ec;--line:#e2e7dc;--gold:#c9a227;color:var(--ink);background:#fff;font-family:Montserrat,system-ui,sans-serif}
.lg *{box-sizing:border-box;min-width:0}
.lg img{max-width:100%;display:block}
.lg h1,.lg h2,.lg h3,.lg .serif{font-family:Marcellus,Georgia,serif;font-weight:400;color:var(--g);overflow-wrap:break-word}
.lg .wrap{max-width:1240px;width:calc(100% - 48px);margin:0 auto}
.lg a{text-decoration:none}
.lg section{padding:64px 0;scroll-margin-top:130px}
.lg .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 26px;border-radius:8px;font-weight:700;font-size:.98rem;border:1.5px solid var(--g);cursor:pointer;text-align:center;background:#fff;color:var(--g)}
.lg .btn-solid{background:var(--g);color:#fff}.lg .btn-solid:hover{background:var(--g2)}
.lg .btn-gold{background:#e8c877;border-color:#e8c877;color:#123b2c}
.lg .btn-wa{background:transparent;border-color:#fff;color:#fff}
.lg .gold-rule{width:64px;height:3px;background:var(--gold);margin:14px 0}
.lg .sec-head{text-align:center;max-width:960px;margin:0 auto 36px}
.lg .sec-head h2{font-size:2.45rem;margin:0}
.lg .sec-head .gold-rule{margin:14px auto}
.lg .sec-head p{font-size:1.05rem;line-height:1.6;margin:0}
.lg .note{text-align:center;color:var(--muted);font-style:italic;margin-top:20px}
/* header */
.lg-head{background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:60}
.lg-head .wrap{display:flex;align-items:center;gap:28px;padding:12px 0}
.lg-logo{line-height:1;color:var(--g)}
.lg-logo b{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:1.45rem;letter-spacing:1px;display:block;white-space:nowrap}
.lg-logo span{display:flex;align-items:center;gap:8px;font-size:.66rem;letter-spacing:3px;font-weight:600;margin-top:3px}
.lg-logo span:before,.lg-logo span:after{content:"";height:1px;width:24px;background:var(--gold)}
.lg-nav{margin-left:auto;display:flex;align-items:center;gap:24px}
.lg-nav a{color:#1d2b24;font-weight:600;font-size:.95rem;padding:6px 0;white-space:nowrap}
.lg-nav a:hover{color:var(--g2)}
.lg-nav .btn{padding:11px 24px}
.lg-burger{display:none;margin-left:auto;background:none;border:1.5px solid var(--g);border-radius:8px;color:var(--g);font-size:1.2rem;padding:6px 12px;cursor:pointer}
/* hero */
.lg-hero{background:linear-gradient(100deg,#f3f6ee 55%,#eef4ea);padding:0;overflow:hidden}
.lg-hero-grid{display:grid;grid-template-columns:minmax(0,42fr) minmax(0,58fr)}
.lg-hero-copy{padding:56px 24px 48px max(24px,calc((100vw - 1240px)/2));display:flex;flex-direction:column;justify-content:center}
.lg-loc{font-size:1.05rem;font-weight:600;display:flex;gap:8px;align-items:center}
.lg-hero-copy h1{font-size:3.4rem;line-height:1.12;margin:16px 0 0}
.lg-hero-copy p{font-size:1.1rem;line-height:1.6;max-width:500px}
.lg-price{font-family:Marcellus,Georgia,serif;font-size:1.7rem;color:#b98a1c;margin:8px 0 18px}
.lg-price a{color:#b98a1c;text-decoration:underline;text-underline-offset:4px}
.lg-hero-btns{display:flex;gap:16px;flex-wrap:wrap}
.lg-call{margin-top:22px;font-size:1.35rem;font-weight:800;color:var(--ink)}
.lg-hero-photo{position:relative}
.lg-hero-photo img{width:100%;height:100%;min-height:500px;object-fit:cover}
.lg-illus{position:absolute;right:12px;bottom:12px;background:rgba(20,40,30,.72);color:#fff;font-size:.78rem;font-style:italic;padding:4px 10px;border-radius:4px;z-index:2}
.lg-strip{background:var(--dark);color:#fff}
.lg-strip .wrap{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:20px 0}
.lg-strip-item{display:flex;gap:12px;align-items:center;justify-content:center;padding:4px 10px;font-size:1rem}
.lg-strip-item+.lg-strip-item{border-left:1px solid rgba(255,255,255,.35)}
.lg-strip-item b{font-size:1.08rem}
.lg-strip-item span{opacity:.85}
.lg-strip-item svg{flex:none}
/* subnav */
.lg-subnav{position:sticky;top:76px;z-index:55;background:#fff;border-bottom:1px solid var(--line);box-shadow:0 4px 14px rgba(6,78,53,.06)}
.lg-subnav .wrap{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}
.lg-subnav a{padding:16px 18px;color:#1d2b24;font-weight:600;white-space:nowrap;border-bottom:3px solid transparent;flex:0 0 auto}
.lg-subnav a.active{color:var(--g);border-bottom-color:var(--gold)}
/* overview */
.lg-ov{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:44px;align-items:start}
.lg-ov h2{font-size:2.6rem;margin:0;line-height:1.18}
.lg-ov p{font-size:1.06rem;line-height:1.65}
.lg-glance{border:1px solid var(--line);border-radius:12px;overflow:hidden;margin-top:26px}
.lg-glance h3{background:var(--dark);color:#fff;margin:0;padding:14px 20px;font-size:1.4rem}
.lg-glance table{width:100%;border-collapse:collapse}
.lg-glance th,.lg-glance td{padding:13px 20px;text-align:left;font-size:1rem;border-top:1px solid var(--line)}
.lg-glance th{background:#f1f4ea;width:38%;color:var(--g)}
.lg-rera{display:flex;gap:16px;border:1.5px solid #e7ddba;background:#fbf8ef;border-radius:12px;padding:18px 20px;margin-top:22px;align-items:flex-start}
.lg-rera b{color:var(--g);font-size:1.1rem}
.lg-rera p{margin:4px 0 0;font-size:.98rem}
.lg-rera a{color:var(--g2);font-weight:700;text-decoration:underline}
/* form card */
.lg-formcard{border:1px solid var(--line);border-top:5px solid var(--g);border-radius:14px;padding:28px;box-shadow:0 10px 34px rgba(6,78,53,.10);background:#fff;position:sticky;top:140px}
.lg-formcard h3{font-size:1.9rem;margin:0}
.lg-formcard .sub{color:var(--muted);margin:8px 0 18px}
.lg-form label{display:block;font-weight:700;font-size:.95rem;margin-bottom:14px;color:var(--ink)}
.lg-form input,.lg-form select{width:100%;margin-top:6px;padding:13px 14px;border:1.5px solid #c8d2c6;border-radius:8px;font:inherit;font-size:1rem;background:#fff;color:var(--ink)}
.lg-form .consent{display:flex;gap:10px;font-weight:500;align-items:flex-start}
.lg-form .consent input{width:auto;margin-top:3px}
.lg-form .btn{width:100%;margin-top:6px}
.lg-form .wa-btn{width:100%;margin-top:12px}
.lg-form .fine{text-align:center;color:var(--muted);font-style:italic;font-size:.9rem;margin:14px 0 0}
/* highlights */
.lg-cream{background:var(--cream)}
.lg-hl{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:26px;align-items:stretch}
.lg-photo{position:relative;border-radius:14px;overflow:hidden}
.lg-photo img{width:100%;height:100%;object-fit:cover}
.lg-hl-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden}
.lg-hl-item{padding:26px 24px;border-left:1px solid var(--line);border-top:1px solid var(--line)}
.lg-hl-item:nth-child(-n+3){border-top:none}
.lg-hl-item:nth-child(3n+1){border-left:none}
.lg-hl-item h3{font-size:1.35rem;margin:12px 0 8px;line-height:1.25}
.lg-hl-item p{margin:0;line-height:1.55;color:#33463c}
/* amenities */
.lg-amen{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) minmax(0,.85fr);grid-template-rows:1fr 1fr;gap:14px}
.lg-amen .big{grid-row:span 2}
.lg-amen figure{position:relative;margin:0;border-radius:12px;overflow:hidden}
.lg-amen img{width:100%;height:100%;object-fit:cover}
.lg-amen .big img{height:460px}
.lg-amen figcaption{position:absolute;left:0;bottom:18px;background:var(--dark);color:#fff;font-family:Marcellus,Georgia,serif;font-size:1.15rem;padding:7px 18px;z-index:2}
.lg-amen-strip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));background:#fff;border:1px solid var(--line);border-radius:14px;margin-top:26px;padding:22px 0}
.lg-amen-strip div{display:flex;gap:14px;align-items:center;justify-content:center;font-weight:700;font-size:1.05rem;padding:4px 12px;text-align:center}
.lg-amen-strip div+div{border-left:1px solid var(--line)}
/* floor plans */
.lg-tabs{display:flex;justify-content:center;gap:0;margin-bottom:30px;flex-wrap:wrap}
.lg-tabs button{padding:14px 34px;font:inherit;font-weight:700;font-size:1rem;background:#fff;border:1.5px solid #c8d2c6;color:var(--ink);cursor:pointer}
.lg-tabs button:first-child{border-radius:10px 0 0 10px}
.lg-tabs button:last-child{border-radius:0 10px 10px 0}
.lg-tabs button.active{background:var(--dark);color:#fff;border-color:var(--dark)}
.lg-fp{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:0;border:1.5px solid #e7ddba;border-radius:16px;overflow:hidden;background:#fff}
.lg-fp-img{padding:22px;background:#fbfbf7;display:flex;align-items:center;justify-content:center}
.lg-fp-img img{max-height:520px;width:auto;max-width:100%;object-fit:contain}
.lg-fp-req{padding:36px;display:flex;flex-direction:column;justify-content:center;text-align:center;align-items:center;background:#fdfcf8}
.lg-fp-req h3{font-size:1.8rem;margin:14px 0 6px}
.lg-fp-req p{color:var(--muted);line-height:1.6}
.lg-fp-side{padding:34px;border-left:1px solid var(--line)}
.lg-fp-side h3{font-size:1.75rem;margin:0}
.lg-fp-side p{line-height:1.6;color:#33463c}
.lg-fp-row{display:flex;justify-content:space-between;gap:14px;align-items:center;border:1px solid var(--line);border-radius:10px;padding:15px 18px;margin-bottom:14px;font-weight:700}
.lg-fp-row a{color:var(--g2);text-decoration:underline;white-space:nowrap}
.lg-fp-side .btn{width:100%;margin-bottom:12px}
.lg-fp-side .fine{font-style:italic;color:var(--muted);font-size:.92rem}
/* price */
.lg-price-grid{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:26px;align-items:stretch}
.lg-ptable{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#fff}
.lg-ptable table{width:100%;border-collapse:collapse}
.lg-ptable th{background:var(--dark);color:#fff;font-family:Marcellus,Georgia,serif;font-weight:400;font-size:1.25rem;padding:16px 20px;text-align:left}
.lg-ptable td{padding:20px;border-top:1px solid var(--line);font-size:1.05rem}
.lg-ptable td:first-child{font-weight:700}
.lg-ptable .get{border:1.5px solid var(--gold);color:#9a7414;border-radius:8px;padding:10px 18px;font-weight:700;display:inline-block;white-space:nowrap}
.lg-ptable .foot{padding:16px 20px;border-top:1px solid var(--line);color:#33463c}
.lg-cost{background:var(--dark);color:#fff;border-radius:14px;padding:30px}
.lg-cost h3{color:#fff;font-size:1.65rem;margin:0 0 18px;line-height:1.3}
.lg-cost ul{list-style:none;margin:0 0 22px;padding:0;display:grid;gap:14px;font-size:1.02rem}
.lg-cost li{display:flex;gap:12px;align-items:center}
.lg-cost li i{font-style:normal;background:#e8c877;color:#123b2c;border-radius:50%;width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;font-weight:800;flex:none}
.lg-cost .btn{width:100%}
.lg-cost .fine{font-style:italic;opacity:.85;margin:14px 0 0}
.lg-check{display:flex;gap:26px;align-items:center;flex-wrap:wrap;background:#fff;border:1px solid var(--line);border-radius:14px;padding:22px 28px;margin-top:26px}
.lg-check h3{font-size:1.5rem;margin:0}
.lg-check div{display:flex;gap:12px;align-items:center;font-weight:700}
.lg-check div+div{border-left:1px solid var(--line);padding-left:26px}
/* location */
.lg-loc-sec{padding:0}
.lg-loc-head{background:var(--dark);color:#fff;text-align:center;padding:52px 24px 44px}
.lg-loc-head h2{color:#fff;font-size:2.7rem;margin:0}
.lg-loc-head .sub{color:#e8c877;font-family:Marcellus,Georgia,serif;font-size:1.35rem;font-style:italic;margin:12px 0}
.lg-loc-head p{margin:0;font-size:1.05rem}
.lg-loc-grid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:30px;padding:44px 0 20px;align-items:start}
.lg-loc-photo img{height:400px;width:100%;object-fit:cover}
.lg-loc-photo .btn{width:100%;margin-top:18px;padding:16px}
.lg-land{border:1px solid var(--line);border-radius:14px;padding:28px;background:#fff}
.lg-land h3{font-size:1.8rem;margin:0 0 10px}
.lg-land-row{display:flex;gap:16px;align-items:center;padding:15px 0;border-top:1px solid var(--line);font-size:1.03rem}
.lg-land-row svg{flex:none}
.lg-land-row b{margin-left:auto;white-space:nowrap;border-left:1px solid var(--line);padding-left:18px}
.lg-land .fine{font-style:italic;color:var(--muted);margin:14px 0 0}
.lg-visit-band{background:var(--cream);padding:26px 0}
.lg-visit-band .wrap{display:flex;gap:28px;align-items:center;justify-content:center;flex-wrap:wrap}
.lg-visit-band h3{font-size:1.6rem;margin:0}
/* gallery */
.lg-gal-tabs{display:flex;justify-content:center;gap:34px;margin-bottom:28px;flex-wrap:wrap}
.lg-gal-tabs button{background:none;border:none;border-bottom:3px solid transparent;font:inherit;font-weight:700;font-size:1.02rem;padding:10px 22px;cursor:pointer;color:var(--ink)}
.lg-gal-tabs button.active{background:var(--dark);color:#fff;border-radius:8px 8px 0 0;border-bottom-color:var(--gold)}
.lg-gal{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr) minmax(0,.85fr);grid-template-rows:1fr 1fr;gap:14px}
.lg-gal .big{grid-row:span 2}
.lg-gal figure{margin:0;border-radius:12px;overflow:hidden;position:relative}
.lg-gal img{width:100%;height:100%;object-fit:cover}
.lg-gal .big img{height:460px}
.lg-gal-extra{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:14px}
.lg-gal-extra figure{margin:0;border-radius:12px;overflow:hidden}
.lg-gal-extra img{width:100%;height:220px;object-fit:cover}
.lg-status{background:var(--dark);color:#fff;margin-top:44px}
.lg-status .wrap{display:flex;gap:28px;align-items:center;justify-content:space-between;padding:34px 0;flex-wrap:wrap}
.lg-status h3{color:#fff;font-size:2rem;margin:0}
.lg-status p{margin:8px 0 0;font-size:1.02rem}
/* faq */
.lg-faq-grid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:30px;align-items:start}
.lg-faq-item{border:1px solid var(--line);border-radius:10px;margin-bottom:12px;background:#fff;overflow:hidden}
.lg-faq-q{width:100%;display:flex;justify-content:space-between;gap:16px;align-items:center;background:#fff;border:none;border-left:4px solid transparent;font:inherit;font-weight:700;font-size:1.06rem;text-align:left;padding:19px 22px;cursor:pointer;color:var(--ink)}
.lg-faq-item.open .lg-faq-q{border-left-color:var(--g);background:#f4f7f0}
.lg-faq-a{padding:0 22px 20px;line-height:1.65;color:#33463c}
.lg-questions{background:var(--dark);color:#fff;border-radius:16px;padding:36px 30px;text-align:center;position:sticky;top:140px}
.lg-questions h3{color:#fff;font-size:2rem;margin:14px 0}
.lg-questions p{line-height:1.65}
.lg-questions .btn{width:100%;margin-top:14px}
.lg-questions .fine{font-style:italic;opacity:.85;margin-top:18px}
/* similar */
.lg-sim{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
.lg-card{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#fff;display:flex;flex-direction:column}
.lg-card-img{position:relative}
.lg-card-img img{width:100%;height:188px;object-fit:cover}
.lg-card-body{padding:18px;display:flex;flex-direction:column;gap:8px;flex:1}
.lg-card-body h3{font-size:1.4rem;margin:0;line-height:1.2}
.lg-card-meta{color:#33463c;font-size:.97rem}
.lg-chip{align-self:flex-start;background:#f3e9c8;color:#7a5c10;border-radius:6px;padding:4px 12px;font-size:.85rem;font-weight:700}
.lg-card-price{font-family:Marcellus,Georgia,serif;font-size:1.25rem;margin-top:auto}
.lg-card-price a{color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.lg-card .btn{width:100%;margin-top:10px}
/* site visit */
.lg-visit{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);border-radius:16px;overflow:hidden;border:1px solid var(--line)}
.lg-visit-panel{background:var(--dark);color:#fff;padding:48px 44px}
.lg-visit-panel h2{color:#fff;font-size:2.7rem;margin:0;line-height:1.18}
.lg-visit-panel h3{color:#fff;font-size:1.6rem;margin:26px 0 10px}
.lg-visit-panel p{line-height:1.65;font-size:1.05rem}
.lg-visit-feats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin:34px 0;text-align:center}
.lg-visit-feats div{font-weight:700;line-height:1.45}
.lg-visit-feats div+div{border-left:1px solid rgba(255,255,255,.3)}
.lg-visit-btns{display:flex;gap:16px;flex-wrap:wrap}
.lg-visit-panel .fine{font-style:italic;opacity:.85;margin-top:26px}
.lg-visit-form{padding:44px;background:#fff}
.lg-visit-form h2{font-size:2.3rem;margin:0}
.lg-visit-form .sub{color:var(--muted);margin:8px 0 22px}
/* footer (homepage style) */
.lg-foot{background:var(--dark);color:#fff}
.lg-cta{display:flex;justify-content:space-between;gap:28px;align-items:center;padding:40px 0 30px;border-bottom:1px solid rgba(232,200,119,.5);flex-wrap:wrap}
.lg-cta h2{color:#fff;font-size:2rem;margin:0}
.lg-cta p{margin:8px 0 0}
.lg-cta-btns{display:flex;gap:16px;flex-wrap:wrap}
.lg-foot-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);gap:36px;padding:40px 0}
.lg-foot h3{color:#fff;font-size:1.7rem;margin:0}
.lg-foot h4{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:1.35rem;margin:0;color:#fff}
.lg-foot .cp{color:#e8c877;font-style:italic;font-size:1.1rem;margin-top:6px}
.lg-foot ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.lg-foot a{color:#fff}
.lg-foot a:hover{color:#e8c877}
.lg-foot .gold-link{color:#e8c877;font-weight:700}
.lg-disclaimer{border-top:1px solid rgba(255,255,255,.35);padding:22px 0;line-height:1.6;margin:0}
.lg-legal{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;padding:0 0 30px}
.lg-legal .ext{display:flex;gap:14px;flex-wrap:wrap}
@media(max-width:1024px){
 .lg-nav{display:none;position:absolute;top:100%;left:0;right:0;background:#fff;flex-direction:column;align-items:flex-start;padding:18px 24px;gap:16px;border-bottom:1px solid var(--line)}
 .lg-nav.open{display:flex}.lg-burger{display:block}
 .lg-hero-grid,.lg-ov,.lg-hl,.lg-fp,.lg-price-grid,.lg-loc-grid,.lg-faq-grid,.lg-visit{grid-template-columns:minmax(0,1fr)}
 .lg-hero-copy{padding:44px 24px}.lg-hero-photo img{min-height:340px}
 .lg-formcard,.lg-questions{position:static}
 .lg-sim{grid-template-columns:repeat(2,minmax(0,1fr))}
 .lg-foot-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .lg-subnav{top:70px}
}
@media(max-width:768px){
 .lg section{padding:44px 0}
 .lg-strip .wrap{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
 .lg-strip-item+.lg-strip-item{border-left:none}
 .lg-hl-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .lg-hl-item{border-left:none}
 .lg-amen,.lg-gal{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:none}
 .lg-amen .big,.lg-gal .big{grid-column:span 2}
 .lg-amen .big img,.lg-gal .big img{height:300px}
 .lg-amen img,.lg-gal img{height:180px}
 .lg-amen-strip{grid-template-columns:minmax(0,1fr);gap:16px}
 .lg-amen-strip div+div{border-left:none}
 .lg-gal-extra{grid-template-columns:repeat(2,minmax(0,1fr))}
 .lg-hero-copy h1{font-size:2.5rem}
 .lg-sec-head h2,.lg-ov h2{font-size:2rem}
 .lg-visit-panel,.lg-visit-form{padding:32px 24px}
 .lg-visit-feats{grid-template-columns:minmax(0,1fr)}
 .lg-visit-feats div+div{border-left:none}
 .lg-ptable{overflow-x:auto}
 .lg-check div+div{border-left:none;padding-left:0}
}
@media(max-width:640px){
 .lg .wrap{width:calc(100% - 32px)}
 .lg-logo b{font-size:1.02rem;letter-spacing:.4px}
 .lg-logo span{font-size:.56rem;letter-spacing:1.6px;gap:6px;white-space:nowrap}
 .lg-logo span:before,.lg-logo span:after{width:14px;flex:none}
 .lg-head .wrap{gap:12px;padding:10px 0}
 .lg-burger{padding:5px 10px;font-size:1.05rem}
 .lg-subnav{top:62px}
 .lg-subnav .wrap{gap:2px}
 .lg-subnav a{padding:13px 11px;font-size:.92rem}
 .lg section{scroll-margin-top:118px}
 .lg-hero-copy{padding:34px 18px}
 .lg-hero-copy h1{font-size:2.05rem}
 .lg-hero-copy p{font-size:1rem}
 .lg-price{font-size:1.45rem}
 .lg-call{font-size:1.15rem}
 .lg .btn{padding:12px 18px;font-size:.94rem}
 .lg-strip-item{font-size:.9rem;justify-content:flex-start}
 .lg-sec-head h2,.lg-ov h2{font-size:1.8rem;line-height:1.25}
 .lg-formcard{padding:20px}
 .lg-glance th,.lg-glance td{padding:11px 12px;font-size:.92rem}
 .lg-rera{padding:14px;gap:10px}
 .lg-hl-item{padding:18px 14px}
 .lg-hl-item h3{font-size:1.12rem}
 .lg-hl-item p{font-size:.93rem}
 .lg-amen figcaption{font-size:.98rem;padding:6px 12px}
 .lg-tabs button{padding:11px 12px;font-size:.92rem}
 .lg-fp-side{padding:22px 18px;border-left:none}
 .lg-fp-side h3{font-size:1.45rem}
 .lg-fp-row{flex-direction:column;align-items:flex-start;gap:5px;padding:13px 15px;font-size:.96rem}
 .lg-fp-row a{white-space:normal;font-size:.94rem}
 .lg-fp-req{padding:26px 18px}
 .lg-ptable{overflow:hidden}
 .lg-ptable th{font-size:.98rem;padding:12px 10px}
 .lg-ptable td{padding:13px 10px;font-size:.94rem}
 .lg-ptable .get{padding:8px 9px;font-size:.86rem;white-space:normal;text-align:center;line-height:1.3}
 .lg-ptable .foot{padding:13px 12px;font-size:.92rem}
 .lg-cost{padding:22px 18px}
 .lg-check{padding:18px;gap:14px}
 .lg-loc-head{padding:38px 16px 32px}
 .lg-loc-head h2{font-size:2rem}
 .lg-land{padding:20px 16px}
 .lg-land-row{font-size:.94rem;gap:10px}
 .lg-land-row b{padding-left:10px}
 .lg-gal-tabs{gap:6px}
 .lg-gal-tabs button{padding:9px 12px;font-size:.94rem}
 .lg-faq-q{padding:16px;font-size:.98rem}
 .lg-questions{padding:26px 18px}
 .lg-visit-panel,.lg-visit-form{padding:28px 18px}
 .lg-visit-panel h2{font-size:2rem}
 .lg-status h3{font-size:1.6rem}
}
@media(max-width:520px){
 .lg-sim,.lg-foot-grid{grid-template-columns:minmax(0,1fr)}
 .lg-card-img img{height:210px}
 .lg-tabs button{padding:12px 16px}
 .lg-logo b{font-size:1.25rem}
}
`;
const LG_CSS = CSS;
const I$1 = {
  pin: /* @__PURE__ */ jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "2", children: [
    /* @__PURE__ */ jsx("path", { d: "M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" }),
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "10", r: "2.6" })
  ] }),
  building: /* @__PURE__ */ jsx("svg", { width: "26", height: "26", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.7", children: /* @__PURE__ */ jsx("path", { d: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h3a1 1 0 0 1 1 1v11M2 21h20M8 7h2m-2 4h2m-2 4h2m4-8h0m0 4h0m0 4h0" }) }),
  helmet: /* @__PURE__ */ jsx("svg", { width: "26", height: "26", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.7", children: /* @__PURE__ */ jsx("path", { d: "M4 16a8 8 0 0 1 6-7.8V5h4v3.2A8 8 0 0 1 20 16M2 16h20v3H2z" }) }),
  coins: /* @__PURE__ */ jsxs("svg", { width: "26", height: "26", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.7", children: [
    /* @__PURE__ */ jsx("ellipse", { cx: "9", cy: "6", rx: "6", ry: "3" }),
    /* @__PURE__ */ jsx("path", { d: "M3 6v6c0 1.7 2.7 3 6 3s6-1.3 6-3V6M15 12c3.3 0 6 1.3 6 3s-2.7 3-6 3" })
  ] }),
  doc: /* @__PURE__ */ jsx("svg", { width: "30", height: "30", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.6", children: /* @__PURE__ */ jsx("path", { d: "M6 2h9l5 5v15H6zM14 2v6h6M9 13h6m-6 4h6" }) }),
  tree: /* @__PURE__ */ jsx("svg", { width: "34", height: "34", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.5", children: /* @__PURE__ */ jsx("path", { d: "M12 3a5 5 0 0 1 5 5c2 .6 3 2 3 4a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5c0-2 1-3.4 3-4a5 5 0 0 1 5-5zM12 17v4" }) }),
  bat: /* @__PURE__ */ jsx("svg", { width: "34", height: "34", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.5", children: /* @__PURE__ */ jsx("path", { d: "M14 3l7 7-8.5 8.5a2.1 2.1 0 0 1-3-3L14 3zM5 19l-2 2" }) }),
  club: /* @__PURE__ */ jsx("svg", { width: "34", height: "34", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.5", children: /* @__PURE__ */ jsx("path", { d: "M3 21h18M5 21V10l7-6 7 6v11M10 21v-6h4v6" }) }),
  layers: /* @__PURE__ */ jsx("svg", { width: "34", height: "34", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.5", children: /* @__PURE__ */ jsx("path", { d: "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5" }) }),
  cap: /* @__PURE__ */ jsx("svg", { width: "26", height: "26", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.6", children: /* @__PURE__ */ jsx("path", { d: "M2 9l10-5 10 5-10 5L2 9zM6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" }) }),
  train: /* @__PURE__ */ jsxs("svg", { width: "26", height: "26", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.6", children: [
    /* @__PURE__ */ jsx("rect", { x: "5", y: "3", width: "14", height: "13", rx: "3" }),
    /* @__PURE__ */ jsx("path", { d: "M5 11h14M8 20l2-4m6 4l-2-4" })
  ] }),
  road: /* @__PURE__ */ jsx("svg", { width: "26", height: "26", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.6", children: /* @__PURE__ */ jsx("path", { d: "M5 21L10 3m9 18L14 3M12 6v3m0 4v3m0 4v1" }) }),
  plane: /* @__PURE__ */ jsx("svg", { width: "26", height: "26", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.6", children: /* @__PURE__ */ jsx("path", { d: "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" }) }),
  ball: /* @__PURE__ */ jsxs("svg", { width: "30", height: "30", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.5", children: [
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ jsx("path", { d: "M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" })
  ] }),
  run: /* @__PURE__ */ jsxs("svg", { width: "30", height: "30", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.6", children: [
    /* @__PURE__ */ jsx("circle", { cx: "14", cy: "4", r: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M13 8l-3 4 3 3v6M10 12l-4 2M13 15l4 2 1 4M13 8l4 2 3 1" })
  ] }),
  steps: /* @__PURE__ */ jsx("svg", { width: "30", height: "30", viewBox: "0 0 24 24", fill: "none", stroke: "#c9a227", strokeWidth: "1.6", children: /* @__PURE__ */ jsx("path", { d: "M3 20h18M5 20v-4h14v4M8 16v-4h8v4M11 12V8h2v4" }) }),
  tag: /* @__PURE__ */ jsxs("svg", { width: "34", height: "34", viewBox: "0 0 24 24", fill: "none", stroke: "#e8c877", strokeWidth: "1.5", children: [
    /* @__PURE__ */ jsx("path", { d: "M20 12l-8 8-9-9V4h7l10 8z" }),
    /* @__PURE__ */ jsx("circle", { cx: "7.5", cy: "7.5", r: "1.5" })
  ] }),
  book: /* @__PURE__ */ jsx("svg", { width: "34", height: "34", viewBox: "0 0 24 24", fill: "none", stroke: "#e8c877", strokeWidth: "1.5", children: /* @__PURE__ */ jsx("path", { d: "M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2v14" }) }),
  cal: /* @__PURE__ */ jsxs("svg", { width: "34", height: "34", viewBox: "0 0 24 24", fill: "none", stroke: "#e8c877", strokeWidth: "1.5", children: [
    /* @__PURE__ */ jsx("rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M3 10h18M8 3v4m8-4v4" })
  ] })
};
const LG_ICONS = I$1;
const bySlug$2 = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));
const wa$2 = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const LG_IMG = "/assets/images/live-greens";
const isLG = (p) => p.slug === "eldeco-live-by-the-greens";
const isCompleted = (p) => p.status === "Completed";
const EXTRA_CSS = `
.lg-amen-list{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px;justify-content:center}
.lg-amen-list span{border:1.5px solid var(--line);background:#fff;border-radius:999px;padding:9px 18px;font-weight:600;font-size:.95rem}
.lg-amen-done{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:30px;align-items:center}
.lg-amen-done img{width:100%;height:380px;object-fit:cover;border-radius:14px}
.lg-amen-done p{font-size:1.06rem;line-height:1.65}
.lg-amen-done ul{line-height:1.9;font-size:1.02rem;padding-left:20px}
.lg-loc-text p{line-height:1.65;font-size:1.03rem;color:#33463c}
@media(max-width:1024px){.lg-amen-done{grid-template-columns:minmax(0,1fr)}}
`;
function configOptions(p) {
  if (isLG(p)) return ["2 BHK", "3 BHK"];
  const c = p.config || "";
  const range = c.match(/(\d)\s*[–-]\s*(\d)\s*(BR|BHK)/i);
  if (range) {
    const out = [];
    for (let n = Number(range[1]); n <= Number(range[2]); n++) out.push(`${n} ${range[3].toUpperCase()}`);
    return out;
  }
  const list = c.match(/([\d&\s,+]+?)\s*(BR|BHK)/i);
  if (list) {
    const nums = list[1].match(/\d/g) || [];
    if (nums.length) return [...new Set(nums)].map((n) => `${n} ${list[2].toUpperCase()}`);
  }
  if (/studio/i.test(c)) return ["Studio Apartment"];
  return [c];
}
function stripHtml(html) {
  if (!html || typeof html !== "string") return [];
  return html.replace(/<h2[^>]*>.*?<\/h2>/gis, "").split(/<\/p>/i).map((s) => s.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim()).filter((s) => s.length > 40);
}
function projectFaqs(p) {
  if (isLG(p)) return LG_FAQS;
  const faqs2 = [...p.faqs || []];
  const has = (re) => faqs2.some((f) => re.test(f.q));
  if (!has(/rera/i)) {
    faqs2.push({
      q: `How can I check the RERA registration details of ${p.name}?`,
      a: p.rera ? `${p.name} is registered with UP RERA as ${p.rera}. Please verify the registration and possession details independently at up-rera.in before booking.` : `No RERA registration number is published for ${p.name} in the details available with us${isCompleted(p) ? " — it is a completed project" : " yet"}. Please verify the latest registration status at up-rera.in before booking, or call or WhatsApp +91 8799756026 for the current update.`
    });
  }
  if (!has(/floor plan|brochure/i)) {
    faqs2.push({
      q: `How can I get the floor plans and brochure of ${p.name}?`,
      a: `Use the Get Floor Plans on WhatsApp or Request Brochure buttons on this page, or call +91 8799756026 — available layouts and project documents for ${p.name} (${p.config}) are shared on enquiry.`
    });
  }
  if (!has(/site visit|arrange a visit|book a/i)) {
    faqs2.push({
      q: `How can I book a site visit to ${p.name}?`,
      a: isCompleted(p) ? `Fill the Book Your Site Visit form on this page or call/WhatsApp +91 8799756026. ${p.name} is a completed project, so visits are arranged against resale or rental units currently available — availability is subject to confirmation.` : `Fill the Book Your Site Visit form on this page with your preferred date, or call/WhatsApp +91 8799756026, and our team will arrange and accompany your visit to ${p.location}. Visit appointments and unit availability are subject to confirmation.`
    });
  }
  return faqs2;
}
function LeadForm({ p, kind }) {
  const ref = useRef(null);
  const [sending, setSending] = useState(false);
  const visit = kind === "visit";
  const options = configOptions(p);
  async function onSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const fd = new FormData(ref.current);
    const config = (fd.get("interest") || "").toString();
    const date = (fd.get("visitDate") || "").toString();
    const d = {
      name: (fd.get("name") || "").toString(),
      phone: (fd.get("phone") || "").toString(),
      email: (fd.get("email") || "").toString(),
      interest: `${p.name} — ${config || "General"}`,
      message: [
        visit ? "Site visit request." : "Project details request.",
        config ? `Preferred Configuration: ${config}.` : "",
        date ? `Preferred Visit Date: ${date}.` : "",
        fd.get("consent") ? "Consent: Yes — call/SMS/email/WhatsApp." : ""
      ].filter(Boolean).join(" ")
    };
    setSending(true);
    const ok = await sendEnquiryEmail(p.name, d);
    if (ok) {
      trackConversion("generate_lead", { project: p.name });
      showToast("Thank you! Your enquiry has been sent — our team will contact you shortly.");
      ref.current.reset();
    } else {
      trackConversion("generate_lead", { project: p.name });
      showToast("Couldn't send online — opening WhatsApp…");
      window.open(enquiryWhatsAppUrl(p.name, d), "_blank");
    }
    setSending(false);
  }
  return /* @__PURE__ */ jsxs("form", { ref, className: "lg-form", "data-project": p.name, onSubmit, children: [
    /* @__PURE__ */ jsxs("label", { children: [
      "Full Name",
      /* @__PURE__ */ jsx("input", { type: "text", name: "name", required: true, placeholder: "Enter your full name", autoComplete: "name" })
    ] }),
    /* @__PURE__ */ jsxs("label", { children: [
      "Mobile Number",
      /* @__PURE__ */ jsx("input", { type: "tel", name: "phone", required: true, pattern: "[0-9]{10}", title: "Please enter a 10-digit mobile number", inputMode: "numeric", maxLength: "10", placeholder: "Enter your mobile number", autoComplete: "tel" })
    ] }),
    visit ? /* @__PURE__ */ jsxs("label", { children: [
      "Email (Optional)",
      /* @__PURE__ */ jsx("input", { type: "email", name: "email", placeholder: "Enter your email address", autoComplete: "email" })
    ] }) : null,
    /* @__PURE__ */ jsxs("label", { children: [
      "Preferred Configuration",
      /* @__PURE__ */ jsxs("select", { name: "interest", defaultValue: "", children: [
        /* @__PURE__ */ jsx("option", { value: "", children: isLG(p) ? visit ? "Select 2 BHK / 3 BHK" : "Select 2 or 3 BHK" : "Select configuration" }),
        options.map((o) => /* @__PURE__ */ jsx("option", { children: o }, o))
      ] })
    ] }),
    !visit ? /* @__PURE__ */ jsxs("label", { children: [
      "Email (Optional)",
      /* @__PURE__ */ jsx("input", { type: "email", name: "email", placeholder: "Enter your email address", autoComplete: "email" })
    ] }) : null,
    visit ? /* @__PURE__ */ jsxs("label", { children: [
      "Preferred Visit Date (Optional)",
      /* @__PURE__ */ jsx("input", { type: "date", name: "visitDate" })
    ] }) : null,
    /* @__PURE__ */ jsxs("label", { className: "consent", children: [
      /* @__PURE__ */ jsx("input", { type: "checkbox", name: "consent", required: true }),
      /* @__PURE__ */ jsx("span", { children: "I agree to be contacted about this property enquiry." })
    ] }),
    /* @__PURE__ */ jsx("button", { type: "submit", className: "btn btn-solid", disabled: sending, children: sending ? "Sending…" : visit ? "Request a Site Visit" : "Request Details" }),
    !visit ? /* @__PURE__ */ jsx("a", { className: "btn wa-btn", href: wa$2(`Hi, I am interested in ${p.name}, ${p.location}. Please share price, floor plans and site visit details.`), target: "_blank", rel: "noopener", children: "Chat on WhatsApp" }) : null,
    /* @__PURE__ */ jsx("p", { className: "fine", children: visit ? isCompleted(p) ? "Visits are arranged against currently available resale/rental units, subject to confirmation." : "Visit appointments and unit availability are subject to confirmation." : "Enquiries handled by an  ." })
  ] });
}
const SUBNAV = [["Overview", "#overview"], ["Highlights", "#highlights"], ["Amenities", "#amenities"], ["Floor Plans", "#floorplans"], ["Price", "#price"], ["Location", "#location"], ["Gallery", "#gallery"], ["FAQs", "#faq"]];
function landmarkIcon(name) {
  const n = name.toLowerCase();
  if (/school|university|vidyalaya|knowledge/.test(n)) return LG_ICONS.cap;
  if (/metro|station/.test(n)) return LG_ICONS.train;
  if (/airport/.test(n)) return LG_ICONS.plane;
  if (/expressway|road|circuit|link/.test(n)) return LG_ICONS.road;
  return LG_ICONS.pin;
}
function highlights(p) {
  var _a;
  if (isLG(p)) return [
    [LG_ICONS.building, "2 & 3 BHK Apartments", "Home configurations for different family needs."],
    [LG_ICONS.pin, "Sports City Location", "Located in Sector 150, Noida."],
    [LG_ICONS.tree, "Landscaped Greens", "Outdoor spaces for relaxation and recreation."],
    [LG_ICONS.bat, "Cricket-Oriented Lifestyle", "A cricket pitch and nearby cricket academy."],
    [LG_ICONS.club, "Clubhouse & Recreation", "Spaces for fitness and leisure."],
    [LG_ICONS.layers, "Phase-wise Development", "Check registration, progress and possession for your selected phase."]
  ];
  const done = isCompleted(p);
  const items = [
    [LG_ICONS.building, p.config, `Home configurations offered at ${p.name}.`],
    [LG_ICONS.pin, p.location, `Located in ${p.area}.`],
    [LG_ICONS.helmet, done ? "Completed Project" : `${p.status} Project`, done ? "Delivered homes — resale and rental options come up from time to time." : p.launch ? `Launched on ${p.launch} as per the official Eldeco page.` : "Current status as listed on the official Eldeco page — confirm availability on enquiry."]
  ];
  if ((_a = p.amenities) == null ? void 0 : _a.length) {
    for (const a of p.amenities.slice(0, 3)) items.push([LG_ICONS.club, a, "Listed among the project amenities on the official Eldeco page."]);
  } else {
    items.push(
      [LG_ICONS.club, "Established Neighbourhood", "A delivered society in a settled residential sector — confirm society amenities on your visit."],
      [LG_ICONS.coins, "Resale & Rental Options", "Homes change hands through resale; availability changes frequently."],
      [LG_ICONS.doc, "Verify Before You Buy", "Check title, society dues and registration details independently before booking."]
    );
  }
  return items.slice(0, 6);
}
function ProjectTemplate({ p }) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("#overview");
  const options = configOptions(p);
  const planTabs = [...((_a = p.images) == null ? void 0 : _a.extra) ? ["Master Plan"] : [], ...options.map((o) => `${o} Floor Plan`)];
  const [plan, setPlan] = useState(planTabs[0]);
  const gallery = ((_c = (_b = p.images) == null ? void 0 : _b.gallery) == null ? void 0 : _c.length) ? p.images.gallery : [p.images.hero];
  const galTabs = isLG(p) ? ["All Photos", "Exterior", "Clubhouse", "Amenities"] : ["All Photos", "Hero View", ...gallery.length > 1 ? ["More Views"] : []];
  const [galTab, setGalTab] = useState("All Photos");
  const [galAll, setGalAll] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const done = isCompleted(p);
  const faqs2 = projectFaqs(p);
  const related = (isLG(p) ? ["eldeco-aamantran", "eldeco-edge", "eldeco-inspire", "eldeco-olympia"] : (p.related || []).slice(0, 4)).map((s) => bySlug$2[s]).filter(Boolean);
  const overviewExtra = stripHtml((_d = p.completedHtml) == null ? void 0 : _d.overviewExtra);
  const localityText = stripHtml((_f = (_e = p.completedHtml) == null ? void 0 : _e.locality) == null ? void 0 : _f.html);
  useEffect(() => {
    const onScroll = () => {
      let cur = "#overview";
      for (const [, href] of SUBNAV) {
        const el = document.querySelector(href);
        if (el && el.getBoundingClientRect().top <= 180) cur = href;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const LG_GALLERY = [
    { src: `${LG_IMG}/gal-main.webp`, cat: "Exterior", alt: "Cricket pitch and towers — illustrative preview", big: true },
    { src: `${LG_IMG}/gal-clubhouse.webp`, cat: "Clubhouse", alt: "Clubhouse — illustrative preview" },
    { src: `${LG_IMG}/gal-pool.webp`, cat: "Amenities", alt: "Swimming pool — illustrative preview" },
    { src: `${LG_IMG}/gal-lobby.webp`, cat: "Clubhouse", alt: "Clubhouse lounge — illustrative preview" },
    { src: `${LG_IMG}/gal-seating.webp`, cat: "Amenities", alt: "Grass sloped seating — illustrative preview" }
  ];
  const galItems = isLG(p) ? LG_GALLERY.filter((g) => galTab === "All Photos" || g.cat === galTab) : (galTab === "Hero View" ? gallery.slice(0, 1) : galTab === "More Views" ? gallery.slice(1) : gallery.slice(0, 5)).map((src, i) => ({ src, alt: `${p.name} official project image ${i + 1}`, big: galTab === "All Photos" && i === 0 && gallery.length > 2 }));
  const amenityPhotos = isLG(p) ? [
    [`${LG_IMG}/amen-cricket.webp`, "Cricket Pitch", true],
    [`${LG_IMG}/amen-clubhouse.webp`, "Clubhouse"],
    [`${LG_IMG}/amen-pool.webp`, "Swimming Pool"],
    [`${LG_IMG}/amen-gym.webp`, "Gym"],
    [`${LG_IMG}/amen-tennis.webp`, "Lawn Tennis Court"]
  ] : gallery.slice(0, 5).map((src, i) => [src, null, i === 0 && gallery.length > 2]);
  return /* @__PURE__ */ jsxs("div", { className: "lg", children: [
    /* @__PURE__ */ jsx("style", { children: LG_CSS + EXTRA_CSS }),
    /* @__PURE__ */ jsx("header", { className: "lg-head", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("a", { className: "lg-logo", href: "/", children: [
        /* @__PURE__ */ jsx("b", { children: "  ELDECO" }),
        /* @__PURE__ */ jsx("span", { children: " " })
      ] }),
      /* @__PURE__ */ jsx("button", { className: "lg-burger", "aria-label": "Menu", "aria-expanded": menu, onClick: () => setMenu(!menu), children: "☰" }),
      /* @__PURE__ */ jsxs("nav", { className: `lg-nav${menu ? " open" : ""}`, children: [
        /* @__PURE__ */ jsx("a", { href: "/", children: "Home" }),
        /* @__PURE__ */ jsx("a", { href: "/projects.html", children: "Projects" }),
        /* @__PURE__ */ jsx("a", { href: "/areas/noida.html", children: "Noida" }),
        /* @__PURE__ */ jsx("a", { href: "/areas/greater-noida.html", children: "Greater Noida" }),
        /* @__PURE__ */ jsx("a", { href: "/areas/yamuna-expressway.html", children: "Yamuna Expressway" }),
        /* @__PURE__ */ jsx("a", { href: "/blogs.html", children: "Blogs" }),
        /* @__PURE__ */ jsx("a", { href: "/contact.html", children: "Contact" }),
        /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: "#enquire", children: "Enquire Now" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "lg-hero", style: { padding: 0 }, children: [
      /* @__PURE__ */ jsxs("div", { className: "lg-hero-grid", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg-hero-copy", children: [
          /* @__PURE__ */ jsxs("div", { className: "lg-loc", children: [
            LG_ICONS.pin,
            " ",
            p.location
          ] }),
          /* @__PURE__ */ jsx("h1", { children: p.name }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          isLG(p) ? /* @__PURE__ */ jsxs("p", { children: [
            "Discover ",
            /* @__PURE__ */ jsx("strong", { children: "2 & 3 BHK flats in Sector 150, Noida" }),
            ", with landscaped greens, sports facilities and clubhouse amenities."
          ] }) : /* @__PURE__ */ jsxs("p", { children: [
            "Discover ",
            /* @__PURE__ */ jsx("strong", { children: p.config }),
            " at ",
            p.location,
            " — a ",
            done ? "completed" : p.status.toLowerCase(),
            " Eldeco Group residential project. Price on request; enquire for current availability."
          ] }),
          /* @__PURE__ */ jsx("div", { className: "lg-price", children: /* @__PURE__ */ jsx("a", { href: "#price", children: "Price on Request" }) }),
          /* @__PURE__ */ jsxs("div", { className: "lg-hero-btns", children: [
            /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: "#enquire", children: "Get Price Details" }),
            /* @__PURE__ */ jsx("a", { className: "btn", href: "#floorplans", children: "View Floor Plans" })
          ] }),
          /* @__PURE__ */ jsx("a", { className: "lg-call", href: `tel:+91${PHONE}`, children: "📞 +91 87997 56026" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg-hero-photo", children: [
          /* @__PURE__ */ jsx("img", { src: isLG(p) ? `${LG_IMG}/hero.webp` : p.images.hero, alt: `${p.name}, ${p.location}${isLG(p) ? " — artistic impression" : " — official project image"}` }),
          /* @__PURE__ */ jsx("span", { className: "lg-illus", children: isLG(p) ? "Artistic impression" : "Official project image" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg-strip", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg-strip-item", children: [
          LG_ICONS.building,
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("b", { children: isLG(p) ? "2 & 3 BHK" : options.join(" & ") }),
            " ",
            /* @__PURE__ */ jsx("span", { children: "| Configuration" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg-strip-item", children: [
          LG_ICONS.pin,
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("b", { children: p.location }),
            " ",
            /* @__PURE__ */ jsx("span", { children: "| Location" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg-strip-item", children: [
          LG_ICONS.helmet,
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("b", { children: p.status }),
            " ",
            /* @__PURE__ */ jsx("span", { children: "| Project Status" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg-strip-item", children: [
          LG_ICONS.coins,
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("b", { children: "On Request" }),
            " ",
            /* @__PURE__ */ jsx("span", { children: "| Price" })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("nav", { className: "lg-subnav", "aria-label": "Project sections", children: /* @__PURE__ */ jsx("div", { className: "wrap", children: SUBNAV.map(([label, href]) => /* @__PURE__ */ jsx("a", { href, className: active === href ? "active" : "", children: label }, href)) }) }),
    /* @__PURE__ */ jsx("section", { id: "overview", children: /* @__PURE__ */ jsxs("div", { className: "wrap lg-ov", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          p.name,
          " – Project Overview"
        ] }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        isLG(p) ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs("p", { children: [
            "Eldeco Live By The Greens in ",
            /* @__PURE__ */ jsx("strong", { children: "Sector 150, Noida" }),
            ", is a residential development by ",
            /* @__PURE__ */ jsx("strong", { children: "Eldeco Group" }),
            " in the Sports City area. The project offers ",
            /* @__PURE__ */ jsx("strong", { children: "2 and 3 BHK apartments" }),
            " alongside landscaped outdoor spaces, sports facilities and a clubhouse, making it worth exploring for buyers seeking a nature-oriented lifestyle."
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            "If you are comparing ",
            /* @__PURE__ */ jsx("strong", { children: "2 BHK flats in Sector 150 Noida" }),
            " or spacious ",
            /* @__PURE__ */ jsx("strong", { children: "3 BHK apartments in Noida" }),
            ", review the available layouts, phase-wise possession schedule and current pricing before shortlisting your home."
          ] })
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("p", { children: p.overview }),
          overviewExtra.map((t, i) => /* @__PURE__ */ jsx("p", { children: t }, i)),
          !overviewExtra.length ? /* @__PURE__ */ jsxs("p", { children: [
            "Review the available ",
            options.join(" / "),
            " layouts, current pricing and ",
            done ? "resale availability" : "possession schedule",
            " before shortlisting your home at ",
            p.name,
            "."
          ] }) : null
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg-glance", children: [
          /* @__PURE__ */ jsx("h3", { children: "Project at a Glance" }),
          /* @__PURE__ */ jsx("table", { children: /* @__PURE__ */ jsxs("tbody", { children: [
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { children: "Developer" }),
              /* @__PURE__ */ jsx("td", { children: "Eldeco Group" })
            ] }),
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { children: "Location" }),
              /* @__PURE__ */ jsx("td", { children: p.location })
            ] }),
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { children: "Configuration" }),
              /* @__PURE__ */ jsx("td", { children: isLG(p) ? "2 & 3 BHK Apartments" : p.config })
            ] }),
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { children: "Project Status" }),
              /* @__PURE__ */ jsx("td", { children: isLG(p) ? "Ongoing — confirm phase-wise" : done ? "Completed — resale / rental availability on enquiry" : p.status })
            ] }),
            p.launch ? /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { children: "Launch" }),
              /* @__PURE__ */ jsxs("td", { children: [
                p.launch,
                " (as per official Eldeco page)"
              ] })
            ] }) : null,
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { children: "Price" }),
              /* @__PURE__ */ jsx("td", { children: "On Request" })
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg-rera", children: [
          LG_ICONS.doc,
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("b", { children: "RERA details" }),
            p.rera ? /* @__PURE__ */ jsxs("p", { children: [
              "UP RERA Reg. No.: ",
              p.rera,
              ". Verify ",
              isLG(p) ? "phase-wise " : "",
              "registration and possession details on ",
              /* @__PURE__ */ jsx("a", { href: "https://www.up-rera.in/", target: "_blank", rel: "noopener", children: "UP RERA" }),
              "."
            ] }) : /* @__PURE__ */ jsxs("p", { children: [
              "RERA registration number ",
              done ? "is not published in the details available with us for this completed project" : "is not published yet — coming soon",
              ". Verify the latest status on ",
              /* @__PURE__ */ jsx("a", { href: "https://www.up-rera.in/", target: "_blank", rel: "noopener", children: "UP RERA" }),
              " before booking.  "
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "lg-formcard", id: "enquire", children: [
        /* @__PURE__ */ jsx("h3", { children: "Get Project Details" }),
        /* @__PURE__ */ jsx("p", { className: "sub", children: "Request pricing, floor plans and site visit assistance." }),
        /* @__PURE__ */ jsx(LeadForm, { p, kind: "details" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "highlights", className: "lg-cream", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          p.name,
          " – Project Highlights"
        ] }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Discover the key features of this ",
          /* @__PURE__ */ jsxs("strong", { children: [
            "residential project in ",
            p.location
          ] }),
          isLG(p) ? ", designed around green spaces, active living and thoughtfully planned homes" : "",
          "."
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg-hl", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg-photo", children: [
          /* @__PURE__ */ jsx("img", { src: isLG(p) ? `${LG_IMG}/highlights.webp` : gallery[0], alt: `${p.name} — ${isLG(p) ? "artistic impression" : "official project image"}`, loading: "lazy" }),
          /* @__PURE__ */ jsx("span", { className: "lg-illus", children: isLG(p) ? "Artistic impression" : "Official project image" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "lg-hl-grid", children: highlights(p).map(([icon, t, d]) => /* @__PURE__ */ jsxs("div", { className: "lg-hl-item", children: [
          icon,
          /* @__PURE__ */ jsx("h3", { children: t }),
          /* @__PURE__ */ jsx("p", { children: d })
        ] }, t)) })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "note", children: done ? "Availability in completed projects is subject to confirmation. Verify current details before booking." : "Features and availability vary by phase/unit. Verify current details before booking." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "amenities", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          p.name,
          " – Amenities & Lifestyle"
        ] }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx("p", { children: done ? /* @__PURE__ */ jsxs(Fragment, { children: [
          "A completed Eldeco Group project in ",
          /* @__PURE__ */ jsx("strong", { children: p.location }),
          " — society amenities are best confirmed during your visit."
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          "These ",
          /* @__PURE__ */ jsx("strong", { children: p.config }),
          " in ",
          p.location,
          " bring together recreation, fitness and social spaces as listed by the developer."
        ] }) })
      ] }),
      done ? /* @__PURE__ */ jsxs("div", { className: "lg-amen-done", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg-photo", children: [
          /* @__PURE__ */ jsx("img", { src: p.images.hero, alt: `${p.name} — official project image`, loading: "lazy" }),
          /* @__PURE__ */ jsx("span", { className: "lg-illus", children: "Official project image" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("p", { children: [
            p.name,
            " is a completed project, so a developer amenity list is not published in the details available with us. We will not invent one — here is what to confirm on your visit:"
          ] }),
          /* @__PURE__ */ jsxs("ul", { children: [
            /* @__PURE__ */ jsx("li", { children: "Clubhouse, pool, gym and sports facilities currently operational in the society" }),
            /* @__PURE__ */ jsx("li", { children: "Maintenance charges and society dues for the unit you shortlist" }),
            /* @__PURE__ */ jsx("li", { children: "Parking, power backup and security arrangements" }),
            /* @__PURE__ */ jsxs("li", { children: [
              "Resale / rental availability in your preferred configuration (",
              options.join(" / "),
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: "#site-visit", children: "Book a Visit to Confirm" })
        ] })
      ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("div", { className: "lg-amen", children: amenityPhotos.map(([src, caption, big]) => /* @__PURE__ */ jsxs("figure", { className: big ? "big" : "", children: [
          /* @__PURE__ */ jsx("img", { src, alt: `${p.name}${caption ? ` ${caption}` : ""} — ${isLG(p) ? " " : "official project image"}`, loading: "lazy" }),
          caption ? /* @__PURE__ */ jsx("figcaption", { children: caption }) : null,
          /* @__PURE__ */ jsx("span", { className: "lg-illus", children: isLG(p) ? " " : "Official project image" })
        ] }, src)) }),
        isLG(p) ? /* @__PURE__ */ jsxs("div", { className: "lg-amen-strip", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            LG_ICONS.ball,
            " Half Basketball Court"
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            LG_ICONS.run,
            " Jogging Track"
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            LG_ICONS.steps,
            " Grass Sloped Seating"
          ] })
        ] }) : /* @__PURE__ */ jsx("div", { className: "lg-amen-list", children: (p.amenities || []).map((a) => /* @__PURE__ */ jsx("span", { children: a }, a)) })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "note", children: done ? "Society amenities and charges to be confirmed during your visit." : "Amenities as listed by the developer; availability and completion may vary by phase." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "floorplans", className: "lg-cream", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          p.name,
          " – Floor Plans & Master Plan"
        ] }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Explore ",
          /* @__PURE__ */ jsxs("strong", { children: [
            options.join(" and "),
            " floor plans"
          ] }),
          " in ",
          p.location,
          " to compare room layouts, usable space and the overall project master plan."
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg-tabs", role: "tablist", children: planTabs.map((t) => /* @__PURE__ */ jsx("button", { role: "tab", "aria-selected": plan === t, className: plan === t ? "active" : "", onClick: () => setPlan(t), children: t }, t)) }),
      /* @__PURE__ */ jsxs("div", { className: "lg-fp", children: [
        plan === "Master Plan" && ((_g = p.images) == null ? void 0 : _g.extra) ? /* @__PURE__ */ jsx("div", { className: "lg-fp-img", children: /* @__PURE__ */ jsx("img", { src: p.images.extra, alt: `${p.name} master plan as published on the official Eldeco Group page`, loading: "lazy" }) }) : /* @__PURE__ */ jsxs("div", { className: "lg-fp-req", children: [
          LG_ICONS.book,
          /* @__PURE__ */ jsx("h3", { children: plan }),
          /* @__PURE__ */ jsxs("p", { children: [
            "The latest ",
            plan.replace(" Floor Plan", ""),
            " layout with areas is shared on WhatsApp on enquiry",
            done ? ", subject to the units currently available" : "",
            "."
          ] }),
          /* @__PURE__ */ jsxs("a", { className: "btn btn-solid", href: wa$2(`Hi, please share the ${plan} of ${p.name}, ${p.location}.`), target: "_blank", rel: "noopener", children: [
            "Request ",
            plan,
            " →"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg-fp-side", children: [
          /* @__PURE__ */ jsx("h3", { children: "Explore Your Home Layout" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsx("p", { children: "Review tower placement, open spaces, amenities and apartment layouts before selecting your unit." }),
          options.map((o) => /* @__PURE__ */ jsxs("div", { className: "lg-fp-row", children: [
            /* @__PURE__ */ jsxs("span", { children: [
              o,
              " Apartments"
            ] }),
            /* @__PURE__ */ jsx("a", { href: wa$2(`Hi, please share the ${o} floor plan of ${p.name}, ${p.location}.`), target: "_blank", rel: "noopener", children: "Request floor plan →" })
          ] }, o)),
          /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: wa$2(`Hi, please share the floor plans of ${p.name}, ${p.location}.`), target: "_blank", rel: "noopener", children: "Get Floor Plans on WhatsApp" }),
          /* @__PURE__ */ jsx("a", { className: "btn", href: "#enquire", children: "Request Brochure" }),
          /* @__PURE__ */ jsxs("p", { className: "fine", children: [
            ((_h = p.images) == null ? void 0 : _h.extra) ? "Master plan as published on the official Eldeco Group page. " : "",
            "Floor plans and areas must be verified against the developer's latest documents."
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "price", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("h2", { style: { fontSize: "2.45rem", margin: 0 }, children: [
        p.name,
        " – Price List & Payment Plan"
      ] }),
      /* @__PURE__ */ jsxs("p", { style: { fontSize: "1.05rem", lineHeight: 1.6 }, children: [
        "Looking for the price of ",
        /* @__PURE__ */ jsxs("strong", { children: [
          options.join(" or "),
          " flats in ",
          p.location
        ] }),
        "? Compare configurations and request the latest ",
        done ? "resale asking prices" : "cost sheet",
        " for your preferred unit."
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg-price-grid", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg-ptable", children: [
          /* @__PURE__ */ jsxs("table", { children: [
            /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { children: "Configuration" }),
              /* @__PURE__ */ jsx("th", { children: "Current Price" }),
              /* @__PURE__ */ jsx("th", { children: "Cost Sheet" })
            ] }) }),
            /* @__PURE__ */ jsx("tbody", { children: options.map((o) => /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsxs("td", { children: [
                o,
                " Apartments"
              ] }),
              /* @__PURE__ */ jsx("td", { children: "On Request" }),
              /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs("a", { className: "get", href: "#enquire", children: [
                "Get ",
                o,
                " Price"
              ] }) })
            ] }, o)) })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "foot", children: done ? "Resale pricing varies by unit, floor, furnishing and availability." : "Pricing varies by phase, unit size, floor and availability." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg-cost", children: [
          /* @__PURE__ */ jsx("h3", { children: "Request a Detailed Cost Sheet" }),
          /* @__PURE__ */ jsxs("ul", { children: [
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("i", { children: "✓" }),
              " Current unit pricing"
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("i", { children: "✓" }),
              " Applicable charges & taxes"
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("i", { children: "✓" }),
              " Payment schedule"
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("i", { children: "✓" }),
              " Unit availability"
            ] })
          ] }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-gold", href: wa$2(`Hi, please share the latest price and cost sheet of ${p.name}, ${p.location}.`), target: "_blank", rel: "noopener", children: "Get Price on WhatsApp" }),
          /* @__PURE__ */ jsx("p", { className: "fine", children: done ? "Resale prices are set by individual sellers and subject to confirmation." : "Payment plans are subject to developer confirmation." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg-check", children: [
        /* @__PURE__ */ jsx("h3", { children: "What to check before booking" }),
        /* @__PURE__ */ jsxs("div", { children: [
          LG_ICONS.coins,
          " Total cost"
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          LG_ICONS.cal,
          " Payment milestones"
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          LG_ICONS.building,
          " ",
          done ? "Title & society dues" : "Phase & possession details"
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { id: "location", className: "lg-loc-sec", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg-loc-head", children: [
        /* @__PURE__ */ jsx("h2", { children: "Location & Connectivity" }),
        /* @__PURE__ */ jsxs("div", { className: "sub", children: [
          "— ",
          p.name,
          ", ",
          p.location,
          " —"
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Explore nearby schools, metro connectivity and major road corridors from this residential address in ",
          p.area,
          "."
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "wrap lg-loc-grid", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg-loc-photo", children: [
          /* @__PURE__ */ jsxs("div", { className: "lg-photo", children: [
            /* @__PURE__ */ jsx("img", { src: isLG(p) ? `${LG_IMG}/location.webp` : gallery[1] || p.images.hero, alt: `${p.location} neighbourhood — ${isLG(p) ? "illustrative neighbourhood image" : "official project image"}`, loading: "lazy" }),
            /* @__PURE__ */ jsx("span", { className: "lg-illus", children: isLG(p) ? "Illustrative neighbourhood image" : "Official project image" })
          ] }),
          /* @__PURE__ */ jsxs("a", { className: "btn btn-solid", href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name} ${p.location}`)}`, target: "_blank", rel: "noopener", children: [
            LG_ICONS.pin,
            " View Project Location"
          ] })
        ] }),
        ((_i = p.locationAdv) == null ? void 0 : _i.length) ? /* @__PURE__ */ jsxs("div", { className: "lg-land", children: [
          /* @__PURE__ */ jsx("h3", { children: "Nearby Landmarks" }),
          (isLG(p) ? [["RPS International School", "4 km"], ["Sector 148 Metro Station", "3–4 km"], ["K.R. Mangalam World School", "3–4 km"], ["Greater Valley School", "4–5 km"], ["Noida–Greater Noida Expressway", "4–5 km"], ["Noida International Airport", "20 km"]] : p.locationAdv).map(([n, d]) => /* @__PURE__ */ jsxs("div", { className: "lg-land-row", children: [
            landmarkIcon(n),
            /* @__PURE__ */ jsx("span", { children: n }),
            /* @__PURE__ */ jsx("b", { children: d })
          ] }, n)),
          /* @__PURE__ */ jsx("p", { className: "fine", children: "Approximate distances as listed on the project page; verify routes before travel." })
        ] }) : /* @__PURE__ */ jsxs("div", { className: "lg-land lg-loc-text", children: [
          /* @__PURE__ */ jsxs("h3", { children: [
            "Living in ",
            p.location.split(",")[0]
          ] }),
          (localityText.length ? localityText : [`${p.name} is located at ${p.location}. Enquire on call or WhatsApp for directions, nearby schools and daily-needs options, and to arrange a visit.`]).map((t, i) => /* @__PURE__ */ jsx("p", { children: t }, i)),
          /* @__PURE__ */ jsx("p", { className: "fine", children: "Landmark distances are not published for this completed project in the details available with us — verify routes before travel." })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg-visit-band", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
        /* @__PURE__ */ jsxs("h3", { children: [
          "Planning a visit to ",
          p.location,
          "?"
        ] }),
        /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: "#site-visit", children: "Schedule a Site Visit" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { id: "gallery", children: [
      /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
        /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
          /* @__PURE__ */ jsxs("h2", { children: [
            p.name,
            " – Project Gallery"
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            "Explore the residences and lifestyle at ",
            p.location,
            "."
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "lg-gal-tabs", children: galTabs.map((t) => /* @__PURE__ */ jsx("button", { className: galTab === t ? "active" : "", onClick: () => setGalTab(t), children: t }, t)) }),
        /* @__PURE__ */ jsx("div", { className: "lg-gal", children: galItems.map((g) => /* @__PURE__ */ jsx("figure", { className: g.big ? "big" : "", children: /* @__PURE__ */ jsx("img", { src: g.src, alt: g.alt, loading: "lazy" }) }, g.src)) }),
        galAll ? /* @__PURE__ */ jsx("div", { className: "lg-gal-extra", children: gallery.map((g, i) => /* @__PURE__ */ jsx("figure", { children: /* @__PURE__ */ jsx("img", { src: g, alt: `${p.name} official project image ${i + 1}`, loading: "lazy" }) }, g)) }) : null,
        /* @__PURE__ */ jsx("p", { className: "note", children: isLG(p) ? "Illustrative previews above; full gallery shows official project images." : done ? "Official project image from the Eldeco Group website." : "Official project images from the Eldeco Group website." }),
        gallery.length > 1 ? /* @__PURE__ */ jsx("div", { style: { textAlign: "center", marginTop: 18 }, children: /* @__PURE__ */ jsx("button", { className: "btn", onClick: () => setGalAll(!galAll), children: galAll ? "Hide Full Gallery" : "View Full Gallery →" }) }) : null
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg-status", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: done ? "Resale & Rental Availability" : "Construction Status & Site Updates" }),
          /* @__PURE__ */ jsx("p", { children: done ? "Request the latest resale and rental options currently available in this completed project." : "Request the latest construction photographs and possession information." })
        ] }),
        /* @__PURE__ */ jsx("a", { className: "btn btn-gold", href: "#enquire", children: "Request Latest Update →" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("section", { id: "faq", className: "lg-cream", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
        /* @__PURE__ */ jsx("h2", { children: "Frequently Asked Questions" }),
        /* @__PURE__ */ jsxs("p", { className: "serif", style: { fontSize: "1.4rem", color: "var(--g)" }, children: [
          p.name,
          ", ",
          p.location
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg-faq-grid", children: [
        /* @__PURE__ */ jsx("div", { children: faqs2.map((f, i) => /* @__PURE__ */ jsxs("div", { className: `lg-faq-item${openFaq === i ? " open" : ""}`, children: [
          /* @__PURE__ */ jsxs("button", { type: "button", className: "lg-faq-q", "aria-expanded": openFaq === i, onClick: () => setOpenFaq(openFaq === i ? -1 : i), children: [
            /* @__PURE__ */ jsx("span", { children: f.q }),
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: openFaq === i ? "−" : "+" })
          ] }),
          openFaq === i ? /* @__PURE__ */ jsx("div", { className: "lg-faq-a", children: f.a }) : null
        ] }, f.q)) }),
        /* @__PURE__ */ jsxs("div", { className: "lg-questions", children: [
          /* @__PURE__ */ jsx("div", { style: { fontSize: "2rem" }, children: "💬" }),
          /* @__PURE__ */ jsx("h3", { children: "Still Have Questions?" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule", style: { margin: "0 auto" } }),
          /* @__PURE__ */ jsx("p", { children: "Speak with our property advisory team for current prices, available units, floor plans and site visit assistance." }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-gold", href: wa$2(`Hi, I have a question about ${p.name}, ${p.location}.`), target: "_blank", rel: "noopener", children: "Chat on WhatsApp" }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-wa", href: `tel:+91${PHONE}`, children: "📞 Call +91 87997 56026" }),
          /* @__PURE__ */ jsx("p", { className: "fine", children: "Independent property advisory" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "related", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          "Explore More Eldeco Projects in ",
          p.area
        ] }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Compare residential options across ",
          p.area,
          " and discover a home that suits your requirements."
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg-sim", children: related.map((r) => /* @__PURE__ */ jsxs("div", { className: "lg-card", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg-card-img", children: [
          /* @__PURE__ */ jsx("img", { src: r.images.hero, alt: `${r.name}, ${r.location}`, loading: "lazy" }),
          /* @__PURE__ */ jsx("span", { className: "lg-illus", children: "Official project image" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg-card-body", children: [
          /* @__PURE__ */ jsx("h3", { children: r.name }),
          /* @__PURE__ */ jsxs("div", { className: "lg-card-meta", children: [
            "📍 ",
            r.location
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "lg-card-meta", children: [
            "🏢 ",
            r.config
          ] }),
          /* @__PURE__ */ jsx("span", { className: "lg-chip", children: r.status }),
          /* @__PURE__ */ jsx("div", { className: "lg-card-price", children: /* @__PURE__ */ jsx("a", { href: "#enquire", children: "Price on Request" }) }),
          /* @__PURE__ */ jsx("a", { className: "btn", href: `/projects/${r.slug}.html`, children: "View Project Details" })
        ] })
      ] }, r.slug)) }),
      /* @__PURE__ */ jsx("div", { style: { textAlign: "center", marginTop: 34 }, children: /* @__PURE__ */ jsxs("a", { className: "btn btn-solid", href: `/areas/${p.area === "Noida" ? "noida" : p.area === "Greater Noida" ? "greater-noida" : "yamuna-expressway"}.html`, children: [
        "View All Eldeco Projects in ",
        p.area,
        " →"
      ] }) }),
      /* @__PURE__ */ jsx("p", { className: "note", children: "Availability in completed projects is subject to confirmation." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "site-visit", className: "lg-cream", children: /* @__PURE__ */ jsx("div", { className: "wrap", children: /* @__PURE__ */ jsxs("div", { className: "lg-visit", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg-visit-panel", children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          "Find Your Home at ",
          p.name
        ] }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsxs("h3", { children: [
          "Plan a site visit in ",
          p.location
        ] }),
        /* @__PURE__ */ jsx("p", { children: done ? `Get assistance with current resale prices, available ${options.join(" & ")} homes, layouts and visit scheduling.` : `Get assistance with current prices, available ${options.join(" & ")} apartments, floor plans and payment options.` }),
        /* @__PURE__ */ jsxs("div", { className: "lg-visit-feats", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            LG_ICONS.tag,
            /* @__PURE__ */ jsx("br", {}),
            "Request Latest Price & Cost Sheet"
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            LG_ICONS.book,
            /* @__PURE__ */ jsx("br", {}),
            "Get Brochure & Floor Plans"
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            LG_ICONS.cal,
            /* @__PURE__ */ jsx("br", {}),
            "Schedule a Guided Site Visit"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg-visit-btns", children: [
          /* @__PURE__ */ jsx("a", { className: "btn btn-wa", href: `tel:+91${PHONE}`, children: "📞 Call +91 87997 56026" }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-wa", href: wa$2(`Hi, I want to plan a site visit to ${p.name}, ${p.location}.`), target: "_blank", rel: "noopener", children: "Chat on WhatsApp" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "fine", children: "Independent property advisory" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg-visit-form", children: [
        /* @__PURE__ */ jsx("h2", { children: "Book Your Site Visit" }),
        /* @__PURE__ */ jsx("p", { className: "sub", children: "Share your requirements and our team will get in touch." }),
        /* @__PURE__ */ jsx(LeadForm, { p, kind: "visit" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx("footer", { className: "lg-foot", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg-cta", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { children: "Looking for your next home?" }),
          /* @__PURE__ */ jsx("p", { children: "Get project details, pricing and site visit assistance." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg-cta-btns", children: [
          /* @__PURE__ */ jsx("a", { className: "btn btn-gold", href: `tel:+91${PHONE}`, children: "📞 Call +91 87997 56026" }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-wa", href: wa$2(`Hi, I am interested in ${p.name}, ${p.location}. Please share details.`), target: "_blank", rel: "noopener", children: "WhatsApp Us" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg-foot-grid", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: "  ELDECO" }),
          /* @__PURE__ */ jsx("div", { className: "cp", children: " " }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsx("p", { children: "Explore Eldeco residential projects across Noida, Greater Noida and Yamuna Expressway." }),
          /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsxs("strong", { children: [
            "Call / WhatsApp: ",
            /* @__PURE__ */ jsx("a", { href: `tel:+91${PHONE}`, children: "+91 87997 56026" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { children: "Featured Projects" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsxs("ul", { children: [
            ["eldeco-live-by-the-greens", "eldeco-la-vida-bella", "eldeco-7-peaks-residences", "eldeco-quintessence", "eldeco-echoes-of-eden", "eldeco-whispers-of-wonder", "eldeco-ballads-of-bliss"].map((s) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: `/projects/${s}.html`, children: bySlug$2[s].name }) }, s)),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { className: "gold-link", href: "/projects.html", children: "View All 23 Projects →" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { children: "Explore by Location" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsxs("ul", { children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/areas/noida.html", children: "Projects in Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/areas/greater-noida.html", children: "Projects in Greater Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/areas/yamuna-expressway.html", children: "Projects on Yamuna Expressway" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/eldeco-new-launch-projects-in-greater-noida.html", children: "New Launch Projects" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/commercial-projects.html", children: "Commercial Projects" }) })
          ] }),
          /* @__PURE__ */ jsx("h4", { style: { marginTop: 26 }, children: "Quick Links" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsxs("ul", { children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/about.html", children: "About Eldeco Group" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/blogs.html", children: "Blogs" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/contact.html", children: "Contact Us" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { children: "Find Your Home" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsxs("ul", { children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/2-bhk-flats-in-noida.html", children: "2 BHK Flats in Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/3-bhk-flats-in-noida.html", children: "3 BHK Flats in Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/3-bhk-flats-in-greater-noida.html", children: "3 BHK Flats in Greater Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/4-bhk-flats-in-noida.html", children: "4 BHK Flats in Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/4-bhk-flats-in-greater-noida.html", children: "4 BHK Flats in Greater Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/residential-projects-in-noida.html", children: "Residential Projects in Noida" }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "lg-disclaimer", children: [
        /* @__PURE__ */ jsx("strong", { children: "Disclaimer:" }),
        " eldecogrp.com is operated by an   and is not the official Eldeco Group website. Project details, prices, availability and images are for reference and should be independently verified before purchase."
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg-legal", children: [
        /* @__PURE__ */ jsx("span", { children: "© 2026 eldecogrp.com" }),
        /* @__PURE__ */ jsx("span", { className: "ext", children: /* @__PURE__ */ jsx("a", { href: "https://www.up-rera.in/", target: "_blank", rel: "noopener", children: "Verify UP RERA ↗" }) })
      ] })
    ] }) })
  ] });
}
function Breadcrumbs({ items }) {
  return /* @__PURE__ */ jsx("nav", { className: "breadcrumbs", "aria-label": "Breadcrumb", children: /* @__PURE__ */ jsx("ol", { children: items.map(([label, url], i) => {
    const last = i === items.length - 1;
    return /* @__PURE__ */ jsx("li", { ...last ? { "aria-current": "page" } : {}, children: url && !last ? /* @__PURE__ */ jsx("a", { href: url, children: label }) : label }, i);
  }) }) });
}
const bySlug$1 = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));
const wa$1 = (text) => `https://wa.me/${WA}${`?text=${encodeURIComponent(text)}`}`;
const ND_CSS = `
.nd{--g:#064e35;--g2:#0a6b47;--dark:#053d2a;--ink:#123b2c;--muted:#4c5f57;--cream:#f7f4ec;--line:#e2e7dc;--gold:#c9a227;color:var(--ink);background:#fff;font-family:Montserrat,system-ui,sans-serif}
.nd *{box-sizing:border-box;min-width:0}
.nd img{max-width:100%;display:block}
.nd h1,.nd h2,.nd h3,.nd .serif{font-family:Marcellus,Georgia,serif;font-weight:400;color:var(--g);overflow-wrap:break-word}
.nd .wrap{max-width:1240px;width:calc(100% - 48px);margin:0 auto}
.nd a{text-decoration:none}
.nd .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 26px;border-radius:8px;font-weight:700;font-size:.98rem;border:1.5px solid var(--g);cursor:pointer;transition:.2s;text-align:center}
.nd .btn-solid{background:var(--g);color:#fff}.nd .btn-solid:hover{background:var(--g2)}
.nd .btn-outline{background:transparent;color:var(--g)}.nd .btn-outline:hover{background:#e9f2e7}
.nd .btn-gold{background:#e8c877;border-color:#e8c877;color:#123b2c}
.nd .btn-wa{background:transparent;border-color:#fff;color:#fff}
.nd .eyebrow{display:flex;align-items:center;gap:10px;font-weight:600;font-size:.95rem;color:var(--ink)}
.nd .eyebrow:before{content:"";width:3px;height:22px;background:var(--gold)}
.nd .gold-rule{width:64px;height:3px;background:var(--gold);margin:14px 0}
.nd section{padding:64px 0}
.nd .sec-head{text-align:center;max-width:900px;margin:0 auto 36px}
.nd .sec-head h2{font-size:2.5rem;margin:0}
.nd .sec-head .gold-rule{margin:14px auto}
.nd .sec-head p{font-size:1.06rem;line-height:1.6;margin:0}
/* header (same as homepage hp-head) */
.nd-head{background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:50}
.nd-head .wrap{display:flex;align-items:center;gap:28px;padding:12px 0}
.nd-logo{line-height:1;color:var(--g)}
.nd-logo b{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:2rem;letter-spacing:2px;display:block}
.nd-logo span{display:flex;align-items:center;gap:8px;font-size:.68rem;letter-spacing:4px;font-weight:600;margin-top:3px}
.nd-logo span:before,.nd-logo span:after{content:"";height:1px;width:26px;background:var(--gold)}
.nd-nav{margin-left:auto;display:flex;align-items:center;gap:30px}
.nd-nav a{color:#1d2b24;font-weight:600;font-size:.98rem;padding:6px 0}
.nd-nav a.active{border-bottom:3px solid var(--gold)}
.nd-nav a:hover{color:var(--g2)}
.nd-nav .btn{padding:11px 24px}
.nd-burger{display:none;margin-left:auto;background:none;border:1.5px solid var(--g);border-radius:8px;color:var(--g);font-size:1.2rem;padding:6px 12px;cursor:pointer}
/* hero + crumbs */
.nd-hero{background:linear-gradient(100deg,#f3f6ee 55%,#eef4ea);padding:56px 0 64px}
.nd-hero h1{font-size:3rem;line-height:1.15;margin:16px 0 0;max-width:900px}
.nd-hero .lead{font-size:1.12rem;line-height:1.65;max-width:820px}
.nd-hero-btns{display:flex;gap:16px;flex-wrap:wrap;margin-top:22px}
.nd-crumb{font-size:.92rem;color:var(--muted);margin:0 0 8px}
.nd-crumb a{color:var(--g);font-weight:600}
.nd-stats{background:var(--dark);color:#fff}
.nd-stats .wrap{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:26px 0}
.nd-stat{text-align:center;padding:4px 12px}
.nd-stat+.nd-stat{border-left:1px solid rgba(255,255,255,.35)}
.nd-stat b{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:2.1rem;display:block}
.nd-stat span{font-size:.95rem}
/* search + cards (same as homepage hp-card) */
.nd-search{display:grid;grid-template-columns:minmax(0,1fr) 220px 220px;gap:16px;margin-bottom:20px}
.nd-search input,.nd-search select{width:100%;padding:15px 16px;border:1.5px solid #c8d2c6;border-radius:8px;font:inherit;font-size:1rem;background:#fff;color:var(--ink)}
.nd-count{color:var(--muted);margin:0 0 22px;font-weight:600}
.nd-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
.nd-grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
.nd-card{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#fff;display:flex;flex-direction:column;box-shadow:0 4px 18px rgba(6,78,53,.06)}
.nd-card-img{position:relative}
.nd-card-img img{width:100%;height:188px;object-fit:cover}
.nd-badge{position:absolute;top:12px;left:12px;background:#eef6e9;color:var(--g);border-radius:999px;padding:5px 14px;font-size:.82rem;font-weight:700}
.nd-card-body{padding:18px;display:flex;flex-direction:column;gap:8px;flex:1}
.nd-card-body h3{font-size:1.45rem;margin:0;line-height:1.2}
.nd-card-meta{color:#33463c;font-size:.98rem}
.nd-card-body p{margin:0;line-height:1.6;color:#33463c}
.nd-card-price{border-top:1px solid #e7ddba;padding-top:12px;margin-top:auto}
.nd-card-price a{font-family:Marcellus,Georgia,serif;font-size:1.25rem;color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.nd-card .btn{width:100%;margin-top:12px}
.nd-empty{border:2px dashed #cbd5cf;border-radius:14px;padding:36px;text-align:center;color:var(--muted)}
.nd-cream{background:var(--cream)}
/* prose (blog/about/contact body) */
.nd-prose{max-width:860px;margin:0 auto;font-size:1.06rem;line-height:1.75}
.nd-prose h2{font-size:2rem;margin:36px 0 12px}
.nd-prose h3{font-size:1.5rem;margin:28px 0 10px}
.nd-prose a{color:var(--g2);font-weight:600;text-decoration:underline;text-underline-offset:3px}
.nd-prose img{border-radius:14px;margin:18px auto}
.nd-prose table{width:100%;border-collapse:collapse;margin:18px 0;font-size:.98rem}
.nd-prose th,.nd-prose td{border:1px solid var(--line);padding:10px 12px;text-align:left}
.nd-prose th{background:#eef6e9;color:var(--g)}
.nd-cover{border-radius:16px;width:100%;height:460px;object-fit:cover;margin:24px 0}
.nd-faq{max-width:860px;margin:0 auto}
.nd-faq-item{border:1px solid var(--line);border-radius:12px;padding:20px 22px;margin-bottom:14px;background:#fff}
.nd-faq-item h3{margin:0 0 8px;font-size:1.3rem}
.nd-faq-item p{margin:0;line-height:1.65;color:#33463c}
/* enquire */
.nd-enquire-grid{display:grid;grid-template-columns:minmax(0,45fr) minmax(0,55fr);gap:56px;align-items:start}
.nd-enquire-copy h2{font-size:2.5rem;margin:0}
.nd-enquire-copy p{font-size:1.06rem;line-height:1.65}
.nd-checks{list-style:none;padding:0;margin:20px 0;display:grid;gap:12px;font-weight:600}
.nd-checks i{color:var(--gold);font-style:normal;margin-right:8px}
.nd-form-card{border:1px solid var(--line);border-radius:16px;padding:28px;background:#fff;box-shadow:0 8px 28px rgba(6,78,53,.08)}
.nd-form-card h2{font-size:1.9rem;margin:0}
.nd .enquiry-form{display:grid;gap:14px;margin-top:16px}
.nd .enquiry-form label{display:grid;gap:6px;font-weight:600;font-size:.95rem}
.nd .enquiry-form input,.nd .enquiry-form select,.nd .enquiry-form textarea{width:100%;padding:13px 14px;border:1.5px solid #c8d2c6;border-radius:8px;font:inherit;font-size:1rem;background:#fff;color:var(--ink)}
.nd .enquiry-form button[type=submit]{background:var(--g);color:#fff;border:1.5px solid var(--g);border-radius:8px;padding:14px 26px;font:inherit;font-weight:700;cursor:pointer}
.nd .enquiry-form button[type=submit]:hover{background:var(--g2)}
.nd .enquiry-form .consent,.nd .enquiry-form label:has(input[type=checkbox]){display:flex;gap:10px;align-items:flex-start;font-weight:400;font-size:.92rem}
.nd .enquiry-form input[type=checkbox]{width:auto;margin-top:3px}
/* footer (same as homepage hp-foot) */
.nd-foot{background:var(--dark);color:#e8efe9;padding:0 0 34px}
.nd-cta{display:flex;align-items:center;gap:32px;flex-wrap:wrap;padding:40px 0 8px}
.nd-cta h2{color:#fff;font-size:2.2rem;margin:0}
.nd-cta p{margin:8px 0 0;font-size:1.05rem}
.nd-cta-btns{margin-left:auto;display:flex;gap:14px;flex-wrap:wrap}
.nd-foot-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);gap:40px;padding:44px 0 30px}
.nd-foot h3{color:#fff;font-size:1.7rem;margin:0 0 6px}
.nd-foot h4{font-family:Marcellus,Georgia,serif;font-weight:400;color:#fff;font-size:1.35rem;margin:0 0 8px}
.nd-foot .gold-rule{margin:10px 0 16px}
.nd-foot ul{list-style:none;padding:0;margin:0;display:grid;gap:11px}
.nd-foot a{color:#e8efe9}
.nd-foot a:hover{color:#e8c877}
.nd-foot .gold-link{color:#e8c877;font-weight:700}
.nd-foot-brand p{line-height:1.65}
.nd-foot-brand .cp{color:#e8c877;font-style:italic;font-family:Marcellus,Georgia,serif;font-size:1.15rem}
.nd-disclaimer{border-top:1px solid rgba(255,255,255,.25);padding-top:20px;line-height:1.65;font-size:.95rem}
.nd-legal{display:flex;gap:16px;flex-wrap:wrap;justify-content:space-between;margin-top:16px;font-size:.95rem}
.nd-legal .ext{display:flex;gap:12px;flex-wrap:wrap}
.nd-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--dark);color:#fff;padding:14px 22px;border-radius:10px;z-index:99;box-shadow:0 10px 30px rgba(0,0,0,.25);max-width:calc(100vw - 32px);text-align:center}
@media(max-width:1100px){.nd-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.nd-nav{gap:20px}}
@media(max-width:900px){
 .nd-head{position:relative}
 .nd-burger{display:block}
 .nd-nav{display:none;position:absolute;top:100%;left:0;right:0;background:#fff;flex-direction:column;align-items:flex-start;padding:16px 24px 22px;border-bottom:1px solid var(--line);gap:14px}
 .nd-nav.open{display:flex}
 .nd-grid,.nd-grid-3{grid-template-columns:repeat(2,minmax(0,1fr))}
 .nd-enquire-grid{grid-template-columns:minmax(0,1fr);gap:32px}
 .nd-foot-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .nd-hero h1{font-size:2.3rem}
 .nd-stats .wrap{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 0}
 .nd-search{grid-template-columns:minmax(0,1fr)}
}
@media(max-width:640px){
 .nd .wrap{width:calc(100% - 32px)}
 .nd section{padding:44px 0}
 .nd-grid,.nd-grid-3{grid-template-columns:minmax(0,1fr)}
 .nd-foot-grid{grid-template-columns:minmax(0,1fr)}
 .nd-cover{height:260px}
 .nd-sec-head h2,.nd-enquire-copy h2{font-size:2rem}
 .nd-cta-btns{margin-left:0}
}
`;
function NdCrumbs({ items }) {
  return /* @__PURE__ */ jsx("nav", { className: "nd-crumb", "aria-label": "Breadcrumb", children: items.map(([label, url], i) => /* @__PURE__ */ jsxs("span", { children: [
    i > 0 ? " › " : "",
    url ? /* @__PURE__ */ jsx("a", { href: url, children: label }) : /* @__PURE__ */ jsx("strong", { children: label })
  ] }, i)) });
}
function NewHeader({ active = "" }) {
  const [navOpen, setNavOpen] = useState(false);
  const links = [
    ["Home", "/"],
    ["Projects", "/projects.html"],
    ["Noida", "/areas/noida.html"],
    ["Greater Noida", "/areas/greater-noida.html"],
    ["Yamuna Expressway", "/areas/yamuna-expressway.html"],
    ["Blogs", "/blogs.html"],
    ["Contact", "/contact.html"]
  ];
  return /* @__PURE__ */ jsx("header", { className: "nd-head", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
    /* @__PURE__ */ jsx("a", { className: "nd-logo", href: "/", "aria-label": "  ELDECO — Home", children: /* @__PURE__ */ jsx("img", { src: "/assets/images/logo/eldeco-logo.png", alt: "Eldeco Logo", width: "120", height: "40" }) }),
    /* @__PURE__ */ jsx("button", { className: "nd-burger", "aria-label": "Open menu", "aria-expanded": navOpen, onClick: () => setNavOpen(!navOpen), children: "☰" }),
    /* @__PURE__ */ jsxs("nav", { className: `nd-nav${navOpen ? " open" : ""}`, children: [
      links.map(([label, href]) => /* @__PURE__ */ jsx("a", { href, className: active === label ? "active" : void 0, children: label }, href)),
      /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: "#enquire", children: "Enquire Now" })
    ] })
  ] }) });
}
function NdToast() {
  const [msg, setMsg] = useState("");
  const timer = useRef(null);
  useEffect(() => {
    const onToast = (e) => {
      setMsg(e.detail || "");
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMsg(""), 4200);
    };
    window.addEventListener("app-toast", onToast);
    return () => window.removeEventListener("app-toast", onToast);
  }, []);
  return msg ? /* @__PURE__ */ jsx("div", { className: "nd-toast", role: "status", "aria-live": "polite", children: msg }) : null;
}
function NewFooter({ hidePopup = false }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("footer", { className: "nd-foot", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "nd-cta", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { children: "Looking for your next home?" }),
          /* @__PURE__ */ jsx("p", { children: "Get project details, pricing and site visit assistance." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "nd-cta-btns", children: [
          /* @__PURE__ */ jsx("a", { className: "btn btn-gold", href: `tel:+91${PHONE}`, children: "📞 Call +91 87997 56026" }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-wa", href: wa$1("Hi, I am interested in Eldeco projects. Please share details."), target: "_blank", rel: "noopener", children: "WhatsApp Us" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "nd-foot-grid", children: [
        /* @__PURE__ */ jsxs("div", { className: "nd-foot-brand", children: [
          /* @__PURE__ */ jsx("h3", { children: "  ELDECO" }),
          /* @__PURE__ */ jsx("div", { className: "cp", children: " " }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsx("p", { children: "Explore Eldeco residential projects across Noida, Greater Noida and Yamuna Expressway." }),
          /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsxs("strong", { children: [
            "Call / WhatsApp: ",
            /* @__PURE__ */ jsx("a", { href: `tel:+91${PHONE}`, children: "+91 87997 56026" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { children: "Featured Projects" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsxs("ul", { children: [
            ["eldeco-live-by-the-greens", "eldeco-la-vida-bella", "eldeco-7-peaks-residences", "eldeco-quintessence", "eldeco-echoes-of-eden", "eldeco-whispers-of-wonder", "eldeco-ballads-of-bliss"].map((s) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: `/projects/${s}.html`, children: bySlug$1[s].name }) }, s)),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { className: "gold-link", href: "/projects.html", children: "View All 23 Projects →" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { children: "Explore by Location" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsxs("ul", { children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/areas/noida.html", children: "Projects in Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/areas/greater-noida.html", children: "Projects in Greater Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/areas/yamuna-expressway.html", children: "Projects on Yamuna Expressway" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/eldeco-new-launch-projects-in-greater-noida.html", children: "New Launch Projects" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/commercial-projects.html", children: "Commercial Projects" }) })
          ] }),
          /* @__PURE__ */ jsx("h4", { style: { marginTop: 26 }, children: "Quick Links" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsxs("ul", { children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/about.html", children: "About Eldeco Group" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/blogs.html", children: "Blogs" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/contact.html", children: "Contact Us" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { children: "Find Your Home" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsxs("ul", { children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/2-bhk-flats-in-noida.html", children: "2 BHK Flats in Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/3-bhk-flats-in-noida.html", children: "3 BHK Flats in Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/3-bhk-flats-in-greater-noida.html", children: "3 BHK Flats in Greater Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/4-bhk-flats-in-noida.html", children: "4 BHK Flats in Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/4-bhk-flats-in-greater-noida.html", children: "4 BHK Flats in Greater Noida" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/residential-projects-in-noida.html", children: "Residential Projects in Noida" }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "nd-disclaimer", children: [
        /* @__PURE__ */ jsx("strong", { children: "Disclaimer:" }),
        " eldecogrp.com is operated by an   and is not the official Eldeco Group website. Project details, prices, availability and images are for reference and should be independently verified before purchase."
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "nd-legal", children: [
        /* @__PURE__ */ jsx("span", { children: "© 2026 eldecogrp.com" }),
        "|",
        /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("a", { href: "https://www.up-rera.in/", target: "_blank", rel: "noopener", children: "Verify UP RERA ↗" }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(NdToast, {})
  ] });
}
function NdPage({ active = "", hidePopup = false, children }) {
  return /* @__PURE__ */ jsxs("div", { className: "nd", children: [
    /* @__PURE__ */ jsx("style", { children: ND_CSS }),
    /* @__PURE__ */ jsx(NewHeader, { active }),
    /* @__PURE__ */ jsx("main", { children }),
    /* @__PURE__ */ jsx(NewFooter, { hidePopup })
  ] });
}
function ProjectCard({ p, style }) {
  const dims = imageDims(p.images.hero);
  const searchTxt = `${p.name} ${p.location} ${p.config} ${p.area}`.toLowerCase();
  return /* @__PURE__ */ jsxs("article", { className: "card", "data-area": p.area, "data-status": p.status, "data-search": searchTxt, style, children: [
    /* @__PURE__ */ jsx(
      "img",
      {
        loading: "lazy",
        src: p.images.hero,
        alt: `${p.name}, ${p.location} — Eldeco Group residential project`,
        ...dims
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
      /* @__PURE__ */ jsx("h3", { children: p.name }),
      /* @__PURE__ */ jsxs("p", { className: "loc", children: [
        "📍 ",
        p.location
      ] }),
      /* @__PURE__ */ jsx("p", { children: p.config }),
      /* @__PURE__ */ jsxs("div", { className: "meta", children: [
        /* @__PURE__ */ jsx("span", { className: "badge", children: p.status }),
        /* @__PURE__ */ jsx("span", { className: "badge badge-alt", children: p.area }),
        /* @__PURE__ */ jsx("strong", { children: "Price on Request" })
      ] }),
      /* @__PURE__ */ jsx("a", { className: "btn btn-primary", href: `/projects/${p.slug}.html`, children: "View Details →" })
    ] })
  ] });
}
function EnquiryForm({ project = "", variant = "standard", onSuccess = null, options = null }) {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const proj = variant === "proj";
  const popup = variant === "popup";
  const noida2 = variant === "noida2";
  async function onSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const form = formRef.current;
    const fd = new FormData(form);
    const projectName = project || "Eldeco Group Projects";
    const d = {
      name: (fd.get("name") || "").toString(),
      phone: (fd.get("phone") || "").toString(),
      email: (fd.get("email") || "").toString(),
      interest: (fd.get("interest") || "").toString(),
      message: (fd.get("message") || "").toString()
    };
    if (fd.get("consent")) d.message = (d.message ? d.message + " " : "") + "Consent: Yes — call/SMS/email/WhatsApp.";
    setSending(true);
    const ok = await sendEnquiryEmail(projectName, d);
    if (ok) {
      trackConversion("generate_lead", { project: projectName });
      showToast("Thank you! Your enquiry has been sent — our team will contact you shortly.");
      form.reset();
      if (onSuccess) onSuccess();
    } else {
      trackConversion("generate_lead", { project: projectName });
      showToast("Couldn't send online — opening WhatsApp…");
      window.open(enquiryWhatsAppUrl(projectName, d), "_blank");
    }
    setSending(false);
  }
  const fields = /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("label", { children: [
      "Name",
      /* @__PURE__ */ jsx("input", { type: "text", name: "name", required: true, placeholder: "Your name", autoComplete: "name" })
    ] }),
    /* @__PURE__ */ jsxs("label", { children: [
      "Mobile",
      /* @__PURE__ */ jsx("input", { type: "tel", name: "phone", required: true, pattern: "[0-9+ -]{10,15}", placeholder: "10-digit mobile number", autoComplete: "tel" })
    ] }),
    /* @__PURE__ */ jsxs("label", { children: [
      "Email",
      /* @__PURE__ */ jsx("input", { type: "email", name: "email", placeholder: "Email (optional)", autoComplete: "email" })
    ] }),
    /* @__PURE__ */ jsxs("label", { children: [
      "Interested in",
      /* @__PURE__ */ jsxs("select", { name: "interest", defaultValue: "", children: [
        /* @__PURE__ */ jsx("option", { value: "", children: "Select configuration" }),
        /* @__PURE__ */ jsx("option", { children: "2 BHK" }),
        /* @__PURE__ */ jsx("option", { children: "3 BHK" }),
        /* @__PURE__ */ jsx("option", { children: "4 BHK" }),
        /* @__PURE__ */ jsx("option", { children: "Penthouse / Duplex" }),
        /* @__PURE__ */ jsx("option", { children: "Other" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("label", { children: [
      "Message",
      /* @__PURE__ */ jsx("textarea", { name: "message", rows: "3", placeholder: "I want price & availability details" })
    ] })
  ] });
  if (noida2) {
    return /* @__PURE__ */ jsxs("form", { ref: formRef, className: "enquiry-form n2-form", "data-project": project, onSubmit, children: [
      /* @__PURE__ */ jsxs("div", { className: "n2-form-row", children: [
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { className: "n2-sr", children: "Your Name" }),
          /* @__PURE__ */ jsx("input", { type: "text", name: "name", required: true, placeholder: "Your Name", autoComplete: "name" })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { className: "n2-sr", children: "Mobile Number" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "tel",
              name: "phone",
              required: true,
              pattern: "[0-9]{10}",
              title: "Please enter a 10-digit mobile number",
              inputMode: "numeric",
              maxLength: "10",
              placeholder: "Mobile Number",
              autoComplete: "tel"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx("span", { className: "n2-sr", children: "Email (Optional)" }),
        /* @__PURE__ */ jsx("input", { type: "email", name: "email", placeholder: "Email (Optional)", autoComplete: "email" })
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx("span", { className: "n2-sr", children: "Interested in" }),
        /* @__PURE__ */ jsxs("select", { name: "interest", defaultValue: "", "aria-label": "Interested in", children: [
          /* @__PURE__ */ jsx("option", { value: "", children: "Interested in" }),
          (options || []).map((o) => /* @__PURE__ */ jsx("option", { value: o, children: o }, o)),
          /* @__PURE__ */ jsx("option", { value: `General Enquiry — ${project || "Eldeco Projects"}`, children: "General Enquiry" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx("span", { className: "n2-sr", children: "Your Message (Optional)" }),
        /* @__PURE__ */ jsx("textarea", { name: "message", rows: "3", placeholder: "Your Message (Optional)" })
      ] }),
      /* @__PURE__ */ jsxs("label", { className: "n2-consent", children: [
        /* @__PURE__ */ jsx("input", { type: "checkbox", name: "consent", defaultChecked: true, required: true }),
        /* @__PURE__ */ jsx("span", { children: "I authorize company representatives to Call, SMS, Email or WhatsApp me about its products and offers. This consent overrides any registration for DNC/NDNC." })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "submit", className: "n2-submit", disabled: sending, children: sending ? "Sending…" : "Get Details Now →" })
    ] });
  }
  if (proj) {
    return /* @__PURE__ */ jsxs("form", { ref: formRef, className: "enquiry-form p-form", "data-project": project, onSubmit, children: [
      /* @__PURE__ */ jsx("div", { className: "p-form-strip", children: "Express Your Interest" }),
      /* @__PURE__ */ jsxs("div", { className: "p-form-body", children: [
        /* @__PURE__ */ jsx("p", { className: "form-sub", children: "Get price, floor plans & a site visit on WhatsApp." }),
        fields,
        /* @__PURE__ */ jsx("button", { type: "submit", className: "p-submit", disabled: sending, children: sending ? "Sending…" : "Send Enquiry →" }),
        /* @__PURE__ */ jsx("p", { className: "form-note", children: "Submitting sends your enquiry to us instantly. No spam, ever." })
      ] })
    ] });
  }
  if (popup) {
    return /* @__PURE__ */ jsxs("form", { ref: formRef, className: "enquiry-form leadpop-form", "data-project": project, onSubmit, children: [
      /* @__PURE__ */ jsxs("label", { children: [
        "Interested in",
        /* @__PURE__ */ jsxs("select", { name: "interest", defaultValue: "", children: [
          /* @__PURE__ */ jsx("option", { value: "", children: "Select configuration" }),
          /* @__PURE__ */ jsx("option", { children: "2 BHK" }),
          /* @__PURE__ */ jsx("option", { children: "3 BHK" }),
          /* @__PURE__ */ jsx("option", { children: "4 BHK" }),
          /* @__PURE__ */ jsx("option", { children: "Penthouse / Duplex" }),
          /* @__PURE__ */ jsx("option", { children: "Other" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "leadpop-grid", children: [
        /* @__PURE__ */ jsxs("label", { children: [
          "Your Name",
          /* @__PURE__ */ jsx("input", { type: "text", name: "name", required: true, placeholder: "Your name", autoComplete: "name" })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          "Your Mobile Number",
          /* @__PURE__ */ jsxs("span", { className: "leadpop-phone", children: [
            /* @__PURE__ */ jsx("span", { className: "leadpop-cc", children: "+91" }),
            /* @__PURE__ */ jsx("input", { type: "tel", name: "phone", required: true, pattern: "[0-9+ -]{10,15}", placeholder: "10-digit mobile number", autoComplete: "tel" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          "Your Email Address",
          /* @__PURE__ */ jsx("input", { type: "email", name: "email", placeholder: "you@example.com", autoComplete: "email" })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          "Message",
          /* @__PURE__ */ jsx("input", { type: "text", name: "message", placeholder: "I am interested in…" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("label", { className: "leadpop-consent", children: [
        /* @__PURE__ */ jsx("input", { type: "checkbox", name: "consent", defaultChecked: true, required: true }),
        /* @__PURE__ */ jsx("span", { children: "I authorize company representatives to Call, SMS, Email or WhatsApp me about its products and offers. This consent overrides any registration for DNC/NDNC." })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "submit", className: "leadpop-submit", disabled: sending, children: sending ? "Sending…" : "Submit" }),
      /* @__PURE__ */ jsx("p", { className: "form-note", children: "Submitting sends your enquiry to us instantly. No spam, ever." })
    ] });
  }
  return /* @__PURE__ */ jsxs("form", { ref: formRef, className: "enquiry-form", "data-project": project, onSubmit, children: [
    /* @__PURE__ */ jsx("h3", { children: "Express Your Interest" }),
    /* @__PURE__ */ jsx("p", { className: "form-sub", children: "Get price, floor plans & a site visit on WhatsApp." }),
    fields,
    /* @__PURE__ */ jsx("button", { type: "submit", className: "btn btn-primary btn-block", disabled: sending, children: sending ? "Sending…" : "Send Enquiry →" }),
    /* @__PURE__ */ jsx("p", { className: "form-note", children: "Submitting sends your enquiry to us instantly. No spam, ever." })
  ] });
}
const FEATS_GREEN = [["leaf", "Green Surroundings"], ["road", "Smooth Connectivity"], ["building", "Modern Communities"]];
const FEATS_SOCIAL = [["cap", "Reputed Schools"], ["shield", "Healthcare Facilities"], ["building", "Retail & Daily Needs"]];
const FEATS_GROWTH = [["road", "Expressway Access"], ["refresh", "Quick Connectivity"], ["chart", "High Growth Potential"]];
const loc = (name, badge, img, alt, text, href, filter, feats) => ({
  name,
  badge,
  img,
  alt,
  text,
  href,
  filter: filter || null,
  feats: feats || FEATS_GREEN
});
const BENEFITS = {
  connectivity: ["road", "Excellent Connectivity", "Seamless access to metro, expressways and major roads."],
  green: ["leaf", "Green & Planned Sectors", "Well-developed, low-density residential neighbourhoods."],
  social: ["cap", "Top Social Infrastructure", "Reputed schools, hospitals, malls and everyday conveniences."],
  value: ["chart", "Strong Investment Value", "Growing demand for quality homes and long-term appreciation."],
  family: ["sofa", "Room for the Whole Family", "Spacious layouts for parents, kids and work from home."],
  choice: ["building", "Choice of Projects", "New launch, ongoing and completed options on one page."],
  airport: ["road", "Near Jewar Airport", "Sector 22D sits on the Yamuna Expressway growth corridor."],
  trust: ["shield", "Trusted Developer", "Eldeco Group projects with details verifiable on RERA."]
};
function faqs({ subject, city, sectors, projects, statusQ, statusA }) {
  return [
    {
      q: `What is the price of ${subject} in ${city}?`,
      a: `The price of ${subject} in ${city} varies based on the location, project, configuration and possession status. Prices on this page are on request — for the latest price and availability, get in touch with our team on 8799756026.`
    },
    {
      q: `Which locations are best for buying ${subject} in ${city}?`,
      a: sectors
    },
    { q: statusQ, a: statusA },
    {
      q: `Which Eldeco projects are covered on this page?`,
      a: projects
    },
    {
      q: `What are the key things to check before buying a home in ${city}?`,
      a: "Check the project's RERA registration at up-rera.in, carpet area, total cost including stamp duty and registration, possession or occupancy status, maintenance charges and connectivity to metro, schools and hospitals."
    }
  ];
}
function cfg(o) {
  return {
    strip: [["building", "Premium Apartments"], ["pin", "Prime Locations"], ["key", "Ready-to-Move Options"], ["leaf", "Modern Amenities"]],
    benefits: [BENEFITS.connectivity, BENEFITS.green, BENEFITS.social, BENEFITS.value],
    ongoingLabel: "New Launch & Ongoing",
    ...o
  };
}
const P = (slug, file) => `/assets/images/projects/${slug}/${file}`;
const NEW_DESIGN_PAGES = {
  // ---- Area pages -------------------------------------------------------
  "areas/yamuna-expressway": cfg({
    city: "Yamuna Expressway",
    areaHref: "/areas/yamuna-expressway.html",
    crumb: "Projects in Yamuna Expressway",
    eyebrow: "New Launch Homes on Yamuna Expressway",
    h1: "Projects in Yamuna Expressway",
    lead: "Explore Eldeco's 3 new launch residential projects in Sector 22D, Yamuna Expressway — 3 BHK homes near the upcoming Jewar Airport corridor.",
    heroImg: P("eldeco-echoes-of-eden", "hero.webp"),
    heroAlt: "Eldeco Echoes Of Eden, Sector 22D, Yamuna Expressway",
    strip: [["building", "3 New Launch Projects"], ["pin", "Sector 22D"], ["road", "Expressway Connectivity"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home on Yamuna Expressway",
    whyTitle: "Why Choose a Project on Yamuna Expressway?",
    whyImg: P("eldeco-whispers-of-wonder", "gallery-2.webp"),
    whyAlt: "Eldeco Whispers Of Wonder, Sector 22D, Yamuna Expressway",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Looking for ",
      /* @__PURE__ */ jsx("strong", { children: "projects in Yamuna Expressway" }),
      "? Eldeco has",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "3 new launch residential projects in Sector 22D" }),
      " — Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss — each offering ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK homes" }),
      " on the expressway corridor towards Jewar Airport. All three are RERA-registered, with the RERA number on each project page."
    ] }),
    benefits: [BENEFITS.airport, BENEFITS.green, BENEFITS.trust, BENEFITS.value],
    popular: [
      ["Projects in Yamuna Expressway", "#projects", "all"],
      ["New Launch Projects in Yamuna Expressway", "#projects", "ongoing"],
      ["3 BHK Flats in Yamuna Expressway", "#projects", "all"],
      ["Yamuna Expressway Flat Price", "#noida-price", null],
      ["Buy a Home in Sector 22D", "#enquire", null]
    ],
    featuredTitle: "Featured Projects in Yamuna Expressway",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Discover Eldeco's ",
      /* @__PURE__ */ jsx("strong", { children: "new launch projects in Yamuna Expressway" }),
      ", all in Sector 22D, with modern amenities, trusted development and a quality living environment."
    ] }),
    locationsTitle: "Best Locations to Buy in Yamuna Expressway",
    locationsBody: "All three Eldeco projects sit in Sector 22D on the Yamuna Expressway — compare them below and pick the home that fits your family.",
    locations: [
      loc(
        "Echoes Of Eden",
        "Sector 22D, Yamuna Expressway",
        P("eldeco-echoes-of-eden", "hero.webp"),
        "Eldeco Echoes Of Eden towers, Sector 22D, Yamuna Expressway",
        "3 BHK VRV air-conditioned homes in Sector 22D, a new launch on the Yamuna Expressway corridor.",
        "/projects/eldeco-echoes-of-eden.html",
        null,
        FEATS_GREEN
      ),
      loc(
        "Whispers Of Wonder",
        "Sector 22D, Yamuna Expressway",
        P("eldeco-whispers-of-wonder", "hero.webp"),
        "Eldeco Whispers Of Wonder towers, Sector 22D, Yamuna Expressway",
        "3 BHK VRV air-conditioned homes in Sector 22D, with RERA details on the project page.",
        "/projects/eldeco-whispers-of-wonder.html",
        null,
        FEATS_SOCIAL
      ),
      loc(
        "Ballads Of Bliss",
        "Sector 22D, Yamuna Expressway",
        P("eldeco-ballads-of-bliss", "hero.webp"),
        "Eldeco Ballads Of Bliss towers, Sector 22D, Yamuna Expressway",
        "3 BHK air-conditioned premium residences in Sector 22D, the third Eldeco new launch here.",
        "/projects/eldeco-ballads-of-bliss.html",
        null,
        FEATS_GROWTH
      )
    ],
    priceTitle: "Project Price in Yamuna Expressway",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Compare the three Sector 22D new launches by project and configuration to find a ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK home" }),
      " that fits your needs."
    ] }),
    priceTableTitle: "Projects in Yamuna Expressway – Price Overview",
    priceRows: [
      ["Echoes Of Eden, Sector 22D", "New Launch", true, "3 BHK"],
      ["Whispers Of Wonder, Sector 22D", "New Launch", true, "3 BHK"],
      ["Ballads Of Bliss, Sector 22D", "New Launch", true, "3 BHK"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for ",
      /* @__PURE__ */ jsx("strong", { children: "projects in Yamuna Expressway" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: P("eldeco-ballads-of-bliss", "gallery-1.webp"),
      alt: "Eldeco Ballads Of Bliss, Sector 22D, Yamuna Expressway",
      title: "New Launch Homes in Sector 22D",
      body: "All three Eldeco projects here are new launches — enquire for floor plans, payment plan and a site visit.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about Eldeco projects in Yamuna Expressway, pricing, RERA and buying process.",
    faqs: faqs({
      subject: "a flat",
      city: "Yamuna Expressway",
      sectors: "Sector 22D is where all three Eldeco projects on the Yamuna Expressway are located — Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss, each offering 3 BHK homes on the expressway corridor towards Jewar Airport.",
      projects: "Eldeco Echoes Of Eden, Eldeco Whispers Of Wonder and Eldeco Ballads Of Bliss — all new launch 3 BHK projects in Sector 22D, Yamuna Expressway.",
      statusQ: "Are these Yamuna Expressway projects RERA registered?",
      statusA: "Yes — all three Sector 22D projects are RERA-registered. The RERA number of each project is given on its detail page and can be verified at up-rera.in before booking."
    }),
    formProject: "Projects in Yamuna Expressway",
    enquireSlug: "eldeco-echoes-of-eden",
    ctaTitle: "Explore Projects in Yamuna Expressway",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco projects in Sector 22D.",
    ctaImg: P("eldeco-ballads-of-bliss", "gallery-4.webp"),
    ctaAlt: "Sports courts and greens at Eldeco Ballads Of Bliss, Sector 22D"
  }),
  "areas/noida": cfg({
    city: "Noida",
    areaHref: "/areas/noida.html",
    crumb: "Projects in Noida",
    eyebrow: "Discover Your Ideal Home in Noida",
    h1: "Projects in Noida",
    lead: "Explore all 11 Eldeco residential projects in Noida — the ongoing Live By The Greens in Sector 150 plus completed homes in Sector 119, Sector 93A Expressway and Sector 48.",
    heroImg: P("eldeco-live-by-the-greens", "gallery-2.webp"),
    heroAlt: "Central greens at Eldeco Live By The Greens, Sector 150, Noida",
    whyEyebrow: "Your Next Home in Noida",
    whyTitle: "Why Choose an Eldeco Project in Noida?",
    whyImg: P("eldeco-live-by-the-greens", "gallery-4.webp"),
    whyAlt: "Eldeco Live By The Greens, Sector 150, Noida",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Looking for ",
      /* @__PURE__ */ jsx("strong", { children: "projects in Noida" }),
      "? Eldeco has ",
      /* @__PURE__ */ jsx("strong", { children: "11 residential projects in Noida" }),
      " ",
      "on our list — the ongoing ",
      /* @__PURE__ */ jsx("strong", { children: "Live By The Greens in Sector 150" }),
      " and 10 completed projects across",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "Sector 119, Sector 93A Expressway and Sector 48" }),
      ", from studio apartments to duplex penthouses. Every card below shows the project status clearly."
    ] }),
    benefits: [BENEFITS.connectivity, BENEFITS.choice, BENEFITS.social, BENEFITS.value],
    popular: [
      ["Projects in Noida", "#projects", "all"],
      ["Ongoing Projects in Noida", "#projects", "ongoing"],
      ["Ready-to-Move Flats in Noida", "#projects", "completed"],
      ["Noida Flat Price", "#noida-price", null],
      ["Buy a Flat in Noida", "#enquire", null]
    ],
    featuredTitle: "Featured Projects in Noida",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Discover Eldeco's ",
      /* @__PURE__ */ jsx("strong", { children: "residential projects in Noida" }),
      " across prime locations, with modern amenities, trusted development and a quality living environment."
    ] }),
    ongoingLabel: "Ongoing Projects",
    locationsTitle: "Best Locations to Buy Projects in Noida",
    locationsBody: "Choose from Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: [
      loc(
        "Sector 150",
        "Sector 150, Noida",
        P("eldeco-live-by-the-greens", "gallery-1.webp"),
        "Eldeco Live By The Greens entrance, Sector 150, Noida",
        "A green, low-density sector with the ongoing Live By The Greens — wide roads and easy expressway access.",
        "/projects/eldeco-live-by-the-greens.html",
        null,
        FEATS_GREEN
      ),
      loc(
        "Sector 119",
        "Sector 119, Noida",
        P("eldeco-aamantran", "hero.webp"),
        "Eldeco Aamantran, Sector 119, Noida",
        "A well-established residential hub with four completed Eldeco projects and a peaceful living environment.",
        "#projects",
        "completed",
        FEATS_SOCIAL
      ),
      loc(
        "Sector 93A Expressway",
        "Sector 93A, Noida",
        P("eldeco-olympia", "hero.webp"),
        "Eldeco Olympia, Sector 93A Expressway, Noida",
        "An expressway-facing corridor with five completed Eldeco projects, close to Sector 18 and Mahamaya Flyover.",
        "#projects",
        "completed",
        FEATS_GROWTH
      )
    ],
    priceTitle: "Project Price in Noida",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Compare residential options across key locations, project status and configurations to find a ",
      /* @__PURE__ */ jsx("strong", { children: "home in Noida" }),
      " that fits your needs."
    ] }),
    priceTableTitle: "Projects in Noida – Price Overview",
    priceRows: [
      ["Sector 150, Noida", "Ongoing Project", true, "2 & 3 BHK"],
      ["Sector 119, Noida", "Completed Project", false, "1 – 4 BHK"],
      ["Sector 93A, Noida", "Completed Project", false, "Studio – 4 BHK"],
      ["Sector 48, Noida", "Completed Project", false, "Premium Homes"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for ",
      /* @__PURE__ */ jsx("strong", { children: "projects in Noida" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: P("eldeco-live-by-the-greens", "gallery-5.webp"),
      alt: "Eldeco Live By The Greens, Sector 150, Noida",
      title: "Ready-to-Move Projects in Noida",
      body: "Explore 10 completed Eldeco projects in Sector 119, Sector 93A and Sector 48 with resale and immediate possession options.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about Eldeco projects in Noida, pricing, availability and buying process.",
    faqs: faqs({
      subject: "a flat",
      city: "Noida",
      sectors: "Sector 150 (ongoing Live By The Greens), Sector 119 and Sector 93A Expressway (completed projects) and Sector 48 are the locations where Eldeco projects in Noida are available on this page.",
      projects: "11 Eldeco projects in Noida — Live By The Greens (Sector 150, ongoing) and completed Aamantran, Edge, Inspire and Magnolia Park (Sector 119), The Studio, Sylvan View, Olympia, Utopia and The Klasse (Sector 93A), and Ananda (Sector 48).",
      statusQ: "Are ready-to-move Eldeco projects available in Noida?",
      statusA: "Yes — 10 completed Eldeco projects in Sector 119, Sector 93A Expressway and Sector 48 may have ready-to-move or resale options, subject to current availability. Call or WhatsApp 8799756026 to check before planning a visit."
    }),
    formProject: "Projects in Noida",
    enquireSlug: "eldeco-live-by-the-greens",
    ctaTitle: "Explore Projects in Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco projects in Noida.",
    ctaImg: P("eldeco-aamantran", "hero.webp"),
    ctaAlt: "Eldeco Aamantran, Sector 119, Noida"
  }),
  "areas/greater-noida": cfg({
    city: "Greater Noida",
    areaHref: "/areas/greater-noida.html",
    crumb: "Projects in Greater Noida",
    eyebrow: "Discover Your Ideal Home in Greater Noida",
    h1: "Projects in Greater Noida",
    lead: "Explore all 9 Eldeco residential projects in Greater Noida — new launches in Omicron 1A and Sigma 3, ongoing La Vida Bella in Sector 12, plus completed homes in Sector Pi, Omicron 1 and Omega 1.",
    heroImg: P("eldeco-7-peaks-residences", "gallery-1.webp"),
    heroAlt: "Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
    strip: [["building", "New Launch Options"], ["pin", "Prime Locations"], ["key", "Ready-to-Move Options"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home in Greater Noida",
    whyTitle: "Why Choose an Eldeco Project in Greater Noida?",
    whyImg: P("eldeco-quintessence", "gallery-3.webp"),
    whyAlt: "Eldeco Quintessence, Sigma 3, Greater Noida",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Looking for ",
      /* @__PURE__ */ jsx("strong", { children: "projects in Greater Noida" }),
      "? Eldeco has",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "9 residential projects in Greater Noida" }),
      " on our list — two",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "new launches, 7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3" }),
      ", the ongoing",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "La Vida Bella in Sector 12" }),
      ", and completed projects in Sector Pi, Omicron 1 and Omega 1."
    ] }),
    benefits: [BENEFITS.connectivity, BENEFITS.green, BENEFITS.choice, BENEFITS.value],
    popular: [
      ["Projects in Greater Noida", "#projects", "all"],
      ["New Launch Projects in Greater Noida", "#projects", "ongoing"],
      ["Ready-to-Move Flats in Greater Noida", "#projects", "completed"],
      ["Greater Noida Flat Price", "#noida-price", null],
      ["Buy a Flat in Greater Noida", "#enquire", null]
    ],
    featuredTitle: "Featured Projects in Greater Noida",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Discover Eldeco's ",
      /* @__PURE__ */ jsx("strong", { children: "residential projects in Greater Noida" }),
      " across prime locations, with modern amenities, trusted development and a quality living environment."
    ] }),
    locationsTitle: "Best Locations to Buy Projects in Greater Noida",
    locationsBody: "Choose from Greater Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: [
      loc(
        "Omicron 1A",
        "Omicron 1A, Greater Noida",
        P("eldeco-7-peaks-residences", "gallery-4.webp"),
        "Pool deck at Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
        "Home to the new launch 7 Peaks Residences, near the Pari Chowk side of Greater Noida.",
        "/projects/eldeco-7-peaks-residences.html",
        null,
        FEATS_GREEN
      ),
      loc(
        "Sigma 3",
        "Sigma 3, Greater Noida",
        P("eldeco-quintessence", "gallery-3.webp"),
        "Eldeco Quintessence, Sigma 3, Greater Noida",
        "The new launch Eldeco Quintessence brings 3 & 4 BHK apartments to Sigma 3, close to Pari Chowk.",
        "/projects/eldeco-quintessence.html",
        null,
        FEATS_SOCIAL
      ),
      loc(
        "Sector Pi",
        "Sector Pi, Greater Noida",
        P("eldeco-riviera", "hero.webp"),
        "Eldeco Riviera, Sector Pi, Greater Noida",
        "An established sector with four completed Eldeco projects and settled social infrastructure.",
        "#projects",
        "completed",
        FEATS_GROWTH
      )
    ],
    priceTitle: "Project Price in Greater Noida",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Compare residential options across key locations, project status and configurations to find a ",
      /* @__PURE__ */ jsx("strong", { children: "home in Greater Noida" }),
      " that fits your needs."
    ] }),
    priceTableTitle: "Projects in Greater Noida – Price Overview",
    priceRows: [
      ["Omicron 1A, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sigma 3, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sector 12, Greater Noida", "Ongoing Project", true, "3 & 4 BHK"],
      ["Sector Pi, Greater Noida", "Completed Project", false, "2 – 3 BHK"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for ",
      /* @__PURE__ */ jsx("strong", { children: "projects in Greater Noida" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: P("eldeco-la-vida-bella", "gallery-1.webp"),
      alt: "Eldeco La Vida Bella, Sector 12, Greater Noida",
      title: "New Launch & Ready-to-Move Options",
      body: "Explore the new launches 7 Peaks and Quintessence, ongoing La Vida Bella, plus completed options in Sector Pi.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about Eldeco projects in Greater Noida, pricing, availability and buying process.",
    faqs: faqs({
      subject: "a flat",
      city: "Greater Noida",
      sectors: "Omicron 1A and Sigma 3 (new launches), Sector 12 (ongoing) and Sector Pi, Omicron 1 and Omega 1 (completed) are the locations where Eldeco projects in Greater Noida are available on this page.",
      projects: "9 Eldeco projects in Greater Noida — 7 Peaks Residences (Omicron 1A) and Quintessence (Sigma 3) new launches, La Vida Bella (Sector 12, ongoing), and completed Mystic Greens, Golf View Apartments, The Castle, Riviera, Residency Greens and Green Meadows.",
      statusQ: "Which Eldeco projects in Greater Noida are new launches?",
      statusA: "Eldeco 7 Peaks Residences in Omicron 1A and Eldeco Quintessence in Sigma 3 are the new launch projects on this page. Eldeco La Vida Bella in Sector 12 is ongoing."
    }),
    formProject: "Projects in Greater Noida",
    enquireSlug: "eldeco-7-peaks-residences",
    ctaTitle: "Explore Projects in Greater Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco projects in Greater Noida.",
    ctaImg: P("eldeco-7-peaks-residences", "gallery-3.webp"),
    ctaAlt: "Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida"
  }),
  // ---- 4 BHK pages ------------------------------------------------------
  "4-bhk-flats-in-noida": cfg({
    city: "Noida",
    areaHref: "/areas/noida.html",
    crumb: "4 BHK Flats in Noida",
    eyebrow: "Discover Your Ideal Home in Noida",
    h1: "4 BHK Flats in Noida",
    lead: "Explore Eldeco 4 BHK options in Noida — Aamantran in Sector 119 and Sylvan View duplex penthouses in Sector 93A Expressway, both completed and ready-to-move.",
    heroImg: P("eldeco-sylvan-view", "hero.webp"),
    heroAlt: "Eldeco Sylvan View duplex penthouses, Sector 93A Expressway, Noida",
    strip: [["building", "Spacious 4 BHK Homes"], ["pin", "Prime Locations"], ["key", "Ready-to-Move Options"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home in Noida",
    whyTitle: "Why Choose a 4 BHK Flat in Noida?",
    whyImg: P("eldeco-aamantran", "hero.webp"),
    whyAlt: "Eldeco Aamantran, Sector 119, Noida",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Looking to buy a ",
      /* @__PURE__ */ jsx("strong", { children: "4 BHK flat in Noida" }),
      "? Eldeco has",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "2 projects in Noida with a 4 BHK option" }),
      " — Aamantran in Sector 119 and Sylvan View duplex penthouses in Sector 93A Expressway. ",
      /* @__PURE__ */ jsx("strong", { children: "Both are completed" }),
      ", so a 4 BHK here is a ready-to-move or resale home, subject to availability. For a fresh 4 BHK booking, see the new launch options in Greater Noida below."
    ] }),
    benefits: [BENEFITS.family, BENEFITS.connectivity, BENEFITS.social, BENEFITS.value],
    popular: [
      ["4 BHK Flats in Noida", "#projects", "all"],
      ["4 BHK Apartments in Noida", "#projects", "all"],
      ["Buy 4 BHK Flat in Noida", "#enquire", null],
      ["Noida 4 BHK Flat Price", "#noida-price", null],
      ["4 BHK Ready-to-Move Flats in Noida", "#projects", "completed"]
    ],
    featuredTitle: "Featured 4 BHK Projects in Noida",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Discover Eldeco's residential projects offering ",
      /* @__PURE__ */ jsx("strong", { children: "4 BHK flats in Noida" }),
      ", with modern amenities, trusted development and a quality living environment."
    ] }),
    ongoingLabel: "Ongoing Projects",
    locationsTitle: "Best Locations to Buy 4 BHK Flats in Noida",
    locationsBody: "Eldeco 4 BHK options in Noida are in Sector 119 and Sector 93A Expressway — with fresh 4 BHK bookings open in Greater Noida.",
    locations: [
      loc(
        "Sector 119",
        "Sector 119, Noida",
        P("eldeco-aamantran", "hero.webp"),
        "Eldeco Aamantran, Sector 119, Noida",
        "Aamantran offers 2–4 BHK apartments in this well-established, peaceful residential hub.",
        "/projects/eldeco-aamantran.html",
        null,
        FEATS_SOCIAL
      ),
      loc(
        "Sector 93A Expressway",
        "Sector 93A, Noida",
        P("eldeco-sylvan-view", "hero.webp"),
        "Eldeco Sylvan View, Sector 93A Expressway, Noida",
        "Sylvan View offers 3–4 BHK duplex penthouses on the expressway corridor, close to Sector 18.",
        "/projects/eldeco-sylvan-view.html",
        null,
        FEATS_GROWTH
      ),
      loc(
        "Greater Noida 4 BHK",
        "Greater Noida",
        P("eldeco-7-peaks-residences", "hero.webp"),
        "Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
        "Want a fresh booking? New launch and ongoing 4 BHK options are open in Greater Noida.",
        "/4-bhk-flats-in-greater-noida.html",
        null,
        FEATS_GREEN
      )
    ],
    priceTitle: "4 BHK Flat Price in Noida",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Compare residential options across key locations, project status and configurations to find a ",
      /* @__PURE__ */ jsx("strong", { children: "4 BHK home" }),
      " that fits your needs."
    ] }),
    priceTableTitle: "4 BHK Flats in Noida – Price Overview",
    priceRows: [
      ["Sector 119, Noida", "Completed Project", false, "2 – 4 BHK"],
      ["Sector 93A, Noida", "Completed Project", false, "3 – 4 BHK Duplex"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for ",
      /* @__PURE__ */ jsx("strong", { children: "4 BHK flats in Noida" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: P("eldeco-olympia", "hero.webp"),
      alt: "Eldeco Olympia, Sector 93A Expressway, Noida",
      title: "Ready-to-Move 4 BHK Flats in Noida",
      body: "Both Eldeco 4 BHK projects in Noida are completed — check current resale and ready-to-move availability.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about 4 BHK flats in Noida, Eldeco projects, pricing, availability and buying process.",
    faqs: faqs({
      subject: "a 4 BHK flat",
      city: "Noida",
      sectors: "Sector 119 (Aamantran) and Sector 93A Expressway (Sylvan View duplex penthouses) are the locations where Eldeco 4 BHK options in Noida are available on this page.",
      projects: "Eldeco Aamantran (Sector 119, completed, 2–4 BHK) and Eldeco Sylvan View (Sector 93A Expressway, completed, 3–4 BHK duplex penthouses) offer 4 BHK configurations in Noida.",
      statusQ: "Is there an ongoing or new launch 4 BHK project in Noida?",
      statusA: "There is currently no ongoing or new-launch Eldeco project in Noida offering 4 BHK — both Noida options are completed. For a fresh 4 BHK booking, Eldeco's new launches in Greater Noida are the nearest alternatives; call 8799756026 for details."
    }),
    formProject: "4 BHK Flats in Noida",
    enquireSlug: "eldeco-aamantran",
    ctaTitle: "Explore 4 BHK Flats in Noida",
    ctaBody: "Get the latest price, availability and site visit assistance for Eldeco 4 BHK homes in Noida.",
    ctaImg: P("eldeco-sylvan-view", "hero.webp"),
    ctaAlt: "Eldeco Sylvan View, Sector 93A Expressway, Noida"
  }),
  "4-bhk-flats-in-greater-noida": cfg({
    city: "Greater Noida",
    areaHref: "/areas/greater-noida.html",
    crumb: "4 BHK Flats in Greater Noida",
    eyebrow: "Discover Your Ideal Home in Greater Noida",
    h1: "4 BHK Flats in Greater Noida",
    lead: "Explore new launch and ongoing 4 BHK apartments by Eldeco in Greater Noida — 7 Peaks Residences in Omicron 1A, Quintessence in Sigma 3 and La Vida Bella in Sector 12.",
    heroImg: P("eldeco-la-vida-bella", "gallery-3.webp"),
    heroAlt: "Eldeco La Vida Bella, Sector 12, Greater Noida",
    strip: [["building", "New Launch 4 BHK"], ["pin", "Prime Locations"], ["sofa", "Spacious Layouts"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home in Greater Noida",
    whyTitle: "Why Choose a 4 BHK Flat in Greater Noida?",
    whyImg: P("eldeco-quintessence", "gallery-2.webp"),
    whyAlt: "Eldeco Quintessence, Sigma 3, Greater Noida",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Looking to buy a ",
      /* @__PURE__ */ jsx("strong", { children: "4 BHK flat in Greater Noida" }),
      "? All",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "3 Eldeco projects with a 4 BHK option here are live projects" }),
      " — new launches",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3" }),
      ", plus the ongoing",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "La Vida Bella in Sector 12" }),
      ". That means fresh bookings with a choice of floors and layouts."
    ] }),
    benefits: [BENEFITS.family, BENEFITS.connectivity, BENEFITS.green, BENEFITS.value],
    popular: [
      ["4 BHK Flats in Greater Noida", "#projects", "all"],
      ["4 BHK Apartments in Greater Noida", "#projects", "all"],
      ["Buy 4 BHK Flat in Greater Noida", "#enquire", null],
      ["Greater Noida 4 BHK Flat Price", "#noida-price", null],
      ["4 BHK New Launch in Greater Noida", "#projects", "ongoing"]
    ],
    featuredTitle: "Featured 4 BHK Projects in Greater Noida",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Discover Eldeco's residential projects offering ",
      /* @__PURE__ */ jsx("strong", { children: "4 BHK flats in Greater Noida" }),
      ", with modern amenities, trusted development and a quality living environment."
    ] }),
    locationsTitle: "Best Locations to Buy 4 BHK Flats in Greater Noida",
    locationsBody: "Choose from Greater Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: [
      loc(
        "Omicron 1A",
        "Omicron 1A, Greater Noida",
        P("eldeco-7-peaks-residences", "gallery-4.webp"),
        "Pool deck at Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
        "Home to the new launch 7 Peaks Residences with 3 & 4 BHK residences, near Pari Chowk.",
        "/projects/eldeco-7-peaks-residences.html",
        null,
        FEATS_GREEN
      ),
      loc(
        "Sigma 3",
        "Sigma 3, Greater Noida",
        P("eldeco-quintessence", "gallery-3.webp"),
        "Eldeco Quintessence, Sigma 3, Greater Noida",
        "The new launch Eldeco Quintessence brings 3 & 4 BHK apartments to Sigma 3.",
        "/projects/eldeco-quintessence.html",
        null,
        FEATS_SOCIAL
      ),
      loc(
        "Sector 12",
        "Sector 12, Greater Noida",
        P("eldeco-la-vida-bella", "hero.webp"),
        "Eldeco La Vida Bella, Sector 12, Greater Noida",
        "An established sector with the ongoing La Vida Bella 3 & 4 BHK premium residences.",
        "/projects/eldeco-la-vida-bella.html",
        null,
        FEATS_GROWTH
      )
    ],
    priceTitle: "4 BHK Flat Price in Greater Noida",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Compare residential options across key locations, project status and configurations to find a ",
      /* @__PURE__ */ jsx("strong", { children: "4 BHK home" }),
      " that fits your needs."
    ] }),
    priceTableTitle: "4 BHK Flats in Greater Noida – Price Overview",
    priceRows: [
      ["Omicron 1A, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sigma 3, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sector 12, Greater Noida", "Ongoing Project", true, "3 & 4 BHK"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for ",
      /* @__PURE__ */ jsx("strong", { children: "4 BHK flats in Greater Noida" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: P("eldeco-la-vida-bella", "gallery-4.webp"),
      alt: "Eldeco La Vida Bella, Sector 12, Greater Noida",
      title: "New Launch 4 BHK Flats in Greater Noida",
      body: "Explore the new launch 7 Peaks Residences and Quintessence, plus ongoing La Vida Bella in Sector 12.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about 4 BHK flats in Greater Noida, Eldeco projects, pricing, availability and buying process.",
    faqs: faqs({
      subject: "a 4 BHK flat",
      city: "Greater Noida",
      sectors: "Omicron 1A (7 Peaks Residences), Sigma 3 (Quintessence) and Sector 12 (La Vida Bella) are the locations where Eldeco 4 BHK options in Greater Noida are available on this page.",
      projects: "Eldeco 7 Peaks Residences (Omicron 1A, new launch), Eldeco Quintessence (Sigma 3, new launch) and Eldeco La Vida Bella (Sector 12, ongoing) offer 4 BHK configurations in Greater Noida.",
      statusQ: "Are ready-to-move 4 BHK flats available in Greater Noida?",
      statusA: "There is no completed Eldeco project in Greater Noida with a 4 BHK configuration on our list — all three options are new launch or ongoing, so these are fresh bookings. Call or WhatsApp 8799756026 for price and floor plans."
    }),
    formProject: "4 BHK Flats in Greater Noida",
    enquireSlug: "eldeco-7-peaks-residences",
    ctaTitle: "Explore 4 BHK Flats in Greater Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco 4 BHK homes in Greater Noida.",
    ctaImg: P("eldeco-la-vida-bella", "gallery-2.webp"),
    ctaAlt: "Pool deck at Eldeco La Vida Bella, Sector 12, Greater Noida"
  }),
  // ---- Residential pages --------------------------------------------------
  "residential-projects-in-noida": cfg({
    city: "Noida",
    areaHref: "/areas/noida.html",
    crumb: "Residential Projects in Noida",
    eyebrow: "Discover Your Ideal Home in Noida",
    h1: "Residential Projects in Noida",
    lead: "Explore all 11 Eldeco residential projects in Noida — ongoing Live By The Greens in Sector 150 and completed homes in Sector 119, Sector 93A Expressway and Sector 48.",
    heroImg: P("eldeco-live-by-the-greens", "hero.webp"),
    heroAlt: "Eldeco Live By The Greens towers, Sector 150, Noida",
    whyEyebrow: "Your Next Home in Noida",
    whyTitle: "Why Choose a Residential Project in Noida?",
    whyImg: P("eldeco-live-by-the-greens", "gallery-6.webp"),
    whyAlt: "Swimming pool at Eldeco Live By The Greens, Sector 150, Noida",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Looking for ",
      /* @__PURE__ */ jsx("strong", { children: "residential projects in Noida" }),
      "? Eldeco has",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "11 residential projects in Noida" }),
      " on our list — the ongoing",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "Live By The Greens in Sector 150" }),
      " with 2 & 3 BHK apartments, and 10 completed residential projects across ",
      /* @__PURE__ */ jsx("strong", { children: "Sector 119, Sector 93A Expressway and Sector 48" }),
      ", covering studio apartments to duplex penthouses."
    ] }),
    benefits: [BENEFITS.connectivity, BENEFITS.choice, BENEFITS.social, BENEFITS.value],
    popular: [
      ["Residential Projects in Noida", "#projects", "all"],
      ["Ongoing Residential Projects in Noida", "#projects", "ongoing"],
      ["Ready-to-Move Homes in Noida", "#projects", "completed"],
      ["Noida Residential Project Price", "#noida-price", null],
      ["Buy a Home in Noida", "#enquire", null]
    ],
    featuredTitle: "Featured Residential Projects in Noida",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Discover Eldeco's ",
      /* @__PURE__ */ jsx("strong", { children: "residential projects in Noida" }),
      " across prime locations, with modern amenities, trusted development and a quality living environment."
    ] }),
    ongoingLabel: "Ongoing Projects",
    locationsTitle: "Best Locations for Residential Projects in Noida",
    locationsBody: "Choose from Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: [
      loc(
        "Sector 150",
        "Sector 150, Noida",
        P("eldeco-live-by-the-greens", "gallery-2.webp"),
        "Central greens at Eldeco Live By The Greens, Sector 150, Noida",
        "A green, low-density sector with the ongoing Live By The Greens and easy expressway access.",
        "/projects/eldeco-live-by-the-greens.html",
        null,
        FEATS_GREEN
      ),
      loc(
        "Sector 119",
        "Sector 119, Noida",
        P("eldeco-inspire", "hero.webp"),
        "Eldeco Inspire, Sector 119, Noida",
        "A well-established residential hub with four completed Eldeco projects.",
        "#projects",
        "completed",
        FEATS_SOCIAL
      ),
      loc(
        "Sector 93A Expressway",
        "Sector 93A, Noida",
        P("eldeco-utopia", "hero.webp"),
        "Eldeco Utopia, Sector 93A Expressway, Noida",
        "An expressway-facing corridor with five completed Eldeco residential projects.",
        "#projects",
        "completed",
        FEATS_GROWTH
      )
    ],
    priceTitle: "Residential Project Price in Noida",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Compare residential options across key locations, project status and configurations to find a ",
      /* @__PURE__ */ jsx("strong", { children: "home in Noida" }),
      " that fits your needs."
    ] }),
    priceTableTitle: "Residential Projects in Noida – Price Overview",
    priceRows: [
      ["Sector 150, Noida", "Ongoing Project", true, "2 & 3 BHK"],
      ["Sector 119, Noida", "Completed Project", false, "1 – 4 BHK"],
      ["Sector 93A, Noida", "Completed Project", false, "Studio – 4 BHK"],
      ["Sector 48, Noida", "Completed Project", false, "Premium Homes"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for ",
      /* @__PURE__ */ jsx("strong", { children: "residential projects in Noida" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: P("eldeco-olympia", "hero.webp"),
      alt: "Eldeco Olympia, Sector 93A Expressway, Noida",
      title: "Ready-to-Move Homes in Noida",
      body: "Explore 10 completed Eldeco residential projects with resale and immediate possession options.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about residential projects in Noida, Eldeco projects, pricing, availability and buying process.",
    faqs: faqs({
      subject: "a residential project",
      city: "Noida",
      sectors: "Sector 150 (ongoing Live By The Greens), Sector 119 and Sector 93A Expressway (completed projects) and Sector 48 are the locations where Eldeco residential projects in Noida are available on this page.",
      projects: "11 Eldeco residential projects in Noida — Live By The Greens (Sector 150, ongoing) and completed Aamantran, Edge, Inspire and Magnolia Park (Sector 119), The Studio, Sylvan View, Olympia, Utopia and The Klasse (Sector 93A), and Ananda (Sector 48).",
      statusQ: "Are ready-to-move residential projects available in Noida?",
      statusA: "Yes — 10 completed Eldeco residential projects in Sector 119, Sector 93A Expressway and Sector 48 may have ready-to-move or resale options, subject to current availability. Call or WhatsApp 8799756026 to check before planning a visit."
    }),
    formProject: "Residential Projects in Noida",
    enquireSlug: "eldeco-live-by-the-greens",
    ctaTitle: "Explore Residential Projects in Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco residential projects in Noida.",
    ctaImg: P("eldeco-live-by-the-greens", "gallery-1.webp"),
    ctaAlt: "Eldeco Live By The Greens entrance, Sector 150, Noida"
  }),
  "residential-projects-in-greater-noida": cfg({
    city: "Greater Noida",
    areaHref: "/areas/greater-noida.html",
    crumb: "Residential Projects in Greater Noida",
    eyebrow: "Discover Your Ideal Home in Greater Noida",
    h1: "Residential Projects in Greater Noida",
    lead: "Explore all 9 Eldeco residential projects in Greater Noida — new launches in Omicron 1A and Sigma 3, ongoing La Vida Bella in Sector 12, plus completed homes in Sector Pi, Omicron 1 and Omega 1.",
    heroImg: P("eldeco-quintessence", "gallery-3.webp"),
    heroAlt: "Eldeco Quintessence, Sigma 3, Greater Noida",
    strip: [["building", "New Launch Options"], ["pin", "Prime Locations"], ["key", "Ready-to-Move Options"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home in Greater Noida",
    whyTitle: "Why Choose a Residential Project in Greater Noida?",
    whyImg: P("eldeco-la-vida-bella", "gallery-2.webp"),
    whyAlt: "Eldeco La Vida Bella, Sector 12, Greater Noida",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Looking for ",
      /* @__PURE__ */ jsx("strong", { children: "residential projects in Greater Noida" }),
      "? Eldeco has",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "9 residential projects in Greater Noida" }),
      " on our list — two",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "new launches, 7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3" }),
      ", the ongoing",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "La Vida Bella in Sector 12" }),
      ", and completed homes in Sector Pi, Omicron 1 and Omega 1."
    ] }),
    benefits: [BENEFITS.connectivity, BENEFITS.green, BENEFITS.choice, BENEFITS.value],
    popular: [
      ["Residential Projects in Greater Noida", "#projects", "all"],
      ["New Launch Residential Projects", "#projects", "ongoing"],
      ["Ready-to-Move Homes in Greater Noida", "#projects", "completed"],
      ["Greater Noida Residential Price", "#noida-price", null],
      ["Buy a Home in Greater Noida", "#enquire", null]
    ],
    featuredTitle: "Featured Residential Projects in Greater Noida",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Discover Eldeco's ",
      /* @__PURE__ */ jsx("strong", { children: "residential projects in Greater Noida" }),
      " across prime locations, with modern amenities, trusted development and a quality living environment."
    ] }),
    locationsTitle: "Best Locations for Residential Projects in Greater Noida",
    locationsBody: "Choose from Greater Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: [
      loc(
        "Omicron 1A",
        "Omicron 1A, Greater Noida",
        P("eldeco-7-peaks-residences", "hero.webp"),
        "Eldeco 7 Peaks Residences towers, Omicron 1A, Greater Noida",
        "Home to the new launch 7 Peaks Residences, near the Pari Chowk side of Greater Noida.",
        "/projects/eldeco-7-peaks-residences.html",
        null,
        FEATS_GREEN
      ),
      loc(
        "Sigma 3",
        "Sigma 3, Greater Noida",
        P("eldeco-quintessence", "gallery-2.webp"),
        "Eldeco Quintessence, Sigma 3, Greater Noida",
        "The new launch Eldeco Quintessence brings 3 & 4 BHK apartments to Sigma 3.",
        "/projects/eldeco-quintessence.html",
        null,
        FEATS_SOCIAL
      ),
      loc(
        "Sector Pi",
        "Sector Pi, Greater Noida",
        P("eldeco-the-castle", "hero.webp"),
        "Eldeco The Castle, Sector Pi, Greater Noida",
        "An established sector with four completed Eldeco residential projects.",
        "#projects",
        "completed",
        FEATS_GROWTH
      )
    ],
    priceTitle: "Residential Project Price in Greater Noida",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Compare residential options across key locations, project status and configurations to find a ",
      /* @__PURE__ */ jsx("strong", { children: "home in Greater Noida" }),
      " that fits your needs."
    ] }),
    priceTableTitle: "Residential Projects in Greater Noida – Price Overview",
    priceRows: [
      ["Omicron 1A, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sigma 3, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sector 12, Greater Noida", "Ongoing Project", true, "3 & 4 BHK"],
      ["Sector Pi, Greater Noida", "Completed Project", false, "2 – 3 BHK"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for ",
      /* @__PURE__ */ jsx("strong", { children: "residential projects in Greater Noida" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: P("eldeco-7-peaks-residences", "gallery-5.webp"),
      alt: "Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
      title: "New Launch & Ready-to-Move Options",
      body: "Explore the new launches 7 Peaks and Quintessence, ongoing La Vida Bella, plus completed options in Sector Pi.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about residential projects in Greater Noida, Eldeco projects, pricing, availability and buying process.",
    faqs: faqs({
      subject: "a residential project",
      city: "Greater Noida",
      sectors: "Omicron 1A and Sigma 3 (new launches), Sector 12 (ongoing) and Sector Pi, Omicron 1 and Omega 1 (completed) are the locations where Eldeco residential projects in Greater Noida are available on this page.",
      projects: "9 Eldeco residential projects in Greater Noida — 7 Peaks Residences (Omicron 1A) and Quintessence (Sigma 3) new launches, La Vida Bella (Sector 12, ongoing), and completed Mystic Greens, Golf View Apartments, The Castle, Riviera, Residency Greens and Green Meadows.",
      statusQ: "Which residential projects in Greater Noida are new launches?",
      statusA: "Eldeco 7 Peaks Residences in Omicron 1A and Eldeco Quintessence in Sigma 3 are the new launch residential projects on this page. Eldeco La Vida Bella in Sector 12 is ongoing."
    }),
    formProject: "Residential Projects in Greater Noida",
    enquireSlug: "eldeco-7-peaks-residences",
    ctaTitle: "Explore Residential Projects in Greater Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco residential projects in Greater Noida.",
    ctaImg: P("eldeco-la-vida-bella", "hero.webp"),
    ctaAlt: "Eldeco La Vida Bella, Sector 12, Greater Noida"
  }),
  "residential-projects-in-yamuna-expressway": cfg({
    city: "Yamuna Expressway",
    areaHref: "/areas/yamuna-expressway.html",
    crumb: "Residential Projects in Yamuna Expressway",
    eyebrow: "New Launch Homes on Yamuna Expressway",
    h1: "Residential Projects in Yamuna Expressway",
    lead: "Explore Eldeco's 3 new launch residential projects in Sector 22D, Yamuna Expressway — 3 BHK homes near the upcoming Jewar Airport corridor.",
    heroImg: P("eldeco-ballads-of-bliss", "hero.webp"),
    heroAlt: "Eldeco Ballads Of Bliss towers, Sector 22D, Yamuna Expressway",
    strip: [["building", "3 New Launch Projects"], ["pin", "Sector 22D"], ["road", "Expressway Connectivity"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home on Yamuna Expressway",
    whyTitle: "Why Choose a Residential Project on Yamuna Expressway?",
    whyImg: P("eldeco-echoes-of-eden", "gallery-2.webp"),
    whyAlt: "Eldeco Echoes Of Eden, Sector 22D, Yamuna Expressway",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Looking for ",
      /* @__PURE__ */ jsx("strong", { children: "residential projects in Yamuna Expressway" }),
      "? Eldeco has",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "3 new launch residential projects in Sector 22D" }),
      " — Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss — each offering ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK homes" }),
      ". All three are RERA-registered, with the RERA number on each project page."
    ] }),
    benefits: [BENEFITS.airport, BENEFITS.green, BENEFITS.trust, BENEFITS.value],
    popular: [
      ["Residential Projects in Yamuna Expressway", "#projects", "all"],
      ["New Launch Homes in Sector 22D", "#projects", "ongoing"],
      ["3 BHK Flats in Yamuna Expressway", "#projects", "all"],
      ["Yamuna Expressway Home Price", "#noida-price", null],
      ["Buy a Home in Sector 22D", "#enquire", null]
    ],
    featuredTitle: "Featured Residential Projects in Yamuna Expressway",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Discover Eldeco's ",
      /* @__PURE__ */ jsx("strong", { children: "new launch residential projects in Yamuna Expressway" }),
      ", all in Sector 22D, with modern amenities, trusted development and a quality living environment."
    ] }),
    locationsTitle: "Best Locations for Residential Projects in Yamuna Expressway",
    locationsBody: "All three Eldeco residential projects sit in Sector 22D on the Yamuna Expressway — compare them below and pick the home that fits your family.",
    locations: [
      loc(
        "Echoes Of Eden",
        "Sector 22D, Yamuna Expressway",
        P("eldeco-echoes-of-eden", "gallery-3.webp"),
        "Eldeco Echoes Of Eden, Sector 22D, Yamuna Expressway",
        "3 BHK VRV air-conditioned homes in Sector 22D, a new launch on the expressway corridor.",
        "/projects/eldeco-echoes-of-eden.html",
        null,
        FEATS_GREEN
      ),
      loc(
        "Whispers Of Wonder",
        "Sector 22D, Yamuna Expressway",
        P("eldeco-whispers-of-wonder", "gallery-3.webp"),
        "Eldeco Whispers Of Wonder, Sector 22D, Yamuna Expressway",
        "3 BHK VRV air-conditioned homes in Sector 22D, with RERA details on the project page.",
        "/projects/eldeco-whispers-of-wonder.html",
        null,
        FEATS_SOCIAL
      ),
      loc(
        "Ballads Of Bliss",
        "Sector 22D, Yamuna Expressway",
        P("eldeco-ballads-of-bliss", "gallery-2.webp"),
        "Eldeco Ballads Of Bliss, Sector 22D, Yamuna Expressway",
        "3 BHK air-conditioned premium residences in Sector 22D, the third Eldeco new launch here.",
        "/projects/eldeco-ballads-of-bliss.html",
        null,
        FEATS_GROWTH
      )
    ],
    priceTitle: "Residential Project Price in Yamuna Expressway",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Compare the three Sector 22D new launches by project and configuration to find a ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK home" }),
      " that fits your needs."
    ] }),
    priceTableTitle: "Residential Projects in Yamuna Expressway – Price Overview",
    priceRows: [
      ["Echoes Of Eden, Sector 22D", "New Launch", true, "3 BHK"],
      ["Whispers Of Wonder, Sector 22D", "New Launch", true, "3 BHK"],
      ["Ballads Of Bliss, Sector 22D", "New Launch", true, "3 BHK"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for ",
      /* @__PURE__ */ jsx("strong", { children: "residential projects in Yamuna Expressway" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: P("eldeco-whispers-of-wonder", "gallery-6.webp"),
      alt: "Eldeco Whispers Of Wonder, Sector 22D, Yamuna Expressway",
      title: "New Launch Homes in Sector 22D",
      body: "All three Eldeco residential projects here are new launches — enquire for floor plans and a site visit.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about residential projects in Yamuna Expressway, pricing, RERA and buying process.",
    faqs: faqs({
      subject: "a residential project",
      city: "Yamuna Expressway",
      sectors: "Sector 22D is where all three Eldeco residential projects on the Yamuna Expressway are located — Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss, each offering 3 BHK homes.",
      projects: "Eldeco Echoes Of Eden, Eldeco Whispers Of Wonder and Eldeco Ballads Of Bliss — all new launch 3 BHK residential projects in Sector 22D, Yamuna Expressway.",
      statusQ: "Are these residential projects RERA registered?",
      statusA: "Yes — all three Sector 22D residential projects are RERA-registered. The RERA number of each project is given on its detail page and can be verified at up-rera.in before booking."
    }),
    formProject: "Residential Projects in Yamuna Expressway",
    enquireSlug: "eldeco-whispers-of-wonder",
    ctaTitle: "Explore Residential Projects in Yamuna Expressway",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco residential projects in Sector 22D.",
    ctaImg: P("eldeco-echoes-of-eden", "hero.webp"),
    ctaAlt: "Eldeco Echoes Of Eden towers, Sector 22D, Yamuna Expressway"
  }),
  // ---- New Launch / Upcoming / Commercial pages (2026-12-18) -------------
  // New Launch Noida and Commercial are ZERO-match pages in landing.js:
  // their cards are the clearly-labelled alternatives, never presented
  // as matching the page title. Upcoming 2027 = current new launches
  // only; no invented 2027 list or dates.
  "eldeco-new-launch-projects-in-greater-noida": cfg({
    city: "Greater Noida",
    areaHref: "/areas/greater-noida.html",
    crumb: "New Launch Projects in Greater Noida",
    eyebrow: "Latest Eldeco Launches in Greater Noida",
    h1: "Eldeco New Launch Projects in Greater Noida",
    lead: "Explore Eldeco's 2 new launch projects in Greater Noida — 7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3, both offering 3 & 4 BHK homes.",
    heroImg: P("eldeco-7-peaks-residences", "hero.webp"),
    heroAlt: "Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
    strip: [["building", "2 New Launch Projects"], ["pin", "Omicron 1A & Sigma 3"], ["sofa", "3 & 4 BHK Homes"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Fresh Launches, Fresh Bookings",
    whyTitle: "Why Choose a New Launch Project in Greater Noida?",
    whyImg: P("eldeco-quintessence", "gallery-2.webp"),
    whyAlt: "Eldeco Quintessence, Sigma 3, Greater Noida",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Looking for ",
      /* @__PURE__ */ jsx("strong", { children: "Eldeco new launch projects in Greater Noida" }),
      "? Right now there are",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "2 new launches" }),
      " — ",
      /* @__PURE__ */ jsx("strong", { children: "7 Peaks Residences in Omicron 1A" }),
      " with 3 & 4 BHK residences, and ",
      /* @__PURE__ */ jsx("strong", { children: "Eldeco Quintessence in Sigma 3" }),
      " with 3 & 4 BHK apartments. A new launch means a fresh booking with a choice of floors and layouts, and prices are on request."
    ] }),
    benefits: [BENEFITS.choice, BENEFITS.connectivity, BENEFITS.green, BENEFITS.value],
    popular: [
      ["New Launch Projects in Greater Noida", "#projects", "all"],
      ["7 Peaks Residences Omicron 1A", "#projects", "omicron"],
      ["Quintessence Sigma 3", "#projects", "sigma"],
      ["New Launch Flat Price", "#noida-price", null],
      ["Book a New Launch Home", "#enquire", null]
    ],
    featuredTitle: "New Launch Eldeco Projects in Greater Noida",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Both current ",
      /* @__PURE__ */ jsx("strong", { children: "Eldeco new launches in Greater Noida" }),
      " are below, with their real status, location and configuration. Prices are on request."
    ] }),
    tabs: [
      ["all", "All New Launches"],
      ["omicron", "Omicron 1A", "loc:Omicron 1A"],
      ["sigma", "Sigma 3", "loc:Sigma 3"]
    ],
    locationsTitle: "New Launch Locations in Greater Noida",
    locationsBody: "The two new launch locations — plus the ongoing Greater Noida project if you want a home that is already under construction.",
    locations: [
      loc(
        "Omicron 1A",
        "Omicron 1A, Greater Noida",
        P("eldeco-7-peaks-residences", "gallery-4.webp"),
        "Pool deck at Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
        "Home to the new launch 7 Peaks Residences with 3 & 4 BHK residences, near the Pari Chowk side of Greater Noida.",
        "/projects/eldeco-7-peaks-residences.html",
        null,
        FEATS_GREEN
      ),
      loc(
        "Sigma 3",
        "Sigma 3, Greater Noida",
        P("eldeco-quintessence", "gallery-3.webp"),
        "Eldeco Quintessence, Sigma 3, Greater Noida",
        "The new launch Eldeco Quintessence brings 3 & 4 BHK apartments to Sigma 3, close to Pari Chowk.",
        "/projects/eldeco-quintessence.html",
        null,
        FEATS_SOCIAL
      ),
      loc(
        "Sector 12 (Ongoing)",
        "Sector 12, Greater Noida",
        P("eldeco-la-vida-bella", "hero.webp"),
        "Eldeco La Vida Bella, Sector 12, Greater Noida",
        "Not a new launch — the ongoing La Vida Bella 3 & 4 BHK premium residences, listed here as the nearest alternative.",
        "/projects/eldeco-la-vida-bella.html",
        null,
        FEATS_GROWTH
      )
    ],
    priceTitle: "New Launch Project Price in Greater Noida",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Compare the two new launches — and the ongoing alternative — by location, status and configuration. Prices are ",
      /* @__PURE__ */ jsx("strong", { children: "on request" }),
      "."
    ] }),
    priceFeats: [["pin", "Omicron 1A & Sigma 3"], ["building", "2 New Launch Projects"], ["sofa", "3 & 4 BHK Homes"], ["coins", "Price on Request"]],
    priceTableTitle: "New Launch Projects in Greater Noida – Price Overview",
    priceRows: [
      ["Omicron 1A, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sigma 3, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sector 12, Greater Noida (Ongoing Alternative)", "Ongoing Project", true, "3 & 4 BHK"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for ",
      /* @__PURE__ */ jsx("strong", { children: "Eldeco new launch projects in Greater Noida" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: P("eldeco-la-vida-bella", "gallery-1.webp"),
      alt: "Eldeco La Vida Bella, Sector 12, Greater Noida",
      title: "New Launch & Ongoing Options",
      body: "Explore the new launches 7 Peaks and Quintessence, plus the ongoing La Vida Bella in Sector 12.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about Eldeco new launch projects in Greater Noida, pricing, RERA and booking process.",
    faqs: [
      {
        q: "Which Eldeco projects are new launches in Greater Noida?",
        a: "Eldeco 7 Peaks Residences in Omicron 1A and Eldeco Quintessence in Sigma 3 are the two Eldeco new launch projects in Greater Noida on our list, both offering 3 & 4 BHK homes."
      },
      {
        q: "What is the price of Eldeco new launch projects in Greater Noida?",
        a: "Prices for both new launches are on request and vary by configuration and floor. For the latest price, floor plans and payment plan, get in touch with our team on 8799756026."
      },
      {
        q: "Are these new launch projects RERA registered?",
        a: "RERA details are given on each project page where officially published and can be verified at up-rera.in before booking. Please check the project page or ask our team for the current status."
      },
      {
        q: "Is there an ongoing Eldeco project in Greater Noida as well?",
        a: "Yes — Eldeco La Vida Bella in Sector 12 is an ongoing 3 & 4 BHK project, listed on this page as the nearest alternative to the two new launches."
      },
      {
        q: "What are the key things to check before booking a new launch home?",
        a: "Check the project's RERA registration at up-rera.in, carpet area, total cost including stamp duty and registration, possession timeline as per RERA, maintenance charges and connectivity to metro, schools and hospitals."
      }
    ],
    formProject: "Eldeco New Launch Projects in Greater Noida",
    enquireSlug: "eldeco-7-peaks-residences",
    ctaTitle: "Explore New Launch Projects in Greater Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco's Greater Noida new launches.",
    ctaImg: P("eldeco-7-peaks-residences", "gallery-3.webp"),
    ctaAlt: "Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida"
  }),
  "eldeco-new-launch-projects-in-noida": cfg({
    city: "Noida",
    areaHref: "/areas/noida.html",
    crumb: "New Launch Projects in Noida",
    eyebrow: "Honest Status Update for Noida",
    h1: "Eldeco New Launch Projects in Noida",
    lead: "There is no Eldeco new-launch project in Noida right now. Below are the nearest real options — the ongoing project in Noida and current new launches nearby, clearly labelled.",
    heroImg: P("eldeco-live-by-the-greens", "gallery-4.webp"),
    heroAlt: "Eldeco Live By The Greens, Sector 150, Noida — the ongoing Eldeco project in Noida",
    strip: [["building", "No Noida New Launch Yet"], ["pin", "Ongoing in Sector 150"], ["key", "New Launches Nearby"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "The Straight Answer",
    whyTitle: "Is There an Eldeco New Launch in Noida?",
    whyImg: P("eldeco-live-by-the-greens", "gallery-5.webp"),
    whyAlt: "Eldeco Live By The Greens, Sector 150, Noida",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Many buyers ask us for an ",
      /* @__PURE__ */ jsx("strong", { children: "Eldeco new launch in Noida" }),
      ". To be straightforward:",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "Eldeco does not have a new-launch project in Noida right now." }),
      " The most recent Eldeco project in Noida is the ongoing ",
      /* @__PURE__ */ jsx("strong", { children: "Live By The Greens in Sector 150" }),
      ", and Eldeco's current new launches are in ",
      /* @__PURE__ */ jsx("strong", { children: "Greater Noida and on the Yamuna Expressway" }),
      " — all listed below as clearly-labelled alternatives. Enquire and we will inform you as soon as a Noida launch is announced."
    ] }),
    benefits: [BENEFITS.trust, BENEFITS.choice, BENEFITS.connectivity, BENEFITS.value],
    popular: [
      ["Nearest Alternatives", "#projects", "all"],
      ["Ongoing Project in Noida", "#projects", "noida"],
      ["New Launches Nearby", "#projects", "newlaunch"],
      ["Alternative Price", "#noida-price", null],
      ["Notify Me of Noida Launch", "#enquire", null]
    ],
    featuredEyebrow: "Clearly-Labelled Alternatives",
    featuredTitle: "Nearest Alternatives — Ongoing in Noida & New Launches Nearby",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "None of the projects below is a ",
      /* @__PURE__ */ jsx("strong", { children: "new launch in Noida" }),
      " — each card shows its real status and location so you can judge the nearest real option for yourself."
    ] }),
    emptyNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("strong", { children: "No Eldeco new-launch project in Noida at the moment." }),
      " The 6 projects below are alternatives — 1 ongoing project in Noida (Sector 150) and 5 current new launches in Greater Noida and on the Yamuna Expressway. Call or WhatsApp ",
      /* @__PURE__ */ jsx("strong", { children: "8799756026" }),
      " to be notified when Eldeco announces its next Noida launch."
    ] }),
    tabs: [
      ["all", "All Alternatives"],
      ["noida", "Ongoing in Noida", "area:Noida"],
      ["newlaunch", "New Launches Nearby", "newlaunch"]
    ],
    locationsTitle: "Where the Nearest Options Are",
    locationsBody: "The ongoing option inside Noida, and the two areas where Eldeco's current new launches actually are.",
    locations: [
      loc(
        "Sector 150, Noida (Ongoing)",
        "Sector 150, Noida",
        P("eldeco-live-by-the-greens", "gallery-1.webp"),
        "Eldeco Live By The Greens entrance, Sector 150, Noida",
        "Live By The Greens is ongoing, not a new launch — 2 & 3 BHK apartments in a green, low-density sector.",
        "/projects/eldeco-live-by-the-greens.html",
        null,
        FEATS_GREEN
      ),
      loc(
        "Greater Noida (New Launches)",
        "Greater Noida",
        P("eldeco-7-peaks-residences", "hero.webp"),
        "Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
        "7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3 are Eldeco's current Greater Noida new launches.",
        "/eldeco-new-launch-projects-in-greater-noida.html",
        null,
        FEATS_SOCIAL
      ),
      loc(
        "Yamuna Expressway (New Launches)",
        "Sector 22D, Yamuna Expressway",
        P("eldeco-echoes-of-eden", "hero.webp"),
        "Eldeco Echoes Of Eden, Sector 22D, Yamuna Expressway",
        "Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss are the three Sector 22D new launches.",
        "/eldeco-new-launch-projects-in-yamuna-expressway.html",
        null,
        FEATS_GROWTH
      )
    ],
    priceTitle: "Price of the Nearest Alternatives",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "There is no Noida new-launch price to quote — the table below covers the ",
      /* @__PURE__ */ jsx("strong", { children: "labelled alternatives" }),
      " only, all priced on request."
    ] }),
    priceFeats: [["pin", "Sector 150 + Nearby Areas"], ["building", "1 Ongoing + 5 New Launches"], ["sofa", "2 – 4 BHK Homes"], ["coins", "Price on Request"]],
    priceTableTitle: "Nearest Alternatives – Price Overview",
    priceRows: [
      ["Sector 150, Noida (Ongoing Alternative)", "Ongoing Project", true, "2 & 3 BHK"],
      ["Omicron 1A, Greater Noida (New Launch Alternative)", "New Launch", true, "3 & 4 BHK"],
      ["Sigma 3, Greater Noida (New Launch Alternative)", "New Launch", true, "3 & 4 BHK"],
      ["Sector 22D, Yamuna Expressway (New Launch Alternative)", "New Launch", true, "3 BHK"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for these ",
      /* @__PURE__ */ jsx("strong", { children: "alternatives to a Noida new launch" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: P("eldeco-live-by-the-greens", "gallery-6.webp"),
      alt: "Swimming pool at Eldeco Live By The Greens, Sector 150, Noida",
      title: "Ongoing in Noida, New Launches Nearby",
      body: "Check availability in the ongoing Sector 150 project, or the five current new launches in Greater Noida and Sector 22D.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about Eldeco new launches in Noida and the nearest real alternatives.",
    faqs: [
      {
        q: "Is there an Eldeco new launch project in Noida right now?",
        a: "No — Eldeco does not have a new-launch project in Noida at the moment. The most recent Eldeco project in Noida is the ongoing Live By The Greens in Sector 150."
      },
      {
        q: "Where are Eldeco's current new launch projects?",
        a: "Eldeco's current new launches are 7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3, Greater Noida, and Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss in Sector 22D on the Yamuna Expressway."
      },
      {
        q: "What is the price of these alternative projects?",
        a: "Prices for the ongoing Sector 150 project and all five nearby new launches are on request. For the latest price, floor plans and availability, get in touch with our team on 8799756026."
      },
      {
        q: "How will I know when Eldeco launches a new project in Noida?",
        a: "Share your requirement through the enquiry form on this page or on WhatsApp at 8799756026, and we will inform you as soon as a new Eldeco launch is announced in Noida."
      },
      {
        q: "What are the key things to check before booking a home?",
        a: "Check the project's RERA registration at up-rera.in, carpet area, total cost including stamp duty and registration, possession or occupancy status, maintenance charges and connectivity to metro, schools and hospitals."
      }
    ],
    formProject: "Eldeco New Launch Projects in Noida",
    enquireSlug: "eldeco-live-by-the-greens",
    ctaTitle: "Get Notified of the Next Noida Launch",
    ctaBody: "Share your requirement and we will inform you when Eldeco announces a new launch in Noida — or help you with the nearest alternatives today.",
    ctaImg: P("eldeco-live-by-the-greens", "hero.webp"),
    ctaAlt: "Eldeco Live By The Greens towers, Sector 150, Noida"
  }),
  "eldeco-new-launch-projects-in-yamuna-expressway": cfg({
    city: "Yamuna Expressway",
    areaHref: "/areas/yamuna-expressway.html",
    crumb: "New Launch Projects in Yamuna Expressway",
    eyebrow: "New Launch Homes in Sector 22D",
    h1: "Eldeco New Launch Projects in Yamuna Expressway",
    lead: "Explore Eldeco's 3 new launch projects in Sector 22D, Yamuna Expressway — Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss, all offering 3 BHK homes.",
    heroImg: P("eldeco-ballads-of-bliss", "gallery-2.webp"),
    heroAlt: "Pool deck at Eldeco Ballads Of Bliss, Sector 22D, Yamuna Expressway",
    strip: [["building", "3 New Launch Projects"], ["pin", "Sector 22D"], ["road", "Expressway Connectivity"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Fresh Launches on the Expressway",
    whyTitle: "Why Choose a New Launch on Yamuna Expressway?",
    whyImg: P("eldeco-echoes-of-eden", "gallery-2.webp"),
    whyAlt: "Eldeco Echoes Of Eden, Sector 22D, Yamuna Expressway",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Looking for ",
      /* @__PURE__ */ jsx("strong", { children: "Eldeco new launch projects on the Yamuna Expressway" }),
      "? Eldeco has",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "3 new launches, all in Sector 22D" }),
      " — Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss — each offering ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK homes" }),
      " on the expressway corridor towards Jewar Airport. All three are RERA-registered, with the RERA number on each project page."
    ] }),
    benefits: [BENEFITS.airport, BENEFITS.green, BENEFITS.trust, BENEFITS.value],
    popular: [
      ["New Launch Projects in Yamuna Expressway", "#projects", "all"],
      ["3 BHK New Launch in Sector 22D", "#projects", "all"],
      ["Yamuna Expressway New Launch Price", "#noida-price", null],
      ["Book a Sector 22D Home", "#enquire", null]
    ],
    featuredTitle: "New Launch Eldeco Projects on Yamuna Expressway",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "All three ",
      /* @__PURE__ */ jsx("strong", { children: "Eldeco new launches on the Yamuna Expressway" }),
      " are below — compare them and pick the 3 BHK home that fits your family. Prices are on request."
    ] }),
    tabs: [
      ["all", "All New Launches"],
      ["newlaunch", "New Launch Projects", "newlaunch"]
    ],
    locationsTitle: "The Three Sector 22D New Launches",
    locationsBody: "All three projects sit in Sector 22D on the Yamuna Expressway — here is each one at a glance.",
    locations: [
      loc(
        "Echoes Of Eden",
        "Sector 22D, Yamuna Expressway",
        P("eldeco-echoes-of-eden", "hero.webp"),
        "Eldeco Echoes Of Eden towers, Sector 22D, Yamuna Expressway",
        "3 BHK VRV air-conditioned homes in Sector 22D, a new launch on the Yamuna Expressway corridor.",
        "/projects/eldeco-echoes-of-eden.html",
        null,
        FEATS_GREEN
      ),
      loc(
        "Whispers Of Wonder",
        "Sector 22D, Yamuna Expressway",
        P("eldeco-whispers-of-wonder", "gallery-2.webp"),
        "Eldeco Whispers Of Wonder, Sector 22D, Yamuna Expressway",
        "3 BHK VRV air-conditioned homes in Sector 22D, with RERA details on the project page.",
        "/projects/eldeco-whispers-of-wonder.html",
        null,
        FEATS_SOCIAL
      ),
      loc(
        "Ballads Of Bliss",
        "Sector 22D, Yamuna Expressway",
        P("eldeco-ballads-of-bliss", "hero.webp"),
        "Eldeco Ballads Of Bliss towers, Sector 22D, Yamuna Expressway",
        "3 BHK air-conditioned premium residences in Sector 22D, the third Eldeco new launch here.",
        "/projects/eldeco-ballads-of-bliss.html",
        null,
        FEATS_GROWTH
      )
    ],
    priceTitle: "New Launch Project Price in Yamuna Expressway",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Compare the three Sector 22D new launches by project and configuration. Prices are ",
      /* @__PURE__ */ jsx("strong", { children: "on request" }),
      "."
    ] }),
    priceFeats: [["pin", "Sector 22D Location"], ["building", "3 New Launch Projects"], ["sofa", "3 BHK Homes"], ["coins", "Price on Request"]],
    priceTableTitle: "New Launch Projects in Yamuna Expressway – Price Overview",
    priceRows: [
      ["Echoes Of Eden, Sector 22D", "New Launch", true, "3 BHK"],
      ["Whispers Of Wonder, Sector 22D", "New Launch", true, "3 BHK"],
      ["Ballads Of Bliss, Sector 22D", "New Launch", true, "3 BHK"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for ",
      /* @__PURE__ */ jsx("strong", { children: "Eldeco new launch projects in Yamuna Expressway" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: P("eldeco-ballads-of-bliss", "gallery-1.webp"),
      alt: "Eldeco Ballads Of Bliss, Sector 22D, Yamuna Expressway",
      title: "New Launch Homes in Sector 22D",
      body: "All three Eldeco projects here are new launches — enquire for floor plans, payment plan and a site visit.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about Eldeco new launch projects in Yamuna Expressway, pricing, RERA and booking process.",
    faqs: [
      {
        q: "Which Eldeco projects are new launches on the Yamuna Expressway?",
        a: "Eldeco Echoes Of Eden, Eldeco Whispers Of Wonder and Eldeco Ballads Of Bliss — all new launch 3 BHK projects in Sector 22D, Yamuna Expressway."
      },
      {
        q: "What is the price of Eldeco new launch projects in Yamuna Expressway?",
        a: "Prices for all three Sector 22D new launches are on request. For the latest price, floor plans and payment plan, get in touch with our team on 8799756026."
      },
      {
        q: "Are these Yamuna Expressway new launches RERA registered?",
        a: "Yes — all three Sector 22D projects are RERA-registered. The RERA number of each project is given on its detail page and can be verified at up-rera.in before booking."
      },
      {
        q: "What configurations do these new launch projects offer?",
        a: "Each of the three Sector 22D projects offers 3 BHK homes — Echoes Of Eden and Whispers Of Wonder with VRV air conditioning, and Ballads Of Bliss as air-conditioned premium residences."
      },
      {
        q: "What are the key things to check before booking a new launch home?",
        a: "Check the project's RERA registration at up-rera.in, carpet area, total cost including stamp duty and registration, possession timeline as per RERA, maintenance charges and connectivity to the expressway, schools and hospitals."
      }
    ],
    formProject: "Eldeco New Launch Projects in Yamuna Expressway",
    enquireSlug: "eldeco-echoes-of-eden",
    ctaTitle: "Explore New Launch Projects in Yamuna Expressway",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco's Sector 22D new launches.",
    ctaImg: P("eldeco-ballads-of-bliss", "gallery-4.webp"),
    ctaAlt: "Sports courts and greens at Eldeco Ballads Of Bliss, Sector 22D"
  }),
  "upcoming-eldeco-projects-2027": cfg({
    city: "Greater Noida & Yamuna Expressway",
    areaHref: "/projects.html",
    crumb: "Upcoming Eldeco Projects 2027",
    eyebrow: "Plan Your 2027 Home Purchase",
    h1: "Upcoming Eldeco Projects to Watch in 2027",
    lead: "Eldeco's 5 current new-launch projects in Greater Noida and on the Yamuna Expressway — the real upcoming options you can enquire about for a 2027 purchase.",
    heroImg: P("eldeco-echoes-of-eden", "hero.webp"),
    heroAlt: "Eldeco Echoes Of Eden, Sector 22D, Yamuna Expressway — a current new launch to watch in 2027",
    strip: [["building", "5 Current New Launches"], ["pin", "Greater Noida & Sector 22D"], ["sofa", "3 & 4 BHK Homes"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "What Is Actually Upcoming",
    whyTitle: "Which Eldeco Projects Should You Watch in 2027?",
    whyImg: P("eldeco-7-peaks-residences", "gallery-6.webp"),
    whyAlt: "Living room at Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Planning a home purchase in ",
      /* @__PURE__ */ jsx("strong", { children: "2027" }),
      "? To be straightforward:",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "Eldeco has not officially announced a separate list of 2027 launches" }),
      ", and we do not publish rumoured launch dates. The ",
      /* @__PURE__ */ jsx("strong", { children: "5 current new launches" }),
      " below — 7 Peaks Residences and Quintessence in Greater Noida, and Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss in Sector 22D — are the real upcoming options you can enquire about today. If Eldeco announces a new project for 2027, it will be added here."
    ] }),
    benefits: [BENEFITS.trust, BENEFITS.choice, BENEFITS.connectivity, BENEFITS.value],
    popular: [
      ["Upcoming Eldeco Projects 2027", "#projects", "all"],
      ["New Launches in Greater Noida", "#projects", "gn"],
      ["New Launches in Yamuna Expressway", "#projects", "ye"],
      ["Upcoming Project Price", "#noida-price", null],
      ["Notify Me of New Launches", "#enquire", null]
    ],
    featuredTitle: "Eldeco New Launch Projects to Watch in 2027",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "All ",
      /* @__PURE__ */ jsx("strong", { children: "5 current Eldeco new launches" }),
      " are below with their real status and location — no rumoured projects, no invented launch dates. Prices are on request."
    ] }),
    tabs: [
      ["all", "All New Launches"],
      ["gn", "Greater Noida", "area:Greater Noida"],
      ["ye", "Yamuna Expressway", "area:Yamuna Expressway"]
    ],
    locationsTitle: "Where the Upcoming Projects Are",
    locationsBody: "Two new launch locations in Greater Noida and one on the Yamuna Expressway — here is each at a glance.",
    locations: [
      loc(
        "Omicron 1A, Greater Noida",
        "Omicron 1A, Greater Noida",
        P("eldeco-7-peaks-residences", "gallery-4.webp"),
        "Pool deck at Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
        "7 Peaks Residences offers 3 & 4 BHK residences near the Pari Chowk side of Greater Noida.",
        "/projects/eldeco-7-peaks-residences.html",
        null,
        FEATS_GREEN
      ),
      loc(
        "Sigma 3, Greater Noida",
        "Sigma 3, Greater Noida",
        P("eldeco-quintessence", "gallery-3.webp"),
        "Eldeco Quintessence, Sigma 3, Greater Noida",
        "Eldeco Quintessence brings 3 & 4 BHK apartments to Sigma 3, close to Pari Chowk.",
        "/projects/eldeco-quintessence.html",
        null,
        FEATS_SOCIAL
      ),
      loc(
        "Sector 22D, Yamuna Expressway",
        "Sector 22D, Yamuna Expressway",
        P("eldeco-whispers-of-wonder", "hero.webp"),
        "Eldeco Whispers Of Wonder, Sector 22D, Yamuna Expressway",
        "Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss — three 3 BHK new launches in Sector 22D.",
        "#projects",
        "ye",
        FEATS_GROWTH
      )
    ],
    priceTitle: "Upcoming Eldeco Project Price",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Compare the current new launches by location and configuration. Prices are ",
      /* @__PURE__ */ jsx("strong", { children: "on request" }),
      " — there is no separate 2027 price list."
    ] }),
    priceFeats: [["pin", "3 Launch Locations"], ["building", "5 Current New Launches"], ["sofa", "3 & 4 BHK Homes"], ["coins", "Price on Request"]],
    priceTableTitle: "Upcoming Eldeco Projects – Price Overview",
    priceRows: [
      ["Omicron 1A, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sigma 3, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sector 22D, Yamuna Expressway (3 Projects)", "New Launch", true, "3 BHK"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for these ",
      /* @__PURE__ */ jsx("strong", { children: "upcoming Eldeco projects" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: P("eldeco-quintessence", "gallery-3.webp"),
      alt: "Eldeco Quintessence, Sigma 3, Greater Noida",
      title: "Current New Launches, Ready to Enquire",
      body: "All five projects are current new launches — enquire for floor plans, payment plan and a site visit, or to be notified of the next launch.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about upcoming Eldeco projects in 2027, pricing, RERA and booking process.",
    faqs: [
      {
        q: "Which Eldeco projects are upcoming in 2027?",
        a: "Eldeco has not officially announced a separate list of 2027 launches. The current new launches to watch are 7 Peaks Residences (Omicron 1A) and Quintessence (Sigma 3) in Greater Noida, and Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss in Sector 22D on the Yamuna Expressway."
      },
      {
        q: "What is the price of upcoming Eldeco projects?",
        a: "Prices for all five current new launches are on request. For the latest price, floor plans and payment plan, get in touch with our team on 8799756026."
      },
      {
        q: "Are there any rumoured Eldeco launch dates for 2027?",
        a: "We do not publish rumoured launch dates. Only officially listed Eldeco projects appear on this page; if Eldeco announces a new project for 2027, it will be added here."
      },
      {
        q: "Are these upcoming projects RERA registered?",
        a: "RERA details are given on each project page where officially published — the three Sector 22D projects are RERA-registered — and can be verified at up-rera.in before booking."
      },
      {
        q: "How will I know when Eldeco announces a new project?",
        a: "Share your requirement through the enquiry form on this page or on WhatsApp at 8799756026, and we will inform you as soon as Eldeco announces its next launch."
      }
    ],
    formProject: "Upcoming Eldeco Projects 2027",
    enquireSlug: "eldeco-7-peaks-residences",
    ctaTitle: "Plan Your 2027 Eldeco Home",
    ctaBody: "Get the latest price, floor plans and availability for Eldeco's current new launches — or be notified of the next announcement.",
    ctaImg: P("eldeco-ballads-of-bliss", "gallery-4.webp"),
    ctaAlt: "Sports courts and greens at Eldeco Ballads Of Bliss, Sector 22D"
  }),
  "commercial-projects": cfg({
    city: "Noida, Greater Noida & Yamuna Expressway",
    areaHref: "/projects.html",
    crumb: "Commercial Projects",
    eyebrow: "Honest Status Update",
    h1: "Eldeco Commercial Projects",
    lead: "We currently have no Eldeco commercial project listed in Noida, Greater Noida or on the Yamuna Expressway. Share your commercial requirement, or explore the residential alternatives below.",
    heroImg: P("eldeco-la-vida-bella", "hero.webp"),
    heroAlt: "Eldeco La Vida Bella, Sector 12, Greater Noida — a residential alternative",
    strip: [["building", "No Commercial Listing Yet"], ["pin", "Share Your Requirement"], ["key", "Residential Alternatives"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "The Straight Answer",
    whyTitle: "Are Eldeco Commercial Projects Available?",
    whyImg: P("eldeco-live-by-the-greens", "gallery-3.webp"),
    whyAlt: "Clubhouse lounge at Eldeco Live By The Greens, Sector 150, Noida — a residential alternative",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Buyers regularly ask us about ",
      /* @__PURE__ */ jsx("strong", { children: "Eldeco commercial projects" }),
      " — shops, offices and showroom space in Noida, Greater Noida and on the Yamuna Expressway. To be straightforward:",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "we do not have any Eldeco commercial project on our list at the moment." }),
      " All 23 Eldeco projects on this website are residential. Share your commercial requirement — location, size and budget — and we will check what is available and get back to you."
    ] }),
    benefits: [BENEFITS.trust, BENEFITS.choice, BENEFITS.connectivity, BENEFITS.value],
    popular: [
      ["Residential Alternatives", "#projects", "all"],
      ["New Launch Alternatives", "#projects", "newlaunch"],
      ["Ongoing Alternatives", "#projects", "ongoing-alt"],
      ["Alternative Price", "#noida-price", null],
      ["Share Commercial Requirement", "#enquire", null]
    ],
    featuredEyebrow: "Clearly-Labelled Alternatives",
    featuredTitle: "Residential Alternatives — Ongoing & New Launch Projects",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "None of the projects below is commercial — they are Eldeco's ",
      /* @__PURE__ */ jsx("strong", { children: "residential" }),
      " ongoing and new launch projects, listed only in case they are useful while we check your commercial requirement."
    ] }),
    emptyNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("strong", { children: "No Eldeco commercial project is currently listed" }),
      " in Noida, Greater Noida or on the Yamuna Expressway. The 7 projects below are residential alternatives. For a shop, office or showroom requirement, call or WhatsApp ",
      /* @__PURE__ */ jsx("strong", { children: "8799756026" }),
      " and we will check current availability."
    ] }),
    tabs: [
      ["all", "All Residential Alternatives"],
      ["newlaunch", "New Launch", "newlaunch"],
      ["ongoing-alt", "Ongoing", "live-ongoing"]
    ],
    locationsTitle: "Residential Alternatives by Location",
    locationsBody: "Where Eldeco's current residential alternatives are — while we check commercial availability for your requirement.",
    locations: [
      loc(
        "Omicron 1A, Greater Noida",
        "Omicron 1A, Greater Noida",
        P("eldeco-7-peaks-residences", "gallery-4.webp"),
        "Pool deck at Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
        "Residential alternative: the new launch 7 Peaks Residences with 3 & 4 BHK homes.",
        "/projects/eldeco-7-peaks-residences.html",
        null,
        FEATS_GREEN
      ),
      loc(
        "Sector 150, Noida",
        "Sector 150, Noida",
        P("eldeco-live-by-the-greens", "gallery-2.webp"),
        "Central greens at Eldeco Live By The Greens, Sector 150, Noida",
        "Residential alternative: the ongoing Live By The Greens with 2 & 3 BHK apartments.",
        "/projects/eldeco-live-by-the-greens.html",
        null,
        FEATS_SOCIAL
      ),
      loc(
        "Sector 22D, Yamuna Expressway",
        "Sector 22D, Yamuna Expressway",
        P("eldeco-echoes-of-eden", "hero.webp"),
        "Eldeco Echoes Of Eden, Sector 22D, Yamuna Expressway",
        "Residential alternatives: three 3 BHK new launches in Sector 22D on the expressway corridor.",
        "#projects",
        "newlaunch",
        FEATS_GROWTH
      )
    ],
    priceTitle: "Residential Alternative Price Overview",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "There is no commercial price list to quote — the table below covers the ",
      /* @__PURE__ */ jsx("strong", { children: "residential alternatives" }),
      " only, all priced on request."
    ] }),
    priceFeats: [["pin", "Multiple Prime Locations"], ["building", "Residential Alternatives Only"], ["sofa", "2 – 4 BHK Homes"], ["coins", "Price on Request"]],
    priceTableTitle: "Residential Alternatives – Price Overview",
    priceRows: [
      ["Omicron 1A, Greater Noida (Residential Alternative)", "New Launch", true, "3 & 4 BHK"],
      ["Sigma 3, Greater Noida (Residential Alternative)", "New Launch", true, "3 & 4 BHK"],
      ["Sector 150, Noida (Residential Alternative)", "Ongoing Project", true, "2 & 3 BHK"],
      ["Sector 22D, Yamuna Expressway (Residential Alternative)", "New Launch", true, "3 BHK"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. For a ",
      /* @__PURE__ */ jsx("strong", { children: "commercial requirement" }),
      ", or the latest residential alternative details, connect with our team."
    ] }),
    ready: {
      img: P("eldeco-7-peaks-residences", "gallery-2.webp"),
      alt: "Lagoon-style pool and greens at Eldeco 7 Peaks Residences, Greater Noida",
      title: "Share Your Commercial Requirement",
      body: "Tell us the location, size and budget for your shop, office or showroom need — we will check availability and get back to you.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about Eldeco commercial projects and the residential alternatives on this page.",
    faqs: [
      {
        q: "Does Eldeco have commercial projects in Noida or Greater Noida?",
        a: "We currently have no Eldeco commercial project listed in Noida, Greater Noida or on the Yamuna Expressway. All 23 Eldeco projects on this website are residential."
      },
      {
        q: "How can I enquire about a shop, office or showroom?",
        a: "Share your commercial requirement — location, size and budget — through the enquiry form on this page or on call/WhatsApp at 8799756026, and we will check what is available and get back to you."
      },
      {
        q: "What are the residential alternatives on this page?",
        a: "Eldeco's ongoing and new launch residential projects: 7 Peaks Residences and Quintessence in Greater Noida, Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss in Sector 22D, plus ongoing Live By The Greens in Noida and La Vida Bella in Greater Noida."
      },
      {
        q: "What is the price of these residential alternatives?",
        a: "Prices for all residential alternatives on this page are on request. For the latest price, floor plans and availability, get in touch with our team on 8799756026."
      },
      {
        q: "What are the key things to check before buying any property?",
        a: "Check the project's RERA registration at up-rera.in, carpet area, total cost including stamp duty and registration, possession or occupancy status, maintenance charges and connectivity to metro, schools and hospitals."
      }
    ],
    formProject: "Eldeco Commercial Projects",
    enquireSlug: "eldeco-7-peaks-residences",
    ctaTitle: "Tell Us Your Commercial Requirement",
    ctaBody: "Share the location, size and budget for your shop, office or showroom need — we will check availability and get back to you.",
    ctaImg: P("eldeco-quintessence", "gallery-3.webp"),
    ctaAlt: "Eldeco Quintessence, Sigma 3, Greater Noida — a residential alternative"
  })
};
const noidaStyles = `
.noida2{--n-green:#076b45;--n-green2:#0a7d4f;--n-dark:#0b3d2a;--n-ink:#123b2c;--n-muted:#4c5f57;--n-bg:#eef5ec;--n-line:#dce7dc;--n-gold:#d9a93f;color:var(--n-ink);background:#fff}
.noida2 *{box-sizing:border-box}
.noida2 .n-wrap{max-width:1240px;width:calc(100% - 48px);margin:0 auto}
.noida2 .n-section{padding:64px 0}
.noida2 h1,.noida2 h2,.noida2 h3{color:var(--n-ink);line-height:1.16;margin:0 0 14px;overflow-wrap:break-word}
.noida2 img{max-width:100%}
.noida2 h1{font-size:clamp(36px,3.7vw,53px);font-weight:800;letter-spacing:-1.2px;text-wrap:balance}
.noida2 h2{font-size:clamp(28px,3.1vw,40px);font-weight:800;letter-spacing:-.6px}
.noida2 h3{font-size:19px;font-weight:750}
.noida2 p{font-size:16px;line-height:1.68;margin:0 0 14px;color:var(--n-muted)}
.noida2 .n-eyebrow{font-size:13px;font-weight:800;letter-spacing:1.6px;color:var(--n-green);margin:0 0 12px;text-transform:uppercase}
.noida2 .n-eyebrow.n-rule::after{content:"";display:block;width:54px;height:3px;background:var(--n-gold);margin-top:10px;border-radius:2px}
.noida2 .n-center{text-align:center;max-width:860px;margin:0 auto 34px}
.noida2 .n-center .n-eyebrow{display:flex;align-items:center;justify-content:center;gap:16px}
.noida2 .n-center .n-eyebrow::before,.noida2 .n-center .n-eyebrow::after{content:"";width:52px;height:2px;background:var(--n-gold)}
.noida2 .n-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;border:1.5px solid var(--n-green);background:var(--n-green);color:#fff;padding:13px 26px;min-height:50px;border-radius:9px;font-size:15px;font-weight:700;cursor:pointer;transition:background .15s}
.noida2 .n-btn:hover{background:var(--n-green2)}
.noida2 .n-btn-outline{background:#fff;color:var(--n-green)}
.noida2 .n-btn-outline:hover{background:var(--n-bg)}
.noida2 .n-btn-white{background:#fff;border-color:#fff;color:var(--n-green)}
.noida2 .n-btn-white:hover{background:var(--n-bg)}
.noida2 .n-btn-ghost{background:transparent;border-color:#fff;color:#fff}
.noida2 .n-btn-ghost:hover{background:rgba(255,255,255,.14)}
.noida2 .n-actions{display:flex;gap:14px;flex-wrap:wrap;margin:26px 0 22px}
.noida2 a:focus-visible,.noida2 button:focus-visible,.noida2 summary:focus-visible{outline:3px solid var(--n-gold);outline-offset:3px}
.noida2 #projects,.noida2 #enquire,.noida2 #noida-price{scroll-margin-top:96px}
/* Hero */
.noida2 .n-hero{position:relative;overflow:hidden;background:linear-gradient(100deg,#f4f8ef 0%,#e9f2e4 55%,#dfeccf 100%)}
.noida2 .n-hero-grid{display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);min-height:520px}
.noida2 .n-hero-copy{padding:26px 10px 44px max(24px,calc((100vw - 1240px)/2));align-self:center;position:relative;z-index:2}
.noida2 .n-crumb{font-size:13.5px;color:var(--n-muted);margin-bottom:38px}
.noida2 .n-crumb a{color:var(--n-muted);text-decoration:none}
.noida2 .n-crumb strong{color:var(--n-green)}
.noida2 .n-hero-copy p.n-lead{font-size:17px;max-width:520px}
.noida2 .n-call{display:inline-flex;align-items:center;gap:12px;text-decoration:none;color:var(--n-ink);font-size:18px;font-weight:750}
.noida2 .n-call .n-call-ico{width:42px;height:42px;border-radius:50%;background:#dcead2;color:var(--n-green);display:inline-flex;align-items:center;justify-content:center;flex:none}
.noida2 .n-hero-photo{position:relative;overflow:hidden;border-radius:50% 0 0 50%/62% 0 0 62%;margin-left:26px}
.noida2 .n-hero-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
/* Feature strip */
.noida2 .n-strip{background:var(--n-dark);color:#fff}
.noida2 .n-strip .n-wrap{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.noida2 .n-strip-item{display:flex;align-items:center;justify-content:center;gap:14px;padding:22px 12px;font-weight:700;font-size:16px;line-height:1.3}
.noida2 .n-strip-item + .n-strip-item{border-left:1px solid rgba(255,255,255,.22)}
.noida2 .n-strip-item svg{color:#cfe3c8;flex:none}
/* Why choose */
.noida2 .n-split{display:grid;grid-template-columns:minmax(0,44fr) minmax(0,56fr);gap:56px;align-items:center}
.noida2 .n-split>*{min-width:0}
.noida2 .n-why-photo{position:relative;margin:18px 0 0 18px}
.noida2 .n-why-photo::before{content:"";position:absolute;inset:-18px auto auto -18px;width:180px;height:180px;border-top:22px solid var(--n-green);border-left:22px solid var(--n-green);border-top-left-radius:34px}
.noida2 .n-why-photo img{width:100%;height:430px;object-fit:cover;border-radius:22px;display:block;position:relative}
.noida2 .n-benefits{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:26px 30px;margin-top:30px}
.noida2 .n-benefit{display:flex;gap:14px;min-width:0}
.noida2 .n-benefit .n-ico{width:52px;height:52px;flex:none;border-radius:12px;background:#e3efe0;color:var(--n-green);display:flex;align-items:center;justify-content:center}
.noida2 .n-benefit h3{font-size:16.5px;margin-bottom:4px}
.noida2 .n-benefit p{font-size:14px;margin:0;line-height:1.55}
/* Popular searches */
.noida2 .n-popular{margin-top:52px;background:var(--n-bg);border-radius:16px;padding:14px;display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.noida2 .n-popular .n-pop-label{background:var(--n-green);color:#fff;font-weight:750;font-size:14px;padding:11px 18px;border-radius:10px;flex:none}
.noida2 .n-popular a{background:#fff;border:1px solid var(--n-line);color:var(--n-ink);text-decoration:none;font-size:13px;font-weight:600;padding:10px 12px;border-radius:999px;white-space:nowrap}
.noida2 .n-popular a:hover{border-color:var(--n-green);color:var(--n-green)}
/* Featured projects */
.noida2 .n-tint{background:linear-gradient(180deg,#f5f9f1,#eef5ec)}
.noida2 .n-tabs{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:0 0 34px}
.noida2 .n-tabs button{border:1.5px solid #b9d2bd;color:var(--n-ink);background:#fff;border-radius:999px;padding:11px 30px;font:inherit;font-size:14.5px;font-weight:650;cursor:pointer;min-height:46px}
.noida2 .n-tabs button[aria-pressed="true"]{background:var(--n-green);border-color:var(--n-green);color:#fff}
.noida2 .n-empty-note{max-width:860px;margin:0 auto 30px;background:#fff8e6;border:1.5px solid var(--n-gold);border-radius:14px;padding:18px 22px;font-size:15.5px;line-height:1.65;color:var(--n-ink);text-align:center}
.noida2 .n-grid4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
.noida2 .n-pcard{background:#fff;border:1px solid var(--n-line);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 8px 22px rgba(11,61,42,.07)}
.noida2 .n-pcard-media{position:relative}
.noida2 .n-pcard-media img{width:100%;height:188px;object-fit:cover;display:block}
.noida2 .n-badge{position:absolute;top:14px;left:14px;font-size:12.5px;font-weight:750;padding:5px 14px;border-radius:999px;background:#dff0da;color:var(--n-green)}
.noida2 .n-badge-ongoing{background:#f3d98b;color:#5c4303}
.noida2 .n-pcard-body{padding:18px 18px 20px;display:flex;flex-direction:column;flex:1}
.noida2 .n-pcard-body h3{font-size:17.5px;margin-bottom:8px}
.noida2 .n-loc{display:flex;align-items:center;gap:7px;color:var(--n-muted);font-size:14.5px;margin:0 0 14px}
.noida2 .n-loc svg{color:var(--n-green);flex:none}
.noida2 .n-config{display:flex;align-items:center;gap:10px;background:var(--n-bg);border-radius:9px;padding:11px 14px;font-size:14px;font-weight:650;color:var(--n-ink);margin-bottom:16px}
.noida2 .n-config svg{color:var(--n-green);flex:none}
.noida2 .n-pcard .n-btn{margin-top:auto;width:100%}
/* Locations */
.noida2 .n-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}
.noida2 .n-lcard{background:#fff;border:1px solid var(--n-line);border-radius:18px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 8px 22px rgba(11,61,42,.06)}
.noida2 .n-lcard-media{position:relative}
.noida2 .n-lcard-media img{width:100%;height:205px;object-fit:cover;display:block}
.noida2 .n-lcard-media .n-badge{top:16px;left:16px;background:var(--n-green);color:#fff;display:inline-flex;align-items:center;gap:6px;padding:7px 16px;font-size:13px}
.noida2 .n-lcard-body{padding:22px;display:flex;flex-direction:column;flex:1}
.noida2 .n-lcard-body p{font-size:14.5px}
.noida2 .n-lfeats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;background:var(--n-bg);border-radius:12px;padding:14px 8px;margin:6px 0 20px;text-align:center}
.noida2 .n-lfeats div{font-size:12px;font-weight:650;color:var(--n-ink);line-height:1.35}
.noida2 .n-lfeats svg{color:var(--n-green);display:block;margin:0 auto 6px}
.noida2 .n-lcard .n-btn{margin:auto auto 0;min-width:190px}
/* Price */
.noida2 .n-price-feats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;max-width:1080px;margin:0 auto 40px}
.noida2 .n-price-feat{display:flex;align-items:center;gap:14px;font-weight:700;font-size:15.5px;line-height:1.35}
.noida2 .n-price-feat .n-ico{width:54px;height:54px;flex:none;border-radius:13px;background:#e3efe0;color:var(--n-green);display:flex;align-items:center;justify-content:center}
.noida2 .n-price-grid{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);gap:28px;align-items:stretch}
.noida2 .n-price-grid>*{min-width:0}
.noida2 .n-table-card{border:1px solid var(--n-line);border-radius:16px;overflow:hidden;background:#fff;align-self:start}
.noida2 .n-table-card h3{background:var(--n-green);color:#fff;margin:0;padding:17px 22px;font-size:18px}
.noida2 .n-table-scroll{overflow-x:auto}
.noida2 table{width:100%;border-collapse:collapse;text-align:left;min-width:480px}
.noida2 th{background:#e8f2e6;color:var(--n-ink);font-size:14px;padding:14px 18px}
.noida2 td{padding:17px 18px;border-top:1px solid var(--n-line);font-size:15px;color:var(--n-ink);vertical-align:middle}
.noida2 .n-status{display:inline-block;background:#e7f3e2;color:var(--n-green);font-weight:650;font-size:13px;padding:5px 14px;border-radius:999px;white-space:nowrap}
.noida2 .n-status-ongoing{background:#fbf0d2;color:#7a5a05}
.noida2 .n-onreq{font-weight:800;color:var(--n-green);white-space:nowrap}
.noida2 .n-onreq a{color:inherit;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1.5px;cursor:pointer}
.noida2 .n-onreq a:hover{color:var(--n-green2)}
.noida2 .n-note{font-size:13.5px;margin-top:16px}
.noida2 .n-ready{border-radius:18px;overflow:hidden;background:var(--n-dark);color:#fff;display:flex;flex-direction:column}
.noida2 .n-ready img{width:100%;height:228px;object-fit:cover;display:block}
.noida2 .n-ready-body{padding:24px 26px 28px;border-radius:28px 28px 0 0;margin-top:-26px;background:var(--n-dark);position:relative;flex:1}
.noida2 .n-ready h3{color:#fff;font-size:21px}
.noida2 .n-ready p{color:#d7e8d8;font-size:14.5px}
.noida2 .n-ready .n-btn{margin-top:8px}
/* FAQ + form */
.noida2 .n-faq-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:34px;align-items:start}
.noida2 details{border:1px solid var(--n-line);border-radius:11px;margin-bottom:12px;overflow:hidden;background:#fff}
.noida2 summary{cursor:pointer;padding:17px 20px;font-weight:700;font-size:15.5px;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:14px;color:var(--n-ink)}
.noida2 summary::-webkit-details-marker{display:none}
.noida2 summary::after{content:"+";font-size:22px;line-height:1;color:var(--n-green);flex:none}
.noida2 details[open] summary{background:linear-gradient(90deg,var(--n-green),var(--n-green2));color:#fff}
.noida2 details[open] summary::after{content:"−";color:#fff}
.noida2 details .n-faq-a{padding:17px 20px;background:#f2f7ef}
.noida2 details .n-faq-a p{margin:0;font-size:14.5px}
.noida2 .n-enquire{position:relative;border-radius:18px;overflow:hidden;background:linear-gradient(120deg,#0a5c3c 0%,#0b3d2a 78%);color:#fff}
.noida2 .n-enquire-photo{position:absolute;top:0;right:0;bottom:0;width:21%}
.noida2 .n-enquire-photo img{width:100%;height:100%;object-fit:cover;display:block}
.noida2 .n-enquire-inner{position:relative;padding:30px 24% 30px 32px}
.noida2 .n-enquire h2{color:#fff;font-size:29px;display:flex;align-items:center;gap:14px}
.noida2 .n-enquire h2 svg{color:var(--n-gold);flex:none}
.noida2 .n-enquire .n-enquire-sub{color:#d7e8d8;font-size:14.5px;margin-bottom:20px}
.noida2 .n2-form{display:flex;flex-direction:column;gap:13px;background:transparent;border:0;box-shadow:none;padding:0;border-radius:0}
.noida2 .n2-form label{margin:0;font-weight:400}
.noida2 .n2-form-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:13px}
.noida2 .n2-form label{display:block;margin:0}
.noida2 .n2-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.noida2 .n2-form input[type="text"],.noida2 .n2-form input[type="tel"],.noida2 .n2-form input[type="email"],.noida2 .n2-form select,.noida2 .n2-form textarea{width:100%;border:0;border-radius:9px;padding:14px 16px;margin:0;font:inherit;font-size:14.5px;color:var(--n-ink);background:#fff;min-height:50px}
.noida2 .n2-form textarea{resize:vertical;min-height:76px}
.noida2 .n2-consent{display:flex;gap:9px;align-items:flex-start;font-size:11.5px;line-height:1.5;color:#cfe3d2;cursor:pointer}
.noida2 .n2-consent input{margin-top:2px;flex:none;width:16px;height:16px;accent-color:var(--n-gold)}
.noida2 .n2-submit{border:0;border-radius:9px;background:linear-gradient(90deg,#e8c15c,#d9a93f);color:#2c2103;font:inherit;font-size:16px;font-weight:800;padding:15px 20px;min-height:54px;cursor:pointer}
.noida2 .n2-submit:disabled{opacity:.65;cursor:wait}
.noida2 .n-faq-feats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;background:var(--n-bg);border-radius:16px;padding:20px 26px;margin-top:44px}
.noida2 .n-faq-feat{display:flex;align-items:center;gap:12px;font-weight:700;font-size:14.5px;line-height:1.35}
.noida2 .n-faq-feat svg{color:var(--n-green);flex:none}
/* CTA */
.noida2 .n-cta{display:grid;grid-template-columns:minmax(0,56fr) minmax(0,44fr);overflow:hidden;border-radius:20px;background:linear-gradient(100deg,#0a5c3c,#0b3d2a);margin:8px 0 64px}
.noida2 .n-cta-copy{padding:46px 48px}
.noida2 .n-cta .n-eyebrow{color:#cfe3c8}
.noida2 .n-cta h2{color:#fff}
.noida2 .n-cta p{color:#d7e8d8;max-width:520px}
.noida2 .n-cta-photo{position:relative;overflow:hidden;border-radius:46% 0 0 0/64% 0 0 0;background:var(--n-dark)}
.noida2 .n-cta-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
@media(max-width:1020px){
  .noida2 .n-grid4{grid-template-columns:repeat(2,minmax(0,1fr))}
  .noida2 .n-split{gap:36px}
  .noida2 .n-price-feats{grid-template-columns:repeat(2,minmax(0,1fr))}
  .noida2 .n-faq-feats{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:760px){
  .noida2 .n-wrap{width:calc(100% - 32px)}
  .noida2 .n-section{padding:44px 0}
  .noida2 .n-hero-grid{grid-template-columns:1fr;min-height:0}
  .noida2 .n-hero-copy{padding:20px 18px 30px}
  .noida2 h1{font-size:34px;white-space:normal}
  .noida2 .n-crumb{margin-bottom:24px}
  .noida2 .n-hero-photo{height:290px;margin-left:0;border-radius:0}
  .noida2 .n-strip .n-wrap{grid-template-columns:1fr 1fr}
  .noida2 .n-strip-item{justify-content:flex-start;font-size:14.5px;padding:16px 10px}
  .noida2 .n-strip-item:nth-child(3){border-left:0}
  .noida2 .n-split,.noida2 .n-price-grid,.noida2 .n-faq-grid,.noida2 .n-cta{grid-template-columns:1fr}
  .noida2 .n-why-photo img{height:290px}
  .noida2 .n-benefits{grid-template-columns:1fr;gap:18px}
  .noida2 .n-grid4,.noida2 .n-grid3{grid-template-columns:1fr}
  .noida2 .n-pcard-media img{height:210px}
  .noida2 .n-price-feats{grid-template-columns:1fr}
  .noida2 table{min-width:0}
  .noida2 th,.noida2 td{padding:11px 8px;font-size:12.5px;overflow-wrap:break-word}
  .noida2 .n-status{white-space:normal;padding:4px 9px}
  .noida2 .n-onreq{white-space:normal}
  .noida2 .n-enquire-photo{display:none}
  .noida2 .n-enquire-inner{padding:26px 20px}
  .noida2 .n2-form-row{grid-template-columns:1fr}
  .noida2 .n-faq-feats{grid-template-columns:1fr;padding:18px 20px}
  .noida2 .n-cta-copy{padding:30px 24px}
  .noida2 .n-cta-photo{height:230px;border-radius:0}
  .noida2 .n-actions .n-btn{flex:1;white-space:nowrap;padding:13px 10px;font-size:14px}
}
`;
const ICONS = {
  building: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M2 21h20M16 9h3a1 1 0 0 1 1 1v11M8 7h2m-2 4h2m-2 4h2m4-8h0m0 4h0m0 4h0",
  pin: "M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  key: "M14 10a4.5 4.5 0 1 0-4.4 5.2L3 21.8V17h3.4v-3.4h3.4l1.5-1.5A4.5 4.5 0 0 0 14 10zM15.5 8.5h.01",
  leaf: "M5 19C5 10 11 4 20 4c0 9-5 15-13 15M5 19c3-6 7-10 12-12",
  road: "M6 21 10 3M18 21 14 3M12 18v-2.5M12 12V9.5M12 6V4",
  cap: "M12 4 2 9l10 5 10-5-10-5zM6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v5",
  chart: "M4 20V10M10 20V4M16 20v-8M22 20H2M16 6l5-3",
  sofa: "M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 13a2 2 0 0 1 4 0v1h10v-1a2 2 0 0 1 4 0v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3zM6 20v-2m12 2v-2",
  coins: "M12 3v18M7 7.5c0-1.4 2.2-2.5 5-2.5s5 1.1 5 2.5-2.2 2.5-5 2.5-5 1.1-5 2.5 2.2 2.5 5 2.5 5-1.1 5-2.5",
  phone: "M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  shield: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3zM9 12l2 2 4-4",
  refresh: "M20 12a8 8 0 1 1-2.3-5.6M20 3v5h-5",
  users: "M16 19a4 4 0 0 0-8 0M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM19 19a3.5 3.5 0 0 0-3-3.5M17.5 4.6a3.5 3.5 0 0 1 0 6.3",
  doc: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5m-5 4h5",
  home: "M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"
};
function Ico({ name, size = 26 }) {
  return /* @__PURE__ */ jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: ICONS[name] }) });
}
const CONFIG_LABEL = {
  "eldeco-live-by-the-greens": "2 & 3 BHK Apartments",
  "eldeco-aamantran": "2 – 4 BHK Apartments",
  "eldeco-edge": "1 – 2 BHK Apartments",
  "eldeco-inspire": "2 – 3 BHK + Study Apartments",
  "eldeco-olympia": "2 – 3 BHK Apartments",
  "eldeco-sylvan-view": "3 – 4 BHK Duplex Penthouses",
  "eldeco-7-peaks-residences": "3 & 4 BHK Residences",
  "eldeco-quintessence": "3 & 4 BHK Apartments",
  "eldeco-la-vida-bella": "3 & 4 BHK Premium Residences",
  "eldeco-mystic-greens": "2 & 3 BHK Apartments",
  "eldeco-the-castle": "3 BHK Apartments",
  "eldeco-riviera": "2 & 3 BHK Apartments",
  "eldeco-echoes-of-eden": "3 BHK VRV Air-Conditioned Homes",
  "eldeco-whispers-of-wonder": "3 BHK VRV Air-Conditioned Homes",
  "eldeco-ballads-of-bliss": "3 BHK Premium Residences",
  "eldeco-magnolia-park": "Residential Apartments",
  "eldeco-the-studio": "Studio Apartments",
  "eldeco-utopia": "Premium Residences",
  "eldeco-the-klasse": "Premium Residences",
  "eldeco-ananda": "Premium Homes",
  "eldeco-golf-view-apartments": "Residential Apartments",
  "eldeco-residency-greens": "Residential Apartments",
  "eldeco-green-meadows": "Residential Apartments"
};
const BHK_PAGES = {
  "2-bhk-flats-in-noida": {
    city: "Noida",
    areaHref: "/areas/noida.html",
    crumb: "2 BHK Flats in Noida",
    eyebrow: "Discover Your Ideal Home in Noida",
    h1: "2 BHK Flats in Noida",
    lead: "Explore thoughtfully designed 2 BHK apartments by Eldeco, with modern amenities, excellent connectivity and a comfortable lifestyle.",
    heroImg: "/assets/images/landing/2bhk-hero.webp",
    heroAlt: "Eldeco residential towers with landscaped greens in Noida",
    strip: [["building", "Premium Apartments"], ["pin", "Prime Locations"], ["key", "Ready-to-Move Options"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home in Noida",
    whyTitle: "Why Choose a 2 BHK Flat in Noida?",
    whyImg: "/assets/images/landing/2bhk-living.webp",
    whyAlt: "Living room of a 2 BHK flat in Noida",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Looking to buy a ",
      /* @__PURE__ */ jsx("strong", { children: "2 BHK flat in Noida" }),
      "? Noida offers a perfect mix of modern infrastructure, excellent connectivity and a quality lifestyle. From",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "2 BHK apartments in Noida" }),
      " for end-use to investment options, the city has a wide range of choices including ",
      /* @__PURE__ */ jsx("strong", { children: "ready-to-move 2 BHK flats in Noida" }),
      " and new residential projects in prime locations like ",
      /* @__PURE__ */ jsx("strong", { children: "Sector 150, Sector 119" }),
      " and the",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "Noida Expressway" }),
      "."
    ] }),
    benefits: [
      ["road", "Excellent Connectivity", "Seamless access to metro, expressways and major roads."],
      ["leaf", "Green & Planned Sectors", "Well-developed, low-density residential neighbourhoods."],
      ["cap", "Top Social Infrastructure", "Reputed schools, hospitals, malls and everyday conveniences."],
      ["chart", "Strong Investment Value", "Growing demand for quality homes and long-term appreciation."]
    ],
    popular: [
      ["2 BHK Flats in Noida", "#projects", "all"],
      ["2 BHK Apartments in Noida", "#projects", "all"],
      ["Buy 2 BHK Flat in Noida", "#enquire", null],
      ["Noida 2 BHK Flat Price", "#noida-price", null],
      ["2 BHK Ready-to-Move Flats in Noida", "#projects", "completed"]
    ],
    featuredTitle: "Featured 2 BHK Projects in Noida",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Discover Eldeco's residential projects offering well-designed ",
      /* @__PURE__ */ jsx("strong", { children: "2 BHK flats in Noida" }),
      " ",
      "across prime locations, with modern amenities, trusted development and a quality living environment."
    ] }),
    ongoingLabel: "Ongoing Projects",
    locationsTitle: "Best Locations to Buy 2 BHK Flats in Noida",
    locationsBody: "Choose from Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: (bySlug2) => {
      var _a, _b;
      return [
        {
          name: "Sector 150",
          badge: "Sector 150, Noida",
          img: (_a = bySlug2["eldeco-live-by-the-greens"]) == null ? void 0 : _a.images.hero,
          alt: "Eldeco Live By The Greens, Sector 150, Noida",
          text: "A green and well-planned sector with premium residential developments, wide roads and easy access to the Noida–Greater Noida Expressway.",
          feats: [["leaf", "Green Surroundings"], ["road", "Smooth Connectivity"], ["building", "Modern Communities"]],
          href: "/projects/eldeco-live-by-the-greens.html"
        },
        {
          name: "Sector 119",
          badge: "Sector 119, Noida",
          img: (_b = bySlug2["eldeco-aamantran"]) == null ? void 0 : _b.images.hero,
          alt: "Eldeco Aamantran, Sector 119, Noida",
          text: "A well-established residential hub in Noida with quality apartment options, social infrastructure and a peaceful living environment.",
          feats: [["cap", "Reputed Schools"], ["shield", "Healthcare Facilities"], ["building", "Retail & Daily Needs"]],
          href: "#projects",
          filter: "completed"
        },
        {
          name: "Noida Expressway",
          badge: "Noida Expressway",
          img: "/assets/images/landing/2bhk-expressway.webp",
          alt: "Noida Expressway residential corridor",
          text: "A high-growth corridor offering excellent connectivity, modern residential projects and easy access to key business and leisure hubs.",
          feats: [["road", "Metro Access"], ["refresh", "Quick Connectivity"], ["chart", "High Growth Potential"]],
          href: "/projects/eldeco-olympia.html"
        }
      ];
    },
    priceTitle: "2 BHK Flat Price in Noida",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Compare residential options across key locations, project status and configurations to find a",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "2 BHK home" }),
      " that fits your needs."
    ] }),
    priceTableTitle: "2 BHK Flats in Noida – Price Overview",
    priceRows: [
      ["Sector 150, Noida", "Ongoing Project", true, "2 & 3 BHK"],
      ["Sector 119, Noida", "Completed Project", false, "2 – 4 BHK"],
      ["Sector 93A, Noida", "Completed Project", false, "2 – 3 BHK"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for ",
      /* @__PURE__ */ jsx("strong", { children: "2 BHK flats in Noida" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: "/assets/images/landing/2bhk-ready.webp",
      alt: "Ready-to-move 2 BHK flat living room in Noida",
      title: "Ready-to-Move 2 BHK Flats in Noida",
      body: "Explore completed Eldeco projects with resale and immediate possession options in prime locations.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about 2 BHK flats in Noida, Eldeco projects, pricing, availability and buying process.",
    faqs: NOIDA_2BHK_FAQS,
    formProject: "2 BHK Flats in Noida",
    enquireSlug: "eldeco-live-by-the-greens",
    ctaTitle: "Explore 2 BHK Flats in Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco projects in Noida.",
    ctaImg: "/assets/images/landing/2bhk-cta.webp",
    ctaAlt: "Eldeco residential towers in Noida at dusk"
  },
  "3-bhk-flats-in-noida": {
    city: "Noida",
    areaHref: "/areas/noida.html",
    crumb: "3 BHK Flats in Noida",
    eyebrow: "Discover Your Ideal Home in Noida",
    h1: "3 BHK Flats in Noida",
    lead: "Explore spacious 3 BHK apartments by Eldeco in Sector 150, Sector 119 and Sector 93A Expressway — ongoing and ready-to-move options with modern amenities.",
    heroImg: "/assets/images/projects/eldeco-live-by-the-greens/gallery-1.webp",
    heroAlt: "Eldeco Live By The Greens entrance and landscaped greens, Sector 150, Noida",
    strip: [["building", "Spacious Apartments"], ["pin", "Prime Locations"], ["key", "Ready-to-Move Options"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home in Noida",
    whyTitle: "Why Choose a 3 BHK Flat in Noida?",
    whyImg: "/assets/images/projects/eldeco-live-by-the-greens/gallery-3.webp",
    whyAlt: "Clubhouse lounge at Eldeco Live By The Greens, Sector 150, Noida",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Looking to buy a ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK flat in Noida" }),
      "? A 3 BHK gives growing families an extra room for parents, children or work from home, without leaving the city's best-connected sectors. Eldeco",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK apartments in Noida" }),
      " range from the ongoing",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "Live By The Greens in Sector 150" }),
      " to",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "ready-to-move 3 BHK flats in Sector 119 and Sector 93A Expressway" }),
      " — five real projects, each with its status shown clearly below."
    ] }),
    benefits: [
      ["road", "Excellent Connectivity", "Seamless access to metro, expressways and major roads."],
      ["sofa", "Room for the Whole Family", "An extra bedroom for parents, kids or a home office."],
      ["cap", "Top Social Infrastructure", "Reputed schools, hospitals, malls and everyday conveniences."],
      ["chart", "Strong Investment Value", "Growing demand for quality homes and long-term appreciation."]
    ],
    popular: [
      ["3 BHK Flats in Noida", "#projects", "all"],
      ["3 BHK Apartments in Noida", "#projects", "all"],
      ["Buy 3 BHK Flat in Noida", "#enquire", null],
      ["Noida 3 BHK Flat Price", "#noida-price", null],
      ["3 BHK Ready-to-Move Flats in Noida", "#projects", "completed"]
    ],
    featuredTitle: "Featured 3 BHK Projects in Noida",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Discover Eldeco's residential projects offering well-designed ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK flats in Noida" }),
      " ",
      "across prime locations, with modern amenities, trusted development and a quality living environment."
    ] }),
    ongoingLabel: "Ongoing Projects",
    locationsTitle: "Best Locations to Buy 3 BHK Flats in Noida",
    locationsBody: "Choose from Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: (bySlug2) => {
      var _a, _b;
      return [
        {
          name: "Sector 150",
          badge: "Sector 150, Noida",
          img: "/assets/images/projects/eldeco-live-by-the-greens/gallery-2.webp",
          alt: "Central greens at Eldeco Live By The Greens, Sector 150, Noida",
          text: "A green, low-density sector with the ongoing Live By The Greens — wide roads and easy access to the Noida–Greater Noida Expressway.",
          feats: [["leaf", "Green Surroundings"], ["road", "Smooth Connectivity"], ["building", "Modern Communities"]],
          href: "/projects/eldeco-live-by-the-greens.html"
        },
        {
          name: "Sector 119",
          badge: "Sector 119, Noida",
          img: (_a = bySlug2["eldeco-aamantran"]) == null ? void 0 : _a.images.hero,
          alt: "Eldeco Aamantran, Sector 119, Noida",
          text: "A well-established residential hub with completed Eldeco projects — Aamantran and Inspire — and a peaceful living environment.",
          feats: [["cap", "Reputed Schools"], ["shield", "Healthcare Facilities"], ["building", "Retail & Daily Needs"]],
          href: "#projects",
          filter: "completed"
        },
        {
          name: "Sector 93A Expressway",
          badge: "Sector 93A, Noida",
          img: (_b = bySlug2["eldeco-olympia"]) == null ? void 0 : _b.images.hero,
          alt: "Eldeco Olympia, Sector 93A Expressway, Noida",
          text: "An expressway-facing corridor with completed Eldeco Olympia and Sylvan View duplex penthouses, close to Sector 18 and Mahamaya Flyover.",
          feats: [["road", "Expressway Access"], ["refresh", "Quick Connectivity"], ["chart", "High Growth Potential"]],
          href: "/projects/eldeco-olympia.html"
        }
      ];
    },
    priceTitle: "3 BHK Flat Price in Noida",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Compare residential options across key locations, project status and configurations to find a",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK home" }),
      " that fits your needs."
    ] }),
    priceTableTitle: "3 BHK Flats in Noida – Price Overview",
    priceRows: [
      ["Sector 150, Noida", "Ongoing Project", true, "2 & 3 BHK"],
      ["Sector 119, Noida", "Completed Project", false, "2 – 4 BHK"],
      ["Sector 93A, Noida", "Completed Project", false, "2 – 4 BHK"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK flats in Noida" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: "/assets/images/projects/eldeco-live-by-the-greens/gallery-6.webp",
      alt: "Swimming pool at Eldeco Live By The Greens, Sector 150, Noida",
      title: "Ready-to-Move 3 BHK Flats in Noida",
      body: "Explore completed Eldeco projects in Sector 119 and Sector 93A with resale and immediate possession options in prime locations.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about 3 BHK flats in Noida, Eldeco projects, pricing, availability and buying process.",
    faqs: NOIDA_3BHK_FAQS,
    formProject: "3 BHK Flats in Noida",
    enquireSlug: "eldeco-live-by-the-greens",
    ctaTitle: "Explore 3 BHK Flats in Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco projects in Noida.",
    ctaImg: "/assets/images/projects/eldeco-live-by-the-greens/hero.webp",
    ctaAlt: "Eldeco Live By The Greens towers in Sector 150, Noida at dusk"
  },
  "3-bhk-flats-in-greater-noida": {
    city: "Greater Noida",
    areaHref: "/areas/greater-noida.html",
    crumb: "3 BHK Flats in Greater Noida",
    eyebrow: "Discover Your Ideal Home in Greater Noida",
    h1: "3 BHK Flats in Greater Noida",
    lead: "Explore new launch, ongoing and ready-to-move 3 BHK apartments by Eldeco in Omicron 1A, Sigma 3, Sector 12 and Sector Pi, Greater Noida.",
    heroImg: "/assets/images/projects/eldeco-7-peaks-residences/hero.webp",
    heroAlt: "Eldeco 7 Peaks Residences towers in Omicron 1A, Greater Noida",
    strip: [["building", "New Launch Options"], ["pin", "Prime Locations"], ["key", "Ready-to-Move Options"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home in Greater Noida",
    whyTitle: "Why Choose a 3 BHK Flat in Greater Noida?",
    whyImg: "/assets/images/projects/eldeco-7-peaks-residences/gallery-6.webp",
    whyAlt: "Living room at Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
    whyBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Looking to buy a ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK flat in Greater Noida" }),
      "? Greater Noida offers wider roads, greener sectors and newer projects than most of NCR. Eldeco ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK apartments in Greater Noida" }),
      " ",
      "include two ",
      /* @__PURE__ */ jsx("strong", { children: "new launches — 7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3" }),
      ", the ongoing ",
      /* @__PURE__ */ jsx("strong", { children: "La Vida Bella in Sector 12" }),
      ", and completed options in Omicron 1 and Sector Pi."
    ] }),
    benefits: [
      ["road", "Excellent Connectivity", "Noida–Greater Noida Expressway, metro and major roads."],
      ["leaf", "Green & Planned Sectors", "Wide roads, parks and low-density neighbourhoods."],
      ["cap", "Top Social Infrastructure", "Reputed schools, hospitals, malls and everyday conveniences."],
      ["chart", "Strong Investment Value", "New launches with growing demand and appreciation potential."]
    ],
    popular: [
      ["3 BHK Flats in Greater Noida", "#projects", "all"],
      ["3 BHK Apartments in Greater Noida", "#projects", "all"],
      ["Buy 3 BHK Flat in Greater Noida", "#enquire", null],
      ["Greater Noida 3 BHK Flat Price", "#noida-price", null],
      ["3 BHK New Launch in Greater Noida", "#projects", "ongoing"]
    ],
    featuredTitle: "Featured 3 BHK Projects in Greater Noida",
    featuredBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Discover Eldeco's residential projects offering well-designed",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK flats in Greater Noida" }),
      " across prime locations, with modern amenities, trusted development and a quality living environment."
    ] }),
    ongoingLabel: "New Launch & Ongoing",
    locationsTitle: "Best Locations to Buy 3 BHK Flats in Greater Noida",
    locationsBody: "Choose from Greater Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: (bySlug2) => {
      var _a, _b;
      return [
        {
          name: "Omicron 1A",
          badge: "Omicron 1A, Greater Noida",
          img: "/assets/images/projects/eldeco-7-peaks-residences/gallery-4.webp",
          alt: "Pool deck at Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
          text: "Home to the new launch 7 Peaks Residences, near the Pari Chowk side of Greater Noida with expressway and metro connectivity.",
          feats: [["leaf", "Green Surroundings"], ["road", "Smooth Connectivity"], ["building", "Modern Communities"]],
          href: "/projects/eldeco-7-peaks-residences.html"
        },
        {
          name: "Sigma 3",
          badge: "Sigma 3, Greater Noida",
          img: (_a = bySlug2["eldeco-quintessence"]) == null ? void 0 : _a.images.hero,
          alt: "Eldeco Quintessence, Sigma 3, Greater Noida",
          text: "The new launch Eldeco Quintessence brings 3 & 4 BHK apartments to Sigma 3, close to Pari Chowk, hospitals and the expressways.",
          feats: [["cap", "Reputed Schools"], ["shield", "Healthcare Facilities"], ["building", "Retail & Daily Needs"]],
          href: "/projects/eldeco-quintessence.html"
        },
        {
          name: "Sector 12",
          badge: "Sector 12, Greater Noida",
          img: (_b = bySlug2["eldeco-la-vida-bella"]) == null ? void 0 : _b.images.hero,
          alt: "Eldeco La Vida Bella, Sector 12, Greater Noida",
          text: "An established Greater Noida sector with the ongoing La Vida Bella 3 & 4 BHK premium residences and settled social infrastructure.",
          feats: [["road", "Metro Access"], ["refresh", "Quick Connectivity"], ["chart", "High Growth Potential"]],
          href: "/projects/eldeco-la-vida-bella.html"
        }
      ];
    },
    priceTitle: "3 BHK Flat Price in Greater Noida",
    priceBody: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Compare residential options across key locations, project status and configurations to find a",
      " ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK home" }),
      " that fits your needs."
    ] }),
    priceTableTitle: "3 BHK Flats in Greater Noida – Price Overview",
    priceRows: [
      ["Omicron 1A, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sigma 3, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sector 12, Greater Noida", "Ongoing Project", true, "3 & 4 BHK"],
      ["Sector Pi, Greater Noida", "Completed Project", false, "2 – 3 BHK"]
    ],
    priceNote: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Prices and availability are subject to change. Get the latest details for ",
      /* @__PURE__ */ jsx("strong", { children: "3 BHK flats in Greater Noida" }),
      " by connecting with our team."
    ] }),
    ready: {
      img: "/assets/images/projects/eldeco-7-peaks-residences/gallery-2.webp",
      alt: "Lagoon-style pool and greens at Eldeco 7 Peaks Residences, Greater Noida",
      title: "New Launch 3 BHK Flats in Greater Noida",
      body: "Explore the new launch 7 Peaks Residences and Quintessence, plus ready-to-move options in Omicron 1 and Sector Pi.",
      btn: "Check Availability →"
    },
    faqSub: "Get answers to common queries about 3 BHK flats in Greater Noida, Eldeco projects, pricing, availability and buying process.",
    faqs: GREATER_NOIDA_3BHK_FAQS,
    formProject: "3 BHK Flats in Greater Noida",
    enquireSlug: "eldeco-7-peaks-residences",
    ctaTitle: "Explore 3 BHK Flats in Greater Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco projects in Greater Noida.",
    ctaImg: "/assets/images/projects/eldeco-quintessence/gallery-1.webp",
    ctaAlt: "Eldeco Quintessence, Sigma 3, Greater Noida"
  }
};
const DESIGN_PAGES = { ...BHK_PAGES, ...NEW_DESIGN_PAGES };
const DESIGN_FAQS = Object.fromEntries(
  Object.entries(DESIGN_PAGES).map(([slug, c]) => [slug, c.faqs])
);
function BhkLandingPage({ page, matchesOverride = null }) {
  const cfg2 = DESIGN_PAGES[page.slug];
  const matches = matchesOverride || page.matches();
  const display = matches.length ? matches : page.alternatives ? page.alternatives() : [];
  const [filter, setFilter] = useState("all");
  const isLive2 = (p) => p.status === "Ongoing" || p.status === "New Launch";
  const tabs = cfg2.tabs || [
    ["all", "All Projects"],
    ["ongoing", cfg2.ongoingLabel],
    ["completed", "Completed Projects"]
  ];
  const tabKind = Object.fromEntries(tabs.map(([id, , kind]) => [id, kind || id]));
  const matchesFilter = (p, f) => {
    const kind = tabKind[f] || f;
    if (kind === "all") return true;
    if (kind === "ongoing") return isLive2(p);
    if (kind === "completed") return p.status === "Completed";
    if (kind === "newlaunch") return p.status === "New Launch";
    if (kind === "live-ongoing") return p.status === "Ongoing";
    if (kind.startsWith("area:")) return p.area === kind.slice(5);
    if (kind.startsWith("loc:")) return p.location.includes(kind.slice(4));
    return true;
  };
  const visible = display.filter((p) => matchesFilter(p, filter));
  const bySlug2 = Object.fromEntries(display.map((p) => [p.slug, p]));
  const enquireProject = bySlug2[cfg2.enquireSlug] || display[0];
  const locations = typeof cfg2.locations === "function" ? cfg2.locations(bySlug2) : cfg2.locations;
  return /* @__PURE__ */ jsxs("div", { className: "nd", children: [
    /* @__PURE__ */ jsx("style", { children: ND_CSS }),
    /* @__PURE__ */ jsx(NewHeader, {}),
    /* @__PURE__ */ jsxs("main", { className: "noida2", children: [
      /* @__PURE__ */ jsx("style", { children: noidaStyles }),
      /* @__PURE__ */ jsx("section", { className: "n-hero", children: /* @__PURE__ */ jsxs("div", { className: "n-hero-grid", children: [
        /* @__PURE__ */ jsxs("div", { className: "n-hero-copy", children: [
          /* @__PURE__ */ jsxs("nav", { className: "n-crumb", "aria-label": "Breadcrumb", children: [
            /* @__PURE__ */ jsx("a", { href: "/", children: "⌂ Home" }),
            "  ›  ",
            /* @__PURE__ */ jsx("a", { href: cfg2.areaHref, children: cfg2.city }),
            "  › ",
            " ",
            /* @__PURE__ */ jsx("strong", { children: cfg2.crumb })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "n-eyebrow n-rule", children: cfg2.eyebrow }),
          /* @__PURE__ */ jsx("h1", { children: cfg2.h1 }),
          /* @__PURE__ */ jsx("p", { className: "n-lead", children: cfg2.lead }),
          /* @__PURE__ */ jsxs("div", { className: "n-actions", children: [
            /* @__PURE__ */ jsx("a", { className: "n-btn", href: "#projects", children: "Explore Projects →" }),
            /* @__PURE__ */ jsx("a", { className: "n-btn n-btn-outline", href: "#enquire", children: "Get Price Details" })
          ] }),
          /* @__PURE__ */ jsxs("a", { className: "n-call", href: `tel:+91${PHONE}`, children: [
            /* @__PURE__ */ jsx("span", { className: "n-call-ico", children: /* @__PURE__ */ jsx(Ico, { name: "phone", size: 20 }) }),
            "Call: +91 ",
            PHONE.slice(0, 5),
            " ",
            PHONE.slice(5)
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "n-hero-photo", children: /* @__PURE__ */ jsx("img", { src: cfg2.heroImg, alt: cfg2.heroAlt, fetchPriority: "high" }) })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "n-strip", children: /* @__PURE__ */ jsx("div", { className: "n-wrap", children: cfg2.strip.map(([icon, label]) => /* @__PURE__ */ jsxs("div", { className: "n-strip-item", children: [
        /* @__PURE__ */ jsx(Ico, { name: icon, size: 30 }),
        /* @__PURE__ */ jsx("span", { children: label })
      ] }, label)) }) }),
      /* @__PURE__ */ jsx("section", { className: "n-section", children: /* @__PURE__ */ jsxs("div", { className: "n-wrap", children: [
        /* @__PURE__ */ jsxs("div", { className: "n-split", children: [
          /* @__PURE__ */ jsx("div", { className: "n-why-photo", children: /* @__PURE__ */ jsx("img", { src: cfg2.whyImg, alt: cfg2.whyAlt, loading: "lazy" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "n-eyebrow n-rule", children: cfg2.whyEyebrow }),
            /* @__PURE__ */ jsx("h2", { children: cfg2.whyTitle }),
            /* @__PURE__ */ jsx("p", { children: cfg2.whyBody }),
            /* @__PURE__ */ jsx("div", { className: "n-benefits", children: cfg2.benefits.map(([icon, title, desc]) => /* @__PURE__ */ jsxs("div", { className: "n-benefit", children: [
              /* @__PURE__ */ jsx("span", { className: "n-ico", children: /* @__PURE__ */ jsx(Ico, { name: icon, size: 27 }) }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h3", { children: title }),
                /* @__PURE__ */ jsx("p", { children: desc })
              ] })
            ] }, title)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "n-popular", children: [
          /* @__PURE__ */ jsx("span", { className: "n-pop-label", children: "Popular Searches" }),
          cfg2.popular.map(([label, href, f]) => /* @__PURE__ */ jsx("a", { href, onClick: f ? () => setFilter(f) : void 0, children: label }, label))
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("section", { id: "projects", className: "n-section n-tint", children: /* @__PURE__ */ jsxs("div", { className: "n-wrap", children: [
        /* @__PURE__ */ jsxs("div", { className: "n-center", children: [
          /* @__PURE__ */ jsx("p", { className: "n-eyebrow", children: cfg2.featuredEyebrow || "Explore Eldeco Residences" }),
          /* @__PURE__ */ jsx("h2", { children: cfg2.featuredTitle }),
          /* @__PURE__ */ jsx("p", { children: cfg2.featuredBody })
        ] }),
        matches.length === 0 && cfg2.emptyNote && /* @__PURE__ */ jsx("div", { className: "n-empty-note", children: cfg2.emptyNote }),
        /* @__PURE__ */ jsx("div", { className: "n-tabs", role: "group", "aria-label": "Filter projects by status", children: tabs.map(([id, label]) => /* @__PURE__ */ jsx("button", { type: "button", "aria-pressed": filter === id, onClick: () => setFilter(id), children: label }, id)) }),
        /* @__PURE__ */ jsx("div", { className: "n-grid4", children: visible.map((p) => /* @__PURE__ */ jsxs("article", { className: "n-pcard", children: [
          /* @__PURE__ */ jsxs("div", { className: "n-pcard-media", children: [
            /* @__PURE__ */ jsx("img", { src: p.images.hero, alt: `${p.name}, ${p.location}`, loading: "lazy" }),
            /* @__PURE__ */ jsx("span", { className: `n-badge${isLive2(p) ? " n-badge-ongoing" : ""}`, children: p.status })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "n-pcard-body", children: [
            /* @__PURE__ */ jsx("h3", { children: p.name }),
            /* @__PURE__ */ jsxs("p", { className: "n-loc", children: [
              /* @__PURE__ */ jsx(Ico, { name: "pin", size: 17 }),
              p.location
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "n-config", children: [
              /* @__PURE__ */ jsx(Ico, { name: "building", size: 19 }),
              CONFIG_LABEL[p.slug] || p.config
            ] }),
            /* @__PURE__ */ jsx("a", { className: "n-btn", href: `/projects/${p.slug}.html`, children: "View Project Details →" })
          ] })
        ] }, p.slug)) }),
        visible.length === 0 && /* @__PURE__ */ jsx("p", { style: { textAlign: "center" }, children: "No projects match this filter." })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "n-section", children: /* @__PURE__ */ jsxs("div", { className: "n-wrap", children: [
        /* @__PURE__ */ jsxs("div", { className: "n-center", children: [
          /* @__PURE__ */ jsx("p", { className: "n-eyebrow", children: "Explore Prime Locations" }),
          /* @__PURE__ */ jsx("h2", { children: cfg2.locationsTitle }),
          /* @__PURE__ */ jsx("p", { children: cfg2.locationsBody })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "n-grid3", children: locations.map((loc2) => /* @__PURE__ */ jsxs("article", { className: "n-lcard", children: [
          /* @__PURE__ */ jsxs("div", { className: "n-lcard-media", children: [
            /* @__PURE__ */ jsx("img", { src: loc2.img, alt: loc2.alt, loading: "lazy" }),
            /* @__PURE__ */ jsxs("span", { className: "n-badge", children: [
              /* @__PURE__ */ jsx(Ico, { name: "pin", size: 14 }),
              loc2.badge
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "n-lcard-body", children: [
            /* @__PURE__ */ jsx("h3", { children: loc2.name }),
            /* @__PURE__ */ jsx("p", { children: loc2.text }),
            /* @__PURE__ */ jsx("div", { className: "n-lfeats", children: loc2.feats.map(([icon, label]) => /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(Ico, { name: icon, size: 22 }),
              label
            ] }, label)) }),
            /* @__PURE__ */ jsx("a", { className: "n-btn", href: loc2.href, onClick: loc2.filter ? () => setFilter(loc2.filter) : void 0, children: "Explore Projects →" })
          ] })
        ] }, loc2.name)) })
      ] }) }),
      /* @__PURE__ */ jsx("section", { id: "noida-price", className: "n-section", style: { paddingTop: 8 }, children: /* @__PURE__ */ jsxs("div", { className: "n-wrap", children: [
        /* @__PURE__ */ jsxs("div", { className: "n-center", children: [
          /* @__PURE__ */ jsx("p", { className: "n-eyebrow", children: "Price Guide & Availability" }),
          /* @__PURE__ */ jsx("h2", { children: cfg2.priceTitle }),
          /* @__PURE__ */ jsx("p", { children: cfg2.priceBody })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "n-price-feats", children: (cfg2.priceFeats || [["pin", "Multiple Prime Locations"], ["building", "Ongoing & Completed Projects"], ["sofa", "Modern Lifestyle Amenities"], ["coins", "Options for Different Budgets"]]).map(([icon, label]) => /* @__PURE__ */ jsxs("div", { className: "n-price-feat", children: [
          /* @__PURE__ */ jsx("span", { className: "n-ico", children: /* @__PURE__ */ jsx(Ico, { name: icon, size: 27 }) }),
          label
        ] }, label)) }),
        /* @__PURE__ */ jsxs("div", { className: "n-price-grid", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("div", { className: "n-table-card", children: [
              /* @__PURE__ */ jsx("h3", { children: cfg2.priceTableTitle }),
              /* @__PURE__ */ jsx("div", { className: "n-table-scroll", children: /* @__PURE__ */ jsxs("table", { children: [
                /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
                  /* @__PURE__ */ jsx("th", { children: "Location" }),
                  /* @__PURE__ */ jsx("th", { children: "Project Type" }),
                  /* @__PURE__ */ jsx("th", { children: "Configuration" }),
                  /* @__PURE__ */ jsx("th", { children: "Price (Indicative)" })
                ] }) }),
                /* @__PURE__ */ jsx("tbody", { children: cfg2.priceRows.map(([loc2, type, ongoing, config]) => /* @__PURE__ */ jsxs("tr", { children: [
                  /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("strong", { children: loc2 }) }),
                  /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("span", { className: `n-status${ongoing ? " n-status-ongoing" : ""}`, children: type }) }),
                  /* @__PURE__ */ jsx("td", { children: config }),
                  /* @__PURE__ */ jsx("td", { className: "n-onreq", children: /* @__PURE__ */ jsx("a", { href: "#enquire", "aria-label": `Enquire for price — ${loc2}`, children: "On Request" }) })
                ] }, loc2)) })
              ] }) })
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "n-note", children: [
              "ⓘ ",
              cfg2.priceNote
            ] })
          ] }),
          /* @__PURE__ */ jsxs("article", { className: "n-ready", children: [
            /* @__PURE__ */ jsx("img", { src: cfg2.ready.img, alt: cfg2.ready.alt, loading: "lazy" }),
            /* @__PURE__ */ jsxs("div", { className: "n-ready-body", children: [
              /* @__PURE__ */ jsx("h3", { children: cfg2.ready.title }),
              /* @__PURE__ */ jsx("p", { children: cfg2.ready.body }),
              /* @__PURE__ */ jsx("a", { className: "n-btn n-btn-white", href: "#enquire", children: cfg2.ready.btn })
            ] })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "n-section", style: { paddingTop: 8 }, children: /* @__PURE__ */ jsxs("div", { className: "n-wrap", children: [
        /* @__PURE__ */ jsxs("div", { className: "n-center", children: [
          /* @__PURE__ */ jsx("p", { className: "n-eyebrow", children: "Have Questions?" }),
          /* @__PURE__ */ jsx("h2", { children: "Frequently Asked Questions" }),
          /* @__PURE__ */ jsx("p", { children: cfg2.faqSub })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "n-faq-grid", children: [
          /* @__PURE__ */ jsx("div", { children: cfg2.faqs.map((f, i) => /* @__PURE__ */ jsxs("details", { open: i === 0 ? true : void 0, children: [
            /* @__PURE__ */ jsx("summary", { children: f.q }),
            /* @__PURE__ */ jsx("div", { className: "n-faq-a", children: /* @__PURE__ */ jsx("p", { children: f.a }) })
          ] }, f.q)) }),
          /* @__PURE__ */ jsxs("aside", { id: "enquire", className: "n-enquire", children: [
            /* @__PURE__ */ jsx("div", { className: "n-enquire-photo", "aria-hidden": "true", children: /* @__PURE__ */ jsx("img", { src: enquireProject == null ? void 0 : enquireProject.images.hero, alt: "", loading: "lazy" }) }),
            /* @__PURE__ */ jsxs("div", { className: "n-enquire-inner", children: [
              /* @__PURE__ */ jsxs("h2", { children: [
                /* @__PURE__ */ jsx(Ico, { name: "building", size: 32 }),
                "Enquire Now"
              ] }),
              /* @__PURE__ */ jsx("p", { className: "n-enquire-sub", children: "Get the latest price, floor plans, availability and project details." }),
              /* @__PURE__ */ jsx(
                EnquiryForm,
                {
                  project: cfg2.formProject,
                  variant: "noida2",
                  options: display.map((p) => p.name)
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "n-faq-feats", children: [["users", "Expert Assistance"], ["refresh", "Latest Project Updates"], ["pin", "Site Visit Support"], ["doc", "Project & Availability Details"]].map(([icon, label]) => /* @__PURE__ */ jsxs("div", { className: "n-faq-feat", children: [
          /* @__PURE__ */ jsx(Ico, { name: icon, size: 26 }),
          label
        ] }, label)) })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "n-wrap", children: /* @__PURE__ */ jsxs("section", { className: "n-cta", children: [
        /* @__PURE__ */ jsxs("div", { className: "n-cta-copy", children: [
          /* @__PURE__ */ jsx("p", { className: "n-eyebrow", children: "— Ready to Take the Next Step?" }),
          /* @__PURE__ */ jsx("h2", { children: cfg2.ctaTitle }),
          /* @__PURE__ */ jsx("p", { children: cfg2.ctaBody }),
          /* @__PURE__ */ jsxs("div", { className: "n-actions", style: { marginBottom: 0 }, children: [
            /* @__PURE__ */ jsx("a", { className: "n-btn n-btn-white", href: "#enquire", children: "Enquire Now →" }),
            /* @__PURE__ */ jsxs("a", { className: "n-btn n-btn-ghost", href: `tel:+91${PHONE}`, children: [
              /* @__PURE__ */ jsx(Ico, { name: "phone", size: 18 }),
              " +91 ",
              PHONE.slice(0, 5),
              " ",
              PHONE.slice(5)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "n-cta-photo", children: /* @__PURE__ */ jsx("img", { src: cfg2.ctaImg, alt: cfg2.ctaAlt, loading: "lazy" }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx(NewFooter, { hidePopup: true })
  ] });
}
function AreaDesignPage({ area }) {
  const STATUS_ORDER2 = { "New Launch": 0, Ongoing: 1, Completed: 2 };
  const matches = PROJECTS.filter((p) => p.area === area.area).sort(
    (a, b) => STATUS_ORDER2[a.status] - STATUS_ORDER2[b.status]
  );
  return /* @__PURE__ */ jsx(BhkLandingPage, { page: { slug: `areas/${area.slug}` }, matchesOverride: matches });
}
function LandingPage({ page }) {
  if (DESIGN_PAGES[page.slug]) return /* @__PURE__ */ jsx(BhkLandingPage, { page });
  const matches = page.matches();
  const alternatives = page.alternatives ? page.alternatives() : [];
  return /* @__PURE__ */ jsxs("div", { className: "nd", children: [
    /* @__PURE__ */ jsx("style", { children: ND_CSS }),
    /* @__PURE__ */ jsx(NewHeader, {}),
    /* @__PURE__ */ jsxs("main", { children: [
      /* @__PURE__ */ jsx("section", { className: "hero", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
        /* @__PURE__ */ jsx("span", { className: "badge badge-alt", children: " " }),
        /* @__PURE__ */ jsx("h1", { children: page.h1 }),
        /* @__PURE__ */ jsx("p", { className: "lead", children: page.lead }),
        /* @__PURE__ */ jsx("a", { className: "btn btn-primary", href: "#projects", children: "View Projects" }),
        " ",
        /* @__PURE__ */ jsx("a", { className: "btn btn-wa", href: `https://wa.me/${WA}`, target: "_blank", rel: "noopener", children: "Chat on WhatsApp" })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "wrap", children: /* @__PURE__ */ jsx(Breadcrumbs, { items: [["Home", "/"], [page.h1, ""]] }) }),
      /* @__PURE__ */ jsx("section", { children: /* @__PURE__ */ jsx("div", { className: "wrap", dangerouslySetInnerHTML: { __html: page.intro(matches) } }) }),
      /* @__PURE__ */ jsx("section", { id: "projects", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
        /* @__PURE__ */ jsx("h2", { children: page.matchHeading }),
        matches.length > 0 ? /* @__PURE__ */ jsx("div", { className: "grid", children: matches.map((p) => /* @__PURE__ */ jsx(ProjectCard, { p }, p.slug)) }) : /* @__PURE__ */ jsx("p", { children: page.emptyText })
      ] }) }),
      alternatives.length > 0 && /* @__PURE__ */ jsx("section", { children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
        /* @__PURE__ */ jsx("h2", { children: page.altHeading }),
        /* @__PURE__ */ jsx("div", { className: "grid", children: alternatives.map((p) => /* @__PURE__ */ jsx(ProjectCard, { p }, p.slug)) })
      ] }) }),
      /* @__PURE__ */ jsx("section", { id: "enquire", children: /* @__PURE__ */ jsxs("div", { className: "wrap two-col", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { children: "Enquire Now" }),
          /* @__PURE__ */ jsx("p", { children: "Tell us which Eldeco project you're considering — we'll reply on WhatsApp with the latest price, floor plans and availability." }),
          /* @__PURE__ */ jsxs("p", { children: [
            "📞 Call: ",
            /* @__PURE__ */ jsxs("a", { href: `tel:+91${PHONE}`, children: [
              "+91 ",
              PHONE
            ] }),
            /* @__PURE__ */ jsx("br", {}),
            "💬 WhatsApp: ",
            /* @__PURE__ */ jsx("a", { href: `https://wa.me/${WA}`, target: "_blank", rel: "noopener", children: "Chat now" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("aside", { children: /* @__PURE__ */ jsx(EnquiryForm, { project: page.h1 }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx(NewFooter, {})
  ] });
}
function AreaPage({ area }) {
  return /* @__PURE__ */ jsx(AreaDesignPage, { area });
}
const AREAS = ["Noida", "Greater Noida", "Yamuna Expressway"];
function ProjectsPage() {
  const [q, setQ] = useState("");
  const [area, setArea] = useState("");
  const [status, setStatus] = useState("");
  const shown = useMemo(() => {
    const needle = q.toLowerCase();
    return PROJECTS.map((p) => {
      const txt = `${p.name} ${p.location} ${p.config} ${p.area}`.toLowerCase();
      const ok = (!needle || txt.includes(needle)) && (!area || p.area === area) && (!status || p.status === status);
      return { p, ok };
    });
  }, [q, area, status]);
  const shownCount = shown.filter((s) => s.ok).length;
  const countIn = (a) => PROJECTS.filter((p) => p.area === a).length;
  return /* @__PURE__ */ jsxs(NdPage, { active: "Projects", children: [
    /* @__PURE__ */ jsx("section", { className: "nd-hero", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx(NdCrumbs, { items: [["Home", "/"], ["All Eldeco Projects", ""]] }),
      /* @__PURE__ */ jsx("span", { className: "eyebrow", children: " " }),
      /* @__PURE__ */ jsx("h1", { children: "All Eldeco Group Projects in Noida, Greater Noida & Yamuna Expressway" }),
      /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
      /* @__PURE__ */ jsxs("p", { className: "lead", children: [
        "All ",
        PROJECTS.length,
        " Eldeco Group projects listed here — ",
        countIn("Noida"),
        " in Noida, ",
        countIn("Greater Noida"),
        " in Greater Noida and ",
        countIn("Yamuna Expressway"),
        " on Yamuna Expressway. Prices are on request; enquire on WhatsApp for the latest price, floor plans and availability."
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "nd-hero-btns", children: [
        /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: "#projects", children: "View Projects" }),
        /* @__PURE__ */ jsx("a", { className: "btn btn-outline", href: `https://wa.me/${WA}`, target: "_blank", rel: "noopener", children: "Chat on WhatsApp" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "nd-stats", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "nd-stat", children: [
        /* @__PURE__ */ jsx("b", { children: PROJECTS.length }),
        /* @__PURE__ */ jsx("span", { children: "Projects listed" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "nd-stat", children: [
        /* @__PURE__ */ jsx("b", { children: countIn("Noida") }),
        /* @__PURE__ */ jsx("span", { children: "In Noida" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "nd-stat", children: [
        /* @__PURE__ */ jsx("b", { children: countIn("Greater Noida") }),
        /* @__PURE__ */ jsx("span", { children: "In Greater Noida" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "nd-stat", children: [
        /* @__PURE__ */ jsx("b", { children: countIn("Yamuna Expressway") }),
        /* @__PURE__ */ jsx("span", { children: "On Yamuna Expressway" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "projects", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          "Eldeco Projects — ",
          PROJECTS.length,
          " Projects"
        ] }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx("p", { children: "Search by project or sector, or filter by location and status. Prices are on request for every project." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "nd-search", children: [
        /* @__PURE__ */ jsx("input", { type: "search", placeholder: "Search project, sector or configuration…", "aria-label": "Search projects", value: q, onChange: (e) => setQ(e.target.value) }),
        /* @__PURE__ */ jsxs("select", { "aria-label": "Filter by location", value: area, onChange: (e) => setArea(e.target.value), children: [
          /* @__PURE__ */ jsx("option", { value: "", children: "All Areas" }),
          AREAS.map((a) => /* @__PURE__ */ jsx("option", { children: a }, a))
        ] }),
        /* @__PURE__ */ jsxs("select", { "aria-label": "Filter by status", value: status, onChange: (e) => setStatus(e.target.value), children: [
          /* @__PURE__ */ jsx("option", { value: "", children: "All Status" }),
          /* @__PURE__ */ jsx("option", { children: "New Launch" }),
          /* @__PURE__ */ jsx("option", { children: "Ongoing" }),
          /* @__PURE__ */ jsx("option", { children: "Completed" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "nd-count", role: "status", children: [
        shownCount,
        " project",
        shownCount === 1 ? "" : "s",
        " found"
      ] }),
      shownCount > 0 ? /* @__PURE__ */ jsx("div", { className: "nd-grid", children: shown.map(({ p, ok }) => /* @__PURE__ */ jsxs("article", { className: "nd-card", style: ok ? void 0 : { display: "none" }, children: [
        /* @__PURE__ */ jsxs("div", { className: "nd-card-img", children: [
          /* @__PURE__ */ jsx("img", { loading: "lazy", src: p.images.hero, alt: `${p.name}, ${p.location} — Eldeco Group residential project` }),
          /* @__PURE__ */ jsx("span", { className: "nd-badge", children: p.status })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "nd-card-body", children: [
          /* @__PURE__ */ jsx("h3", { children: p.name }),
          /* @__PURE__ */ jsxs("p", { className: "nd-card-meta", children: [
            "📍 ",
            p.location
          ] }),
          /* @__PURE__ */ jsx("p", { className: "nd-card-meta", children: p.config }),
          /* @__PURE__ */ jsx("div", { className: "nd-card-price", children: /* @__PURE__ */ jsx("a", { href: "#enquire", children: "Price on Request" }) }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: `/projects/${p.slug}.html`, children: "View Details →" })
        ] })
      ] }, p.slug)) }) : /* @__PURE__ */ jsxs("div", { className: "nd-empty", children: [
        /* @__PURE__ */ jsx("h3", { children: "No projects match your search" }),
        /* @__PURE__ */ jsx("p", { children: "Try a different sector or configuration — or ask us on WhatsApp, we'll find the right Eldeco home for you." }),
        /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: `https://wa.me/${WA}`, target: "_blank", rel: "noopener", children: "Ask on WhatsApp" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "enquire", className: "nd-cream", children: /* @__PURE__ */ jsxs("div", { className: "wrap nd-enquire-grid", children: [
      /* @__PURE__ */ jsxs("div", { className: "nd-enquire-copy", children: [
        /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "Enquire Now" }),
        /* @__PURE__ */ jsx("h2", { children: "Find Your Next Home with Confidence" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx("p", { children: "Tell us which Eldeco project you're considering — we'll reply on WhatsApp with the latest price, floor plans and availability." }),
        /* @__PURE__ */ jsxs("ul", { className: "nd-checks", children: [
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("i", { children: "✓" }),
            " Request Price & Floor Plans"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("i", { children: "✓" }),
            " Check Unit Availability"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("i", { children: "✓" }),
            " Schedule a Site Visit"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          "📞 Call: ",
          /* @__PURE__ */ jsxs("a", { href: `tel:+91${PHONE}`, children: [
            "+91 ",
            PHONE
          ] }),
          /* @__PURE__ */ jsx("br", {}),
          "💬 WhatsApp: ",
          /* @__PURE__ */ jsx("a", { href: `https://wa.me/${WA}`, target: "_blank", rel: "noopener", children: "Chat now" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("aside", { className: "nd-form-card", children: /* @__PURE__ */ jsx(EnquiryForm, { project: "General Enquiry — Eldeco Projects" }) })
    ] }) })
  ] });
}
function BlogListPage() {
  return /* @__PURE__ */ jsxs(NdPage, { active: "Blogs", children: [
    /* @__PURE__ */ jsx("section", { className: "nd-hero", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx(NdCrumbs, { items: [["Home", "/"], ["Blogs", ""]] }),
      /* @__PURE__ */ jsx("span", { className: "eyebrow", children: " " }),
      /* @__PURE__ */ jsx("h1", { children: "Eldeco Group Project Blogs" }),
      /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
      /* @__PURE__ */ jsx("p", { className: "lead", children: "Project overviews, launch updates and buying guides for Eldeco projects in Noida, Greater Noida and on the Yamuna Expressway — with verified details only." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { children: /* @__PURE__ */ jsx("div", { className: "wrap", children: /* @__PURE__ */ jsx("div", { className: "nd-grid-3", children: BLOGS.map((b) => /* @__PURE__ */ jsxs("article", { className: "nd-card", children: [
      /* @__PURE__ */ jsx("div", { className: "nd-card-img", children: /* @__PURE__ */ jsx("img", { loading: "lazy", src: b.cover, alt: b.coverAlt }) }),
      /* @__PURE__ */ jsxs("div", { className: "nd-card-body", children: [
        /* @__PURE__ */ jsx("p", { className: "nd-card-meta", children: b.dateLabel }),
        /* @__PURE__ */ jsx("h3", { children: b.title }),
        /* @__PURE__ */ jsx("p", { children: b.excerpt }),
        /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: `/blogs/${b.slug}.html`, children: "Read Blog →" })
      ] })
    ] }, b.slug)) }) }) })
  ] });
}
function BlogPostPage({ post }) {
  return /* @__PURE__ */ jsxs(NdPage, { active: "Blogs", children: [
    /* @__PURE__ */ jsx("section", { className: "nd-hero", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx(NdCrumbs, { items: [["Home", "/"], ["Blogs", "/blogs.html"], [post.title, ""]] }),
      /* @__PURE__ */ jsx("span", { className: "eyebrow", children: " " }),
      /* @__PURE__ */ jsx("h1", { children: post.title }),
      /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
      /* @__PURE__ */ jsx("p", { className: "lead", children: post.dateLabel })
    ] }) }),
    /* @__PURE__ */ jsx("section", { children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "nd-prose", children: [
        /* @__PURE__ */ jsx("img", { className: "nd-cover", src: post.cover, alt: post.coverAlt }),
        /* @__PURE__ */ jsx("div", { dangerouslySetInnerHTML: { __html: post.bodyHtml } })
      ] }),
      post.faqs && post.faqs.length > 0 && /* @__PURE__ */ jsxs("div", { className: "nd-faq", children: [
        /* @__PURE__ */ jsxs("div", { className: "sec-head", style: { marginTop: 48 }, children: [
          /* @__PURE__ */ jsx("h2", { children: "Frequently Asked Questions" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" })
        ] }),
        post.faqs.map((f) => /* @__PURE__ */ jsxs("div", { className: "nd-faq-item", children: [
          /* @__PURE__ */ jsx("h3", { children: f.q }),
          /* @__PURE__ */ jsx("p", { children: f.a })
        ] }, f.q))
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "enquire", className: "nd-cream", children: /* @__PURE__ */ jsxs("div", { className: "wrap nd-enquire-grid", children: [
      /* @__PURE__ */ jsxs("div", { className: "nd-enquire-copy", children: [
        /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "Enquire Now" }),
        /* @__PURE__ */ jsx("h2", { children: "Find Your Next Home with Confidence" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx("p", { children: "Tell us which Eldeco project you're considering — we'll reply on WhatsApp with the latest price, floor plans and availability." }),
        /* @__PURE__ */ jsxs("ul", { className: "nd-checks", children: [
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("i", { children: "✓" }),
            " Request Price & Floor Plans"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("i", { children: "✓" }),
            " Check Unit Availability"
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("i", { children: "✓" }),
            " Schedule a Site Visit"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          "📞 Call: ",
          /* @__PURE__ */ jsxs("a", { href: `tel:+91${PHONE}`, children: [
            "+91 ",
            PHONE
          ] }),
          /* @__PURE__ */ jsx("br", {}),
          "💬 WhatsApp: ",
          /* @__PURE__ */ jsx("a", { href: `https://wa.me/${WA}`, target: "_blank", rel: "noopener", children: "Chat now" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("aside", { className: "nd-form-card", children: /* @__PURE__ */ jsx(EnquiryForm, { project: post.title }) })
    ] }) })
  ] });
}
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const WA_LINK = wa("Hi, I want details of Eldeco projects in Noida / Greater Noida / Yamuna Expressway.");
const AB_CSS = `
.ab-hero{display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);background:#f7f4ec}
.ab-hero-copy{padding:56px 48px 56px max(24px,calc((100vw - 1240px)/2));display:flex;flex-direction:column;justify-content:center}
.ab-hero-copy h1{font-size:3.6rem;line-height:1.08;margin:18px 0 0}
.ab-hero-copy h2{font-size:2rem;line-height:1.25;margin:26px 0 0}
.ab-hero-copy p{font-size:1.08rem;line-height:1.65;max-width:560px}
.ab-hero-btns{display:flex;gap:16px;flex-wrap:wrap;margin-top:24px}
.ab-hero-note{border-left:3px solid var(--gold);padding-left:14px;margin-top:36px;font-size:.98rem}
.ab-photo{position:relative;min-height:520px}
.ab-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ab-illus{position:absolute;right:16px;bottom:14px;background:rgba(5,61,42,.82);color:#fff;padding:6px 14px;border-radius:8px;font-size:.85rem;font-style:italic;z-index:2}
.ab-split{display:grid;grid-template-columns:minmax(0,44fr) minmax(0,56fr);gap:56px;align-items:center}
.ab-split.rev{grid-template-columns:minmax(0,56fr) minmax(0,44fr)}
.ab-img{position:relative;border-radius:16px;overflow:hidden}
.ab-img img{width:100%;height:520px;object-fit:cover}
.ab-copy h2{font-size:2.7rem;margin:0;line-height:1.15}
.ab-copy .sub{color:#a8841c;font-style:italic;font-family:Marcellus,Georgia,serif;font-size:1.35rem;margin:10px 0 18px}
.ab-copy p{font-size:1.06rem;line-height:1.7}
.ab-icons3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:30px 0;text-align:center}
.ab-icons3>div{padding:6px 14px}
.ab-icons3>div+div{border-left:1px solid #ddd3ae}
.ab-icons3 svg,.ab-help svg{width:54px;height:54px;stroke:#a8841c;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.ab-icons3 b{display:block;font-family:Marcellus,Georgia,serif;font-weight:400;color:var(--g);font-size:1.2rem;margin-top:8px;line-height:1.3}
.ab-link{color:var(--g);font-weight:700;text-decoration:underline;text-underline-offset:4px}
.ab-note{font-style:italic;color:var(--muted);font-size:.95rem}
.ab-numbers{background:var(--dark);color:#fff;padding:60px 0 0}
.ab-numbers h2{color:#fff;text-align:center;font-size:2.9rem;margin:0}
.ab-numbers .lead{text-align:center;font-size:1.08rem}
.ab-num-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:40px 0 26px}
.ab-num{text-align:center;padding:6px 16px}
.ab-num+.ab-num{border-left:1px solid rgba(255,255,255,.35)}
.ab-num svg{width:52px;height:52px;stroke:#e8c877;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.ab-num b{display:block;font-family:Marcellus,Georgia,serif;font-weight:400;color:#e8c877;font-size:3rem;margin:8px 0 4px}
.ab-num span{font-size:1.02rem;line-height:1.4;display:block}
.ab-numbers .fig{text-align:center;padding-bottom:34px;margin:0}
.ab-wide{position:relative}
.ab-wide img{width:100%;height:340px;object-fit:cover}
.ab-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}
.ab-card{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 4px 18px rgba(6,78,53,.06);display:flex;flex-direction:column}
.ab-card .ph{position:relative}
.ab-card .ph img{width:100%;height:230px;object-fit:cover}
.ab-card-body{padding:22px;display:flex;flex-direction:column;gap:8px;flex:1}
.ab-card-body h3{font-size:1.65rem;margin:0;line-height:1.2}
.ab-card-body p{margin:0;line-height:1.65;color:#33463c}
.ab-count{color:#a8841c;font-weight:700;text-align:center;border-top:1px solid #e7ddba;border-bottom:1px solid #e7ddba;padding:10px;margin-top:auto}
.ab-card .btn{width:100%;margin-top:14px}
.ab-help{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));text-align:center}
.ab-help>div{padding:8px 22px}
.ab-help>div+div{border-left:1px solid #ddd3ae}
.ab-help h3{font-size:1.5rem;margin:12px 0 8px}
.ab-help p{margin:0;line-height:1.6;color:#33463c}
.ab-loc{background:var(--dark);color:#fff}
.ab-loc-grid{display:grid;grid-template-columns:minmax(0,1fr) repeat(3,minmax(0,1.25fr));gap:26px;align-items:stretch}
.ab-loc-copy h2{color:#fff;font-size:2.7rem;margin:0;line-height:1.15}
.ab-loc-copy p{line-height:1.65;font-size:1.05rem}
.ab-adv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin:26px 0}
.ab-adv>div{padding:16px 20px 16px 0}
.ab-adv>div:nth-child(even){border-left:1px solid #ddd3ae;padding-left:20px}
.ab-adv svg{width:44px;height:44px;stroke:#a8841c;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;float:left;margin-right:14px}
.ab-adv h3{font-size:1.35rem;margin:0 0 6px}
.ab-adv p{margin:0;line-height:1.55;color:#33463c;overflow:hidden}
.ab-form-wrap{display:grid;grid-template-columns:minmax(0,42fr) minmax(0,58fr);border:1px solid var(--line);border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 8px 28px rgba(6,78,53,.08)}
.ab-form-dark{background:var(--dark);color:#fff;padding:44px 40px}
.ab-form-dark h2{color:#fff;font-size:2.6rem;margin:0;line-height:1.15}
.ab-form-dark p{line-height:1.65;font-size:1.05rem}
.ab-form-dark .row{display:flex;gap:18px;align-items:flex-start;padding:20px 0;border-bottom:1px solid rgba(232,200,119,.5)}
.ab-form-dark .row:last-of-type{border-bottom:0}
.ab-form-dark svg{width:40px;height:40px;stroke:#e8c877;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex:none}
.ab-form-dark h3{color:#fff;font-size:1.5rem;margin:0 0 6px}
.ab-form-dark a{color:#fff}
.ab-phone{font-size:1.7rem;font-weight:800;letter-spacing:.5px}
.ab-form{padding:40px}
.ab-form h2{font-size:2.3rem;margin:0}
.ab-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:20px}
.ab-form label{display:grid;gap:6px;font-weight:600;font-size:.95rem}
.ab-form .full{grid-column:1/-1}
.ab-form input,.ab-form select,.ab-form textarea{width:100%;padding:13px 14px;border:1.5px solid #c8d2c6;border-radius:8px;font:inherit;font-size:1rem;background:#fff;color:var(--ink)}
.ab-form .consent{display:flex;gap:10px;align-items:flex-start;font-weight:400;font-size:.95rem;margin-top:16px}
.ab-form .consent input{width:auto;margin-top:3px}
.ab-form button[type=submit]{width:100%;background:var(--g);color:#fff;border:1.5px solid var(--g);border-radius:8px;padding:15px 26px;font:inherit;font-weight:700;font-size:1.05rem;cursor:pointer;margin-top:18px}
.ab-form button[type=submit]:hover{background:var(--g2)}
.ab-faq-grid{display:grid;grid-template-columns:minmax(0,64fr) minmax(0,36fr);gap:30px;align-items:start}
.ab-faq{border:1px solid var(--line);border-radius:14px;background:#fff;overflow:hidden}
.ab-faq-item{border-bottom:1px solid var(--line)}
.ab-faq-item:last-child{border-bottom:0}
.ab-faq-q{width:100%;background:none;border:0;font:inherit;text-align:left;padding:20px 24px;display:flex;justify-content:space-between;gap:16px;cursor:pointer;font-family:Marcellus,Georgia,serif;font-size:1.3rem;color:var(--ink)}
.ab-faq-q span{color:#a8841c;font-size:1.5rem;line-height:1}
.ab-faq-a{padding:0 24px 20px;line-height:1.65;color:#33463c}
.ab-speak{background:var(--dark);color:#fff;border-radius:14px;padding:34px;text-align:center}
.ab-speak h3{color:#fff;font-size:2rem;margin:0 0 12px}
.ab-speak p{line-height:1.65}
.ab-speak .btn{width:100%;margin-top:14px}
.ab-disclaimer{border:1px solid #ddd3ae;border-radius:14px;padding:30px 34px;background:#fbf9f2;margin-top:30px}
.ab-disclaimer h3{font-size:1.8rem;margin:0 0 10px}
.ab-disclaimer p{line-height:1.7;margin:0 0 14px}
.ab-disclaimer a{color:var(--g);font-weight:700;text-decoration:underline;text-underline-offset:3px;margin-right:22px}
@media(max-width:1100px){.ab-loc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ab-help{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 0}.ab-help>div:nth-child(odd){border-left:0}}
@media(max-width:900px){
 .ab-hero{grid-template-columns:minmax(0,1fr)}
 .ab-hero-copy{padding:44px 24px}
 .ab-hero-copy h1{font-size:2.6rem}
 .ab-photo{min-height:320px}
 .ab-split,.ab-split.rev{grid-template-columns:minmax(0,1fr);gap:30px}
 .ab-img img{height:340px}
 .ab-cards{grid-template-columns:minmax(0,1fr)}
 .ab-num-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 0}
 .ab-num:nth-child(odd){border-left:0}
 .ab-form-wrap{grid-template-columns:minmax(0,1fr)}
 .ab-faq-grid{grid-template-columns:minmax(0,1fr)}
 .ab-loc-grid{grid-template-columns:minmax(0,1fr)}
}
@media(max-width:640px){
 .ab-form-grid{grid-template-columns:minmax(0,1fr)}
 .ab-form{padding:26px 20px}
 .ab-form-dark{padding:32px 24px}
 .ab-help{grid-template-columns:minmax(0,1fr)}
 .ab-help>div{border-left:0}
 .ab-adv{grid-template-columns:minmax(0,1fr)}
 .ab-adv>div:nth-child(even){border-left:0;padding-left:0}
 .ab-icons3{grid-template-columns:minmax(0,1fr);gap:18px}
 .ab-icons3>div+div{border-left:0}
 .ab-copy h2,.ab-numbers h2{font-size:2.1rem}
}
`;
const I = {
  building: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 48 48", children: /* @__PURE__ */ jsx("path", { d: "M10 42V14l14-6v34M24 42V20l14 5v17M6 42h36M15 16h4M15 23h4M15 30h4M30 28h4M30 35h4" }) }),
  homes: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 48 48", children: /* @__PURE__ */ jsx("path", { d: "M8 26 24 12l16 14M13 23v17h22V23M20 40V30h8v10" }) }),
  commercial: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 48 48", children: /* @__PURE__ */ jsx("path", { d: "M8 42V18h18v24M26 42V8h14v34M4 42h40M13 25h4M13 32h4M32 16h4M32 23h4M32 30h4" }) }),
  calendar: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 48 48", children: [
    /* @__PURE__ */ jsx("rect", { x: "7", y: "10", width: "34", height: "32", rx: "3" }),
    /* @__PURE__ */ jsx("path", { d: "M7 19h34M15 6v8M33 6v8M14 27h4M22 27h4M30 27h4M14 34h4M22 34h4" })
  ] }),
  pin: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 48 48", children: [
    /* @__PURE__ */ jsx("path", { d: "M24 42S10 29 10 18a14 14 0 0 1 28 0c0 11-14 24-14 24Z" }),
    /* @__PURE__ */ jsx("circle", { cx: "24", cy: "18", r: "5" })
  ] }),
  people: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 48 48", children: [
    /* @__PURE__ */ jsx("circle", { cx: "24", cy: "15", r: "6" }),
    /* @__PURE__ */ jsx("circle", { cx: "10", cy: "19", r: "5" }),
    /* @__PURE__ */ jsx("circle", { cx: "38", cy: "19", r: "5" }),
    /* @__PURE__ */ jsx("path", { d: "M12 42c0-7 5-11 12-11s12 4 12 11M2 40c0-5 3-8 8-9M46 40c0-5-3-8-8-9" })
  ] }),
  tag: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 48 48", children: [
    /* @__PURE__ */ jsx("path", { d: "M8 8h18l14 14-18 18L8 26Z" }),
    /* @__PURE__ */ jsx("circle", { cx: "16", cy: "16", r: "3" }),
    /* @__PURE__ */ jsx("path", { d: "M25 20h7M25 26h5" })
  ] }),
  plan: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 48 48", children: /* @__PURE__ */ jsx("path", { d: "M8 10h32v28H8zM8 24h14M22 24v14M30 10v10h10" }) }),
  coins: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 48 48", children: [
    /* @__PURE__ */ jsx("ellipse", { cx: "18", cy: "14", rx: "11", ry: "5" }),
    /* @__PURE__ */ jsx("path", { d: "M7 14v16c0 3 5 5 11 5s11-2 11-5V14M29 24c6 0 12 2 12 6v6c0 3-5 5-12 5" })
  ] }),
  phone: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 48 48", children: /* @__PURE__ */ jsx("path", { d: "M12 6h8l3 11-6 5c3 6 7 10 13 13l5-6 11 3v8c0 2-2 4-4 4C24 42 6 24 6 10c0-2 2-4 6-4Z", transform: "scale(.92) translate(2 2)" }) }),
  chat: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 48 48", children: [
    /* @__PURE__ */ jsx("path", { d: "M8 10h32v22H20l-9 8v-8H8Z" }),
    /* @__PURE__ */ jsx("circle", { cx: "17", cy: "21", r: "1.6" }),
    /* @__PURE__ */ jsx("circle", { cx: "24", cy: "21", r: "1.6" }),
    /* @__PURE__ */ jsx("circle", { cx: "31", cy: "21", r: "1.6" })
  ] })
};
function AdvisoryForm({ title, showProject = false, submitLabel = "Send Enquiry" }) {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  async function onSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const fd = new FormData(formRef.current);
    const project = (fd.get("project") || "").toString() || "General Enquiry — Eldeco Projects";
    const loc2 = (fd.get("location") || "").toString();
    const conf = (fd.get("configuration") || "").toString();
    const msg = (fd.get("message") || "").toString();
    const d = {
      name: (fd.get("name") || "").toString(),
      phone: (fd.get("phone") || "").toString(),
      email: (fd.get("email") || "").toString(),
      interest: [loc2, conf].filter(Boolean).join(" — "),
      message: [
        loc2 ? `Preferred Location: ${loc2}` : "",
        showProject ? `Interested Project: ${project}` : "",
        conf ? `Configuration: ${conf}` : "",
        msg,
        fd.get("consent") ? "Consent: Yes — call/SMS/email/WhatsApp." : ""
      ].filter(Boolean).join(" | ")
    };
    setSending(true);
    const ok = await sendEnquiryEmail(project, d);
    trackConversion("generate_lead", { project });
    if (ok) {
      showToast("Thank you! Your enquiry has been sent — our team will contact you shortly.");
      formRef.current.reset();
    } else {
      showToast("Couldn't send online — opening WhatsApp…");
      window.open(enquiryWhatsAppUrl(project, d), "_blank");
    }
    setSending(false);
  }
  return /* @__PURE__ */ jsxs("form", { ref: formRef, className: "ab-form", onSubmit, children: [
    /* @__PURE__ */ jsx("h2", { children: title }),
    /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
    /* @__PURE__ */ jsxs("div", { className: "ab-form-grid", children: [
      /* @__PURE__ */ jsxs("label", { children: [
        "Full Name *",
        /* @__PURE__ */ jsx("input", { type: "text", name: "name", required: true, placeholder: "Enter your full name", autoComplete: "name" })
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        "Mobile Number *",
        /* @__PURE__ */ jsx("input", { type: "tel", name: "phone", required: true, pattern: "[0-9+\\- ]{10,15}", minLength: "10", placeholder: "Enter your mobile number", autoComplete: "tel" })
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        "Email (Optional)",
        /* @__PURE__ */ jsx("input", { type: "email", name: "email", placeholder: "Enter your email", autoComplete: "email" })
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        "Preferred Location *",
        /* @__PURE__ */ jsxs("select", { name: "location", required: true, defaultValue: "", children: [
          /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Select preferred location" }),
          /* @__PURE__ */ jsx("option", { children: "Noida" }),
          /* @__PURE__ */ jsx("option", { children: "Greater Noida" }),
          /* @__PURE__ */ jsx("option", { children: "Yamuna Expressway" })
        ] })
      ] }),
      showProject && /* @__PURE__ */ jsxs("label", { children: [
        "Interested Project *",
        /* @__PURE__ */ jsxs("select", { name: "project", required: true, defaultValue: "", children: [
          /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Select interested project" }),
          /* @__PURE__ */ jsx("option", { children: "General Enquiry — Eldeco Projects" }),
          PROJECTS.map((p) => /* @__PURE__ */ jsx("option", { value: p.name, children: p.name }, p.slug))
        ] })
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        "Interested In / Configuration *",
        /* @__PURE__ */ jsxs("select", { name: "configuration", required: true, defaultValue: "", children: [
          /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Select configuration" }),
          /* @__PURE__ */ jsx("option", { children: "2 BHK" }),
          /* @__PURE__ */ jsx("option", { children: "3 BHK" }),
          /* @__PURE__ */ jsx("option", { children: "4 BHK" }),
          /* @__PURE__ */ jsx("option", { children: "Penthouse / Duplex" }),
          /* @__PURE__ */ jsx("option", { children: "Other" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("label", { className: "full", children: [
        "Message (Optional)",
        /* @__PURE__ */ jsx("textarea", { name: "message", rows: "3", placeholder: "Tell us about your requirement (optional)" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("label", { className: "consent", children: [
      /* @__PURE__ */ jsx("input", { type: "checkbox", name: "consent", required: true }),
      /* @__PURE__ */ jsx("span", { children: "I agree to be contacted about my property enquiry." })
    ] }),
    /* @__PURE__ */ jsx("button", { type: "submit", disabled: sending, children: sending ? "Sending…" : submitLabel })
  ] });
}
const LOCATIONS = [
  { name: "Noida", img: "/assets/images/about/loc-noida.webp", href: "/areas/noida.html", count: 11, text: "Explore Eldeco developments in Sector 150, Sector 119, Sector 93A and Sector 48." },
  { name: "Greater Noida", img: "/assets/images/about/loc-gn.webp", href: "/areas/greater-noida.html", count: 9, text: "Discover residential options in Sector 12, Omicron 1A, Sigma 3 and established localities." },
  { name: "Yamuna Expressway", img: "/assets/images/about/loc-ye.webp", href: "/areas/yamuna-expressway.html", count: 3, text: "Explore Sector 22D developments including Echoes of Eden, Whispers of Wonder and Ballads of Bliss." }
];
function AboutPage() {
  return /* @__PURE__ */ jsxs(NdPage, { children: [
    /* @__PURE__ */ jsx("style", { children: AB_CSS }),
    /* @__PURE__ */ jsxs("section", { className: "ab-hero", style: { padding: 0 }, children: [
      /* @__PURE__ */ jsxs("div", { className: "ab-hero-copy", children: [
        /* @__PURE__ */ jsx(NdCrumbs, { items: [["Home", "/"], ["About Eldeco Group", ""]] }),
        /* @__PURE__ */ jsx("h1", { children: "About Eldeco Group" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx("h2", { children: "Exploring Four Decades of Real Estate Development" }),
        /* @__PURE__ */ jsx("p", { children: "Discover Eldeco Group’s development journey and explore its residential projects across Noida, Greater Noida and the Yamuna Expressway." }),
        /* @__PURE__ */ jsxs("div", { className: "ab-hero-btns", children: [
          /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: "/projects.html", children: "Explore Projects" }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-outline", href: "#advisory", children: "Know About Our Advisory" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "ab-hero-note", children: "Independent property guide — not the official Eldeco Group website." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ab-photo", children: [
        /* @__PURE__ */ jsx("img", { src: "/assets/images/about/hero.webp", alt: "Eldeco residential towers with landscaped greens" }),
        /* @__PURE__ */ jsx("span", { className: "ab-illus", children: "Illustrative architecture" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { children: /* @__PURE__ */ jsxs("div", { className: "wrap ab-split", children: [
      /* @__PURE__ */ jsxs("div", { className: "ab-img", children: [
        /* @__PURE__ */ jsx("img", { src: "/assets/images/about/journey.webp", alt: "Eldeco residential community with gardens" }),
        /* @__PURE__ */ jsx("span", { className: "ab-illus", children: "Illustrative architecture" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ab-copy", children: [
        /* @__PURE__ */ jsx("div", { className: "gold-rule", style: { marginTop: 0 } }),
        /* @__PURE__ */ jsx("h2", { children: "The Eldeco Group Journey" }),
        /* @__PURE__ */ jsx("p", { className: "sub", children: "A legacy of real estate development since 1985" }),
        /* @__PURE__ */ jsx("p", { children: "Eldeco Group has been part of North India’s real estate landscape since 1985, with a portfolio spanning residential apartments, townships and commercial developments." }),
        /* @__PURE__ */ jsx("p", { children: "Its presence includes Lucknow, Noida, Greater Noida and other North Indian cities. This property guide focuses on residential projects across Noida, Greater Noida and the Yamuna Expressway." }),
        /* @__PURE__ */ jsxs("div", { className: "ab-icons3", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            I.building,
            /* @__PURE__ */ jsx("b", { children: "Residential Communities" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            I.homes,
            /* @__PURE__ */ jsx("b", { children: "Integrated Townships" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            I.commercial,
            /* @__PURE__ */ jsx("b", { children: "Commercial Developments" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("a", { className: "ab-link", href: "/projects.html", children: "Explore Eldeco Projects →" }),
        /* @__PURE__ */ jsx("p", { className: "ab-note", children: "Developer background based on information listed on the existing About page." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "ab-numbers", style: { paddingBottom: 0 }, children: [
      /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
        /* @__PURE__ */ jsx("h2", { children: "Eldeco Group in Numbers" }),
        /* @__PURE__ */ jsx("p", { className: "lead", children: "A look at the developer’s scale and residential development journey." }),
        /* @__PURE__ */ jsxs("div", { className: "ab-num-grid", children: [
          /* @__PURE__ */ jsxs("div", { className: "ab-num", children: [
            I.calendar,
            /* @__PURE__ */ jsx("b", { children: "40+" }),
            /* @__PURE__ */ jsx("span", { children: "Years of Real Estate Experience" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "ab-num", children: [
            I.building,
            /* @__PURE__ */ jsx("b", { children: "200+" }),
            /* @__PURE__ */ jsx("span", { children: "Projects Delivered" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "ab-num", children: [
            I.pin,
            /* @__PURE__ */ jsx("b", { children: "20+" }),
            /* @__PURE__ */ jsx("span", { children: "Cities" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "ab-num", children: [
            I.people,
            /* @__PURE__ */ jsx("b", { children: "30,000+" }),
            /* @__PURE__ */ jsx("span", { children: "Families" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "fig", children: "Figures reported by Eldeco Group on its official website." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ab-wide", children: [
        /* @__PURE__ */ jsx("img", { src: "/assets/images/about/numbers.webp", alt: "Eldeco residential development with landscaped greens" }),
        /* @__PURE__ */ jsx("span", { className: "ab-illus", children: "Illustrative architecture" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
        /* @__PURE__ */ jsx("h2", { children: "Design Philosophy & Development Approach" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx("p", { children: "Eldeco Group’s stated vision focuses on well-designed spaces, quality and long-term value." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "ab-cards", children: [
        ["philosophy-1", "Thoughtful Architecture", "Explore distinctive residential designs and functional layouts suited to everyday living."],
        ["philosophy-2", "Green & Healthy Living", "Discover how open spaces and landscaped surroundings feature in selected developments."],
        ["philosophy-3", "Quality & Everyday Comfort", "Review project-specific specifications, amenities and home layouts before making a choice."]
      ].map(([img, t, d]) => /* @__PURE__ */ jsxs("article", { className: "ab-card", children: [
        /* @__PURE__ */ jsx("div", { className: "ph", children: /* @__PURE__ */ jsx("img", { src: `/assets/images/about/${img}.webp`, alt: t }) }),
        /* @__PURE__ */ jsxs("div", { className: "ab-card-body", children: [
          /* @__PURE__ */ jsx("h3", { children: t }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule", style: { margin: "4px 0" } }),
          /* @__PURE__ */ jsx("p", { children: d })
        ] })
      ] }, img)) }),
      /* @__PURE__ */ jsx("p", { className: "ab-note", style: { textAlign: "center", marginTop: 22 }, children: " ry. Features vary by project." }),
      /* @__PURE__ */ jsx("p", { style: { textAlign: "center" }, children: /* @__PURE__ */ jsx("a", { className: "ab-link", href: "/projects.html", children: "Explore Residential Projects" }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "nd-cream", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
        /* @__PURE__ */ jsx("h2", { children: "Explore Eldeco Projects by Location" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx("p", { children: "Discover residential developments across Noida, Greater Noida and the Yamuna Expressway." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "ab-cards", children: LOCATIONS.map((l) => /* @__PURE__ */ jsxs("article", { className: "ab-card", children: [
        /* @__PURE__ */ jsxs("div", { className: "ph", children: [
          /* @__PURE__ */ jsx("img", { src: l.img, alt: `Eldeco projects in ${l.name}` }),
          /* @__PURE__ */ jsx("span", { className: "ab-illus", children: " " })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "ab-card-body", children: [
          /* @__PURE__ */ jsx("h3", { children: l.name }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule", style: { margin: "4px 0" } }),
          /* @__PURE__ */ jsx("p", { children: l.text }),
          /* @__PURE__ */ jsxs("div", { className: "ab-count", children: [
            l.count,
            " projects listed"
          ] }),
          /* @__PURE__ */ jsxs("a", { className: "btn btn-solid", href: l.href, children: [
            "Explore ",
            l.name,
            " Projects"
          ] })
        ] })
      ] }, l.name)) }),
      /* @__PURE__ */ jsx("p", { className: "ab-note", style: { textAlign: "center", marginTop: 22 }, children: "Project counts refer to listings on this property guide. Images are illustrative." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "advisory", children: /* @__PURE__ */ jsxs("div", { className: "wrap ab-split rev", children: [
      /* @__PURE__ */ jsxs("div", { className: "ab-copy", children: [
        /* @__PURE__ */ jsx("h2", { children: "Your Property Advisory & Homebuying Support" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx("p", { children: "eldecogrp.com is an independent property guide that helps buyers explore Eldeco projects in Noida, Greater Noida and along the Yamuna Expressway. We assist with project comparisons, pricing enquiries and planned site visits." }),
        /* @__PURE__ */ jsxs("div", { className: "ab-adv", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            I.building,
            /* @__PURE__ */ jsx("h3", { children: "Project Shortlisting" }),
            /* @__PURE__ */ jsx("p", { children: "Compare locations and home configurations." })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            I.coins,
            /* @__PURE__ */ jsx("h3", { children: "Price & Payment Guidance" }),
            /* @__PURE__ */ jsx("p", { children: "Request current cost sheets and payment details." })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            I.plan,
            /* @__PURE__ */ jsx("h3", { children: "Floor Plans & Project Information" }),
            /* @__PURE__ */ jsx("p", { children: "Understand layouts and project specifications." })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            I.calendar,
            /* @__PURE__ */ jsx("h3", { children: "Guided Site Visits" }),
            /* @__PURE__ */ jsx("p", { children: "Arrange a visit based on your preferences." })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "ab-hero-btns", children: [
          /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: "#enquire", children: "Speak to Our Property Advisor" }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-outline", href: WA_LINK, target: "_blank", rel: "noopener", children: "Chat on WhatsApp" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "ab-hero-note", children: "Independent advisory website — not the official Eldeco Group website." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ab-img", children: [
        /* @__PURE__ */ jsx("img", { src: "/assets/images/about/advisory.webp", alt: "Property advisor discussing a floor plan with homebuyers" }),
        /* @__PURE__ */ jsx("span", { className: "ab-illus", children: " " })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "enquire", style: { paddingTop: 0 }, children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "ab-form-wrap", children: [
        /* @__PURE__ */ jsxs("div", { className: "ab-form-dark", children: [
          /* @__PURE__ */ jsx("h2", { children: "Let’s Find Your Next Home" }),
          /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
          /* @__PURE__ */ jsx("p", { children: "Explore Eldeco residential projects in Noida, Greater Noida and the Yamuna Expressway with our property advisory team." }),
          /* @__PURE__ */ jsxs("div", { className: "ab-icons3", style: { textAlign: "center" }, children: [
            /* @__PURE__ */ jsxs("div", { children: [
              I.building,
              /* @__PURE__ */ jsx("b", { style: { color: "#fff" }, children: "Project Information" })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              I.tag,
              /* @__PURE__ */ jsx("b", { style: { color: "#fff" }, children: "Price & Availability" })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              I.calendar,
              /* @__PURE__ */ jsx("b", { style: { color: "#fff" }, children: "Site Visit Assistance" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Speak to Our Property Advisor" }),
          /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("a", { className: "ab-phone", href: `tel:+91${PHONE}`, children: "+91 87997 56026" }) }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-wa", href: WA_LINK, target: "_blank", rel: "noopener", children: "Chat on WhatsApp" })
        ] }),
        /* @__PURE__ */ jsx(AdvisoryForm, { title: "Get in Touch" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ab-disclaimer", children: [
        /* @__PURE__ */ jsx("h3", { children: "About This Website" }),
        /* @__PURE__ */ jsx("p", { children: "eldecogrp.com is an independent property advisory website and is not the official Eldeco Group website. Project details, prices, availability and images are for reference and should be independently verified before purchase." }),
        /* @__PURE__ */ jsx("a", { href: "https://www.eldecogroup.com/", target: "_blank", rel: "noopener", children: "Official Eldeco Group Website" }),
        /* @__PURE__ */ jsx("a", { href: "https://www.up-rera.in/", target: "_blank", rel: "noopener", children: "Verify Project Details on UP RERA" })
      ] })
    ] }) })
  ] });
}
const CONTACT_FAQS = [
  { q: "How can I enquire about Eldeco projects?", a: "Call or WhatsApp our property advisory team on +91 87997 56026, or submit the contact form with your preferred location, interested project and home configuration." },
  { q: "Can I request the latest price and floor plans?", a: "Yes. Share the project name and configuration through the form, call or WhatsApp, and our team will share the latest price details and floor plans available for that project. Prices are shared on request and vary by unit, floor and availability." },
  { q: "How can I arrange a project site visit?", a: "Submit the enquiry form or message us on WhatsApp with your preferred project and a suitable date and time. Our team will confirm the visit appointment with you; visits are subject to confirmation." },
  { q: "Which locations do you cover?", a: "We cover Eldeco residential projects in Noida, Greater Noida and along the Yamuna Expressway — 23 projects are listed on this property guide." },
  { q: "Is this the official Eldeco Group website?", a: "No. eldecogrp.com is an independent property advisory website operated by an  , not the official Eldeco Group website. Please verify project details and RERA registration on the official website and UP RERA before purchase." }
];
function FaqAccordion({ faqs: faqs2 }) {
  const [open, setOpen] = useState(0);
  return /* @__PURE__ */ jsx("div", { className: "ab-faq", children: faqs2.map((f, i) => /* @__PURE__ */ jsxs("div", { className: "ab-faq-item", children: [
    /* @__PURE__ */ jsxs("button", { type: "button", className: "ab-faq-q", "aria-expanded": open === i, onClick: () => setOpen(open === i ? -1 : i), children: [
      f.q,
      /* @__PURE__ */ jsx("span", { children: open === i ? "−" : "+" })
    ] }),
    open === i && /* @__PURE__ */ jsx("div", { className: "ab-faq-a", children: f.a })
  ] }, f.q)) });
}
function ContactPage() {
  return /* @__PURE__ */ jsxs(NdPage, { active: "Contact", children: [
    /* @__PURE__ */ jsx("style", { children: AB_CSS }),
    /* @__PURE__ */ jsxs("section", { className: "ab-hero", style: { padding: 0 }, children: [
      /* @__PURE__ */ jsxs("div", { className: "ab-hero-copy", children: [
        /* @__PURE__ */ jsx(NdCrumbs, { items: [["Home", "/"], ["Contact Us", ""]] }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx("h1", { children: "Contact Us" }),
        /* @__PURE__ */ jsx("h2", { children: "Let’s Find the Right Home for You" }),
        /* @__PURE__ */ jsx("p", { children: "Connect with our property advisory team for Eldeco project information, pricing enquiries, floor plans and site visits across Noida, Greater Noida and the Yamuna Expressway." }),
        /* @__PURE__ */ jsxs("div", { className: "ab-hero-btns", children: [
          /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: `tel:+91${PHONE}`, children: "Call +91 87997 56026" }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-outline", href: WA_LINK, target: "_blank", rel: "noopener", children: "Chat on WhatsApp" })
        ] }),
        /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("a", { className: "ab-link", href: "#enquire", children: "Send an Enquiry" }) }),
        /* @__PURE__ */ jsx("p", { className: "ab-hero-note", children: "Independent property advisory — not the official Eldeco Group website." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ab-photo", children: [
        /* @__PURE__ */ jsx("img", { src: "/assets/images/contact/hero.webp", alt: "Eldeco residential towers with landscaped entrance" }),
        /* @__PURE__ */ jsx("span", { className: "ab-illus", children: " " })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { id: "enquire", className: "nd-cream", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
        /* @__PURE__ */ jsx("h2", { children: "Connect With Our Property Advisory Team" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx("p", { children: "Tell us what you are looking for, and we will help you explore suitable Eldeco projects." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ab-form-wrap", children: [
        /* @__PURE__ */ jsxs("div", { className: "ab-form-dark", children: [
          /* @__PURE__ */ jsx("h2", { children: "Contact Details" }),
          /* @__PURE__ */ jsxs("div", { className: "row", children: [
            I.phone,
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { children: "Call Us" }),
              /* @__PURE__ */ jsx("a", { className: "ab-phone", href: `tel:+91${PHONE}`, children: "+91 87997 56026" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "row", children: [
            I.chat,
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { children: "WhatsApp Enquiries" }),
              /* @__PURE__ */ jsx("a", { className: "btn btn-wa", href: WA_LINK, target: "_blank", rel: "noopener", children: "Chat on WhatsApp" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "row", children: [
            I.pin,
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { children: "Areas We Serve" }),
              /* @__PURE__ */ jsx("p", { style: { margin: 0 }, children: "Noida · Greater Noida · Yamuna Expressway" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { style: { fontStyle: "italic" }, children: "Independent property advisory — not the official Eldeco Group website." })
        ] }),
        /* @__PURE__ */ jsx(AdvisoryForm, { title: "Tell Us Your Requirements", showProject: true })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "ab-note", style: { textAlign: "center", marginTop: 16 }, children: "Your enquiry will be sent to our property advisory team." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
        /* @__PURE__ */ jsx("h2", { children: "How Can We Help You?" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx("p", { children: "Get assistance at every stage of your property search." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ab-help", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          I.building,
          /* @__PURE__ */ jsx("h3", { children: "Project Information" }),
          /* @__PURE__ */ jsx("p", { children: "Compare project specifications and locations." })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          I.tag,
          /* @__PURE__ */ jsx("h3", { children: "Price & Availability" }),
          /* @__PURE__ */ jsx("p", { children: "Request current prices and available units." })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          I.plan,
          /* @__PURE__ */ jsx("h3", { children: "Brochure & Floor Plans" }),
          /* @__PURE__ */ jsx("p", { children: "Explore layouts and payment information." })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          I.calendar,
          /* @__PURE__ */ jsx("h3", { children: "Site Visit Assistance" }),
          /* @__PURE__ */ jsx("p", { children: "Arrange a visit at a suitable time." })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "ab-loc", children: /* @__PURE__ */ jsxs("div", { className: "wrap ab-loc-grid", children: [
      /* @__PURE__ */ jsxs("div", { className: "ab-loc-copy", children: [
        /* @__PURE__ */ jsx("h2", { children: "Locations We Serve" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx("p", { children: "Explore Eldeco residential projects in your preferred area." })
      ] }),
      LOCATIONS.map((l) => /* @__PURE__ */ jsxs("article", { className: "ab-card", children: [
        /* @__PURE__ */ jsxs("div", { className: "ph", children: [
          /* @__PURE__ */ jsx("img", { src: `/assets/images/contact/loc-${l.name === "Noida" ? "noida" : l.name === "Greater Noida" ? "gn" : "ye"}.webp`, alt: `Eldeco projects in ${l.name}` }),
          /* @__PURE__ */ jsx("span", { className: "ab-illus", children: " " })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "ab-card-body", children: [
          /* @__PURE__ */ jsx("h3", { children: l.name }),
          /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("a", { className: "ab-link", href: l.href, children: "Explore Projects →" }) })
        ] })
      ] }, l.name))
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "nd-cream", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "sec-head", children: [
        /* @__PURE__ */ jsx("h2", { children: "Frequently Asked Questions" }),
        /* @__PURE__ */ jsx("div", { className: "gold-rule" }),
        /* @__PURE__ */ jsx("p", { children: "Quick answers before you get in touch." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ab-faq-grid", children: [
        /* @__PURE__ */ jsx(FaqAccordion, { faqs: CONTACT_FAQS }),
        /* @__PURE__ */ jsxs("aside", { className: "ab-speak", children: [
          /* @__PURE__ */ jsx("h3", { children: "Speak With Our Team" }),
          /* @__PURE__ */ jsx("p", { children: "Have a question about a project or need help shortlisting a home?" }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-wa", href: `tel:+91${PHONE}`, children: "+91 87997 56026" }),
          /* @__PURE__ */ jsx("a", { className: "btn btn-gold", href: WA_LINK, target: "_blank", rel: "noopener", children: "Chat on WhatsApp" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ab-disclaimer", children: [
        /* @__PURE__ */ jsx("h3", { children: "Website Disclaimer" }),
        /* @__PURE__ */ jsx("p", { children: "eldecogrp.com is an independent property advisory website and is not the official Eldeco Group website. Project details, prices, availability and images are for reference and should be independently verified before purchase." }),
        /* @__PURE__ */ jsx("a", { href: "https://www.eldecogroup.com/", target: "_blank", rel: "noopener", children: "Official Eldeco Group Website" }),
        /* @__PURE__ */ jsx("a", { href: "https://www.up-rera.in/", target: "_blank", rel: "noopener", children: "Verify Details on UP RERA" })
      ] })
    ] }) })
  ] });
}
function NotFoundPage() {
  return /* @__PURE__ */ jsx(NdPage, { children: /* @__PURE__ */ jsx("section", { className: "nd-hero", children: /* @__PURE__ */ jsxs("div", { className: "wrap", style: { textAlign: "center" }, children: [
    /* @__PURE__ */ jsx("span", { className: "eyebrow", style: { justifyContent: "center" }, children: " " }),
    /* @__PURE__ */ jsx("h1", { style: { marginLeft: "auto", marginRight: "auto" }, children: "404 — Page Not Found" }),
    /* @__PURE__ */ jsx("div", { className: "gold-rule", style: { margin: "14px auto" } }),
    /* @__PURE__ */ jsx("p", { className: "lead", style: { marginLeft: "auto", marginRight: "auto" }, children: "Oops, this page does not exist. Explore Eldeco Group projects in Noida, Greater Noida & Yamuna Expressway instead." }),
    /* @__PURE__ */ jsxs("div", { className: "nd-hero-btns", style: { justifyContent: "center" }, children: [
      /* @__PURE__ */ jsx("a", { className: "btn btn-solid", href: "/", children: "Go to Home Page" }),
      /* @__PURE__ */ jsx("a", { className: "btn btn-outline", href: "/projects.html", children: "View Projects" })
    ] })
  ] }) }) });
}
const bySlug = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));
function itemListLd(area) {
  const projects = PROJECTS.filter((p) => p.area === area.area);
  return projectListLd(area.h1, projects);
}
function projectListLd(name, projects) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: `${DOMAIN}/projects/${p.slug}.html`
    }))
  };
}
function getRoute(rawPath) {
  let path = rawPath || "/";
  if (path === "/index.html") path = "/";
  if (path === "/") {
    return {
      path,
      file: "index.html",
      bodyClass: "",
      head: {
        title: CONTENT.home.title,
        desc: CONTENT.home.desc,
        path: "/",
        ogImage: CONTENT.home.ogImage,
        preloadImage: "/assets/images/projects/eldeco-live-by-the-greens/hero.webp",
        lds: [CONTENT.home.graph, faqLd(HOME_FAQS)]
      },
      element: /* @__PURE__ */ jsx(HomePage, {})
    };
  }
  const projMatch = path.match(/^\/projects\/([a-z0-9-]+)\.html$/);
  if (projMatch && bySlug[projMatch[1]]) {
    const p = bySlug[projMatch[1]];
    const desc = projectDesc(p);
    return {
      path,
      file: `projects/${p.slug}.html`,
      bodyClass: "proj",
      head: {
        title: projectTitle(p),
        desc,
        path,
        ogImage: DOMAIN + p.images.hero,
        projectFonts: true,
        lds: [ldBreadcrumb(projectBreadcrumbItems(p)), projectListingLd(p, desc), faqLd(projectFaqs(p))]
      },
      element: /* @__PURE__ */ jsx(ProjectTemplate, { p })
    };
  }
  const areaMatch = path.match(/^\/areas\/([a-z0-9-]+)\.html$/);
  if (areaMatch) {
    const area = CONTENT.areas.find((a) => a.slug === areaMatch[1]);
    if (area) {
      return {
        path,
        file: `areas/${area.slug}.html`,
        bodyClass: "",
        head: {
          title: area.title,
          desc: area.desc,
          path,
          ogImage: area.ogImage,
          lds: [ldBreadcrumb([["Home", "/"], [area.h1, path]]), itemListLd(area), ...DESIGN_FAQS[`areas/${area.slug}`] ? [faqLd(DESIGN_FAQS[`areas/${area.slug}`])] : []]
        },
        element: /* @__PURE__ */ jsx(AreaPage, { area })
      };
    }
  }
  if (path === "/projects.html") {
    return {
      path,
      file: "projects.html",
      bodyClass: "",
      head: {
        title: "All Eldeco Group Projects in Noida, Greater Noida & Yamuna Expressway |  ",
        desc: "All 23 Eldeco Group projects in Noida, Greater Noida & Yamuna Expressway — new launch, ongoing and completed homes with RERA details. Price on request, enquire on WhatsApp.",
        path,
        ogImage: CONTENT.home.ogImage,
        lds: [
          ldBreadcrumb([["Home", "/"], ["All Eldeco Projects", path]]),
          {
            ...projectListLd("All Eldeco Group Projects in Noida, Greater Noida & Yamuna Expressway", PROJECTS),
            "@id": `${DOMAIN}/projects.html#projects`
          }
        ]
      },
      element: /* @__PURE__ */ jsx(ProjectsPage, {})
    };
  }
  if (path === "/blogs.html") {
    return {
      path,
      file: "blogs.html",
      bodyClass: "",
      head: {
        title: "Eldeco Group Project Blogs — Launches, Updates & Buying Guides |  ",
        desc: "Eldeco Group project blogs — new launch overviews, project updates and buying guides for Noida, Greater Noida & Yamuna Expressway, with verified details only.",
        path,
        ogImage: CONTENT.home.ogImage,
        lds: [ldBreadcrumb([["Home", "/"], ["Blogs", path]])]
      },
      element: /* @__PURE__ */ jsx(BlogListPage, {})
    };
  }
  const blogMatch = path.match(/^\/blogs\/([a-z0-9-]+)\.html$/);
  if (blogMatch && blogBySlug[blogMatch[1]]) {
    const post = blogBySlug[blogMatch[1]];
    return {
      path,
      file: `blogs/${post.slug}.html`,
      bodyClass: "",
      head: {
        title: post.metaTitle,
        desc: post.desc,
        path,
        ogImage: DOMAIN + post.cover,
        lds: [
          ldBreadcrumb([["Home", "/"], ["Blogs", "/blogs.html"], [post.title, path]]),
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.desc,
            image: DOMAIN + post.cover,
            datePublished: post.date,
            author: { "@type": "Organization", name: "eldecogrp.com —  " },
            mainEntityOfPage: `${DOMAIN}${path}`
          },
          faqLd(post.faqs)
        ]
      },
      element: /* @__PURE__ */ jsx(BlogPostPage, { post })
    };
  }
  const landingMatch = path.match(/^\/([a-z0-9-]+)\.html$/);
  if (landingMatch && landingBySlug[landingMatch[1]]) {
    const page = landingBySlug[landingMatch[1]];
    const matches = page.matches();
    return {
      path,
      file: `${page.slug}.html`,
      bodyClass: "",
      head: {
        title: page.title,
        desc: page.desc,
        path,
        ogImage: matches.length ? DOMAIN + matches[0].images.hero : CONTENT.home.ogImage,
        lds: [
          ldBreadcrumb([["Home", "/"], [page.h1, path]]),
          projectListLd(page.h1, matches),
          ...page.slug === "2-bhk-flats-in-noida" ? [faqLd(NOIDA_2BHK_FAQS)] : [],
          ...page.slug === "3-bhk-flats-in-noida" ? [faqLd(NOIDA_3BHK_FAQS)] : [],
          ...page.slug === "3-bhk-flats-in-greater-noida" ? [faqLd(GREATER_NOIDA_3BHK_FAQS)] : [],
          ...DESIGN_FAQS[page.slug] && !["2-bhk-flats-in-noida", "3-bhk-flats-in-noida", "3-bhk-flats-in-greater-noida"].includes(page.slug) ? [faqLd(DESIGN_FAQS[page.slug])] : []
        ]
      },
      element: /* @__PURE__ */ jsx(LandingPage, { page })
    };
  }
  if (path === "/about.html") {
    return {
      path,
      file: "about.html",
      bodyClass: "",
      head: {
        title: CONTENT.about.title,
        desc: CONTENT.about.desc,
        path,
        ogImage: CONTENT.about.ogImage,
        lds: [ldBreadcrumb([["Home", "/"], ["About Eldeco Group", path]])]
      },
      element: /* @__PURE__ */ jsx(AboutPage, {})
    };
  }
  if (path === "/contact.html") {
    return {
      path,
      file: "contact.html",
      bodyClass: "",
      head: {
        title: CONTENT.contact.title,
        desc: CONTENT.contact.desc,
        path,
        ogImage: CONTENT.contact.ogImage,
        lds: [ldBreadcrumb([["Home", "/"], ["Contact Us", path]]), faqLd(CONTACT_FAQS)]
      },
      element: /* @__PURE__ */ jsx(ContactPage, {})
    };
  }
  return {
    path: "/404.html",
    file: "404.html",
    bodyClass: "",
    head: {
      title: CONTENT.notFound.title,
      desc: CONTENT.notFound.desc,
      path: "/404.html",
      ogImage: CONTENT.notFound.ogImage,
      robots: "noindex, follow"
    },
    element: /* @__PURE__ */ jsx(NotFoundPage, {})
  };
}
function allRoutes() {
  const paths = [
    "/",
    ...CONTENT.areas.map((a) => `/areas/${a.slug}.html`),
    "/projects.html",
    "/about.html",
    "/contact.html",
    ...LANDING_PAGES.map((p) => `/${p.slug}.html`),
    "/blogs.html",
    ...BLOGS.map((b) => `/blogs/${b.slug}.html`),
    ...PROJECTS.map((p) => `/projects/${p.slug}.html`),
    "/404.html"
  ];
  return paths.map((p) => getRoute(p));
}
const DEFAULT_HERO = "/assets/images/projects/eldeco-live-by-the-greens/hero.webp";
function LeadPopup() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [projectName, setProjectName] = useState("Eldeco Group Projects");
  const [selectedSlug, setSelectedSlug] = useState("");
  const [hero, setHero] = useState(DEFAULT_HERO);
  const formRef = useRef(null);
  useEffect(() => {
    const path = window.location.pathname;
    let name = "Eldeco Group Projects";
    let heroImg = DEFAULT_HERO;
    let slug = "";
    const pm = path.match(/^\/projects\/([a-z0-9-]+)\.html$/);
    if (pm) {
      const p = PROJECTS.find((x) => x.slug === pm[1]);
      if (p) {
        name = p.name;
        slug = p.slug;
        if (p.images && p.images.hero) heroImg = p.images.hero;
      }
    }
    const bm = path.match(/^\/blogs\/([a-z0-9-]+)\.html$/);
    if (bm && blogBySlug[bm[1]] && blogBySlug[bm[1]].projectSlug) {
      const p = PROJECTS.find((x) => x.slug === blogBySlug[bm[1]].projectSlug);
      if (p) {
        name = p.name;
        slug = p.slug;
        if (p.images && p.images.hero) heroImg = p.images.hero;
      }
    }
    const lm = path.match(/^\/([a-z0-9-]+)\.html$/);
    if (lm && landingBySlug[lm[1]]) {
      name = landingBySlug[lm[1]].h1;
      const firstMatch = landingBySlug[lm[1]].matches()[0];
      if (firstMatch && firstMatch.images && firstMatch.images.hero) {
        heroImg = firstMatch.images.hero;
      }
    }
    let seen = false;
    try {
      seen = !!sessionStorage.getItem("leadpop-seen");
    } catch (e) {
    }
    if (seen) return;
    const t = setTimeout(() => {
      setProjectName(name);
      setSelectedSlug(slug);
      setHero(heroImg);
      setOpen(true);
      try {
        sessionStorage.setItem("leadpop-seen", "1");
      } catch (e) {
      }
    }, 5e3);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  async function onSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const fd = new FormData(formRef.current);
    const sel = PROJECTS.find((x) => x.slug === (fd.get("project") || ""));
    const enquiryProject = sel ? sel.name : "General Enquiry — Eldeco Group Projects";
    const d = {
      name: (fd.get("name") || "").toString(),
      phone: (fd.get("phone") || "").toString(),
      email: "",
      interest: "",
      message: `Lead popup enquiry for ${enquiryProject}.` + (fd.get("consent") ? " Consent: Yes — call/SMS/email/WhatsApp." : "")
    };
    setSending(true);
    const ok = await sendEnquiryEmail(enquiryProject, d);
    trackConversion("generate_lead", { project: enquiryProject });
    if (ok) {
      showToast("Thank you! Your enquiry has been sent — our team will contact you shortly.");
      setOpen(false);
    } else {
      showToast("Couldn't send online — opening WhatsApp…");
      window.open(enquiryWhatsAppUrl(enquiryProject, d), "_blank");
      setOpen(false);
    }
    setSending(false);
  }
  if (!open) return null;
  return /* @__PURE__ */ jsx("div", { className: "leadpop-overlay", onClick: () => setOpen(false), role: "presentation", children: /* @__PURE__ */ jsxs(
    "div",
    {
      className: "leadpop-min",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Enquire now",
      onClick: (e) => e.stopPropagation(),
      children: [
        /* @__PURE__ */ jsx("button", { type: "button", className: "leadpop-close", "aria-label": "Close popup", onClick: () => setOpen(false), children: "×" }),
        /* @__PURE__ */ jsx("div", { className: "leadpop-photo", "aria-hidden": "true", children: /* @__PURE__ */ jsx("img", { src: hero, alt: "" }) }),
        /* @__PURE__ */ jsxs("div", { className: "leadpop-body", children: [
          /* @__PURE__ */ jsx("p", { className: "leadpop-eyebrow", children: "Price on Request" }),
          /* @__PURE__ */ jsx("h2", { className: "leadpop-h", children: projectName }),
          /* @__PURE__ */ jsx("p", { className: "leadpop-sub", children: "Get price & site visit details on WhatsApp." }),
          /* @__PURE__ */ jsxs("form", { ref: formRef, className: "leadpop-form", onSubmit, children: [
            /* @__PURE__ */ jsx("input", { type: "text", name: "name", required: true, placeholder: "Your name", autoComplete: "name", "aria-label": "Your name" }),
            /* @__PURE__ */ jsxs("span", { className: "leadpop-phone", children: [
              /* @__PURE__ */ jsx("span", { className: "leadpop-cc", children: "+91" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "tel",
                  name: "phone",
                  required: true,
                  pattern: "[0-9]{10}",
                  title: "Please enter a 10-digit mobile number",
                  inputMode: "numeric",
                  maxLength: "10",
                  placeholder: "Mobile number",
                  autoComplete: "tel",
                  "aria-label": "Mobile number"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs(
              "select",
              {
                name: "project",
                "aria-label": "Project",
                value: selectedSlug,
                onChange: (e) => {
                  const v = e.target.value;
                  setSelectedSlug(v);
                  const sel = PROJECTS.find((x) => x.slug === v);
                  if (sel) {
                    setProjectName(sel.name);
                    if (sel.images && sel.images.hero) setHero(sel.images.hero);
                  }
                },
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", children: "General Enquiry" }),
                  PROJECTS.map((x) => /* @__PURE__ */ jsx("option", { value: x.slug, children: x.name }, x.slug))
                ]
              }
            ),
            /* @__PURE__ */ jsx("button", { type: "submit", className: "leadpop-cta", disabled: sending, children: sending ? "Sending…" : "Get Details →" }),
            /* @__PURE__ */ jsxs("label", { className: "leadpop-consent", children: [
              /* @__PURE__ */ jsx("input", { type: "checkbox", name: "consent", defaultChecked: true, required: true }),
              /* @__PURE__ */ jsx("span", { children: "I agree to be contacted on call, SMS, email or WhatsApp." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "leadpop-alt", children: [
            /* @__PURE__ */ jsxs("a", { href: `tel:+91${PHONE}`, children: [
              "Call ",
              PHONE
            ] }),
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: " · " }),
            /* @__PURE__ */ jsx("a", { href: `https://wa.me/${WA}`, target: "_blank", rel: "noreferrer", children: "WhatsApp" })
          ] })
        ] })
      ]
    }
  ) });
}
function App({ path }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    getRoute(path).element,
    /* @__PURE__ */ jsx(LeadPopup, {})
  ] });
}
function buildHead({ title, desc, path, ogImage, robots, lds = [], projectFonts = false, preloadImage = "" }) {
  const robotsMeta = robots || "index, follow, max-image-preview:large, max-snippet:-1";
  const ldHtml = lds.map((ld) => `<script type="application/ld+json">${JSON.stringify(ld)}<\/script>`).join("");
  const fonts = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Marcellus&family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet">' + (projectFonts ? '<link rel="stylesheet" href="/css/project.css">' : "");
  return `<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-SQVEVCLS63"><\/script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-SQVEVCLS63');
<\/script>
<meta name="robots" content="${esc(robotsMeta)}">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${DOMAIN}${path}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Eldeco Group Projects — Authorized Channel Partner">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${DOMAIN}${path}"><meta property="og:image" content="${esc(ogImage)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${esc(ogImage)}">
<link rel="icon" href="/assets/images/favicon.ico?v=3" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/images/favicon-32.png?v=3">
<link rel="icon" type="image/png" sizes="16x16" href="/assets/images/favicon-16.png?v=3">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/images/apple-touch-icon.png?v=3">
<link rel="manifest" href="/site.webmanifest?v=3">
${preloadImage ? `<link rel="preload" as="image" href="${esc(preloadImage)}" fetchpriority="high">` : ""}
<link rel="stylesheet" href="/css/style.css">
${ldHtml}${fonts}`;
}
function render(path) {
  const route = getRoute(path);
  const html = renderToString(/* @__PURE__ */ jsx(App, { path }));
  return { head: buildHead(route.head), bodyClass: route.bodyClass, file: route.file, html };
}
export {
  allRoutes,
  getRoute,
  render
};
