# TechToday — Home Page

Static home page and study portal for [techtoday.click](https://techtoday.click), served globally via Amazon S3 (`techtoday-click`) and Amazon CloudFront (`E3JHSAUJBF576`). No build step, no framework, no dependencies — plain HTML, CSS, and vanilla JavaScript.

---

## Development and Deployment

### Preview Locally

The project folder *is* the web root: `index.html`, CSS, and `study/` sit
together. From the repository root:

```bash
cd projects/techtoday
python3 -m http.server 8000
```

Open http://localhost:8000. You can also open `index.html` directly, but a
local server is more reliable for relative asset paths.

Deploy copies the project directly and excludes non-public files like
`README.md`, `.env*`, and `.gitignore`.

### Commit and Automatic Deployment

This section was last verified on 2026-12-06.

Create a feature branch and commit only this project from the repository root:

```bash
git checkout main && git pull origin main
git checkout -b feat/techtoday-short-description
git add projects/techtoday/
git commit -m "feat(techtoday): short description"
git push -u origin feat/techtoday-short-description
```

The branch push deploys it live for testing (see
[../DEPLOYMENT.md](../DEPLOYMENT.md)). Once verified, open a pull request and
squash-merge it into `main`, which redeploys from `main`. Changes under
`projects/techtoday/**` trigger `.github/workflows/deploy-techtoday.yml`. The
workflow stages public files (home page, CSS, JS, and study guides), syncs them
to `s3://techtoday-click/` via AWS OIDC (24-hour `Cache-Control` on assets,
5-minute `Cache-Control` on HTML), and creates a `/*` invalidation on
CloudFront distribution `E3JHSAUJBF576` — with zero dependency on the EC2
instance hosting `app.techtoday.click`.

Verify production after the workflow succeeds:

```bash
curl -I https://techtoday.click/
```

### Rollback

Revert the faulty commit on a new branch and merge the resulting pull request.
That keeps source control and production in sync:

```bash
git checkout main && git pull origin main
git checkout -b fix/techtoday-rollback
git revert <bad-commit-sha>
git push -u origin fix/techtoday-rollback
```

### Manual Deployment (S3 and CloudFront)

Use this only if GitHub Actions is unavailable. From the repository root (after authenticating with `aws login`):

```bash
S3_BUCKET=techtoday-click
DISTRIBUTION_ID=E3JHSAUJBF576

mkdir -p /tmp/techtoday-site
rsync -av --delete \
    --exclude '.env*' \
    --exclude '.gitignore' \
    --exclude 'README.md' \
    --exclude '*.md' \
    projects/techtoday/ /tmp/techtoday-site/

aws s3 sync /tmp/techtoday-site/ "s3://$S3_BUCKET/" \
    --delete \
    --exclude "*.html" \
    --cache-control "public, max-age=86400"

aws s3 sync /tmp/techtoday-site/ "s3://$S3_BUCKET/" \
    --delete \
    --exclude "*" \
    --include "*.html" \
    --cache-control "public, max-age=300"

aws cloudfront create-invalidation \
    --distribution-id "$DISTRIBUTION_ID" --paths "/*"
```

---

## What This Is

The `techtoday` project is the public-facing home page and study site for [techtoday.click](https://techtoday.click) and `www.techtoday.click`. It introduces the domain, hosts interactive engineering courses, and links to runnable container projects under `app.techtoday.click`. Because it is pure static HTML/CSS/JS, it is hosted in a private Amazon S3 bucket (`techtoday-click`) fronted by Amazon CloudFront (`E3JHSAUJBF576` / `dl39r0klykgz2.cloudfront.net`) via Origin Access Control (OAC), completely decoupled from the EC2 instance running `app.techtoday.click`.

---

## Project Structure

```
projects/techtoday/
├── README.md
├── index.html                   ← Software and AI Engineering homepage (24 hub tiles)
├── style.css                    ← home-page & hub tile styles
├── site-header.css              ← shared Study nav header
├── css/
│   └── info.css                 ← styles for project explanation pages
├── js/
│   └── info.js                  ← scripts for project explanation pages
└── study/
    ├── ai-bootcamp/             ← ai-bootcamp-courses.html catalog (26 numbered topics + 3 projects): 7 Agentic AI on AWS sections, 13 basics topics (LLM building blocks, memory & MCP, observability & guardrails, evals, Inventory Agent on AWS, AI Agents in Finance, RAG labs), interview workshop, Codex for Backend Engineering (codex-*.html), RAG & Deep Search sections + revision notes (ai-bootcamp-study.css/js), and 3 hands-on projects; multi-page topics open a topic catalog page (e.g. memory-and-mcp.html, codex-for-backend-engineering.html) with one tile per inner page; pages without their own theme switch load ai-bootcamp-theme.js for a light/dark "Theme" button in the TechToday header (follows the system setting, choice shared via localStorage `fws-theme`)
    ├── ai-engineering/          ← ai-engineering-courses.html catalog + course (Basic + Advanced)
    ├── ai-projects/             ← ai-projects.html catalog (10 container projects) + shared study theme/scripts
    ├── ai-study/                ← ai-study-courses.html catalog + 25 revision modules (including 25-bedrock-agents.html inner catalog with 5 Bedrock & AgentCore guides, from ai-bootcamp/all-study-material Revision.md) with curated reference code snippets, SVG architecture diagrams, and collapsible self-check Q&As (ai-study-study.css/js)
    ├── aws/                     ← aws-courses.html catalog + course (Basic + Advanced)
    ├── databases/               ← databases-courses.html catalog + course (Basic + Advanced)
    ├── design-patterns/         ← design-patterns-courses.html catalog + course (Basic + Advanced)
    ├── devops/                  ← devops-courses.html catalog + course (Basic + Advanced)
    ├── distributed-communication-patterns/ ← distributed-communication-patterns-courses.html catalog + course (Basic + Advanced)
    ├── dsa/                     ← dsa-courses.html catalog + all course (76 topics), A2Z course (84 topics), 75 / 150 / 180 courses (extracts of A2Z in the order of those sheets), course (Basic + Advanced), my and my all courses
    │   └── recursion/           ← recursion-course.html (Basic + Advanced, 43 topics, 122 questions, 173 animations)
    ├── fde/                     ← fde-courses.html catalog + course (Basic + Advanced)
    ├── git/                     ← git-courses.html catalog + course (Basic + Advanced)
    ├── hld/                     ← hld-courses.html catalog + course (Basic + Advanced, 52 topics incl. 15 case studies)
    ├── html-css/                ← html-css-courses.html catalog + course (Basic + Advanced)
    ├── lld/                     ← lld-courses.html catalog + course (Basic + Advanced)
    ├── networking/              ← networking-courses.html catalog + course (Basic + Advanced)
    ├── os/                      ← os-courses.html catalog + course (Basic + Advanced)
    ├── programming-languages/   ← programming-languages.html catalog (3 cards)
    │   ├── javascript/          ← javascript-course.html (Basic + Advanced)
    │   └── python/              ← python-course.html (Basic + Advanced) + my course
    ├── mern-stack/              ← mern-stack-courses.html catalog + course (Basic + Advanced, 56 topics incl. 1 case study)
    ├── react-stack/             ← react-stack-courses.html catalog + course (Basic + Advanced, 56 topics incl. 1 case study)
    ├── software-architecture/   ← software-architecture-courses.html catalog + course (Basic + Advanced, 55 topics incl. 3 case studies)
    ├── web-performance/         ← web-performance-courses.html catalog + course (Basic + Advanced, 52 topics incl. 1 case study)
    └── web-security/            ← web-security-courses.html catalog + defensive course (Basic + Advanced, 22 topics incl. 1 case study)
```

---

## Design

1. **Dark theme** — background `#121212`, elevated surfaces `#1e1e1e`, accent `#90caf9` (Material Blue 200), with blue (`#90caf9`) accents and borders on homepage course tiles.
2. **No frameworks** — zero runtime dependencies; no Node.js, no bundler.
3. **Hub Tile Grid** — 23 category tiles on the homepage (Operating Systems, Networking, Programming, DSA, Design Patterns, LLD, HLD, Git, DevOps, AWS, Databases, HTML & CSS, React Stack, MERN, Distributed Communication Patterns, Software Architecture, Software Projects, Web Performance, Web Security, AI Engineering, AI Study, AI Demos, Forward Deployed Engineer). Twenty-two are populated with crash/detailed courses, revision guides, or active projects; the rest are placeholders awaiting content.
4. **Responsive** — grid reorganizes cleanly from 3 columns on desktop to 2 columns on tablet and 1 column on mobile devices.
5. **Accessible** — semantic HTML5 landmarks and structured hierarchy.

---

## Adding a New Project Card

1. Open `study/ai-projects/ai-projects.html`.
2. Inside the `<div class="grid">` section, copy an existing `<div class="card">` block.
3. Update the icon, heading, description, link `href`, and theory/explanation link.
4. Update `index.html` under the **AI Demos** tile's `.hub-bullet-list` to include the new project shortcut.
