# Fieldwork — Opportunity atlas
A static, US-focused directory for students and families. The first visit searches an index of eight organizer entry routes across five strengths. Select any combination and a grade, then choose **Find matches**. Bookmarks and preferences stay in this browser. Known grade ranges filter results. Web candidates with unverified eligibility remain visible and are labeled. Check the organizer for dates, geography, fees and entry rules.

## Run locally
From the repository root:
```sh
python3 -m http.server 8000 --directory docs
```
Open http://localhost:8000. No install, build or keys needed. Run `npm test` with Node 22+ for the automated checks.

## Publish on GitHub Pages
1. Commit the project to main and push it to your GitHub repository. Review the configured remote first with `git remote -v`.
2. In **Settings → Pages → Build and deployment**, select **GitHub Actions**.
3. Open **Actions → Publish directory → Run workflow** on main. Subsequent pushes publish automatically. Use the URL in Settings → Pages. Relative links support project paths.
4. For exactly https://asymptotic.github.io/, the GitHub account or organization must be named asymptotic and own the repository asymptotic.github.io. The existing remote belongs to goosnav, so its default project address is https://goosnav.github.io/asymptotic.github.io/.

## Optional discovery and email
Follow [pilot setup](docs/setup.html) for the GitHub Actions secret names and manual first run. Enable Actions and allow the refresh job to push generated files to main. Branch protection must permit that write. The optional workflow skips scheduled runs unless the FIELDWORK_REFRESH repository variable is set to true. Enable it after the first successful manual refresh.

Each refresh makes five structured Google queries via Serper, limited to organizer domains and this year or next. It requests ordinary organic results, filters for entry language, rejects obviously closed/stale hits and deduplicates links. It never sends a student profile to the search provider. The static page filters the published snapshot instantly. Serper advertises introductory free credits, not unlimited free search. Monitor provider usage. The scheduled job runs independently of the browser.

The pilot supports one operator-configured adult recipient. The first digest can include starter entries. Later emails include only unseen URLs. Changes to an existing URL do not generate another alert. Deduplication stores keyed hashes in scripts/seen.json. If the salt changes, old links may be sent again. Delivery requires a verified Resend sender. A provider outage fails the job and leaves the previous published snapshot intact. Look at the Actions run for errors and retry.

## Scope
No AI, accounts, billing, Cloudflare or background server. Opportunities include direct registrations, school/team entry routes and local qualifying-event directories. A matching link is not proof of an open application. This is a free pilot, not a paid subscription service. [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) apply.
