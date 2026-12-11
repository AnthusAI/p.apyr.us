# p.apyr.us publication

This repository holds only what is specific to the Papyrus product site and newspaper. The newsroom application, the Pretext reader, the Amplify Gen 2 backend and the deployment constructs come from the pinned `@anthusai/papyrus` package. Do not copy Papyrus application code (`app/` shims, `lib/`, `components/` from the package, `amplify/functions/`) into this repository. Fix Papyrus in the Papyrus repository and bump the pin.

## Layout

- `papyrus.config.ts`: the brand (newsprint newspaper), the backend options (`defineSite`).
- `app/page.tsx`: the site-owned marketing root. `papyrus-app sync` leaves it alone.
- `components/marketing/`: marketing page, pricing tiers, wait-list form (hidden behind `SHOW_WAITLIST` in `MarketingPage.tsx` until a real waitlist system exists), and `marketing.css`, every rule scoped under `.papyrus-marketing` so the shared Papyrus root layout styles do not leak in or out.
- `app/page.tsx`: site-owned root. On `read.p.apyr.us` it renders the Papyrus publication stream; on `p.apyr.us` it renders the marketing page.
- `web/`: the static reader (`read.p.apyr.us`) on the standard Papyrus front end: `projection.json` and `css/site-theme.css`. See `docs/reader-static-projection.md`. `bin/front_matter_migration.py` is the one-time front matter migration.
- `features/`: Gherkin for the redirects and the marketing site. `tests/` implements them (`npm test`).
- `corpora/`: the small configuration files the reader reads at runtime.
- `amplify/`: one-line re-exports from the package.
- `infra/site.json`: the CDK app shell description (`papyrus-infra synth --site infra/site.json`).

## Workflow

1. `npm ci` then `npm run dev` (runs `papyrus-app sync`, which writes route shims that are gitignored).
2. Build against a backend with a generated `amplify_outputs.json` (gitignored): `npm run build`.
3. Changing the Papyrus version: edit the exact pin in `package.json` and `infra/site.json` together.
4. Pricing text matches chattic.us and aurit.us. Change it in `components/marketing/pricingTiers.ts` only with Ryan's approval.
5. Never commit secrets, real email addresses or `amplify_outputs.json`.

## Rules

- No line-level comments. Use long, clear names.
- Gherkin first for any behavior change.
- Do not read or write a `project/` Kanbus directory directly; use `kbs`.

## Figures

The figure design system (Papyrus Figures) lives in `design/figures/design-system/`, in Papyrus's native layout: `tokens.json` is the source, `figures.json` maps figure roles to tokens, `README.md` and `components/*/README.md` are the guide agents read (`papyrus figures design show --guide`), and `fonts/` holds the TTF faces the renderer embeds. It is a fork of Machines on Machines Figures with this site's fonts and colours; the matching Claude Design System artifact is https://claude.ai/artifact/5Mq3ZjFHq4vfitWiYvtoNY. The `design-system` job in `.github/workflows/deploy.yml` publishes it to the newsroom after each deploy (`papyrus figures publish-design-system`).
