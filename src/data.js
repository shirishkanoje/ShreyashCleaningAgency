
export const N = "917498173240";
export const BIZ = "Shreyash Cleaning Agency";

export const OWNER = {
  name: "Ramakant Ingale",
  designation: "Proprietor",
  business: BIZ,
  location: "Shramik Nagar, Satpur, Nashik, Maharashtra, India",
  phone: "+91 7498173240"
};

export const BUSINESS = {
  name: BIZ,
  owner: OWNER.name,
  address: OWNER.location,
  city: "Nashik",
  state: "Maharashtra",
  country: "India",
  phone: OWNER.phone,
  whatsapp: N,
  tagline: "Clean Space · Better Life",
  website: "https://shreyashcleaningagencynashik.vercel.app/"
};

export const wa = m =>
  `https://wa.me/${N}?text=${encodeURIComponent(m)}`;

export const MSG = {
  d: `नमस्कार ${BIZ}, मला साफसफाईच्या सेवांबद्दल माहिती हवी आहे. कृपया अधिक माहिती द्या.`,
  b: `नमस्कार ${BIZ}, मला तुमची साफसफाईची सेवा बुक करायची आहे. कृपया उपलब्ध वेळ आणि किंमत सांगा.`,
  r: `नमस्कार ${BIZ}, मला माझा अनुभव सांगायचा आहे.`
};

export const svMsg = s =>
  `नमस्कार ${BIZ}, मला ${s} सेवा बुक करायची आहे. कृपया किंमत आणि उपलब्ध वेळ सांगा.`;

export const T = {
  en: {
    n1: "Services",
    n2: "About",
    n3: "Videos",
    n4: "Customer Reviews",
    n5: "Areas",
    n6: "Contact",
    bk: "Book Now",

    wt: "WHY SHREYASH",
    wh: "Professional Cleaning, Honest Service",
    ws: "Professional cleaning services for homes, offices and workplaces in Nashik. Quality-focused cleaning, suitable equipment and transparent booking.",

    sh: "Our Cleaning Services",
    ss: "Explore our home, deep cleaning, sofa, carpet, office and housekeeping services in Nashik. Contact us for a personalised quotation.",

    ob: "FIRST BOOKING OFFER",
    oh: "YOUR FIRST SHOE CLEANING IS FREE!",
    op: "Book your cleaning service and enjoy complimentary shoe cleaning on your first eligible booking.",
    oc: "Free shoe cleaning is subject to booking eligibility and service availability. Confirm details with our team.",

    ah: "About Shreyash Cleaning Agency",
    vh: "See Our Work in Action",
    vt: "Cleaning videos will appear here soon.",

    rh: "Customer Reviews",
    rt: "Be the first to share your experience with Shreyash Cleaning Agency.",

    gh: "Cleaning Services Across Nashik",
    gs: "Based in Shramik Nagar, Satpur, Nashik. Search your locality and confirm service availability with our team.",

    ch: "Book Professional Cleaning Services in Nashik",
    cs: "Tell us your cleaning requirements. Our team will help you with service details and a personalised quotation.",

    ph: "Need a Cleaner, Fresher Home?",
    pp: "Share your details and our team will contact you on WhatsApp.",

    ly: "MAYBE LATER",
    eh: "Modern Cleaning Equipment",

    eq: "Powered by Suitable Cleaning Equipment",
    hw: "How It Works",
    rv: "Share Your Experience",
    an: "First booking offer: Your first shoe cleaning is FREE, subject to eligibility.",

    owner: "Meet Our Owner",
    ownerName: "Ramakant Ingale",
    ownerRole: "Proprietor, Shreyash Cleaning Agency",
    location: "Shramik Nagar, Satpur, Nashik, Maharashtra",

    homeSeo: "Home Cleaning Services in Nashik",
    industrialSeo: "Industrial Cleaning Services",
    officeSeo: "Office Cleaning Services in Nashik",
    houseSeo: "Professional Housekeeping Services in Nashik"
  },

  mr: {
    n1: "सेवा",
    n2: "आमच्याबद्दल",
    n3: "व्हिडिओ",
    n4: "ग्राहक अभिप्राय",
    n5: "सेवा क्षेत्र",
    n6: "संपर्क",
    bk: "बुक करा",

    wt: "श्रेयश का?",
    wh: "व्यावसायिक साफसफाई, प्रामाणिक सेवा",
    ws: "नाशिकमधील घरे, कार्यालये आणि कामाच्या ठिकाणांसाठी व्यावसायिक साफसफाई सेवा.",

    sh: "आमच्या साफसफाई सेवा",
    ss: "घर, डीप क्लिनिंग, सोफा, कार्पेट, ऑफिस आणि हाऊसकीपिंग सेवांसाठी संपर्क साधा.",

    ob: "पहिल्या बुकिंगची ऑफर",
    oh: "तुमची पहिली शूज साफसफाई मोफत!",
    op: "साफसफाई सेवा बुक करा आणि पहिल्या पात्र बुकिंगवर शूज साफसफाई मोफत मिळवा.",
    oc: "मोफत शूज साफसफाई बुकिंग पात्रता व सेवा उपलब्धतेनुसार. तपशील आमच्या टीमकडून निश्चित करा.",

    ah: "श्रेयश क्लिनिंग एजन्सी बद्दल",
    vh: "आमचे काम पाहा",
    vt: "साफसफाईचे व्हिडिओ लवकरच येथे दिसतील.",

    rh: "ग्राहक अभिप्राय",
    rt: "श्रेयश क्लिनिंग एजन्सीचा तुमचा अनुभव सांगा.",

    gh: "नाशिकमधील आमचे सेवा क्षेत्र",
    gs: "श्रमीक नगर, सातपूर, नाशिक येथे स्थित. तुमचा परिसर शोधा आणि सेवा उपलब्धता निश्चित करा.",

    ch: "बुकिंग करा किंवा विचारा",
    cs: "तुमच्या साफसफाईच्या गरजा सांगा. आमची टीम तुम्हाला माहिती आणि किंमत सांगेल.",

    ph: "स्वच्छ, ताजे घर हवे आहे?",
    pp: "तुमची माहिती द्या, आमची टीम WhatsApp वर संपर्क करेल.",

    ly: "नंतर",
    eh: "आधुनिक उपकरणे",

    eq: "योग्य साफसफाई उपकरणांसह",
    hw: "सेवा कशी मिळेल",
    rv: "तुमचा अनुभव सांगा",
    an: "पहिल्या बुकिंगची ऑफर: पहिली शूज साफसफाई मोफत, पात्रतेनुसार.",

    owner: "आमचे मालक",
    ownerName: "रमाकांत इंगळे",
    ownerRole: "मालक, श्रेयश क्लिनिंग एजन्सी",
    location: "श्रमीक नगर, सातपूर, नाशिक, महाराष्ट्र",

    homeSeo: "नाशिकमधील घर साफसफाई सेवा",
    industrialSeo: "औद्योगिक साफसफाई सेवा",
    officeSeo: "नाशिकमधील ऑफिस साफसफाई सेवा",
    houseSeo: "नाशिकमधील हाऊसकीपिंग सेवा"
  }
};

export const SV = [
  [
    "Home Deep Cleaning",
    "घर डीप क्लिनिंग",
    "Professional home deep cleaning services in Nashik. Dust removal, floor cleaning, kitchen and bathroom cleaning, glass cleaning and cobweb removal.",
    ["Dust removal", "Floor cleaning", "Cobweb removal"]
  ],
  [
    "Sofa Dry Cleaning",
    "सोफा ड्राय क्लिनिंग",
    "Sofa dry cleaning in Nashik with fabric-appropriate vacuuming and suitable stain treatment.",
    ["Cushion cleaning", "Dust extraction", "Stain treatment where suitable"]
  ],
  [
    "Office Chair Cleaning",
    "ऑफिस चेअर क्लिनिंग",
    "Office and home chair cleaning services with vacuuming and suitable surface treatment.",
    ["Vacuuming", "Stain treatment", "Surface cleaning"]
  ],
  [
    "Carpet Dry Cleaning",
    "कार्पेट ड्राय क्लिनिंग",
    "Carpet cleaning services in Nashik with vacuuming, dirt extraction and spot cleaning.",
    ["Dirt extraction", "Spot cleaning", "Carpet refresh"]
  ],
  [
    "Curtain Cleaning",
    "पडदे स्वच्छता",
    "Curtain dust removal and fabric-appropriate cleaning. Washing or removal depends on fabric requirements.",
    ["Dust removal", "Vacuum where suitable", "Freshness treatment"]
  ],
  [
    "Window Cleaning",
    "खिडक्यांची स्वच्छता",
    "Window and glass cleaning for accessible residential and office surfaces.",
    ["Glass polishing", "Frame cleaning", "Dust removal"]
  ],
  [
    "Single Room Cleaning",
    "एक खोली स्वच्छता",
    "Affordable single-room cleaning services for bedrooms, living rooms and guest rooms.",
    ["Bedroom", "Living room", "Guest room"]
  ],
  [
    "Furniture Vacuum Cleaning",
    "फर्निचर व्हॅक्यूम क्लिनिंग",
    "Furniture and upholstery vacuum cleaning for sofas, beds, cushions and chairs.",
    ["Sofas and beds", "Cushions", "Chairs"]
  ],
  [
    "Kitchen Deep Cleaning",
    "किचन डीप क्लिनिंग",
    "Kitchen deep cleaning services including grease removal and suitable surface cleaning.",
    ["Countertops and sink", "Cabinet exteriors", "Tile cleaning"]
  ],
  [
    "Bathroom Deep Cleaning",
    "बाथरूम डीप क्लिनिंग",
    "Bathroom deep cleaning including tiles, toilet, basin and shower cleaning.",
    ["Hard-water stains where suitable", "Basin and shower", "Tile cleaning"]
  ],
  [
    "Full Home Deep Cleaning",
    "संपूर्ण घर डीप क्लिनिंग",
    "Complete home deep cleaning services with room-wise cleaning and personalised packages.",
    ["Room-wise cleaning", "Custom package", "Quote on WhatsApp"]
  ],
  [
    "Office Deep Cleaning",
    "ऑफिस डीप क्लिनिंग",
    "Office cleaning services in Nashik covering desks, chairs, floors, accessible glass and common areas.",
    ["Desk cleaning", "Chair cleaning", "Common areas"]
  ],
  [
    "All Types of Housekeeping",
    "सर्व प्रकारची हाऊस कीपिंग",
    "Housekeeping services for homes and offices according to customer requirements and agreed schedules.",
    ["Flexible scheduling", "Home and office", "Custom requirements"]
  ]
];

// Add these two services only if your business actually provides them.
export const ADDITIONAL_SERVICES = [
  {
    name: "Industrial Cleaning Services",
    slug: "industrial-cleaning-nashik",
    description: "Industrial cleaning solutions for factories, warehouses and commercial workplaces in Nashik. Contact us to discuss your site requirements."
  },
  {
    name: "Commercial Cleaning Services",
    slug: "commercial-cleaning-nashik",
    description: "Commercial premises cleaning services for businesses and workplaces in Nashik. Contact us for a personalised quotation."
  }
];

export const AR = [
  "Nashik Road",
  "Deolali",
  "Deolali Camp",
  "Jail Road",
  "Bytco Point",
  "Upnagar",
  "Dwarka",
  "Mumbai Naka",
  "College Road",
  "Gangapur Road",
  "Canada Corner",
  "Indira Nagar",
  "Pathardi Phata",
  "CIDCO",
  "Ambad",
  "Satpur",
  "Makhmalabad",
  "Panchavati",
  "Old Nashik",
  "New Nashik",
  "Govind Nagar",
  "Wadala Road",
  "Anandvalli",
  "Serene Meadows",
  "DGP Nagar",
  "Ashoka Marg",
  "Sharanpur Road",
  "Trimbak Road",
  "Rane Nagar",
  "Kamatwade"
];

export const FQ = [
  [
    "What cleaning services do you offer?",
    "We provide home deep cleaning, kitchen and bathroom cleaning, sofa, carpet, curtain, office chair and window cleaning, office cleaning and housekeeping services."
  ],
  [
    "Do you provide sofa dry cleaning in Nashik?",
    "Yes. Contact us on WhatsApp to discuss your sofa cleaning requirements and receive a quotation."
  ],
  [
    "How can I book a cleaning service?",
    "Use the Book Now button or WhatsApp us on 7498173240."
  ],
  [
    "Do I need to provide cleaning equipment?",
    "Our team brings its own cleaning equipment. Confirm the equipment requirements when booking."
  ],
  [
    "How do I get a price estimate?",
    "Prices are provided as a personalised quotation on WhatsApp."
  ],
  [
    "Where do you provide cleaning services?",
    "We are based in Satpur, Nashik. Contact us to confirm availability in your locality."
  ],
  [
    "Who owns Shreyash Cleaning Agency?",
    "Shreyash Cleaning Agency is owned by Ramakant Ingale."
  ],
  [
    "Is shoe cleaning included in the first booking offer?",
    "Free shoe cleaning applies to the first eligible booking, subject to availability. Confirm details with our team."
  ]
];

export const HS = [
  [
    "Your Home Deserves a Professional Clean.",
    "Professional home cleaning services in Nashik. We bring cleanliness, freshness and comfort to your home.",
    "#1688D4,#10243A"
  ],
  [
    "Deep Cleaning. A Fresh New Beginning.",
    "Remove dirt, dust and suitable stains with professional cleaning methods and equipment.",
    "#10243A,#1688D4"
  ],
  [
    "Clean Sofas. Fresh Carpets. Healthy Spaces.",
    "Sofa, carpet, furniture and upholstery cleaning services in Nashik.",
    "#0e6fae,#37c4e8"
  ],
  [
    "Professional Cleaning. Better Living.",
    "Cleaning and housekeeping services for homes and offices in Nashik.",
    "#10243A,#0e6fae"
  ]
];

export const N2 = "917820986647"; // Verify before using for review messages.

export const waTo = (num, m) =>
  `https://wa.me/${num}?text=${encodeURIComponent(m)}`;

// Only add genuine customer reviews with permission.
export const REVIEWS = [];

// Extra translations
Object.assign(T.en, {
  eq: "Powered by Suitable Cleaning Equipment",
  hw: "How It Works",
  rv: "Share Your Experience",
  an: "First booking offer: Your first shoe cleaning is FREE, subject to eligibility."
});

Object.assign(T.mr, {
  eq: "योग्य साफसफाई उपकरणांसह",
  hw: "सेवा कशी मिळेल",
  rv: "तुमचा अनुभव सांगा",
  an: "पहिल्या बुकिंगची ऑफर: पहिली शूज साफसफाई मोफत, पात्रतेनुसार."
});
