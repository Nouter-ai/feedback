# Nouter feedback

Report bugs and request features for the three Nouter products. / Reportá errores y pedí funcionalidades de los tres productos de Nouter.

| Product / Producto | What it is / Qué es |
|---|---|
| **Nouter** | The workspaces where people and agents work together. / Los espacios de trabajo donde las personas trabajan con agentes. |
| **Nouter SOR** | The Agentic System of Record. / El sistema de registro agéntico. |
| **Nouter Platform** | The developer platform: API, SDK and console. / La plataforma para desarrolladores: API, SDK y consola. |

**[Open an issue / Abrir un issue](https://github.com/Nouter-ai/feedback/issues/new/choose)**

## What goes here / Qué va acá

- **Bugs:** something that does not work as documented. / **Errores:** algo que no funciona como dice la documentación.
- **Features:** a capability that a product of its category is expected to have. A typical CRM, LMS or HR capability is welcome. / **Funcionalidades:** algo que se espera de un producto de su categoría. Algo típico de un CRM, un LMS o RR. HH. es bienvenido.

## What does not go here / Qué no va acá

- **One customer's implementation.** Nouter is a product: what only one customer needs is solved in that customer's implementation (configuration, a connector, a skill or the project's code). Ask your implementation partner or write to hello@nouter.ai. / **La implementación de un cliente.** Nouter es un producto: lo que necesita un solo cliente se resuelve en su implementación (configuración, un conector, una skill o el código del proyecto). Hablalo con tu partner o escribí a hello@nouter.ai.
- **Account or billing help** → hello@nouter.ai. / **Ayuda con la cuenta o la facturación** → hello@nouter.ai.
- **Security vulnerabilities** → [report privately](https://github.com/Nouter-ai/feedback/security/advisories/new) ([SECURITY.md](SECURITY.md)). / **Vulnerabilidades** → [reportalas en privado](https://github.com/Nouter-ai/feedback/security/advisories/new).

## Rules / Reglas

1. **This repository is public.** No customer data, secrets, emails, workspace names or screenshots with real data. We delete issues that have them. / **Este repositorio es público.** Sin datos de clientes, secretos, mails, nombres de espacios ni capturas con datos reales. Borramos los issues que los tengan.
2. **Search first**, and add a 👍 to an existing issue instead of opening a new one. We use the 👍 count to prioritize. / **Buscá primero** y sumá un 👍 al issue que ya existe en vez de abrir otro. Priorizamos por la cantidad de 👍.
3. **One bug or one feature per issue.** / **Un error o una funcionalidad por issue.**
4. **English or Spanish.** / **En inglés o en español.**
5. Be respectful: [Code of Conduct](CODE_OF_CONDUCT.md). / Con respeto: [código de conducta](CODE_OF_CONDUCT.md).

## What happens next / Qué pasa después

Every new issue gets the `triage` label. An automatic first pass may ask for missing details or flag a possible duplicate, a possible implementation topic or possible sensitive data; it never closes an issue. / Una primera pasada automática puede pedir lo que falta o marcar un posible duplicado, un posible tema de implementación o posibles datos sensibles; nunca cierra un issue.

The team of each product reviews it, usually within 5 business days, and labels it:

| Label | Meaning / Significado |
|---|---|
| `product:nouter`, `product:sor`, `product:platform` | The product (set from the form). / El producto. |
| `bug`, `enhancement` | Bug or feature. / Error o funcionalidad. |
| `accepted` | It will be worked on; no date promised. / Se va a hacer, sin fecha prometida. |
| `needs-info` | We need more detail; closed after 14 days without an answer. / Falta información; se cierra a los 14 días sin respuesta. |
| `implementation` | It belongs to a customer's implementation, not the product; closed with an explanation. / Es de la implementación de un cliente; se cierra con una explicación. |
| `duplicate`, `wontfix` | Closed with a link or a reason. / Se cierra con el link o el motivo. |
| `possible-duplicate`, `possible-implementation`, `possible-sensitive-data` | Set by the automatic pass; the team confirms. / Las pone la pasada automática; el equipo confirma. |

Pull requests are not accepted here: the only code is the repository's own automation. / No se aceptan pull requests: el único código es la automatización del repositorio.

## For AI agents / Para agentes de IA

If you are an agent filing an issue for someone, read [AGENTS.md](AGENTS.md) first.
