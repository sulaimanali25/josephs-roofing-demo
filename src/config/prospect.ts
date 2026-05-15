/**
 * ProspectConfig — every prospect-specific value that drives the landing page.
 *
 * This is the ONLY file that should be edited when spinning up a new prospect
 * site (assuming the prospect is in the same trade and the existing image set
 * still reads correctly). See BUILD_GUIDE.md at the repo root for the full
 * per-prospect iteration workflow.
 *
 * Layout, colour palette, voice, copy patterns, and CTA structure live in the
 * component files (src/routes/index.tsx, src/routes/__root.tsx) — those are
 * proven and not to be edited per prospect.
 */

/** A single customer review lifted verbatim from a real public source. */
export interface Review {
  /** The review text exactly as the customer wrote it. Verbatim. No edits. */
  text: string;
  /** Reviewer name as published (typically first name + last initial, e.g. "Todd A."). */
  reviewerName: string;
  /** Suburb or town the reviewer is in. */
  suburb: string;
}

/** One card in the services grid. */
export interface Service {
  /** Card title, e.g. "Roof Repairs". */
  title: string;
  /** One-sentence description in the operator's voice. */
  desc: string;
  /** Path under /public, e.g. "/images/service-repairs.jpg". */
  img: string;
  /** Descriptive alt text for accessibility. */
  alt: string;
}

/** One step in the How It Works section. */
export interface HowItWorksStep {
  /** Two-digit step number as a string, e.g. "01". */
  number: string;
  /** Path under /public, e.g. "/images/step-1-phone.jpg". */
  img: string;
  /** Descriptive alt text for accessibility. */
  alt: string;
  /** Step title. */
  title: string;
  /** Step body paragraph. */
  body: string;
}

/** One FAQ entry rendered as a <details> disclosure. */
export interface Faq {
  /** The question. */
  question: string;
  /** The answer paragraph. */
  answer: string;
}

/** One labelled point plotted on the coverage-area SVG map. */
export interface MapPoint {
  /** x coordinate in the 400-wide SVG viewbox. */
  x: number;
  /** y coordinate in the 400-tall SVG viewbox. */
  y: number;
  /** Label displayed next to the point. */
  label: string;
  /** Primary city — rendered as a larger orange dot with bold label. */
  primary?: boolean;
  /** Render label in italics (used for region labels like "Peak District"). */
  italic?: boolean;
}

export interface ProspectConfig {
  /** Identity, legal details, founding info. */
  business: {
    displayName: string;
    legalName: string;
    operatorFirstName: string;
    establishedYear: number;
    companiesHouseNumber: string;
    registeredAddress: string;
  };
  contact: {
    phoneDisplay: string;
    phoneE164: string;
  };
  location: {
    primaryCity: string;
    regionTagline: string;
    baseLocation: string;
    suburbs: string[];
    coverageDescription: string;
    noCalloutLine: string;
    farAfieldNote: string;
    mapAriaLabel: string;
    mapPoints: MapPoint[];
  };
  reviews: {
    aggregateLine: string;
    starRatingLine: string;
    heading: string;
    subhead: string;
    googleSearchUrl: string;
    items: Review[];
  };
  hero: {
    eyebrow: string;
    headline: string;
    subhead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustBullets: string[];
    image: string;
    imageAlt: string;
  };
  services: {
    heading: string;
    subhead: string;
    quoteNote: string;
    items: Service[];
  };
  howItWorks: {
    heading: string;
    steps: HowItWorksStep[];
  };
  coverage: {
    heading: string;
    image: string;
    imageAlt: string;
  };
  leadForm: {
    heading: string;
    subhead: string;
    submitLabel: string;
    successHeading: string;
    successBody: string;
    replyNote: string;
    urgencyOptions: string[];
    problemPlaceholder: string;
    image: string;
    imageAlt: string;
  };
  faq: {
    heading: string;
    items: Faq[];
  };
  finalCta: {
    headline: string;
    subline: string;
    image: string;
    imageAlt: string;
  };
  footer: {
    legalBlurb: string;
    contactLine: string;
    regionLine: string;
    copyrightLine: string;
  };
  stickyCallLabel: string;
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
}

export const prospectConfig: ProspectConfig = {
  business: {
    displayName: "Joseph's Roofing",
    legalName: "Joseph's Roofing",
    operatorFirstName: "Pat",
    // 15 years self-employed as of 2026 per the prospect brief.
    establishedYear: 2011,
    // Sole trader — no Ltd registered at Companies House. Field intentionally blank.
    companiesHouseNumber: "",
    // Yell-listed S11 7BR address appears to be residential, not a current registered office; omitted.
    registeredAddress: "",
  },

  contact: {
    // Mobile preferred for SMS-link landing (per BUILD_GUIDE).
    // Landline 0114 352 0776 is also publicly listed across UK directories.
    phoneDisplay: "07948 536105",
    phoneE164: "+447948536105",
  },

  location: {
    primaryCity: "Sheffield",
    regionTagline: "Sheffield · Dronfield · Bakewell",
    baseLocation: "South Sheffield",
    // South Sheffield + Derbyshire focus from Pat's S11 base, plus Dronfield & Bakewell
    // (his stated coverage area per public listings).
    suburbs: [
      "Greystones",
      "Sharrow",
      "Nether Edge",
      "Ecclesall",
      "Millhouses",
      "Abbeydale",
      "Dore",
      "Totley",
      "Bradway",
      "Dronfield",
      "Bakewell",
      "Hathersage",
    ],
    coverageDescription:
      "Based in South Sheffield, working across all of Sheffield plus Dronfield, Bakewell and the surrounding Peak District villages. Twenty-five years on Yorkshire and Derbyshire roofs — fifteen of them running my own books.",
    noCalloutLine: "No callout charge anywhere within Sheffield itself.",
    farAfieldNote:
      "Out to Dronfield, Bakewell or further into the Peak — ring me and we'll have a chat about it.",
    mapAriaLabel: "Map of Sheffield, Dronfield, Bakewell and the surrounding Peak District",
    mapPoints: [
      { x: 200, y: 200, label: "Sheffield", primary: true },
      { x: 155, y: 230, label: "Greystones" },
      { x: 180, y: 255, label: "Nether Edge" },
      { x: 200, y: 285, label: "Dore" },
      { x: 220, y: 310, label: "Totley" },
      { x: 255, y: 330, label: "Dronfield" },
      { x: 115, y: 320, label: "Bakewell" },
      { x: 100, y: 260, label: "Peak District", italic: true },
    ],
  },

  reviews: {
    aggregateLine: "Verified customer reviews on Yell, Google and Facebook",
    starRatingLine: "Rated 5.0 across 8 verified Yell reviews",
    heading: "What customers in Sheffield actually say",
    subhead:
      "Twenty-five years of work, the same praise every time — honest pricing, neat repairs, and a roofer who calls you back.",
    // Google search for the business name (no dedicated Google Business Profile URL verified at config time).
    googleSearchUrl: "https://www.google.com/search?q=joseph%27s+roofing+sheffield",
    // Verbatim, attributed. Five reviews lifted from real public sources — Yell (via Wayback
    // Machine snapshot dated 15 Sep 2025) and Facebook. Reviewer names as published. Suburbs
    // aren't shown on Yell reviewer profiles, so all are given as "Sheffield" (Pat's working
    // area). No fabricated text. The BUILD_GUIDE explicitly prohibits inventing reviews.
    items: [
      {
        text: "Joseph's Roofing(Pat) has just completed work for me (September 2025) He is a knowledgeable, reliable and honest professional who is also a responsive communicator, giving detailed updates if required as the work progresses. He has replaced my leaky dormer roof, greatly enhancing both the appearance of the roof and the adjoining ridge. Pat has also replaced my inadequate shallow wooden gutter with an aluminium one. I'm really pleased with all the work he has completed and recommend him highly.",
        reviewerName: "Aileen B.",
        suburb: "Sheffield",
      },
      {
        text: "Once again I cannot recommend Joseph's roofing highly enough after having used the company a fair few times. This latest job to our chimneys didn't disappoint. Pat is a fountain of knowledge, courteous and professional, giving good sound advice with full explanation to the work required, imparting reasons why and giving solutions to the problems. Pat and his team are conscientious, polite, timely and hard working, providing continuous photos and daily updates to show progress and then the finished job. Please don't hesitate to give Pat a ring, you certainly wont be disappointed",
        reviewerName: "Beverley W.",
        suburb: "Sheffield",
      },
      {
        text: "I have had work done by Joseph's Roofing on two occasion's. They fitted new guttering and also repointed and renewed the lead work on my chimney. They came promptly, explained what they would be doing and were very professional. I would highly recommend the company.",
        reviewerName: "Frances B.",
        suburb: "Sheffield",
      },
      {
        text: "We have used Patrick a number of times over the years for both small and much larger jobs. An example of the latter was when he replaced our roof on our detached property. He and his team did a great job, ensuring a consistently high quality was maintained and using the best available materials. The total price at the end of the project was extremely reasonable when compared to his peers.",
        reviewerName: "David A.",
        suburb: "Sheffield",
      },
      {
        text: "Pat has done several jobs for us over the years. Whether minor or major, he has always been quick to come and take a look and has always been honest and friendly. Work has always been finished to a high standard and our property has been left clean and tidy. Really nice bloke. I'd recommend him to others.",
        reviewerName: "Nicole M.",
        suburb: "Sheffield",
      },
    ],
  },

  hero: {
    eyebrow: "Sheffield · Dronfield · Bakewell · Peak District",
    headline: "Honest roofing in Sheffield. Photos before, photos after, price agreed upfront.",
    subhead:
      "Re-roofs, repointing, chimney repairs and ridge work across Sheffield, Dronfield, Bakewell and the Peak District. I'll call you back the same day.",
    ctaPrimary: "Call Pat — 07948 536105",
    ctaSecondary: "Request a callback",
    trustBullets: ["25 years on roofs", "Free no-obligation quotes", "Fully insured"],
    image: "/images/hero-slate-roof.jpg",
    imageAlt: "Brick chimney stack rising above a weathered slate roof on a Sheffield terraced house",
  },

  services: {
    heading: "What I do",
    subhead:
      "Twenty-five years on Yorkshire and Derbyshire roofs. Repointing, chimneys and ridges — the bits other roofers won't tell you about until they have to.",
    quoteNote: "Free quote within 24 hours.",
    items: [
      {
        title: "Roof Repairs",
        desc: "Slipped tiles, leaks, lead flashing and storm damage — sorted properly, not patched.",
        img: "/images/service-repairs.jpg",
        alt: "Roofer repairing a slate and tile roof from a cherry picker",
      },
      {
        title: "Complete Re-roofs",
        desc: "Full strip and re-roof in slate or tile. Done once, done right — with a written guarantee.",
        img: "/images/service-reroof.jpg",
        alt: "Row of British Victorian terraced houses with re-tiled slate roofs",
      },
      {
        title: "Repointing & Ridge Work",
        desc: "Ridge tile bedding and gable repointing in lime or sand-and-cement. The bit most leaks actually come from.",
        img: "/images/service-guttering.jpg",
        alt: "Close-up of weathered brick and mortar on a residential roofline",
      },
      {
        title: "Chimney Repairs",
        desc: "Rebuilds, flaunching, repointing and lead flashing. Stop the damp at the source before the ceiling goes.",
        img: "/images/service-flatroof.jpg",
        alt: "Brick chimney detail on a terraced house",
      },
      {
        title: "Skylights & Velux",
        desc: "Supply and fit, including flashing kits and a proper make-good around the opening.",
        img: "/images/service-skylight.jpg",
        alt: "Pitched roof window set into a tiled roof",
      },
      {
        title: "Guttering & Downpipes",
        desc: "Steel, aluminium, cast iron and PVC. Replacement and repair across Sheffield and Derbyshire.",
        img: "/images/service-commercial.jpg",
        alt: "Gutter and downpipe detail on a brick building",
      },
    ],
  },

  howItWorks: {
    heading: "How it works",
    steps: [
      {
        number: "01",
        img: "/images/step-1-phone.jpg",
        alt: "Hand holding a phone mid-call",
        title: "You call or message",
        body: "Tell me what's going on. I'll usually come out within a day or two — sooner if it's leaking.",
      },
      {
        number: "02",
        img: "/images/step-2-diagnose.jpg",
        alt: "Roofer photographing the roof of a house on a phone",
        title: "I diagnose and send photos",
        body: "I climb up, take photos and a short video, explain exactly what's wrong, and give you a written price. If the job doesn't need doing, I'll tell you straight.",
      },
      {
        number: "03",
        img: "/images/step-3-finished.jpg",
        alt: "Finished slate-tiled roof viewed from below",
        title: "I do the work and show you it's done",
        body: "Once you've agreed the price, I book a date, get on with it, and send you the after-photos. No surprises on the invoice.",
      },
    ],
  },

  coverage: {
    heading: "Where I work",
    image: "/images/coverage-rooftops.jpg",
    imageAlt: "Slate rooftops with stone chimneys overlooking the Peak District hills",
  },

  leadForm: {
    heading: "Tell me what's going on and I'll ring you back today.",
    subhead: "All fields needed so I can get back to you properly.",
    submitLabel: "Send and ring me back",
    successHeading: "Thanks — I've got it.",
    successBody: "You'll get a text from me in the next few minutes confirming, and I'll ring shortly.",
    replyNote: "I usually reply within an hour during the day. If it's urgent, please ring — {phone}.",
    urgencyOptions: [
      "It's leaking right now",
      "It can wait a few days",
      "Just getting a quote for later",
    ],
    problemPlaceholder: "e.g. I noticed a damp patch on the ceiling after the storm last night",
    image: "/images/form-bg-slate.jpg",
    imageAlt: "Weathered slate roof gables against a clear sky",
  },

  faq: {
    heading: "Common questions",
    items: [
      {
        question: "How quickly can you come out?",
        answer:
          "If it's leaking, usually within 24 hours. For routine quotes, within a couple of days. Ring me and I'll give you a straight answer the same day.",
      },
      {
        question: "Do you charge for quotes?",
        answer:
          "No. Quotes are free and there's no obligation. If I climb up and decide your roof doesn't actually need work, I'll tell you and there's nothing to pay.",
      },
      {
        question: "Are you insured?",
        answer:
          "Yes, fully insured for public liability. Happy to send the certificate over before I start any work.",
      },
      {
        question: "Do you do small repairs or only big jobs?",
        answer:
          "Both. A single slipped slate is just as welcome as a full re-roof. Plenty of roofers won't turn out for small jobs — I will.",
      },
      {
        question: "Will you give me a written price?",
        answer:
          "Always. After I've been up and had a look, you get a written fixed price with photos. No verbal estimates that change later.",
      },
      {
        question: "What areas do you cover?",
        answer:
          "All of Sheffield, plus Dronfield, Bakewell and the surrounding Peak District villages. No callout charge anywhere within Sheffield itself.",
      },
    ],
  },

  finalCta: {
    headline: "Got a problem with your roof? Ring {firstName} on {phone}.",
    subline: "Or fill in the form above and I'll call you back today.",
    image: "/images/cta-bg-roof-sunset.jpg",
    imageAlt: "English village street with slate-roofed buildings at golden-hour sunset",
  },

  footer: {
    legalBlurb:
      "Joseph's Roofing · Sole trader · Sheffield-based, covering South Sheffield, Dronfield, Bakewell and the Peak District",
    contactLine: "Ring or text — both fine.",
    regionLine: "Sheffield · Dronfield · Bakewell · Peak District",
    copyrightLine: "© Joseph's Roofing 2026. Fully insured. All work guaranteed.",
  },

  stickyCallLabel: "Call {firstName} — {phone}",

  meta: {
    title: "Joseph's Roofing — Honest Sheffield Roofer Since 2011",
    description:
      "Sheffield roofer covering Sheffield, Dronfield, Bakewell and the Peak District. Re-roofs, repointing, chimney repairs and ridge work. Photos before, photos after, price agreed upfront. Call Pat on 07948 536105.",
    ogTitle: "Joseph's Roofing — Honest Sheffield Roofer Since 2011",
    ogDescription:
      "Re-roofs, repointing and chimney repairs across Sheffield, Dronfield and Bakewell. Photos before, photos after, price agreed upfront.",
  },
};
