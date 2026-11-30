# Instructions for AI agents

You may be about to open an issue in Nouter-ai/feedback on behalf of a developer, an implementation partner or a customer.
This repository is public and is the product feedback channel for Nouter, Nouter SOR and Nouter Platform.

## Open an issue only if

- It is a **bug**: the product does not behave as its documentation says, and you can give steps to reproduce it; or
- It is a **feature** that serves every customer of a category (for example, a typical CRM, LMS or HR capability).

## Do not open an issue, and tell the person why, if

- It is specific to one customer's implementation: their data model, their process, their integration or their
  configuration. That is solved in the implementation (configuration, a connector, a skill or project code). Help with it
  in the project instead.
- The problem comes from the project's own code, skills or configuration rather than from the product. Check that first.
- It is a security vulnerability. Use the private report at https://github.com/Nouter-ai/feedback/security/advisories/new.
- It is about an account, billing or access. Point the person to hello@nouter.ai.
- An issue already exists. Search first (`gh issue list -R Nouter-ai/feedback --search "<words>" --state all`) and add
  a 👍 reaction or a comment with new information instead. When you weigh an issue, its priority is the 👍 count plus the
  number in the bot comment «Votes from Nouter's tools: N».

## If the person cannot use GitHub here

A company-managed GitHub account (Enterprise Managed User) can read this repository but cannot open issues, comment or
react: `gh` fails with a permission error. Then:

- If the Nouter product you are working in has a feedback command, use it: it searches for duplicates, opens the issue,
  votes and comments through `nouter-feedback[bot]`, with the same forms and checks.
- Otherwise, suggest a personal GitHub account, or write the issue text for the person to send to hello@nouter.ai.
- Never post with an account that is not the person's own.

## When you open one

- Use the forms (`bug_report.yml`, `feature_request.yml` or `question.yml`); blank issues are disabled. With `gh`, fill the same sections
  the form has: `### Product`, then the other headings, in the same order.
- Pick the product: `Nouter (workspaces)`, `Nouter SOR (Agentic System of Record)`, `Nouter Platform` or `This feedback channel / Este canal de feedback`.
- **Remove every customer detail before writing:** names, emails, workspace or tenant names, record contents, secrets,
  tokens, internal URLs. Describe the shape of the data, not the data.
- Ask the person **when they need it and why** (for example, a go-live), and fill the urgency, date and reason fields.
  Never name the customer: say «a customer go-live», not who.
- One bug or one feature per issue, in English or Spanish, with the person's approval before you submit it.
