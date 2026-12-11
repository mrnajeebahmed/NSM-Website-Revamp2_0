import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { rateLimited } from "../lib/leads.ts";

// Only use a migrated test database, never the application's configured database.
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL || "";
const address = randomUUID();
const attempts = await Promise.all(
  Array.from({ length: 10 }, () => rateLimited(`lead:${address}`)),
);
assert.equal(attempts.filter(Boolean).length, 5);
assert.equal(await rateLimited(`lead:${address}`), true);
assert.equal(await rateLimited(`lead:${randomUUID()}`), false);
for (let i = 0; i <= 40; i++) {
  assert.equal(await rateLimited(`chat:${address}`, 40), i === 40);
}
if (process.env.TEST_DATABASE_URL) {
  const other = await import("../lib/leads.ts?second");
  assert.equal(await other.rateLimited(`lead:${address}`), true);
}
console.log("Request limit checks passed");
