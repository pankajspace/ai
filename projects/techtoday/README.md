# TechToday — Home Page

Static home page for [techtoday.click](https://techtoday.click), served directly from the main domain. No build step, no framework, no dependencies — plain HTML, CSS, and a small JavaScript file.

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

This section was last verified on 2026-08-29.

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
workflow copies public files (home page, CSS, and study guides) and
synchronizes them to `/var/www/techtoday/` on EC2; Nginx serves the files
directly, so there is no container or service to restart.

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

### Manual Deployment

Use this only if GitHub Actions is unavailable. From the repository root:

```bash
mkdir -p /tmp/techtoday-site
rsync -av --delete \
    --exclude '.env*' \
    --exclude '.gitignore' \
    --exclude 'README.md' \
    projects/techtoday/ /tmp/techtoday-site/
rsync -avz --delete /tmp/techtoday-site/ \
    ec2-user@44.193.134.238:/var/www/techtoday/
```

No Nginx reload is required. If `rsync` reports `Permission denied (13)`, run
this on EC2 and retry:

```bash
sudo chown -R ec2-user:ec2-user /var/www/techtoday
```

### S3 and CloudFront Deployment

Use this only if the site has been moved from EC2 to S3 and CloudFront:

```bash
S3_BUCKET=<bucket-name>
mkdir -p /tmp/techtoday-site
rsync -av --delete \
    --exclude '.env*' \
    --exclude '.gitignore' \
    --exclude 'README.md' \
    projects/techtoday/ /tmp/techtoday-site/
aws s3 sync /tmp/techtoday-site/ s3://$S3_BUCKET/ \
    --delete --cache-control "public, max-age=86400"
aws s3 cp /tmp/techtoday-site/index.html s3://$S3_BUCKET/index.html \
    --cache-control "public, max-age=60"

DISTRIBUTION_ID=<cloudfront-distribution-id>
aws cloudfront create-invalidation \
    --distribution-id $DISTRIBUTION_ID --paths "/*"
```



---

## What This Is

The `techtoday` project is the public-facing home page for the TechToday site. It introduces the domain and links to active projects running under `app.techtoday.click`. Because it is pure static HTML, it can be deployed to any web server, S3 bucket, CDN, or served directly from the same EC2 instance that hosts the app subdomain.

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
    ├── ai-engineering/          ← ai-engineering-courses.html catalog + crash course + detailed course
    ├── ai-projects/             ← ai-projects.html catalog (10 container projects) + shared study theme/scripts
    ├── ai-study/                ← ai-study-courses.html catalog + 25 revision modules (including 25-bedrock-agents.html inner catalog with 5 Bedrock & AgentCore guides, from ai-bootcamp/all-study-material Revision.md) with curated reference code snippets, SVG architecture diagrams, and collapsible self-check Q&As (ai-study-study.css/js)
    ├── aws/                     ← aws-courses.html catalog + crash course + detailed course
    ├── design-patterns/         ← design-patterns-courses.html catalog + crash course + detailed course
    ├── devops/                  ← devops-courses.html catalog (4 cards)
    │   ├── devops/              ← crash course + detailed course
    │   ├── docker/              ← developer-centric crash course
    │   └── kubernetes/          ← developer-centric crash course
    ├── distributed-communication-patterns/ ← distributed-communication-patterns-courses.html catalog + crash course + detailed course
    ├── dsa/                     ← dsa-courses.html catalog + crash, detailed, my and advanced courses
    ├── fde/                     ← fde-courses.html catalog + crash course + detailed course + advanced course
    ├── git/                     ← git-courses.html catalog + crash course + detailed course
    ├── networking/              ← networking-courses.html catalog + crash course + detailed course
    ├── os/                      ← os-courses.html catalog + crash course + detailed course
    └── programming-languages/   ← programming-languages.html catalog (5 cards)
        ├── javascript/          ← crash course + detailed course
        └── python/              ← my course + crash course + detailed course
```

---

## Design

1. **Dark theme** — background `#121212`, elevated surfaces `#1e1e1e`, accent `#90caf9` (Material Blue 200), with blue (`#90caf9`) accents and borders on homepage course tiles.
2. **No frameworks** — zero runtime dependencies; no Node.js, no bundler.
3. **Hub Tile Grid** — 24 category tiles on the homepage (Operating Systems, Networking, Programming, DSA, Design Patterns, LLD, HLD, Git, DevOps, AWS, Databases, HTML & CSS, React Stack, MERN, Distributed Communication Patterns, Software Architecture, Software Projects, Web Performance, Web Security, AI Engineering, AI Study, AI Demos, AI Bootcamp, Forward Deployed Engineer). Fourteen are populated with crash/detailed courses, revision guides, or active projects; the rest are placeholders awaiting content.
4. **Responsive** — grid reorganizes cleanly from 3 columns on desktop to 2 columns on tablet and 1 column on mobile devices.
5. **Accessible** — semantic HTML5 landmarks and structured hierarchy.

---

## Adding a New Project Card

1. Open `study/ai-projects/ai-projects.html`.
2. Inside the `<div class="grid">` section, copy an existing `<div class="card">` block.
3. Update the icon, heading, description, link `href`, and theory/explanation link.
4. Update `index.html` under the **AI Demos** tile's `.hub-bullet-list` to include the new project shortcut.
