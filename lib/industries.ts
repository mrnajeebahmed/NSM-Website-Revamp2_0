export type Industry = {
  slug: string;
  title: string;
  menu: string;
  summary: string;
  outcome: string;
  intro: string;
  pressures: string[];
  services: string[];
  solutions: string[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    title: "Healthcare & care services",
    menu: "Healthcare",
    summary: "Intake, policy answers, and staff copilots with a person still on the sensitive fields.",
    outcome: "Front desks and care teams spend less time retyping, and more time with people.",
    intro:
      "Clinics, care networks, and health-adjacent services drown in forms, policy questions, and onboarding. We automate the repeatable parts and keep human review on anything clinical or contractual.",
    pressures: [
      "Intake packets, insurance details, and scheduling still move by hand",
      "Staff answer the same policy and coverage questions all day",
      "New hires ramp slowly because the real process lives in someone’s head",
    ],
    services: ["document-intelligence", "customer-ai", "knowledge-copilots", "ai-governance"],
    solutions: ["patient-intake", "concierge", "sop-copilot"],
  },
  {
    slug: "logistics",
    title: "Logistics & supply chain",
    menu: "Logistics",
    summary: "Documents, exceptions, and carrier noise handled before the customer calls.",
    outcome: "Orders, shipments, and invoices move without a person bridging every system.",
    intro:
      "Freight, distribution, and manufacturing ops lose hours to bills of lading, invoices, and “where is my order” tickets. We connect the documents and the carrier events to the system of record.",
    pressures: [
      "Purchase orders and shipping documents are re-keyed into ERP",
      "Exceptions show up as customer complaints, not as tasks",
      "Ops tools do not share a single status",
    ],
    services: ["document-intelligence", "workflow-automation", "systems-integration"],
    solutions: ["idp", "shipment"],
  },
  {
    slug: "finance-ops",
    title: "Finance & admin operations",
    menu: "Finance operations",
    summary: "Invoice posting, close support, and reports that do not start in a spreadsheet.",
    outcome: "Finance time shifts from re-keying and formatting to review.",
    intro:
      "Growing finance teams are the integration layer between vendors, the ERP, and leadership. We take the extraction, the match, and the first draft of the weekly numbers off their plate.",
    pressures: [
      "Vendor invoices and POs are typed in by hand",
      "The weekly pack is assembled from exports",
      "Policy and process answers sit with one or two seniors",
    ],
    services: ["document-intelligence", "ai-analyst", "knowledge-copilots"],
    solutions: ["idp", "reporting", "sop-copilot"],
  },
  {
    slug: "commerce",
    title: "Commerce & growth",
    menu: "Commerce",
    summary: "Faster lead response, and campaign work that still passes a brand check.",
    outcome: "Inbound demand is qualified in minutes, and marketing can keep up with it.",
    intro:
      "Retail, ecommerce, and B2B growth teams lose deals in the gap between an inquiry and a human reply. We put an agent on intake and a governed pipeline on the content that follows.",
    pressures: [
      "Leads from web, email, and WhatsApp wait hours",
      "Sales context is incomplete by the time someone calls back",
      "Campaign variants take longer to draft than the offer is live",
    ],
    services: ["workflow-automation", "customer-ai", "product-engineering"],
    solutions: ["lead-intake", "content-ops", "concierge"],
  },
  {
    slug: "professional-services",
    title: "Professional & customer operations",
    menu: "Professional services",
    summary: "Onboarding copilots and Tier-1 support for firms that sell expertise.",
    outcome: "Juniors find the answer. Seniors stop being the search engine.",
    intro:
      "Agencies, practices, and service firms scale by copying what the best people know. We put that knowledge in a cited copilot and take the repetitive client questions out of the queue.",
    pressures: [
      "Delivery knowledge lives in old decks and senior staff",
      "The same client questions consume the people who should be billing",
      "New hires take months to become useful",
    ],
    services: ["knowledge-copilots", "customer-ai", "ai-strategy"],
    solutions: ["sop-copilot", "concierge", "lead-intake"],
  },
];

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}
