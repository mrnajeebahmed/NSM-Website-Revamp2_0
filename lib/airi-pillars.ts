export type PillarQuestion={id:string;dim:string;q:string;o:string[]};
export type Pillar={id:string;name:string;short:string;what:string;qs:PillarQuestion[]};
export const pillars: Pillar[] = [
  {
    "id": "P1",
    "name": "Leadership & Culture",
    "short": "Leadership",
    "what": "Leadership commitment, workforce AI literacy, AI talent, how roles are adapting, and how you run experiments. AI projects rarely fail on technology. They fail on people and culture, which is why this pillar counts double when projects are prioritized.",
    "qs": [
      {
        "id": "OAIRI_P1_D1_MGMT",
        "dim": "Management Support",
        "q": "How actively does your senior management support AI initiatives?",
        "o": [
          "No discussion or budget allocation for AI initiatives",
          "Leadership mentions AI occasionally but no dedicated budget exists",
          "Active interest with pilot budget approved (>S$50,000 allocated)",
          "Strong support: a dedicated AI budget, people and resources, with AI goals built into how performance is measured",
          "AI is a board-level strategic priority with a multi-year investment roadmap"
        ]
      },
      {
        "id": "OAIRI_P1_D2_LITERACY",
        "dim": "AI Literacy",
        "q": "What is the level of AI understanding across your organization?",
        "o": [
          "Most employees have no understanding of AI capabilities",
          "Basic awareness exists; some employees have tried GenAI chatbots personally",
          "More than 30% of employees have completed AI training or use AI tools regularly",
          "Organization-wide AI training with more than 60% completion and measured application",
          "AI literacy is part of the culture: most employees use AI in their daily work, with ongoing training as tools change"
        ]
      },
      {
        "id": "OAIRI_P1_D3_TALENT",
        "dim": "AI Talent",
        "q": "What AI talent does your organization have?",
        "o": [
          "No AI-specific talent or roles",
          "Some IT staff with basic AI awareness but no specialists",
          "Small AI team (1 to 5 people) or dedicated AI champions in departments",
          "An established AI team (6+ people), including specialists who build and run AI systems",
          "A full in-house AI center with research, building, and product skills"
        ]
      },
      {
        "id": "OAIRI_P1_D4_ADAPT",
        "dim": "Workforce Adaptation",
        "q": "How is your organization adapting its workforce structure for AI?",
        "o": [
          "No assessment of how AI affects roles or team structures",
          "Leadership acknowledges AI will change roles but no formal review has been conducted",
          "Key roles audited for AI impact, with coordination-heavy roles at risk of transformation identified",
          "Active role redesign underway with transition plans, reskilling programs, and new role definitions that emphasize human judgment",
          "A continuous workforce program that regularly realigns roles, teams, and value chains around evolving AI capabilities"
        ]
      },
      {
        "id": "OAIRI_P1_D5_EXPERIMENT",
        "dim": "Experimentation Culture",
        "q": "How does your organization approach AI experimentation?",
        "o": [
          "No AI experimentation or pilots",
          "Employees try AI on their own, but there’s no list of trials, no success measures, and no tracking",
          "Structured pilot process with 2 to 5 pilots completed and learnings documented",
          "A clear process for trying AI, with 6 or more trials completed and a way to scale up what works",
          "Trying and improving AI is part of everyday operations, with successful trials quickly put to real use"
        ]
      }
    ]
  },
  {
    "id": "P2",
    "name": "Ethics & Governance",
    "short": "Ethics",
    "what": "Your AI rules, how you control AI risk, and how you handle chatbot and agent risks like made-up answers, data leaks and unchecked actions. This pillar is a gate: your overall level can never be higher than your level here.",
    "qs": [
      {
        "id": "OAIRI_P2_D6_GOVERN",
        "dim": "AI Governance",
        "q": "What rules and oversight does your organization have for using AI responsibly?",
        "o": [
          "No AI rules or policies in place",
          "Ad-hoc decisions without formal structure, considering creating guidelines",
          "Basic AI guidelines exist, with a rule that a person reviews important decisions",
          "Established AI oversight with clear policies, accountability, and regular reviews",
          "A complete, well-recognized set of AI rules in line with leading national or international standards"
        ]
      },
      {
        "id": "OAIRI_P2_D7_RISK",
        "dim": "AI Risk Control",
        "q": "How does your organization manage AI-related risks?",
        "o": [
          "No consideration of AI risks",
          "Aware of risks but no formal management or documented controls",
          "Basic risk identification with some controls and an incident response process",
          "Systematic risk assessment with documented mitigations and regular audits",
          "A complete risk approach with ongoing monitoring and thorough, regular testing of AI before and after it’s used"
        ]
      },
      {
        "id": "OAIRI_P2_D8_GENAI_RISK",
        "dim": "GenAI & Agent Risk",
        "q": "How do you manage risks from AI chatbots and agents, like made-up answers, leaked information, and actions taken without anyone checking?",
        "o": [
          "No awareness of GenAI or agent-specific risks; employees use public AI tools and agents freely",
          "Aware of GenAI and agent risks but no specific controls; informal guidance only",
          "A basic policy: an approved-tools list, rules on what AI agents may do, and staff training",
          "Formal policies with controls that stop sensitive data leaving, approved company tools, limits on what agents can reach, and monitoring of what they do",
          "A complete approach: automatic controls, full records of what agents do, detection of unapproved AI use, and rules for tasks AI runs on its own"
        ]
      }
    ]
  },
  {
    "id": "P3",
    "name": "Business Value",
    "short": "Value",
    "what": "Whether you have clearly defined AI use cases, and whether you can show measured value from the AI you already use. The bar has moved from saving a few hours to restructuring work so AI handles production and people handle judgment.",
    "qs": [
      {
        "id": "OAIRI_P3_D9_USECASE",
        "dim": "Business Use Case",
        "q": "How well-defined are your AI use cases and value propositions?",
        "o": [
          "No clear AI use cases identified",
          "AI uses discussed in meetings but none written down with a business reason or a check on whether the data exists",
          "2 to 3 use cases documented with basic value estimates and data requirements identified",
          "A set of AI uses covering both doing existing work faster and rethinking how work is done, each with clear expected benefits and leadership backing",
          "A full set of AI uses with proven benefits; value is measured from genuinely changing how work is done, not just time saved"
        ]
      },
      {
        "id": "OAIRI_P3_D10_GENAI_VALUE",
        "dim": "GenAI Value Realization",
        "q": "How effectively is your organization capturing productivity gains from GenAI tools?",
        "o": [
          "No AI chatbots in use across the organization",
          "Some employees trying everyday AI tools on their own",
          "GenAI tools adopted in some departments with anecdotal productivity reports",
          "AI chatbots used across the organization with measured time savings, and we’re starting to track the value of reorganizing work",
          "AI built into core ways of working, with recorded benefits from both time saved and reorganized work"
        ]
      }
    ]
  },
  {
    "id": "P4",
    "name": "Data Foundation",
    "short": "Data",
    "what": "Whether your data, including documents and knowledge bases, is clean, joined up and reachable by AI. A project with strong backing and a clear business case still fails if the data isn’t there.",
    "qs": [
      {
        "id": "OAIRI_P4_D11_DATA",
        "dim": "Data Quality",
        "q": "What is the quality and accessibility of your organization’s data for AI?",
        "o": [
          "Poor data quality, stuck in separate systems, with nothing ready for AI to use",
          "Data exists in multiple systems but has known issues (duplicates, gaps, inconsistent formats) and needs manual effort to access",
          "Key business data is consistent and tidy, and documents are organized so AI can search and use them",
          "Good quality with centralized data management for both structured and unstructured data",
          "Excellent quality, with data brought together in one place and organized so AI can use it easily"
        ]
      },
      {
        "id": "OAIRI_P4_D12_REF",
        "dim": "Reference Data",
        "q": "How mature is your master and reference data management?",
        "o": [
          "No reference data management; inconsistent definitions everywhere",
          "Inconsistent data definitions across systems, ad-hoc fixes",
          "Some standardization efforts underway with documentation started",
          "Well-managed core data with clear ownership and one trusted version for key things like customers and products",
          "Core data managed consistently across the whole organization, with quality checked continuously"
        ]
      }
    ]
  },
  {
    "id": "P5",
    "name": "Infrastructure & Standards",
    "short": "Infra",
    "what": "The technology to run AI, shared standards for how people hand work to AI, and how far you have rolled out chatbots and agents. Ad-hoc prompts never scale the way shared templates and quality checks do.",
    "qs": [
      {
        "id": "OAIRI_P5_D13_ML",
        "dim": "AI & Data Infrastructure",
        "q": "What technology setup does your organization have to run AI and manage its data?",
        "o": [
          "No setup for running AI, and no access to AI tools",
          "Basic tools like spreadsheets and dashboards, but nothing to run AI; getting at the data takes a lot of manual work",
          "Company access to ready-made AI services, or basic AI tools used manually; data systems can feed AI through standard connections",
          "A proper system to run AI, with data flowing into it automatically from central stores",
          "A complete, professional setup for building, improving and running AI end to end, fed by one reliable, real-time data system"
        ]
      },
      {
        "id": "OAIRI_P5_D14_SPEC",
        "dim": "Specification Standards",
        "q": "How mature are your organization’s standards for how people hand work to AI?",
        "o": [
          "No organizational standards for how employees specify work for AI tools or agents",
          "Each person writes their own AI instructions, with no shared templates or quality standards",
          "Shared instruction templates exist for common tasks, with basic quality checks on what AI produces",
          "Step-by-step guides built into how teams work, with reusable templates, set quality checks, and documented good practice",
          "An organization-wide system of shared, version-controlled templates, common standards, and measured quality for AI-done work"
        ]
      },
      {
        "id": "OAIRI_P5_D15_GENAI_ADOPT",
        "dim": "GenAI & Agent Deployment",
        "q": "How far has your organization rolled out AI chatbots and AI agents for real use?",
        "o": [
          "No ability to roll out AI chatbots or agents",
          "Using AI chatbots only through public websites; no company-run AI agents",
          "Company AI chatbots given to staff, or AI agents set up with proper limits and approved connections",
          "Custom AI tools (like assistants that answer from your own documents), or company agents with role-based access and monitored activity",
          "Chatbots and agents used widely in real operations, some working together or on a schedule, all under proper controls, records and monitoring"
        ]
      }
    ]
  }
];
