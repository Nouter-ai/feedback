import { test } from "node:test";
import assert from "node:assert/strict";
import { sweepAction } from "./sweep.mjs";

const t0 = Date.parse("2026-12-01T00:00:00Z");
const day = 86400000;

test("el autor contestó: vuelve a triage", () => {
  assert.equal(sweepAction({ labeledAt: t0, author: "a", comments: [{ user: "a", at: "2026-12-02T00:00:00Z" }], editedAt: null, now: t0 + 20 * day }), "reopen-triage");
});
test("un comentario de otro no cuenta", () => {
  assert.equal(sweepAction({ labeledAt: t0, author: "a", comments: [{ user: "b", at: "2026-12-02T00:00:00Z" }], editedAt: null, now: t0 + 3 * day }), null);
});
test("el autor editó el issue: vuelve a triage", () => {
  assert.equal(sweepAction({ labeledAt: t0, author: "a", comments: [], editedAt: "2026-12-03T00:00:00Z", now: t0 + 3 * day }), "reopen-triage");
});
test("a los 14 días sin respuesta se cierra", () => {
  assert.equal(sweepAction({ labeledAt: t0, author: "a", comments: [], editedAt: null, now: t0 + 13 * day }), null);
  assert.equal(sweepAction({ labeledAt: t0, author: "a", comments: [], editedAt: null, now: t0 + 14 * day }), "close");
});
