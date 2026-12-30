export const SITE = "https://goodwinhealthcaremarketing.com";
export const NAME = "Goodwin Healthcare Marketing";
export const DESCRIPTION = "Goodwin Healthcare Marketing is a London healthcare marketing agency for private clinics, led by Tom Goodwin. Google Ads, SEO, AI search, booking journeys and tracking.";
export const CALL = "https://cal.eu/tom-goodwin-wpxjme";

/** Public contact address, chosen by Tom. The enquiry form delivers to it through FormSubmit. */
export const EMAIL: string = import.meta.env.PUBLIC_CONTACT_EMAIL || "tomgoodwin8@gmail.com";
export const FORM_URL: string = import.meta.env.PUBLIC_FORM_URL || `https://formsubmit.co/${EMAIL}`;

/** Set to true to let search engines and AI crawlers index the site. */
export const INDEXABLE = true;

export const services = [
  {
    "slug": "strategy",
    "name": "Strategy",
    "heading": "Healthcare marketing strategy",
    "card": "Which services to grow, where, and how many empty appointments there are to fill.",
    "lead": "Start with the empty appointments and what each one is worth. The budget follows from there.",
    "icon": "<path d=\"M6 38h32M10 38V26M19 38V18M28 38V22\"/><path class=\"m\" d=\"M8 16l10-8 9 6 10-10M31 4h6v6\"/>",
    "work": [
      {
        "name": "Service priorities",
        "text": "Rank services by demand, margin and spare capacity, so the budget goes where a clinician is free.",
        "tags": [
          "Demand sizing",
          "Capacity"
        ]
      },
      {
        "name": "Local market",
        "text": "See which clinics patients compare you with, on price, availability and reviews.",
        "tags": [
          "Competitor review",
          "Pricing"
        ]
      },
      {
        "name": "Forecast",
        "text": "Set a budget against bookings and booking value, with the assumptions written down.",
        "tags": [
          "Budget",
          "Forecast"
        ]
      }
    ],
    "faq": [
      {
        "q": "How is a clinic budget set?",
        "a": "From capacity. Count the appointments that go unfilled, work out what one is worth, then set the most you can pay to fill it."
      },
      {
        "q": "Can you advise without running the ads?",
        "a": "Yes. An audit or advisory day works alongside an in-house team or another agency."
      }
    ]
  },
  {
    "slug": "patient-acquisition",
    "name": "Patient acquisition",
    "heading": "Patient acquisition for private clinics",
    "card": "Google and Meta advertising, run to a cost per booked appointment.",
    "lead": "Search and social advertising for private clinics, measured by booked appointments and matched to the capacity you have.",
    "icon": "<circle cx=\"17\" cy=\"14\" r=\"7\"/><path d=\"M4 38c0-9 6-13 13-13s13 4 13 13\"/><path class=\"m\" d=\"M35 14v12M29 20h12\"/>",
    "work": [
      {
        "name": "Treatment search",
        "text": "Campaigns split by service and location. Searches that never lead to a booking are cut.",
        "tags": [
          "Google Ads",
          "Microsoft Ads"
        ]
      },
      {
        "name": "Performance Max",
        "text": "Audited for brand traffic, weak placements and missing conversion data before it gets more budget.",
        "tags": [
          "Google Ads"
        ]
      },
      {
        "name": "Paid social",
        "text": "Education first. Adverts never imply that we know someone has a condition.",
        "tags": [
          "Meta",
          "YouTube"
        ]
      },
      {
        "name": "Landing pages",
        "text": "Price, clinician, credentials and booking close together on a phone.",
        "tags": [
          "Copy",
          "Testing"
        ]
      }
    ],
    "faq": [
      {
        "q": "Can you advertise prescription treatments?",
        "a": "Prescription-only medicines cannot be advertised to the public in the UK. A consultation or service can be promoted, provided the advert does not promote the medicine."
      },
      {
        "q": "What should a clinic measure?",
        "a": "Booked appointments and booking value. Clicks and enquiries explain the result; they do not replace it."
      }
    ]
  },
  {
    "slug": "search-ai-visibility",
    "name": "Search and AI visibility",
    "heading": "Healthcare SEO and AI search visibility",
    "card": "Found on Google, on the map and in AI answers when patients look for care.",
    "lead": "Patients search, then ask an AI assistant to compare. Your clinic needs clear, consistent facts in both places.",
    "icon": "<circle cx=\"19\" cy=\"19\" r=\"13\"/><path d=\"M29 29l10 10\"/><path class=\"m\" d=\"M19 12v14M12 19h14\"/>",
    "work": [
      {
        "name": "Technical search",
        "text": "A full crawl to find pages that compete with each other, broken links and pages Google ignores.",
        "tags": [
          "Crawl",
          "Site structure"
        ]
      },
      {
        "name": "Service pages",
        "text": "One page for each search that matters, with price, preparation, clinician and location.",
        "tags": [
          "On-page",
          "Schema"
        ]
      },
      {
        "name": "Local search",
        "text": "Business profiles, reviews and location pages that agree with each other.",
        "tags": [
          "Google Business Profile"
        ]
      },
      {
        "name": "AI answers",
        "text": "Consistent facts across your site, directories and press, so assistants can name you accurately.",
        "tags": [
          "ChatGPT",
          "Gemini",
          "Perplexity"
        ]
      }
    ],
    "faq": [
      {
        "q": "What is GEO?",
        "a": "Generative engine optimisation is the work of getting a business cited accurately in answers from ChatGPT, Gemini, Perplexity and Google AI Overviews."
      },
      {
        "q": "Can you guarantee a ranking?",
        "a": "No. Nobody outside Google controls its rankings, and AI answers vary from one request to the next."
      }
    ]
  },
  {
    "slug": "website-booking",
    "name": "Website and booking",
    "heading": "Clinic websites and booking journeys",
    "card": "Clear pages, visible prices and a booking route that works on a phone.",
    "lead": "Most of the budget is wasted if the booking page is hard to use. We fix that route first.",
    "icon": "<rect x=\"11\" y=\"4\" width=\"22\" height=\"36\" rx=\"5\"/><path d=\"M19 35h6\"/><path class=\"m\" d=\"M16 19l5 5 8-10\"/>",
    "work": [
      {
        "name": "Booking audit",
        "text": "Walk the route from advert to confirmed appointment and record where patients drop out.",
        "tags": [
          "Mobile",
          "Funnel"
        ]
      },
      {
        "name": "Clinic websites",
        "text": "Fast custom sites, built through our sister business Clean Code Sites.",
        "tags": [
          "Design",
          "Build"
        ]
      },
      {
        "name": "Contact routes",
        "text": "Online booking, telephone and WhatsApp, each one tracked.",
        "tags": [
          "Calls",
          "WhatsApp"
        ]
      }
    ],
    "faq": [
      {
        "q": "Do you replace our booking system?",
        "a": "Only if it is the problem. The first step is making the website and the system you have pass information properly."
      },
      {
        "q": "Should prices be on the page?",
        "a": "Yes, where you can. Patients compare several clinics, and a missing price sends them to the next one."
      }
    ]
  },
  {
    "slug": "clinical-content",
    "name": "Clinical content",
    "heading": "Clinical content for private healthcare",
    "card": "Written for patients, approved by a clinician, dated and sourced.",
    "lead": "Useful answers to the questions patients ask before booking, signed off by someone qualified to give them.",
    "icon": "<path d=\"M9 4h18l8 8v28H9zM27 4v8h8\"/><path class=\"m\" d=\"M15 21h14M15 28h14M15 35h8\"/>",
    "work": [
      {
        "name": "Topic plan",
        "text": "Questions grouped around the services you want to grow, each linked to a page where a patient can book.",
        "tags": [
          "Keyword research",
          "Topic map"
        ]
      },
      {
        "name": "Writing",
        "text": "Plain English, with sources and the date of the last review.",
        "tags": [
          "Articles",
          "Service pages"
        ]
      },
      {
        "name": "Clinical approval",
        "text": "A named clinician on your side approves each piece before it is published.",
        "tags": [
          "Sign-off"
        ]
      }
    ],
    "faq": [
      {
        "q": "Who approves clinical content?",
        "a": "A named clinician at your practice. We write and edit; we do not give medical advice."
      },
      {
        "q": "Do you use AI to write it?",
        "a": "AI helps with research and structure. A person edits every piece and a clinician approves it."
      }
    ]
  },
  {
    "slug": "measurement",
    "name": "Measurement and tracking",
    "heading": "Booking measurement for clinics",
    "card": "Adverts connected to booked appointments, with health details kept out.",
    "lead": "Many clinics take bookings in a separate system, so their ad platforms lose sight of who booked. We rebuild the connection.",
    "icon": "<path d=\"M4 22h8\"/><path class=\"m\" d=\"M12 22l5-13 8 26 6-17 3 4\"/><path d=\"M34 22h6\"/>",
    "work": [
      {
        "name": "Tracking repair",
        "text": "Test each step between advert, website and booking system, then fix the break.",
        "tags": [
          "Tag Manager",
          "GA4"
        ]
      },
      {
        "name": "Consent",
        "text": "Tags wait for permission, and health details stay out of ad platforms.",
        "tags": [
          "Consent mode"
        ]
      },
      {
        "name": "Reporting",
        "text": "One page a month: bookings, booking value, cost and what changed.",
        "tags": [
          "Reporting"
        ]
      }
    ],
    "faq": [
      {
        "q": "How do you handle patient data?",
        "a": "We ask for as little as possible. Health details stay in your systems, tags wait for consent, and access is agreed in writing."
      },
      {
        "q": "Will the platforms match our booking system?",
        "a": "Never exactly. Your booking system is the record; the platforms are used to compare campaigns."
      }
    ]
  }
];
