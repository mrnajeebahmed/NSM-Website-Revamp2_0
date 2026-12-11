export type Slot = { src: string; alt: string; width: number; height: number };

export const images = {
  heroWide: {
    src: "/images/hero-wide.jpg",
    alt: "Three blue glass ribbons crossing on a black field, with open dark space on the left.",
    width: 2560,
    height: 1440,
  },
  heroMobile: {
    src: "/images/hero-mobile.jpg",
    alt: "Three blue glass ribbons on black, with the top third left dark.",
    width: 1440,
    height: 2560,
  },
  og: "/images/og-image-1200x630.jpg",
  categories: {
    strategy: {
      src: "/images/cat-strategy.jpg",
      alt: "A hand sketching a process map in a notebook, with a blue workflow on the wall behind.",
      width: 2560,
      height: 1920,
    },
    automation: {
      src: "/images/cat-automation.jpg",
      alt: "Precision rollers and gears in a dark machine, traced by a blue light.",
      width: 2560,
      height: 1920,
    },
    applied: {
      src: "/images/cat-applied-ai.jpg",
      alt: "Stacked glass plates with a blue beam passing through the layers.",
      width: 2560,
      height: 1920,
    },
    engineering: {
      src: "/images/cat-engineering.jpg",
      alt: "Hands on a backlit keyboard, with code on a monitor in the dark.",
      width: 2560,
      height: 1920,
    },
  },
  industries: {
    healthcare: {
      src: "/images/ind-healthcare.jpg",
      alt: "A quiet clinical corridor at night, with frosted glass and a blue light along the wall.",
      width: 2560,
      height: 1440,
    },
    logistics: {
      src: "/images/ind-logistics.jpg",
      alt: "A container port at dusk, with cranes over stacked freight.",
      width: 2560,
      height: 1440,
    },
    "finance-ops": {
      src: "/images/ind-finance-ops.jpg",
      alt: "Stacks of documents, a calculator, and a pen on a desk above a city at night.",
      width: 2560,
      height: 1440,
    },
    commerce: {
      src: "/images/ind-commerce.jpg",
      alt: "A lit storefront at night, with a floral band above the glass and a wet street.",
      width: 2560,
      height: 1440,
    },
    "professional-services": {
      src: "/images/ind-professional-services.jpg",
      alt: "An empty boardroom at dusk, looking out over a city and mountains.",
      width: 2560,
      height: 1440,
    },
  },
  about: {
    src: "/images/about-team.jpg",
    alt: "An evening studio of desks and monitors, a carved wooden screen, and the city beyond the glass.",
    width: 2560,
    height: 1440,
  },
  featured: {
    services: {
      src: "/images/featured-1.jpg",
      alt: "A liquid chrome ribbon edged in blue, on a black field.",
      width: 2560,
      height: 1920,
    },
    industries: {
      src: "/images/featured-2.jpg",
      alt: "Matte black geometric forms crossed by a thin blue light.",
      width: 2560,
      height: 1920,
    },
    solutions: {
      src: "/images/featured-1.jpg",
      alt: "A liquid chrome ribbon edged in blue, on a black field.",
      width: 2560,
      height: 1920,
    },
    tools: {
      src: "/images/featured-2.jpg",
      alt: "Matte black geometric forms crossed by a thin blue light.",
      width: 2560,
      height: 1920,
    },
    company: {
      src: "/images/featured-1.jpg",
      alt: "A liquid chrome ribbon edged in blue, on a black field.",
      width: 2560,
      height: 1920,
    },
  },
  cases: {
    "lead-intake": {
      src: "/images/uc-lead-intake.webp",
      alt: "Inbound inquiries waiting to be qualified.",
      width: 1200,
      height: 800,
    },
    idp: {
      src: "/images/solution-1.jpg",
      alt: "A stack of documents split by a vertical beam of blue light.",
      width: 2560,
      height: 1920,
    },
    concierge: {
      src: "/images/solution-2.jpg",
      alt: "A headset on a stand beside a small glass dome holding a blue light.",
      width: 2560,
      height: 1920,
    },
    "sop-copilot": {
      src: "/images/uc-sop-copilot.webp",
      alt: "Internal handbooks opened as a cited copilot.",
      width: 1200,
      height: 800,
    },
    reporting: {
      src: "/images/solution-3.jpg",
      alt: "Five glass bars rising in height, the tallest filled with blue light.",
      width: 2560,
      height: 1920,
    },
    shipment: {
      src: "/images/uc-shipment.webp",
      alt: "A shipment exception caught before the customer calls.",
      width: 1200,
      height: 800,
    },
    "patient-intake": {
      src: "/images/uc-patient-intake.webp",
      alt: "Patient intake forms ready for a checked extraction.",
      width: 1200,
      height: 800,
    },
    "content-ops": {
      src: "/images/uc-content-ops.webp",
      alt: "Campaign drafts waiting for a human approval.",
      width: 1200,
      height: 800,
    },
  },
} as const;
