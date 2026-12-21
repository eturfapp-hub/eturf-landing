# eTurf landing site

The public website for eTurf, an indoor turf (pitch) booking app for Sylhet, Bangladesh. One page that explains eTurf to players and
venue owners and collects a waitlist, plus FAQ, privacy and terms pages. Built with Next.js; it keeps no database.

| Page | What it is |
| --- | --- |
| `/` | Home page with the waitlist form |
| `/faq`, `/privacy`, `/terms` | Static pages |
| `/api/waitlist` | Receives the form and emails the team (see below) |

## Run it

You need Node 22 or newer. Install without running dependency scripts:

```bash
npm ci --ignore-scripts
cp .env.example .env.local     # then edit; see "Settings"
npm run dev                    # http://localhost:3000
```

## Settings

| Variable | Meaning |
| --- | --- |
| `GMAIL_USER` | The Gmail address the site sends from |
| `GMAIL_APP_PASSWORD` | A Gmail *app password* (16 characters), not the account password |
| `WAITLIST_RECEIVER_EMAIL` | Optional: where sign-up alerts go (default: `GMAIL_USER`) |
| `NEXT_PUBLIC_GA_ID` | Optional: Google Analytics measurement ID. Leave empty for no analytics |

Never commit `.env.local`. Without the two Gmail settings the form works only in development (it says nothing was sent); in production
it answers "temporarily unavailable" instead of pretending to succeed.

## The waitlist form

A visitor gives a name, an email, who they are (player, owner or both) and optionally a phone number. The site then:

1. checks every field (`lib/waitlist.ts`): length limits, one plain email address, known roles, a real-looking phone number;
2. allows at most 5 sign-ups per visitor address every 10 minutes (kept in memory, so on a serverless host it slows abuse down rather than stopping it);
3. emails the team the new lead and sends the visitor a welcome email. Everything a visitor typed is escaped before it goes into an email, so it can never become a link or markup;
4. writes the lead to the server log. **The log is where a lead survives if the email fails**, so keep your host's logs.

Nothing is stored in a database. Export leads from the team inbox or the logs.

## Checks

```bash
npm run lint       # ESLint
npx tsc --noEmit   # TypeScript
npm test           # waitlist rules (node)
npm audit --omit=dev
npm run build      # production build
```

The same checks run on every push (`.github/workflows/checks.yml`), and `.github/workflows/payload-guard.yml` runs `scripts/check-hidden-payload.cjs`.

## Things to know

- **Install without scripts.** A malware incident in December 2026 spread through project files and install scripts. Always use `--ignore-scripts`, never run code from an old clone, and keep the payload guard (`git config core.hooksPath .githooks` turns on the pre-commit check).
- **The wording is not signed off.** The launch copy (Sylhet first, the features listed) still needs the founder's approval before launch.
- **Hosting is not decided yet.** Any host that can run a Next.js server works; set the settings above in the host.
