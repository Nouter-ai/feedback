// El barrido diario de `needs-info`, sin modelo: si el autor contestó o editó el issue después de la etiqueta, vuelve a
// `triage`; si pasaron 14 días sin nada, se cierra con una plantilla. Patrón de sweep.yml de anthropics/claude-code.
// Va con `schedule:` de GitHub (no con el reloj de CI de Nouter) porque no necesita hora exacta: un atraso de horas no cambia nada.

export const DAYS = 14;
const DAY = 86400000;

/** Qué hacer con un issue en `needs-info`: "reopen-triage", "close" o null. */
export function sweepAction({ labeledAt, author, comments, editedAt, now }) {
  const replied = comments.some((c) => c.user === author && Date.parse(c.at) > labeledAt);
  if (replied || (editedAt && Date.parse(editedAt) > labeledAt + 60000)) return "reopen-triage";
  return now - labeledAt >= DAYS * DAY ? "close" : null;
}

const CLOSE = `<!-- feedback-triage -->\nClosed because the information we asked for did not arrive in ${DAYS} days. Reply with it and we reopen it. / Se cierra porque no llegó la información que pedimos en ${DAYS} días. Respondé con ella y lo reabrimos.`;

async function gh(path, init = {}) {
  const r = await fetch(`https://api.github.com/repos/${process.env.REPO}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${process.env.GH_TOKEN}`, Accept: "application/vnd.github+json", "Content-Type": "application/json" },
  });
  if (!r.ok) throw new Error(`GitHub ${init.method ?? "GET"} ${path}: ${r.status}`);
  return r.status === 204 ? null : r.json();
}

async function main() {
  const issues = (await gh(`/issues?state=open&labels=needs-info&per_page=100`)).filter((i) => !i.pull_request);
  for (const i of issues) {
    const events = await gh(`/issues/${i.number}/events?per_page=100`);
    const lab = events.filter((e) => e.event === "labeled" && e.label?.name === "needs-info").at(-1);
    if (!lab) continue;
    const comments = (await gh(`/issues/${i.number}/comments?per_page=100`)).map((c) => ({ user: c.user?.login, at: c.created_at }));
    const action = sweepAction({ labeledAt: Date.parse(lab.created_at), author: i.user?.login, comments, editedAt: i.body_edited_at ?? null, now: Date.now() });
    console.log(`#${i.number}: ${action ?? "espera"}`);
    if (action === "reopen-triage") {
      await gh(`/issues/${i.number}/labels/needs-info`, { method: "DELETE" });
      await gh(`/issues/${i.number}/labels`, { method: "POST", body: JSON.stringify({ labels: ["triage"] }) });
    } else if (action === "close") {
      await gh(`/issues/${i.number}/comments`, { method: "POST", body: JSON.stringify({ body: CLOSE }) });
      await gh(`/issues/${i.number}`, { method: "PATCH", body: JSON.stringify({ state: "closed", state_reason: "not_planned" }) });
    }
  }
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch((e) => { console.error(e.message); process.exit(1); });
