import { test } from "node:test";
import assert from "node:assert/strict";
import { scheduleAction } from "./schedule.mjs";

const dic = { title: "2026-12", due_on: "2026-12-31T08:00:00Z" };
const q1 = { title: "2027-Q1", due_on: "2027-03-31T08:00:00Z" };
const issue = (o = {}) => ({ labels: [], milestone: null, state_reason: null, ...o });

test("el primer milestone avisa la fecha estimada", () => {
  const r = scheduleAction({ action: "milestoned", issue: issue({ milestone: dic }), previous: null });
  assert.match(r.comment, /2026-12\*\* \(2026-12-31\)/);
});

test("un cambio de milestone dice de cuál a cuál, y el mismo milestone no repite el aviso", () => {
  const r = scheduleAction({ action: "milestoned", issue: issue({ milestone: q1 }), previous: dic });
  assert.match(r.comment, /2026-12.*→.*2027-Q1/);
  assert.equal(scheduleAction({ action: "milestoned", issue: issue({ milestone: dic }), previous: dic }), null);
});

test("sacar el milestone avisa solo si quedó sin ninguno", () => {
  assert.match(scheduleAction({ action: "demilestoned", issue: issue() }).comment, /sin fecha/);
  assert.equal(scheduleAction({ action: "demilestoned", issue: issue({ milestone: q1 }) }), null);
});

test("in-progress avisa; otra etiqueta no", () => {
  assert.ok(scheduleAction({ action: "labeled", label: "in-progress", issue: issue() }).comment);
  assert.equal(scheduleAction({ action: "labeled", label: "bug", issue: issue() }), null);
});

test("cerrar un accepted resuelto sin versión deja version-pending; con la versión, nada", () => {
  const acc = issue({ labels: [{ name: "accepted" }], state_reason: "completed" });
  assert.equal(scheduleAction({ action: "closed", issue: acc, comments: [] }).addLabel, "version-pending");
  assert.equal(scheduleAction({ action: "closed", issue: acc, comments: [{ body: "Released in nouter-sor 1.4.0", assoc: "MEMBER" }] }), null);
  assert.equal(scheduleAction({ action: "closed", issue: acc, comments: [{ body: "Released in 9.9", assoc: "NONE" }] }).addLabel, "version-pending");
  assert.equal(scheduleAction({ action: "closed", issue: { ...acc, state_reason: "not_planned" }, comments: [] }), null);
  assert.equal(scheduleAction({ action: "closed", issue: issue({ state_reason: "completed" }), comments: [] }), null);
});

test("un comentario con la versión saca version-pending", () => {
  const vp = issue({ labels: [{ name: "version-pending" }] });
  assert.equal(scheduleAction({ action: "created", issue: vp, comment: { body: "Salió en la CLI 1.4.0", assoc: "MEMBER" } }).removeLabel, "version-pending");
  assert.equal(scheduleAction({ action: "created", issue: vp, comment: { body: "gracias", assoc: "MEMBER" } }), null);
  assert.equal(scheduleAction({ action: "created", issue: vp, comment: { body: "Released in 2.0", assoc: "NONE" } }), null);
});
