import { company, engagements, faqs } from "./company.ts";
import { money, parseRoiFromText } from "./roi.ts";
import { services } from "./services.ts";
import { solutions } from "./solutions.ts";

export type ChatMessage = { role: "user" | "assistant"; content: string };

export type AdvisorLink = { href: string; label: string };

const serviceRoutes: { re: RegExp; slug: string; title: string; blurb: string }[] = [
  {
    re: /invoice|supplier|sap|purchase order|bill of lading|\bpdf\b|re-?key|rekey|document/i,
    slug: "document-intelligence",
    title: "Document Intelligence",
    blurb: "That sounds like document intelligence: extract the fields, check them, and post the clean record into SAP or your ERP, with a person on the exceptions.",
  },
  {
    re: /lead|inbound|whatsapp|speed-to-lead|qualification/i,
    slug: "workflow-automation",
    title: "Workflow Automation",
    blurb: "That is a lead-intake workflow: read the inquiry, score it, and book the meeting, with review on the high-value ones.",
  },
  {
    re: /ticket|support|concierge|help ?desk|customer question|policy question|faq|same questions/i,
    slug: "customer-ai",
    title: "Customer AI Concierge",
    blurb: "That is a customer concierge: answers grounded in your catalog and policies, and a handoff when the question leaves that ground.",
  },
  {
    re: /sop|onboarding|handbook|new hire|knowledge base|copilot|manual/i,
    slug: "knowledge-copilots",
    title: "Knowledge Copilots",
    blurb: "That is a knowledge copilot: cited answers from the handbooks and project files your team already trusts.",
  },
  {
    re: /forecast|kpi|weekly report|spreadsheet|analyst|excel/i,
    slug: "ai-analyst",
    title: "AI Analyst & Forecasting",
    blurb: "That is an AI analyst on a governed metrics layer, drafting the weekly brief instead of assembling it by hand.",
  },
  {
    re: /integrat|disconnected|silo|\bcrm\b|\berp\b|salesforce/i,
    slug: "systems-integration",
    title: "Data & Systems Integration",
    blurb: "That starts with integration: one flow between the systems so an agent is not guessing across silos.",
  },
  {
    re: /governance|compliance|ai policy|ethics|risk framework/i,
    slug: "ai-governance",
    title: "AI Governance & Risk",
    blurb: "That is governance work: approved tools, evals, and human review before agents act.",
  },
  {
    re: /roadmap|opportunity mapping|which (process|workflow) first/i,
    slug: "ai-strategy",
    title: "AI Strategy & Roadmapping",
    blurb: "That is a strategy sprint: rank the work by payback and leave with a 90-day plan.",
  },
  {
    re: /portal|mobile app|new product|customer app/i,
    slug: "product-engineering",
    title: "Digital Product Engineering",
    blurb: "That is product engineering: a cloud-native product your customers actually use, owned by you.",
  },
  {
    re: /shipment|carrier|where is my order|freight/i,
    slug: "workflow-automation",
    title: "Workflow Automation",
    blurb: "That is an exception workflow: watch the carrier events and open a task before the customer calls.",
  },
];

function bookingIntent(text: string) {
  return /\b(book|schedule|set up|arrange)\b[\s\S]{0,40}\b(call|meeting|time)\b|\bstrategy call\b|\btalk to (an )?(architect|someone)\b/i.test(text);
}

export type AdvisorContext = {
  page?: string;
  assessment?: {
    overall: number;
    level: number;
    levelName: string;
    persona: string;
    gate: string;
  };
  project?: { name: string; pct: number; band: string };
  roi?: { annualSavings: number; paybackMonths: number; engagement: string };
  blueprint?: { title: string; industry?: string; pain?: string; goal?: string; timeline?: string };
};

type Article = { title: string; keywords: string[]; body: string };

const articles: Article[] = [
  {
    title: "How do we get started?",
    keywords: ["start", "where should", "first step", "get started", "begin", "how do we"],
    body: "Take the 10-minute AI Readiness Assessment (oAIRI), score a project in the Decision Engine, or use the ROI calculator on the website, then book a free 20-minute strategy call with an NSM architect.",
  },
  {
    title: "Do we need clean data before starting?",
    keywords: ["clean data", "messy data", "data quality", "data ready", "before starting", "unstructured"],
    body: "No. The AI Opportunity Sprint includes a data readiness check. Many first projects, such as intelligent document processing, actually create structured data from unstructured documents.",
  },
  {
    title: "What ROI can we expect?",
    keywords: ["roi", "savings", "payback", "return", "expect", "results", "impact"],
    body: "Typical results: 5x faster speed-to-lead with automated lead intake, 80% less manual data entry with document processing, 60–75% ticket deflection with a grounded customer concierge, and new-hire ramp time cut in half with an internal SOP copilot. Most production builds target payback within 3–9 months.",
  },
  {
    title: "Security and data privacy",
    keywords: ["security", "privacy", "secure", "encrypt", "gdpr", "soc", "pii", "leak", "train on"],
    body: "NSM uses enterprise API agreements under which providers do not train on client data, encrypts data in transit and at rest, applies role-based access control and SSO, logs AI decisions for auditability, and can deploy private or open-weight models for sensitive workloads. Human-in-the-loop review is used for regulated or high-impact decisions.",
  },
  {
    title: "Ownership and no vendor lock-in",
    keywords: ["own", "ownership", "lock", "ip", "code", "playbook", "vendor"],
    body: "Clients own 100% of the code, agents, prompts, data and playbooks. Systems are deployed into the client's cloud account (AWS, Azure or GCP) where possible. Because the architecture is model-agnostic, clients can switch between OpenAI, Anthropic Claude, Google Gemini or open-weight models such as Llama without a rewrite.",
  },
  {
    title: "AI Opportunity Sprint (2–3 weeks)",
    keywords: ["sprint", "opportunity sprint", "proof", "poc", "pilot", "2-3", "2–3", "18,000", "18000"],
    body: `${engagements[0].text} Indicative investment: around USD 18,000. Ideal first step for most growing businesses.`,
  },
  {
    title: "Production Build & Integration (6–10 weeks)",
    keywords: ["production", "6-10", "6–10", "build", "65,000", "integration"],
    body: `${engagements[1].text} Indicative investment around USD 65,000 when annual savings support it.`,
  },
  {
    title: "Managed AI Operations",
    keywords: ["managed", "operate", "retainer", "monitoring", "ongoing"],
    body: engagements[2].text,
  },
  {
    title: "Timelines",
    keywords: ["timeline", "how long", "weeks", "how fast", "schedule"],
    body: "A working proof of concept is typically 2–3 weeks. A production system integrated into daily operations is typically 6–10 weeks. Managed operations continue after handover.",
  },
  {
    title: "Ethics gate",
    keywords: ["ethics", "governance gate", "ai policy", "responsible ai"],
    body: "The readiness model treats Ethics & Governance as a gate: your overall level cannot sit above your ethics level. If governance is STOP, fix the rules before funding a build. NSM includes guardrails, evals, and human review in every production engagement.",
  },
  {
    title: "Models we use",
    keywords: ["openai", "claude", "gemini", "llama", "model", "gpt", "anthropic", "which model"],
    body: "NSM is model-agnostic. We choose OpenAI, Anthropic Claude, Google Gemini, or open-weight models such as Llama per use case for accuracy, cost, latency, and data residency, behind a gateway so you are not locked in.",
  },
  {
    title: "Who is NSM",
    keywords: ["who are", "about nsm", "company", "founded"],
    body: `${company.name} builds AI and software for growing businesses. ${company.tagline} Email ${company.email}. Enterprise-grade AI should not require a million-dollar retainer. You work with the architects who build the system.`,
  },
  ...faqs.map((item) => ({ title: item.q, keywords: [], body: item.a })),
  ...services.map((service) => ({
    title: service.title,
    keywords: [service.title.toLowerCase(), service.slug.replace(/-/g, " "), service.menu.toLowerCase()],
    body: `${service.intro} Deliverable: ${service.deliverable}`,
  })),
  ...solutions.map((solution) => ({
    title: solution.title,
    keywords: [solution.title.toLowerCase(), solution.id.replace(/-/g, " ")],
    body: `${solution.solution} Typical impact: ${solution.impact}. Stack: ${solution.stack}.`,
  })),
];

function scoreArticle(text: string, article: Article) {
  const hay = text.toLowerCase();
  let score = 0;
  for (const keyword of article.keywords) {
    if (keyword && hay.includes(keyword.toLowerCase())) score += keyword.length > 8 ? 3 : 2;
  }
  if (hay.includes(article.title.toLowerCase())) score += 5;
  return score;
}

function contextNote(context: AdvisorContext) {
  const bits: string[] = [];
  if (context.assessment) {
    bits.push(
      `Your saved readiness result is ${context.assessment.overall.toFixed(2)}/5, level ${context.assessment.level} ${context.assessment.levelName} (${context.assessment.persona}), ethics gate ${context.assessment.gate}.`,
    );
  }
  if (context.project) {
    bits.push(
      `Your saved project “${context.project.name}” scored ${Math.round(context.project.pct)}% (${context.project.band}).`,
    );
  }
  if (context.roi) {
    bits.push(
      `Your saved ROI estimate is ${money(context.roi.annualSavings)} a year, payback about ${context.roi.paybackMonths} months, via ${context.roi.engagement}.`,
    );
  }
  if (context.blueprint) {
    bits.push(
      `Your saved blueprint is “${context.blueprint.title}”${context.blueprint.timeline ? ` (${context.blueprint.timeline})` : ""}.`,
    );
  }
  return bits.join(" ");
}

export function advise(messages: ChatMessage[], context: AdvisorContext = {}) {
  const last = [...messages].reverse().find((message) => message.role === "user");
  const text = last?.content?.trim() || "";
  const sources: string[] = [];
  let reply = "";

  const roi = parseRoiFromText(text);
  if (roi) {
    sources.push("What ROI can we expect?", "Timelines", "How do we get started?");
    reply = [
      `Based on ${roi.teamSize} people spending ${roi.hoursPerWeek} hrs/week at ${money(roi.hourlyRate)}/hr (realistic ${Math.round(roi.rate * 100)}% automation):`,
      "",
      `• ${roi.annualHoursReclaimed.toLocaleString("en-US")} hours reclaimed per year`,
      `• ~${money(roi.annualSavings)} estimated annual savings`,
      `• Suggested engagement: ${roi.engagement.name} (indicative ${money(roi.engagement.investment)})`,
      `• Payback after go-live: ~${roi.paybackMonths} months`,
      "",
      "Those hours use 48 working weeks a year. Reclaimed time becomes savings only when it is redeployed or hiring is avoided.",
      "",
      "A 20-minute strategy call can check which workflow would actually capture this.",
    ].join("\n");
    return {
      reply,
      mode: "offline" as const,
      sources,
      link: { href: "/contact?from=chat", label: "Book a strategy call" },
    };
  }

  if (bookingIntent(text)) {
    const route = serviceRoutes.find((item) => item.re.test(text));
    sources.push("How do we get started?");
    reply = route
      ? `${route.blurb} I can attach this note to a strategy-call request.`
      : "A free 20-minute strategy call is with a senior NSM architect. No slides. If you have used the assessment tools, those results can come with the request.";
    return {
      reply,
      mode: "offline" as const,
      sources,
      link: { href: "/contact?from=chat", label: "Book a strategy call" },
    };
  }

  const route = serviceRoutes.find((item) => item.re.test(text));
  if (/\b(cost|price|pricing|how much|investment|fee)\b/i.test(text)) {
    sources.push("Engagement models");
    reply = "Engagements start with a 2–3 week AI Opportunity Sprint, usually around USD 18,000. A production build is typically 6–10 weeks, around USD 65,000 when the savings support it. The page on how we work lists the three models.";
    return {
      reply,
      mode: "offline" as const,
      sources,
      link: { href: "/approach#engagement", label: "See engagement models" },
    };
  }

  if (/\b(industr\w*|healthcare|logistics?|finance|commerce|professional services?)\b/i.test(text)) {
    const industryLink = /health/i.test(text)
      ? { href: "/industries/healthcare", label: "Healthcare" }
      : /logistic/i.test(text)
        ? { href: "/industries/logistics", label: "Logistics" }
        : { href: "/industries", label: "Industries we work with" };
    sources.push("Industries");
    reply = "NSM works with healthcare, logistics, finance operations, commerce, and professional services. The same systems show up as intake, documents, support, and reporting.";
    return { reply, mode: "offline" as const, sources, link: industryLink };
  }

  if (route) {
    sources.push(route.title);
    reply = `${route.blurb} The service page is ${route.title}.`;
    const saved = contextNote(context);
    if (saved && /my |our result|assessment|calculator|blueprint/i.test(text)) reply = `${reply}\n\n${saved}`;
    return {
      reply,
      mode: "offline" as const,
      sources,
      link: { href: `/services/${route.slug}`, label: `See ${route.title}` },
    };
  }

  if (/blueprint|you recommended/i.test(text) && context.blueprint) {
    sources.push(context.blueprint.title);
    reply = `The “${context.blueprint.title}” blueprint is a fit for ${context.blueprint.industry ?? "your industry"} when the pain is “${context.blueprint.pain ?? "the bottleneck you picked"}”. Timeline on similar work: ${context.blueprint.timeline ?? "a few weeks to a first production slice"}. Goal note: ${context.blueprint.goal ?? "we’ll confirm the success metric on the call"}.\n\nBook a 20-minute strategy call and we’ll pressure-test the data and the systems it has to touch.`;
    return { reply, mode: "offline" as const, sources };
  }

  const ranked = articles
    .map((article) => ({ article, score: scoreArticle(text, article) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const best = ranked[0]?.article;
  if (best) {
    sources.push(best.title);
    ranked.slice(1, 3).forEach((item) => sources.push(item.article.title));
    reply = best.body;
  } else if (context.assessment && /result|assessment|score|readiness|my level/i.test(text)) {
    sources.push("AI Readiness (oAIRI)");
    reply = `Your latest readiness pass is ${context.assessment.overall.toFixed(2)} out of 5: ${context.assessment.levelName} (${context.assessment.persona}). The ethics gate is ${context.assessment.gate}. Overall level never sits above the ethics pillar.`;
  } else {
    sources.push("How do we get started?");
    reply =
      "NSM’s architects take one operational problem through to a production system: strategy, workflow automation, knowledge copilots, and the integrations underneath. Tell me the work that costs the team the most time and I’ll point at a starting service.";
  }

  const saved = contextNote(context);
  if (saved && /my |our result|assessment|calculator|blueprint/i.test(text)) {
    reply = `${reply}\n\n${saved}`;
  }

  const described = text.length > 80;
  if (!described && !reply.includes("?")) {
    reply = `${reply}\n\nWhich workflow takes up most of your team’s time?`;
  }

  return { reply, mode: "offline" as const, sources: sources.slice(0, 4) };
}
