export const quickQuestions = [
  {
    q: "Where does most of your operational data live?",
    options: [
      ["Paper / PDFs / email", 0],
      ["Spreadsheets", 1],
      ["Cloud apps (CRM/ERP)", 2],
    ],
  },
  {
    q: "Are your key workflows documented?",
    options: [
      ["Tribal knowledge", 0],
      ["Partially", 1],
      ["Yes, and followed", 2],
    ],
  },
  {
    q: "Do your core tools connect via APIs?",
    options: [
      ["Not really", 0],
      ["Some of them", 1],
      ["Mostly integrated", 2],
    ],
  },
] as const;

export function quickResult(score: number) {
  const value = Math.round((score / 6) * 100);
  if (value < 34) {
    return {
      value,
      title: "Foundation first",
      text: "Start by digitizing documents and centralizing data. Document processing is often the ideal first win.",
    };
  }
  if (value < 67) {
    return {
      value,
      title: "Pilot-ready",
      text: "You can launch a focused automation pilot now, e.g. lead intake or ticket triage, with human review.",
    };
  }
  return {
    value,
    title: "Ready to scale",
    text: "Your foundations support production AI agents and RAG copilots across teams.",
  };
}
