// Avisa en cada pedido cuándo se espera y en qué versión salió (issue #59). La etapa es el milestone (un mes o un
// trimestre, con la fecha estimada como due date) y la etiqueta `in-progress`; sin milestone, el pedido no tiene fecha.
// Cada cambio deja un comentario en el issue, que le llega a quien lo sigue. Al cerrar un `accepted` como resuelto sin
// decir la versión, queda `version-pending` hasta que un comentario diga «Released in vX».

export const MARK = "<!-- feedback-schedule -->";
export const RELEASED = /released in|sali[óo] en/i;
// Solo cuenta lo que escribe el equipo: cualquiera puede comentar en un repo público.
const TEAM = ["OWNER", "MEMBER", "COLLABORATOR"];
const saysReleased = (c) => TEAM.includes(c.assoc) && RELEASED.test(c.body ?? "");

const date = (m) => (m?.due_on ? ` (${m.due_on.slice(0, 10)})` : "");

/**
 * Qué hacer ante un evento. Devuelve { comment?, addLabel?, removeLabel? } o null.
 * `previous` es el milestone que tenía antes (el del milestoned anterior), o null.
 */
export function scheduleAction({ action, label, issue, previous, comments = [], comment }) {
  const labels = issue.labels.map((l) => l.name);
  switch (action) {
    case "milestoned": {
      const m = issue.milestone;
      if (!m) return null;
      if (previous && previous.title !== m.title) {
        return { comment: `${MARK}\nThe estimated date changed: **${previous.title}**${date(previous)} → **${m.title}**${date(m)}. / Cambió la fecha estimada.` };
      }
      if (previous) return null;
      return { comment: `${MARK}\nEstimated / Estimado: **${m.title}**${date(m)}. It is an estimate, not a promise: if it moves, we say it here. / Es una estimación, no una promesa: si se mueve, lo avisamos acá.` };
    }
    case "demilestoned":
      // Al cambiar de milestone GitHub manda demilestoned y milestoned: si ya tiene otro, avisa el milestoned.
      if (issue.milestone) return null;
      return { comment: `${MARK}\nNo estimated date for now. / Por ahora, sin fecha estimada.` };
    case "labeled":
      if (label !== "in-progress") return null;
      return { comment: `${MARK}\nWork on this started. / Empezamos a trabajar en esto.` };
    case "closed":
      if (issue.state_reason !== "completed" || !labels.includes("accepted")) return null;
      if (comments.some(saysReleased)) return null;
      return {
        addLabel: "version-pending",
        comment: `${MARK}\nDone. The team adds here the version that includes it and its release notes. / Resuelto. El equipo suma acá la versión que lo trae y sus notas.`,
      };
    case "created":
      if (!labels.includes("version-pending") || !comment || !saysReleased(comment)) return null;
      return { removeLabel: "version-pending" };
    default:
      return null;
  }
}

async function gh(path, init = {}) {
  const r = await fetch(`https://api.github.com/repos/${process.env.REPO}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${process.env.GH_TOKEN}`, Accept: "application/vnd.github+json", "Content-Type": "application/json" },
  });
  if (!r.ok) throw new Error(`GitHub ${init.method ?? "GET"} ${path}: ${r.status}`);
  return r.status === 204 ? null : r.json();
}

async function main() {
  const n = Number(process.env.ISSUE_NUMBER);
  const action = process.env.ACTION;
  const issue = await gh(`/issues/${n}`);
  if (issue.pull_request) return;
  let previous = null;
  if (action === "milestoned") {
    const events = await gh(`/issues/${n}/events?per_page=100`);
    const ms = events.filter((e) => e.event === "milestoned");
    const prevTitle = ms.length > 1 ? ms.at(-2).milestone?.title : null;
    if (prevTitle) {
      const all = await gh(`/milestones?state=all&per_page=100`);
      previous = all.find((m) => m.title === prevTitle) ?? { title: prevTitle };
    }
  }
  const comments = action === "closed" ? (await gh(`/issues/${n}/comments?per_page=100`)).map((c) => ({ body: c.body, assoc: c.author_association })) : [];
  const r = scheduleAction({ action, label: process.env.LABEL, issue, previous, comments, comment: { body: process.env.COMMENT_BODY, assoc: process.env.COMMENT_ASSOC } });
  console.log(`#${n} ${action}: ${JSON.stringify(r)}`);
  if (!r) return;
  if (r.addLabel) await gh(`/issues/${n}/labels`, { method: "POST", body: JSON.stringify({ labels: [r.addLabel] }) });
  if (r.removeLabel) await gh(`/issues/${n}/labels/${r.removeLabel}`, { method: "DELETE" });
  if (r.comment) await gh(`/issues/${n}/comments`, { method: "POST", body: JSON.stringify({ body: r.comment }) });
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch((e) => { console.error(e.message); process.exit(1); });
