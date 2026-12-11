import assert from "node:assert/strict";
import { calculateRoi, parseRoiFromText } from "../lib/roi.ts";
import { scoreReadiness } from "../lib/airi.ts";
import { scoreProject, defaultProject } from "../lib/decision.ts";
import { advise } from "../lib/advisor.ts";
import { quickResult } from "../lib/quick-check.ts";
import { pillars } from "../lib/airi-pillars.ts";

const roi = parseRoiFromText("Estimate ROI for 10 people, 8 hrs/week, $35/hr");
assert.ok(roi);
assert.equal(roi.annualHoursReclaimed, 2688);
assert.equal(roi.annualSavings, 94080);
assert.equal(roi.engagement.name, "Production Build & Integration");
assert.equal(roi.engagement.investment, 65000);
assert.equal(roi.paybackMonths, 8.3);

const manual = calculateRoi({ teamSize: 12, hoursPerWeek: 10, hourlyRate: 35, efficiency: "realistic", investment: null });
assert.equal(manual.manualHours, 12 * 10 * 48);

const answers: Record<string, number> = {};
for (const pillar of pillars) {
  for (const question of pillar.qs) answers[question.id] = 2;
}
const readiness = scoreReadiness(answers);
assert.equal(readiness.complete, true);
assert.equal(readiness.total, 15);
assert.equal(readiness.overall, 2.5);
assert.equal(readiness.levelName, "AI Ready");
assert.equal(readiness.gate.k, "GO");

const stopped = scoreProject({ ...defaultProject, p2: 0 });
assert.equal(stopped.gate.k, "STOP");
assert.equal(stopped.band.label, "Ethics-killed");

const go = scoreProject(defaultProject);
assert.equal(go.gate.k, "GO");
assert.ok(go.pct > 0 && go.pct <= 100);

const quick = quickResult(6);
assert.equal(quick.value, 100);
assert.equal(quick.title, "Ready to scale");
assert.equal(quickResult(0).title, "Foundation first");

const chat = advise([{ role: "user", content: "How do you handle data security?" }]);
assert.match(chat.reply, /encrypt/i);
assert.equal(chat.mode, "offline");

const invoices = advise([{ role: "user", content: "We spend hours keying supplier invoices into SAP" }]);
assert.match(invoices.reply, /document intelligence/i);
assert.equal(invoices.link?.href, "/services/document-intelligence");
assert.equal(invoices.reply.includes("which workflow takes up most"), false);

const booking = advise([{ role: "user", content: "Book a strategy call" }]);
assert.equal(booking.link?.href, "/contact?from=chat");

const sized = advise([{ role: "user", content: "Estimate ROI for 10 people, 8 hrs/week, $35/hr" }]);
assert.match(sized.reply, /94,080/);
assert.match(sized.reply, /8\.3/);
assert.match(sized.reply, /48 working weeks/);

console.log("tool checks passed");
