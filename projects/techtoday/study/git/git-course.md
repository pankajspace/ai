<!--
Source: git-course.html
Title: Git Course | TechToday
Description: A complete Git course from everyday fundamentals (three trees, commits, branches, staging, diffs, undo, merging, conflicts, rebase, stash, remotes, tags, reflog) to advanced internals, history surgery, hooks, bisect, worktrees, scaling, packfiles, and signing.
Theme-color: #0b0d10
Stylesheets: git-study.css, ../../site-header.css
Scripts: git-study.js
-->

Navigation: [TechToday](../../index.html) · [← Git Courses](git-courses.html)

<a id="git-course"></a>

# Git

Start with **Basic** to build a rock-solid mental model of everyday Git — three trees, immutable snapshot commits, lightweight branch pointers, merging, rebasing, remotes, and safe recovery — then move to **Advanced** once those workflows feel natural to master the object database, plumbing, history surgery, team workflows, scaling, and security. Press **Play** on any animation to watch the commit graph and trees move step by step, and read the output comments on every snippet to see exactly what Git prints.

> **Key idea**
>
> Three ideas carry almost all of Git. **Everything is content-addressed** — an object's name is the hash of what is inside it, so nothing can be edited in place, only added. **A commit is a full snapshot plus pointers to its parents** — history is a graph of snapshots, and diffs are computed on demand, never stored. And **a branch is a 41-byte file holding one commit id** — so branching, merging, and moving work are all just writing a different id into a small file. Hold those three and every command stops being arbitrary.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [The Three Trees — Working Tree, Index, HEAD](#1-three-trees)
2. [Commits Are Snapshots, and the Hash Is the Name](#2-commits-and-hashes)
3. [Branches Are Pointers — and So Is HEAD](#3-branches-and-head)
4. [Setup, Config Basics, and `.gitignore`](#4-setup-and-ignoring)
5. [Staging Deliberately (`add -p`) and Writing Good Commits](#5-staging-and-committing)
6. [Reading What Changed — `status`, `diff`, `log`](#6-reading-history-and-diffs)
7. [Undoing — `restore`, `reset`, and `revert`](#7-undoing-safely)
8. [Branching and Merging (Fast-Forward & Three-Way)](#8-branching-and-merging)
9. [Merge Conflicts — What They Are and How to Resolve Them](#9-merge-conflicts)
10. [Rebase vs Merge, and the Golden Rule](#10-rebase-vs-merge)
11. [Moving Work Around — `stash` and `cherry-pick`](#11-stash-and-cherry-pick)
12. [Remotes — `fetch`, `pull`, `push`, and Upstreams](#12-remotes-fetch-pull-push)
13. [Tags and Releases (Lightweight vs Annotated)](#13-tags-and-releases)
14. [Getting Out of Trouble with `reflog`](#14-reflog-and-rescue)
15. [Basic Recap](#15-basic-recap)

**Advanced**

16. [Inside `.git/` — The Repository on Disk](#16-repository-on-disk)
17. [Content-Addressable Storage — Blobs, SHA-1/SHA-256 & Compression](#17-blobs-and-content-addressing)
18. [Trees, Modes, and the Binary Index](#18-trees-and-index-format)
19. [Commits, Parents, and the DAG](#19-commits-parents-and-dag)
20. [Refs, `packed-refs`, Symrefs, and Detached HEAD](#20-refs-packed-refs-and-detached-head)
21. [Pathspecs, `.gitignore` Precedence, and `.gitattributes`](#21-pathspecs-and-ignore-precedence)
22. [Revision Ranges (`..`, `...`), Graph Filtering, and `log` Archaeology](#22-log-revision-ranges-and-filtering)
23. [The Four Diffs, Patience/Histogram Algorithms, and `range-diff`](#23-four-diffs-and-diff-algorithms)
24. [`show`, `blame -C`, and Pickaxe (`-S` / `-G`) Archaeology](#24-blame-pickaxe-and-show)
25. [`reset` Modes, Path-Level Reset, and `git clean`](#25-reset-and-clean-in-depth)
26. [Merge Strategies (`ort`, `ours`, `subtree`), Merge Base, and Options](#26-merge-strategies-and-ort)
27. [`diff3`/`zdiff3` Conflict Styles and `git rerere`](#27-rerere-and-conflict-styles)
28. [Interactive Rebase, `fixup!`, `--autosquash`, and `--exec`](#28-interactive-rebase-and-autosquash)
29. [`rebase --onto`, Stacked Branches (`--update-refs`), and History Surgery](#29-rebase-onto-and-update-refs)
30. [Patches, `format-patch`, `am`, and `apply`](#30-patches-format-patch-and-am)
31. [Reflog Expiration, `fsck --lost-found`, and Dangling Object Recovery](#31-reflog-internals-and-dangling-recovery)
32. [The Remote Model, Fetch/Push Refspecs, and Pruning](#32-remote-model-and-refspecs)
33. [Tracking Branches, `push.default`, `--force-with-lease`, and `--force-if-includes`](#33-tracking-branches-and-push-policies)
34. [Branching Strategies (Trunk-Based, GitHub Flow, Git Flow) and PR Hygiene](#34-branching-strategies-and-pr-workflows)
35. [Client & Server Hooks, `core.hooksPath`, and CI Automation](#35-hooks-and-automation)
36. [`git bisect` and Automated Bug Hunting (`bisect run`)](#36-bisect-and-automated-bug-hunting)
37. [Parallel Checkouts with `git worktree`](#37-worktrees)
38. [Submodules, Subtrees, Sparse Checkout, Partial Clone, and LFS](#38-submodules-subtrees-and-monorepos)
39. [Packfiles, Delta Compression, `gc`, Commit-Graph, and `git maintenance`](#39-packfiles-gc-and-maintenance)
40. [Commit Signing (GPG & SSH), Verification, and Scrubbing Secrets (`git-filter-repo`)](#40-security-signing-and-scrubbing)
41. [Git Cheat Sheet](#41-cheat-sheet)
42. [Pattern-Recognition & Decision Playbook](#42-pattern-recognition-playbook)
43. [Where to Go Next](#43-where-to-go-next)

---

<a id="basic"></a>

## Basic

The everyday Git mental model and commands you use every week — stop here and you can work cleanly and recover from mistakes on any team.

<a id="unit-1"></a>

## Unit 1 — How Git Thinks

The three structural ideas underneath every Git command: the three trees, snapshot commits, and branches as lightweight pointers.

<a id="1-three-trees"></a>

## 1. The Three Trees — Working Tree, Index, HEAD

- **Working tree** `untracked by Git` <!-- ok -->
- **Index** `single binary file` <!-- good -->
- **HEAD** `immutable snapshot` <!-- great -->

At any moment a tracked file exists in three places at once, and all three can disagree. The **working tree** is the ordinary directory you edit — plain files on disk with no Git magic inside them. The **index** (also called the staging area or cache) is a single binary file, `.git/index`, holding the complete proposed next commit: every path, its file mode, and the hash of its content. **HEAD** resolves to your last commit, which is immutable and stored in `.git/objects`. Almost every Git command is simply a copy between these three trees.

> **Analogy** 📦
>
> **Picture it — packing a parcel**
>
> Your desk is the working tree: items are half-finished, scattered, and you rearrange them freely. The open cardboard box is the index: you place only the items that belong in *this* shipment inside, and you can pull items back out until you tape it shut. Taping the box and writing a tracking number on it is `git commit` — once sealed, the parcel is immutable, and changing your mind means sending a second parcel.

> **Interactive animation:** `three-trees` — rendered by the page script in the HTML version.

Translate every daily command into which tree it copies from and to:

1. `git add <file>` copies **working tree → index**.
2. `git commit` copies **index → new HEAD commit**.
3. `git restore <file>` copies **index → working tree** (discards unstaged edits).
4. `git restore --staged <file>` copies **HEAD → index** (unstages without touching disk).
5. `git reset` moves the current branch pointer and optionally copies **HEAD → index** (`--mixed`) and **HEAD → working tree** (`--hard`).

```bash
# Inspect all three trees at once
git status --short
#  M README.md
# MM app.py
# A  new.py
# ?? scratch.txt

# Inspect what is inside the index and inside HEAD's root tree
git ls-files --stage
# 100644 0805455a24b6c68fbc38d0fa5d121f735984285d 0	README.md
# 100644 11b15b1a4584b08fa423a57964bdbf018b0da0d5 0	app.py

git cat-file -p HEAD^{tree}
# 100644 blob 0805455a24b6c68fbc38d0fa5d121f735984285d	README.md
# 100644 blob 11b15b1a4584b08fa423a57964bdbf018b0da0d5	app.py
```

- **Strength — the index enables clean, atomic commits** Because staging is separate from committing, you can have five unrelated edits on disk and ship them as five focused commits that reviewers can read and `git revert` or `git bisect` can isolate cleanly.
- **Weakness — the working tree has no safety net** Git only protects objects written to `.git/objects`. An uncommitted, unstaged edit exists in one place only, so `git restore <file>` destroys it permanently with no reflog entry.

> **Warning**
>
> **The `MM` trap.** If you stage `app.py`, edit it again, and run `git commit`, the commit contains the *earlier* staged version, not your latest disk edit. `git status --short` warns you with `MM` (first column: staged change; second column: further unstaged change). Run `git add app.py` again or inspect `git diff --staged` before committing.

**Interview question**

*You edited six files on disk: two fix a bug, three are a refactor, and one holds a temporary debug `print`. How do you turn that messy working tree into two clean commits without shipping the debug line?*

Use the index as a staging filter. Stage only the two bug-fix files, inspect `git diff --staged` to verify the exact bytes about to be committed, and commit. Then stage the three refactor files (with `add -p` if any file mixes concerns), verify again, and commit. Finally, discard the temporary debug file with `git restore`.

**Answer — split one working tree into two clean commits**

```bash
git add src/parser.py src/parser_test.py
git diff --staged --stat
#  src/parser.py      | 4 ++--
#  src/parser_test.py | 6 ++++++
#  2 files changed, 8 insertions(+), 2 deletions(-)
git commit -m "fix: reject empty config keys"
# [main 3c1a9f2] fix: reject empty config keys
#  2 files changed, 8 insertions(+), 2 deletions(-)

git add src/client.py src/http.py src/retry.py
git commit -m "refactor: extract retry policy"
# [main 8b4d2e1] refactor: extract retry policy
#  3 files changed, 42 insertions(+), 19 deletions(-)

git restore src/debug_helper.py
git status --short
# (empty — working tree clean)
```

<a id="2-commits-and-hashes"></a>

## 2. Commits Are Snapshots, and the Hash Is the Name

- **Object types** `4 (blob, tree, commit, tag)` <!-- great -->
- **Object lookup** `O(1)` <!-- great -->
- **Stored diffs** `none (computed on demand)` <!-- good -->

A commit does not store a diff against the previous commit. It stores the hash of a **complete directory snapshot** (a root `tree` object), plus the author, committer, message, and parent commit hashes. Every diff you see in Git is computed on the fly by comparing two snapshots. This stays fast and compact because every object is **content-addressed**: its ID is the cryptographic hash of its contents, so unchanged files share the exact same blob object across hundreds of commits.

> **Analogy** 🎞️
>
> **Picture it — a photo album with shared prints**
>
> Each commit is a photograph of your entire desk at a point in time, not a list of instructions like "move pen 3 cm left". If a book on your desk did not move between Tuesday and Wednesday, Wednesday's photo simply points to the exact same print of that book instead of storing a second copy.

> **Interactive animation:** `content-addressing` — rendered by the page script in the HTML version.

Because a commit's hash covers its tree, its parent hashes, the timestamps, and the message, changing *anything* in a commit — even a single typo in an old commit message — produces a brand-new hash and forces every descendant commit to get a new hash too. That is why rewriting history creates new commits rather than mutating old ones.

```bash
# Compute the exact Git blob hash of content without even touching the repo
printf 'print("hello")\n' | git hash-object --stdin
# 11b15b1a4584b08fa423a57964bdbf018b0da0d5

# Inspect a commit object directly
git cat-file -t HEAD
# commit

git cat-file -p HEAD
# tree 2319bc2a035e0ecbd07ff9501c486cb8a74b61c7
# author Ada Lovelace <ada@example.com> 1768039200 +0000
# committer Ada Lovelace <ada@example.com> 1768039200 +0000
#
# init: add app and readme
```

- **Strength — instant checkouts and tamper-evident history** Switching to any commit is just unpacking its tree; Git never has to replay a chain of 10,000 deltas. And because every commit hashes its parent's hash, nobody can silently alter past history without changing the tip hash.
- **Weakness — large binary files balloon the repo** Changing one byte in a 200 MB uncompressed binary creates a brand-new 200 MB blob. (In §38 you will see how Git LFS and partial clones solve this.)

> **Warning**
>
> **Amending a pushed commit creates a different commit.** `git commit --amend` does not edit the last commit in place — it creates a *new* commit with a new hash and moves your branch pointer to it. If you already pushed the old commit, the remote still has the old hash, so a normal `git push` will be rejected.

**Interview question**

*If Git stores a full snapshot on every commit instead of diffs, why doesn't a repository with 50,000 commits and 1,000 files grow to 50 million copies of those files?*

Two reasons. First, deduplication via content-addressing: if 999 files are untouched in a new commit, the new tree points to the exact same 999 existing blob hashes — zero extra bytes are stored for them. Second, during garbage collection (`git gc`, covered in §39), Git compresses similar blobs into packfiles using delta compression on disk while keeping the logical model pure snapshots.

**Answer — prove two identical files share one blob hash**

```bash
cp app.py app_copy.py
git add app_copy.py
git ls-files --stage
# 100644 0805455a24b6c68fbc38d0fa5d121f735984285d 0	README.md
# 100644 11b15b1a4584b08fa423a57964bdbf018b0da0d5 0	app.py
# 100644 11b15b1a4584b08fa423a57964bdbf018b0da0d5 0	app_copy.py
```

<a id="3-branches-and-head"></a>

## 3. Branches Are Pointers — and So Is HEAD

- **Branch size** `41 bytes` <!-- great -->
- **Create branch** `O(1)` <!-- great -->
- **HEAD** `pointer to current branch` <!-- good -->

A branch in Git is not a copy of your project folder and not a container of commits. It is a tiny 41-byte file inside `.git/refs/heads/` containing a single 40-character commit hash plus a newline. **HEAD** is another tiny file, `.git/HEAD`, that normally holds a symbolic reference like `ref: refs/heads/main` — meaning "whichever commit `main` points to". When you make a new commit, Git simply writes the new commit's hash into the branch file that `HEAD` names.

> **Analogy** 🔖
>
> **Picture it — sticky-note bookmarks in a ledger**
>
> The commits are pages glued into a permanent book. A branch is a sticky note stuck onto the edge of a page. Creating a branch is sticking a second note on the same page; committing advances only the note you are currently holding (`HEAD`); deleting a branch is peeling off the sticky note — the pages themselves are still there.

> **Interactive animation:** `branch-pointers` — rendered by the page script in the HTML version.

When `HEAD` points directly to a commit hash instead of a branch name (for example after `git checkout 9aa7c2f` or checking out a tag), you are in **detached HEAD** state. You can inspect, run tests, and even commit, but if you switch back to `main` without creating a branch first, those new commits have no branch pointing to them. (In §20 you will see refs, `packed-refs`, and detached HEAD internals in full.)

```bash
# See what HEAD and main actually contain on disk
cat .git/HEAD
# ref: refs/heads/main

cat .git/refs/heads/main
# 9aa7c2f4794ca47237e5cec7f2bc89cf14614782

# Create and switch to a new branch (modern syntax)
git switch -c feat/login
# Switched to a new branch 'feat/login'

cat .git/HEAD
# ref: refs/heads/feat/login

# Both branches point to the exact same commit hash right now
git rev-parse --short main feat/login
# 9aa7c2f
# 9aa7c2f
```

- **Strength — instant, zero-cost branching** Creating, switching, and deleting branches takes milliseconds and costs 41 bytes, encouraging small feature branches for every task.
- **Weakness — deleting a branch looks scarier than it is, yet detached commits are easy to misplace** If you commit on a detached `HEAD` and switch away, Git warns you with the commit hash, and you must attach a branch (e.g., `git switch -c rescue <hash>`) before garbage collection eventually prunes it.

> **Warning**
>
> **Prefer `git switch` over `git checkout`.** `git checkout` is overloaded: it switches branches, detaches HEAD, *and* overwrites files in your working tree. Git 2.23 split those jobs into `git switch` (branches) and `git restore` (files) so a typo cannot silently wipe out your edits.

**Interview question**

*You checked out a release tag `v1.2.0` to reproduce a bug, fixed it, and made two commits before realising `git status` says `HEAD detached from v1.2.0`. How do you save those two commits without losing them?*

Since `HEAD` already points to your second commit, creating a branch right now simply writes `HEAD`'s current hash into a new branch file and attaches `HEAD` to it. Nothing is lost and no commits need to be redone.

**Answer — rescue commits made on a detached HEAD**

```bash
git switch -c fix/v1.2-hotfix
# Switched to a new branch 'fix/v1.2-hotfix'

git log --oneline -n 3
# e4a19b0 (HEAD -> fix/v1.2-hotfix) test: add regression case
# 7c201d4 fix: handle null token
# 9aa7c2f (tag: v1.2.0, main) init: add app and readme
```

<a id="unit-2"></a>

## Unit 2 — Everyday Work

Setting up a sensible baseline config, staging cleanly, reading diffs and logs, and undoing mistakes without panic.

<a id="4-setup-and-ignoring"></a>

## 4. Setup, Config Basics, and `.gitignore`

- **Config scopes** `system < global < local` <!-- good -->
- **Debug config** `git config --show-origin` <!-- great -->
- **Ignore tracked file** `git rm --cached` <!-- ok -->

Git reads configuration from a cascade of files where more specific scopes win: **system** (`/etc/gitconfig`), **global** (`~/.gitconfig` or `~/.config/git/config`), and **local** (`.git/config`, per repository). Every repository also uses `.gitignore` to tell Git which untracked files — build outputs, `node_modules/`, `.env` secrets, virtual environments — should never be staged or clutter `git status`.

> **Analogy** 🎛️
>
> **Picture it — house rules vs room rules**
>
> Your global `~/.gitconfig` sets your default identity and editor for every repo on your laptop (house rules). A repo's `.git/config` overrides those for one project — such as using a work email inside a company repo (room rules). `.gitignore` is the "do not pack" list taped next to the door.

```text
Config precedence (lowest → highest):
  1. /etc/gitconfig             (--system)   machine-wide defaults
  2. ~/.gitconfig               (--global)   your user defaults
  3. .git/config                (--local)    this repository only
  4. CLI flag (-c key=value)                 this single command only
```

A clean baseline configuration avoids the most common Git paper cuts: setting `init.defaultBranch = main`, `pull.ff = only` (no accidental merge commits on pull), `fetch.prune = true` (cleans stale remote branches automatically), and `push.autoSetupRemote = true` (no more `--set-upstream` errors on a new branch).

```ini
# ~/.gitconfig — sensible everyday defaults
[user]
    name = Ada Lovelace
    email = ada@example.com
[init]
    defaultBranch = main
[pull]
    ff = only
[fetch]
    prune = true
[push]
    autoSetupRemote = true
[diff]
    colorMoved = default
```

```bash
# Verify which file set a config key
git config --show-origin user.name
# file:/Users/ada/.gitconfig	Ada Lovelace

# Common .gitignore patterns
cat .gitignore
# __pycache__/
# *.pyc
# .env
# dist/
# !dist/README.md

# Ask Git WHY a specific path is ignored
git check-ignore -v .env
# .gitignore:3:.env	.env
```

- **Strength — `git check-ignore -v` removes all guesswork** Instead of staring at three nested `.gitignore` files wondering why a file refuses to show up in `git status`, `check-ignore -v <path>` prints the exact file and line number that matched.
- **Weakness — `.gitignore` never ignores already-tracked files** If someone accidentally committed `.env` earlier, adding `.env` to `.gitignore` does nothing until you remove it from the index.

> **Warning**
>
> **Ignoring an already-tracked file.** Adding a tracked file to `.gitignore` leaves it tracked in the index. Remove it from Git without deleting it from your disk using `git rm --cached <file>`, then commit the removal alongside the `.gitignore` update.

**Interview question**

*You added `config/local.json` to `.gitignore`, yet `git status` still shows `modified: config/local.json` every time you edit it. Why, and how do you fix it without deleting your local file?*

`.gitignore` only filters *untracked* files. Because `config/local.json` was previously committed, it already lives in the index, and Git continues tracking changes to it. Running `git rm --cached config/local.json` removes it from the index (so the next commit stops tracking it) while leaving your working-tree copy untouched.

**Answer — untrack a file while keeping it on disk**

```bash
git rm --cached config/local.json
# rm 'config/local.json'

git status --short
# D  config/local.json

git commit -m "chore: stop tracking local config"
# [main 5a9c112] chore: stop tracking local config
#  1 file changed, 12 deletions(-)
#  delete mode 100644 config/local.json
```

<a id="5-staging-and-committing"></a>

## 5. Staging Deliberately (`add -p`) and Writing Good Commits

- **Patch staging** `git add -p` <!-- great -->
- **Verify commit** `git diff --staged` <!-- great -->
- **Fix last commit** `git commit --amend` <!-- good -->

`git add .` is fast, and it is also how debug prints, stray formatting changes, and unrelated fixes sneak into commits. Deliberate staging means using `git add -p` (patch mode) to review each changed hunk and choose `y` (stage), `n` (skip), or `s` (split into smaller hunks). Paired with a clear commit message — a 50-character imperative subject line explaining *what* changed, followed by a blank line and a body explaining *why* — your commit history becomes searchable documentation.

> **Analogy** ✂️
>
> **Picture it — a chef plating one dish at a time**
>
> `git add .` scrapes the entire cutting board into one bowl. `git add -p` picks up each ingredient deliberately so every plate (commit) makes sense on its own.

```text
Anatomy of a good commit message:

  fix(auth): reject expired refresh tokens          ← ≤50 chars, imperative mood
                                                    ← blank line (required!)
  Previously, tokens within the 5-minute clock-skew ← body: explain WHY, not
  window were accepted even after explicit logout.  ← what the diff already shows
  Check the revocation timestamp before issuing a
  new access token.

  Fixes #418                                        ← trailer / issue link
```

```bash
# Stage hunks interactively (y=yes, n=no, s=split, e=edit, q=quit)
git add -p app.py
# diff --git a/app.py b/app.py
# index 11b15b1..4e9a2c0 100644
# --- a/app.py
# +++ b/app.py
# @@ -1 +1,2 @@
# -print("hello")
# +print("hello world")
# +print("DEBUG")
# (1/1) Stage this hunk [y,n,q,a,d,e,p,?]?

# Always inspect the exact snapshot you are about to commit
git diff --staged --stat
#  app.py | 2 +-
#  1 file changed, 1 insertion(+), 1 deletion(-)

# Forgot to include a file or typo in the last unpushed commit message?
git add tests/test_app.py
git commit --amend --no-edit
# [main d4e812a] feat: greet the world
#  2 files changed, 8 insertions(+), 1 deletion(-)
```

- **Strength — atomic commits make debugging and reviews effortless** Reviewers can approve a 40-line commit in two minutes, `git revert` can undo a single feature cleanly, and `git log --oneline` reads like a changelog.
- **Weakness — `git add -p` skips brand-new untracked files** Patch mode only walks files Git already knows about. For a new file, use `git add -N <file>` (intent-to-add) first, or `git add <file>` directly.

> **Warning**
>
> **Never `--amend` commits you have already pushed to a shared branch.** Amending changes the commit hash. Anyone who pulled the old commit now has a diverging history. Use `--amend` freely on local unpushed commits (or your own unreviewed PR branch with `--force-with-lease`), never on `main`.

**Interview question**

*You modified a single file `billing.py` in two places: line 12 fixes a rounding bug and line 180 adds a new invoice export function. How do you put those two edits into two separate commits?*

Use `git add -p billing.py`. Git presents the line-12 hunk first — press `y` to stage it. Next it presents the line-180 hunk — press `n` to leave it in the working tree. Commit the rounding fix, then stage the remaining hunk and commit the export feature.

**Answer — split one file into two commits**

```bash
git add -p billing.py
# Stage hunk 1 (line 12): y
# Stage hunk 2 (line 180): n

git commit -m "fix(billing): round tax to nearest cent"
# [main 1f3a8b9] fix(billing): round tax to nearest cent
#  1 file changed, 1 insertion(+), 1 deletion(-)

git add billing.py
git commit -m "feat(billing): add CSV invoice export"
# [main 9c4e2d1] feat(billing): add CSV invoice export
#  1 file changed, 18 insertions(+)
```

<a id="6-reading-history-and-diffs"></a>

## 6. Reading What Changed — `status`, `diff`, `log`

- **Unstaged diff** `git diff` <!-- great -->
- **Staged diff** `git diff --staged` <!-- great -->
- **Compact log** `git log --oneline --graph` <!-- good -->

Before you commit, merge, or rebase, you need to see where you stand. Three read-only commands answer every orientation question: `git status` compares the three trees at the file-name level, `git diff` compares them line by line, and `git log` walks the commit graph backward from `HEAD` (or any branch you name).

> **Analogy** 🔭
>
> **Picture it — a dashboard, a magnifying glass, and a flight recorder**
>
> `git status` is your car dashboard (which doors are open, which branch you are on). `git diff` is a magnifying glass showing the exact lines that changed between two trees. `git log` is the flight recorder showing how you got here.

> **Interactive animation:** `four-diffs` — rendered by the page script in the HTML version.

Remember which two trees each `git diff` invocation compares:

1. `git diff` compares **index → working tree** (unstaged edits).
2. `git diff --staged` compares **HEAD → index** (what your next commit will contain).
3. `git diff HEAD` compares **HEAD → working tree** (all uncommitted changes combined).
4. `git diff main..HEAD` compares **two commits** directly.

```bash
# Compact, readable branch & file summary
git status -sb
# ## main...origin/main [ahead 1]
#  M config.txt

# Exact lines about to be committed
git diff --staged
# diff --git a/config.txt b/config.txt
# index 3b91a0e..8f4c12b 100644
# --- a/config.txt
# +++ b/config.txt
# @@ -1 +1 @@
# -port = 8080
# +port = 9090

# Compact graph of recent history
git log --oneline --decorate --graph -n 4
# * 6ee98bc (HEAD -> main) Revert "feat: switch port to 9090"
# * ee85ed2 feat: switch port to 9090
# * e954914 init: default port 8080
```

- **Strength — completely offline and instant** Because the full object database lives locally, `diff` and `log` never touch the network and run in milliseconds.
- **Weakness — bare `git diff` hides staged changes** Running `git diff` after `git add` prints nothing because the working tree now matches the index — a frequent source of confusion for newcomers.

> **Warning**
>
> **`git diff` prints nothing when everything is staged.** If `git status` shows green staged files and `git diff` is empty, you need `git diff --staged` (or `git diff HEAD`).

**Interview question**

*You want to see every commit on your `feat/auth` branch that is not yet on `main`, along with the list of files each commit touched. What single command prints that?*

Use `git log` with the two-dot range `main..feat/auth` (commits reachable from `feat/auth` excluding those reachable from `main`) and `--stat` to show per-commit file summaries. (In §22 you will dive deep into two-dot vs three-dot revision ranges.)

**Answer — inspect commits unique to a feature branch**

```bash
git log --oneline --stat main..feat/auth
# 9dc5fe9 (feat/auth) feat: add health endpoint
#  health.txt | 1 +
#  1 file changed, 1 insertion(+)
```

<a id="7-undoing-safely"></a>

## 7. Undoing — `restore`, `reset`, and `revert`

- **Discard file edit** `git restore <file>` <!-- ok -->
- **Move local branch** `git reset` <!-- good -->
- **Undo shared commit** `git revert` <!-- great -->

"Undo" in Git means three completely different things depending on *where* the mistake lives. If the change is still only in your working tree or index, use **`git restore`**. If you committed locally and have not pushed to a shared branch, use **`git reset`** to move the branch pointer back. If the commit is already pushed and shared with teammates, use **`git revert`** to create a *new* commit that applies the exact inverse patch without rewriting history.

> **Analogy** 🧽
>
> **Picture it — pencil, torn page, and accounting correction**
>
> `git restore` is an eraser on a pencil draft before you hand it in. `git reset` is tearing off the last page of your private notebook. `git revert` is an accountant's credit note on a published ledger: you never erase the original entry; you add a new entry that cancels it out.

> **Interactive animation:** `reset-modes` — rendered by the page script in the HTML version.

`git reset` has three modes that control how many of the three trees get updated when the branch pointer moves back:

1. `git reset --soft HEAD~1` — moves **HEAD** only; your changes stay staged in the index and intact on disk.
2. `git reset --mixed HEAD~1` (default) — moves **HEAD** and resets the **index**; your changes remain unstaged on disk.
3. `git reset --hard HEAD~1` — moves **HEAD**, resets the **index**, and overwrites the **working tree** (destructive for uncommitted work).

> **Interactive animation:** `revert-flow` — rendered by the page script in the HTML version.

```bash
# Unstage a file without losing your disk edits
git restore --staged config.txt

# Discard unstaged edits in a file (copies index -> working tree)
git restore config.txt

# Undo a shared commit safely by adding an inverse commit
git revert --no-edit HEAD
# [main 6ee98bc] Revert "feat: switch port to 9090"
#  1 file changed, 1 insertion(+), 1 deletion(-)

git log --oneline -n 3
# 6ee98bc (HEAD -> main) Revert "feat: switch port to 9090"
# ee85ed2 feat: switch port to 9090
# e954914 init: default port 8080
```

- **Strength — `git revert` is 100% safe on shared branches** Because it only adds a new commit, teammates can pull cleanly without force-pushes or broken histories.
- **Weakness — `git reset --hard` destroys uncommitted edits permanently** Committed snapshots can be rescued via `reflog` (§14), but uncommitted working-tree changes wiped by `--hard` are gone forever.

> **Warning**
>
> **Never `git reset` commits on `main` that others have already pulled.** Rewriting shared history forces every teammate to reconcile diverged branches. On shared branches, always reach for `git revert`.

**Interview question**

*You made a commit on your local feature branch, then realised you committed to the wrong branch (`main` instead of a new feature branch) before pushing. How do you move that commit onto a new branch and restore `main` cleanly?*

First create the new branch while `HEAD` is still on the commit (so the commit stays anchored), then switch back to `main` and move `main` back one commit with `git reset --hard HEAD~1` (safe because you have not pushed and your working tree is clean).

**Answer — move an unpushed commit off `main` onto a feature branch**

```bash
git branch feat/oops-wrong-branch
git reset --hard HEAD~1
# HEAD is now at e954914 init: default port 8080

git switch feat/oops-wrong-branch
# Switched to branch 'feat/oops-wrong-branch'
```

<a id="unit-3"></a>

## Unit 3 — Branching, Merging & Rewriting

Working in parallel branches, merging cleanly, resolving conflicts without panic, rebasing private history, and moving work with stash and cherry-pick.

<a id="8-branching-and-merging"></a>

## 8. Branching and Merging (Fast-Forward & Three-Way)

- **Fast-forward** `pointer slides forward` <!-- great -->
- **Three-way merge** `new 2-parent commit` <!-- good -->
- **Delete merged** `git branch -d` <!-- great -->

When a feature branch is ready, `git merge <branch>` integrates its commits into your current branch. Git automatically picks between two mechanisms based on the graph shape: if `main` has not moved since you branched off, Git performs a **fast-forward merge** by simply sliding the `main` pointer forward — no new commit is created. If both branches have new commits (they diverged), Git finds their common ancestor (the **merge base**) and creates a **three-way merge commit** with two parents.

> **Analogy** 🛤️
>
> **Picture it — a railway siding rejoining the main track**
>
> If no train moved on the main track while you built an extension on the siding, the main track simply extends forward (fast-forward). If both tracks moved ahead independently, you weld a Y-junction switch connecting both tracks back into one line (three-way merge commit).

> **Interactive animation:** `merge-types` — rendered by the page script in the HTML version.

```bash
# Create a feature branch, commit, and merge back (fast-forward)
git switch -c feat/health
# Switched to a new branch 'feat/health'

printf 'ok\n' > health.txt
git add health.txt && git commit -m "feat: add health endpoint"
# [feat/health 9dc5fe9] feat: add health endpoint
#  1 file changed, 1 insertion(+)

git switch main
# Switched to branch 'main'

git merge feat/health
# Updating 6ee98bc..9dc5fe9
# Fast-forward
#  health.txt | 1 +
#  1 file changed, 1 insertion(+)
#  create mode 100644 health.txt

# Clean up the merged branch pointer (safe: refuses if unmerged)
git branch -d feat/health
# Deleted branch feat/health (was 9dc5fe9).
```

- **Strength — preserves exact history of parallel work** Three-way merges record both parent commits, so you can always see which commits belonged to a feature branch (and `git merge --no-ff` forces a merge commit even when fast-forward is possible).
- **Weakness — frequent merges on busy repos create noisy "railroad track" logs** When dozens of developers merge `main` into feature branches daily, `git log --graph` becomes hard to read unless teams use rebase or squash merges.

> **Warning**
>
> **`git branch -d` vs `-D`.** Lowercase `-d` safely refuses to delete a branch whose commits are not merged into `HEAD`. Uppercase `-D` force-deletes it regardless. Default to `-d` so Git protects you from dropping unmerged work.

**Interview question**

*Why does Git perform a three-way merge using the common ancestor instead of just comparing the two branch tips directly?*

Comparing only the two tips cannot tell whether a line that exists on Branch A and is absent on Branch B was *added* by A or *deleted* by B. Checking the common ancestor (merge base) resolves the ambiguity immediately: if the line was absent in the base, A added it (keep it); if it was present in the base, B deleted it (remove it).

**Answer — inspect the merge base before merging**

```bash
git merge-base main feat/port-a
# 9dc5fe94a21c8e7b1c5d4e2a6f9c3d8e1a2b4c5d

git merge --no-ff feat/port-a -m "Merge feat/port-a"
# Merge made by the 'ort' strategy.
```

<a id="9-merge-conflicts"></a>

## 9. Merge Conflicts — What They Are and How to End Them

- **Conflict status** `UU (both modified)` <!-- ok -->
- **Abort safely** `git merge --abort` <!-- great -->
- **Finish merge** `git add + git commit` <!-- good -->

A merge conflict is not an error or a broken repository. It is Git pausing mid-merge and asking a human to make a decision because both branches edited the *same lines* of a file differently (or one deleted a file the other modified). Git writes both versions into the file surrounded by conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`), marks the file `UU` (unmerged, both modified) in the index, and waits for you to choose the final text, `git add` the resolved file, and run `git commit`.

> **Analogy** 📝
>
> **Picture it — two editors marking up the same sentence**
>
> Editor A changed "port = 8080" to "port = 4000"; Editor B changed the same line to "port = 3000". The assistant cannot guess which number is right, so they paste both suggestions side by side on the page and wait for you to pick one and sign off.

> **Interactive animation:** `merge-conflict` — rendered by the page script in the HTML version.

```bash
git merge feat/port-a
# Auto-merging config.txt
# CONFLICT (content): Merge conflict in config.txt
# Automatic merge failed; fix conflicts and then commit the result.

git status --short
# UU config.txt

cat config.txt
# <<<<<<< HEAD
# port = 4000
# =======
# port = 3000
# >>>>>>> feat/port-a

# Edit config.txt to keep the desired value, remove all markers, then stage & commit
printf 'port = 4000\n' > config.txt
git add config.txt
git commit --no-edit
# [main 8a2c4f1] Merge branch 'feat/port-a'
```

- **Strength — zero silent overwrites** Git never guesses when two edits collide on the same lines, and `git merge --abort` cleanly returns you to the pre-merge state at any moment.
- **Weakness — default 2-way markers hide what the original line looked like** Without seeing the common ancestor, it can be hard to tell what each side actually changed. (In §27 you will enable `merge.conflictStyle = zdiff3` so Git shows the base version too.)

> **Warning**
>
> **Always run your test suite after resolving a conflict.** Even if you removed every `<<<<<<<` marker, semantic conflicts (e.g., one branch renamed a function while the other added a call to the old name) compile or fail silently at runtime.

**Interview question**

*You started a merge, ran into 15 conflicted files, and realise you merged the wrong branch. How do you cleanly cancel the merge without leaving half-merged files behind?*

Run `git merge --abort`. Git resets the index and working tree back to `HEAD` and clears `.git/MERGE_HEAD`, leaving the repository exactly as it was before you ran `git merge`.

**Answer — abort a merge cleanly**

```bash
git merge --abort
git status --short
# (empty — back to pre-merge state)
```

<a id="10-rebase-vs-merge"></a>

## 10. Rebase vs Merge, and the Golden Rule

- **Merge** `preserves branch topology` <!-- good -->
- **Rebase** `replays commits linearly` <!-- great -->
- **Golden rule** `never rebase shared history` <!-- bad -->

`git rebase main` moves your feature branch onto the latest commit of `main` by **replaying** each of your feature commits one by one on top of `main`. The result is a clean, straight-line history with no merge commits. Because each replayed commit has a new parent, Git creates **brand-new commits with new hashes** — the old commits are left behind untouched.

> **Analogy** 🚂
>
> **Picture it — unhitching train cars and coupling them to the front**
>
> Merge builds a Y-junction to join two tracks. Rebase unhitches your three feature cars from an older milepost and couples fresh copies of them onto the very front of the latest `main` locomotive.

> **Interactive animation:** `rebase-vs-merge` — rendered by the page script in the HTML version.

```bash
# Update your local feature branch onto the latest main
git switch feat/login
# Switched to branch 'feat/login'

git rebase main
# Successfully rebased and updated refs/heads/feat/login.

# If a conflict pauses the rebase:
# 1. Resolve the conflicted file(s)
# 2. git add <resolved-file>
# 3. git rebase --continue   (or git rebase --abort to cancel completely)
```

- **Strength — linear history makes `git log` and `git bisect` dramatically easier to read** Every commit sits in clean chronological order with no tangled merge diamonds.
- **Weakness — rebasing rewrites commit hashes** If anyone else already based work on your old commits, their branch now diverges from your rewritten one and requires messy manual recovery.

> **Warning**
>
> **The Golden Rule of Rebasing:** Never rebase commits that have been pushed to a shared branch (`main`, `develop`, or a feature branch someone else is pulling from). Rebasing your *own* private feature branch before opening or updating a PR is fine — and when pushing it afterward, use `git push --force-with-lease` (§33), never bare `--force`.

**Interview question**

*During a rebase of 4 commits onto `main`, you hit a conflict on commit #2 and notice `HEAD` in the conflict markers shows `main`'s code, while the incoming side shows your feature branch's code. Why are "ours" and "theirs" flipped compared to `git merge`?*

Because `git rebase main` first checks out `main` (so `HEAD` *is* `main`) and then cherry-picks your feature commits on top one by one. Therefore, during a rebase, `HEAD` ("ours") is the upstream branch you are rebasing onto, and the incoming patch ("theirs") is your own commit being replayed.

**Answer — resolve or abort a paused rebase**

```bash
# Check rebase progress
git status
# interactive rebase in progress; onto 8a2c4f1
# Last command done (2 commands done):
#    pick 3b1e9a0 feat: validate token

# After fixing conflict markers in auth.py:
git add auth.py
git rebase --continue
# Successfully rebased and updated refs/heads/feat/login.
```

<a id="11-stash-and-cherry-pick"></a>

## 11. Moving Work Around — `stash` and `cherry-pick`

- **Shelve edits** `git stash push -u -m "..."` <!-- great -->
- **Restore & drop** `git stash pop` <!-- good -->
- **Copy one commit** `git cherry-pick <hash>` <!-- great -->

Two everyday tools move work between branches without merging whole histories. **`git stash`** temporarily shelves your uncommitted working-tree and index edits onto a stack so you get a clean working tree (for instance, to switch branches for an urgent hotfix). **`git cherry-pick <hash>`** copies a single existing commit from another branch and applies its patch as a brand-new commit on your current branch.

> **Analogy** 🧺
>
> **Picture it — a coat check and a photocopier**
>
> `git stash` is a coat check: you hand over your half-finished work, get a numbered ticket (`stash@{0}`), walk into another room empty-handed, and pick your coat back up later. `git cherry-pick` is photocopying one specific page from another binder and inserting the copy into yours.

> **Interactive animation:** `stash-flow` — rendered by the page script in the HTML version.

> **Interactive animation:** `cherry-pick` — rendered by the page script in the HTML version.

```bash
# Shelve tracked AND untracked (-u) edits with a descriptive label
git stash push -u -m "wip: retry backoff"
# Saved working directory and index state On main: wip: retry backoff

git stash list
# stash@{0}: On main: wip: retry backoff

# Re-apply and remove from the stash stack (use 'apply' to keep it on the stack)
git stash pop
# On branch main
# Changes not staged for commit:
# 	modified:   app.txt
# Dropped refs/stash@{0} (0d9c1a2c68addc1c055a9d9040fdd2364d461d6a)

# Copy a single bug-fix commit from another branch onto HEAD
git cherry-pick -x 7c201d4
# [main 4f8e1a2] fix: handle null token
#  1 file changed, 3 insertions(+), 1 deletion(-)
```

- **Strength — surgical precision** `stash` keeps half-done work out of commit history, and `cherry-pick -x` lets you backport a single hotfix to a release branch while appending `(cherry picked from commit …)` to the message for traceability.
- **Weakness — stashes are easy to forget and accumulate** Because stashes live outside branch history and are not pushed to remotes, treating `git stash` as long-term storage leads to a graveyard of mystery `stash@{7}` entries. Use a WIP branch if work will sit for more than a day.

> **Warning**
>
> **Plain `git stash` ignores untracked files.** If you created a brand-new file and run bare `git stash`, that new file stays sitting in your working tree. Pass `-u` (`--include-untracked`) whenever you have new files to shelve.

**Interview question**

*You ran `git stash pop`, hit a merge conflict while applying the stash, and resolved it. Why is the stash entry still showing up in `git stash list`?*

When `git stash pop` encounters a conflict, Git intentionally refuses to drop the stash entry so you do not lose the original snapshot if your conflict resolution goes wrong. Once you resolve the conflict and stage the result, drop it manually with `git stash drop`.

**Answer — inspect and drop a stash after conflict resolution**

```bash
git stash list
# stash@{0}: On main: wip: retry backoff

git stash drop stash@{0}
# Dropped stash@{0} (0d9c1a2c68addc1c055a9d9040fdd2364d461d6a)
```

<a id="unit-4"></a>

## Unit 4 — Collaboration & Recovery

Working with remotes cleanly, tagging releases, and using `reflog` as your undo safety net when history goes sideways.

<a id="12-remotes-fetch-pull-push"></a>

## 12. Remotes — `fetch`, `pull`, `push`, and Upstreams

- **Safe sync** `git fetch` <!-- great -->
- **Fetch + integrate** `git pull` <!-- good -->
- **Publish branch** `git push -u origin <branch>` <!-- great -->

Git is distributed: your local repository is a complete copy, and a **remote** (conventionally named `origin`) is just a bookmark to another Git repository's URL. Git tracks the remote's branches using read-only **remote-tracking branches** like `origin/main`. **`git fetch`** downloads new commits from the remote and updates `origin/main` without touching your working tree or local `main`. **`git pull`** is simply `git fetch` followed by `git merge` (or `git rebase` if configured). **`git push`** uploads your local commits and asks the remote to fast-forward its branch pointer.

> **Analogy** 📬
>
> **Picture it — checking your mailbox vs opening the mail on your desk**
>
> `git fetch` walks to the mailbox and brings the envelopes inside without moving anything on your desk. `git pull` brings the envelopes in *and* immediately merges them into your open papers. `git push` drops your sealed outgoing letters into the mailbox.

> **Interactive animation:** `fetch-pull-push` — rendered by the page script in the HTML version.

```bash
# Publish a new local branch and link it to origin/main as its upstream (-u)
git push -u origin main
# To https://github.com/org/repo.git
#  * [new branch]      main -> main
# branch 'main' set up to track 'origin/main'.

# Safely download remote updates and prune deleted remote branches
git fetch --prune

# See local branches alongside their upstream tracking status
git branch -vv
# * main ba416d7 [origin/main] init: v1

# Pull cleanly without accidental merge commits
git pull --ff-only
# Already up to date.
```

- **Strength — `git fetch` is always safe and non-destructive** You can run `git fetch` at any time — even with dirty uncommitted edits — to see what teammates pushed (`git log HEAD..origin/main`) before deciding whether to merge or rebase.
- **Weakness — bare `git pull` on a diverged branch can create noisy merge commits** Setting `pull.ff = only` (or `pull.rebase = true`) in `~/.gitconfig` prevents surprise merge commits.

> **Warning**
>
> **Never edit or commit directly onto `origin/main`.** Remote-tracking branches are read-only caches of the last time you talked to the server. If you run `git switch --detach origin/main`, you enter detached HEAD state. Always work on a local branch (`main`) and sync via `fetch`/`pull`/`push`.

**Interview question**

*You run `git push` and Git rejects it with `! [rejected] main -> main (fetch first)`. What happened, and how should you resolve it?*

Someone else pushed commits to `origin/main` since your last fetch, so the remote cannot fast-forward `main` to your commit without losing their work. Fetch the remote changes and integrate them locally — either `git pull --rebase` (replays your local unpushed commits on top of `origin/main`) or `git pull` (merges them) — then run `git push` again.

**Answer — resolve a non-fast-forward push rejection**

```bash
git pull --rebase origin main
# Successfully rebased and updated refs/heads/main.

git push
# To https://github.com/org/repo.git
#    ba416d7..7e2c91a  main -> main
```

<a id="13-tags-and-releases"></a>

## 13. Tags and Releases (Lightweight vs Annotated)

- **Release tag** `git tag -a v1.0.0 -m "..."` <!-- great -->
- **Lightweight tag** `git tag <name>` <!-- ok -->
- **Push tags** `git push origin v1.0.0` <!-- good -->

While a branch pointer moves forward with every new commit, a **tag** is a permanent bookmark pinned to a specific commit — typically a software release like `v1.0.0`. Git supports two kinds of tags: **lightweight tags** (just a 41-byte ref file pointing directly to a commit hash) and **annotated tags** (full objects stored in `.git/objects` containing the tagger name, email, date, release message, and optional cryptographic signature).

> **Analogy** 🏷️
>
> **Picture it — a brass plaque vs a pencil mark**
>
> A lightweight tag is a pencil mark in the margin for your own temporary use. An annotated tag is an engraved brass plaque bolted onto the milestone with the date, author, and release notes.

```bash
# Create an annotated release tag (recommended for all public releases)
git tag -a v1.0.0 -m "Release v1.0.0"

# List tags with their first annotation line
git tag -n
# v1.0.0          Release v1.0.0

# Inspect the tag object itself
git cat-file -p v1.0.0
# object ba416d7a6cf6e752c1e457c51057957b60da26b2
# type commit
# tag v1.0.0
# tagger Ada Lovelace <ada@example.com> 1768042800 +0000
#
# Release v1.0.0

# Tags are NOT pushed by bare 'git push' — push explicitly or enable push.followTags
git push origin v1.0.0
# To https://github.com/org/repo.git
#  * [new tag]         v1.0.0 -> v1.0.0
```

- **Strength — `git describe` turns annotated tags into human-readable build versions** Running `git describe` prints `v1.0.0-4-g7e2c91a` (4 commits past `v1.0.0`, at commit `7e2c91a`), which CI pipelines use to stamp binaries automatically.
- **Weakness — `git push` does not push tags by default** Teams frequently forget to push a release tag until they configure `git config --global push.followTags true` (which pushes annotated tags reachable from pushed commits).

> **Warning**
>
> **Never move a published release tag.** Unlike branches, `git fetch` does not overwrite an existing local tag if the remote tag was force-moved. Teammates and CI caches end up building two different commits under the same `v1.0.0` label. If a release has a bug, ship `v1.0.1`.

**Interview question**

*Why should you use `git tag -a` instead of `git tag` for production releases?*

Annotated tags create a real Git object with metadata (tagger, timestamp, release note, optional GPG/SSH signature), are recognised by `git describe` by default, and are automatically pushed by `push.followTags = true`. Lightweight tags are meant only for private, temporary bookmarks.

**Answer — generate a build version from the nearest annotated tag**

```bash
git describe --tags --dirty
# v1.0.0
```

<a id="14-reflog-and-rescue"></a>

## 14. Getting Out of Trouble with `reflog`

- **Safety net** `git reflog` <!-- great -->
- **Retention** `90 days (reachable) / 30 days (unreachable)` <!-- good -->
- **Scope** `local only (never pushed)` <!-- ok -->

Whenever `HEAD` or a branch tip moves — because of a `commit`, `reset --hard`, `rebase`, `checkout`, or `merge` — Git appends a timestamped line to a local journal called the **reflog** (`.git/logs/HEAD`). Even if you ran `git reset --hard HEAD~5` or botched a rebase and "lost" your commits, those commit objects are still sitting intact in `.git/objects`. The reflog tells you their exact hashes so you can jump right back.

> **Analogy** 🧭
>
> **Picture it — a GPS breadcrumb trail**
>
> Even if you tear up the road map (delete a branch or `reset --hard`), your GPS still recorded every coordinate your `HEAD` visited over the last 30–90 days. Reading `git reflog` lets you walk straight back to any coordinate.

> **Interactive animation:** `reflog-rescue` — rendered by the page script in the HTML version.

```bash
# View every recent position of HEAD
git reflog -n 5
# ba416d7 (HEAD -> main) HEAD@{0}: reset: moving to HEAD~2
# 9c4e2d1 HEAD@{1}: commit: feat(billing): add CSV invoice export
# 1f3a8b9 HEAD@{2}: commit: fix(billing): round tax to nearest cent
# ba416d7 (HEAD -> main) HEAD@{3}: commit (initial): init: v1

# Jump back to right before the accidental reset
git reset --hard HEAD@{1}
# HEAD is now at 9c4e2d1 feat(billing): add CSV invoice export

# Or safely recover into a brand-new branch without moving main
git switch -c rescue 9c4e2d1
# Switched to a new branch 'rescue'
```

- **Strength — almost every committed mistake is reversible** Accidentally reset, deleted an unmerged branch (`branch -D`), or mangled a rebase? `git reflog` recovers the exact pre-disaster commit in seconds.
- **Weakness — reflog only records commits, never uncommitted working-tree edits** If you never ran `git commit` (or at least `git add`), `git reflog` cannot bring back files wiped by `git restore` or `git reset --hard`.

> **Warning**
>
> **The reflog is strictly local.** It is never pushed or cloned. If you delete the entire `.git` directory or lose your laptop, the remote has no copy of your reflog.

**Interview question**

*You finished a messy `git rebase main` on your feature branch, realised the conflict resolutions broke three tests, and want to undo the entire rebase cleanly back to before you started. How do you do it?*

Check `git reflog` for the entry right before `rebase (start)` (for example `HEAD@{6}`), or use `ORIG_HEAD`, and reset the branch back to that commit hash.

**Answer — undo a completed rebase via reflog**

```bash
git reflog -n 6
# 7a1d2c3 (HEAD -> feat/login) HEAD@{0}: rebase (finish): returning to refs/heads/feat/login
# 7a1d2c3 HEAD@{1}: rebase (pick): feat: add logout
# 2b8c9d0 HEAD@{2}: rebase (start): checkout main
# 4e5f6a1 HEAD@{3}: commit: feat: add logout

git reset --hard HEAD@{3}
# HEAD is now at 4e5f6a1 feat: add logout
```

<a id="15-basic-recap"></a>

## 15. Basic Recap

- **Core model** `3 trees + DAG + 41B pointers` <!-- great -->
- **Daily loop** `status → add -p → diff --staged → commit` <!-- great -->
- **Safety net** `git reflog` <!-- good -->

If you stop here, you have everything needed to work cleanly and confidently on any engineering team. Here is the entire Basic level distilled into one screen:

1. **Three trees (§1):** Working tree (disk) → `git add` → Index (`.git/index`) → `git commit` → `HEAD` (immutable snapshot).
2. **Snapshots & hashes (§2):** Every commit points to a full root tree; identical files share one content-addressed blob hash.
3. **Branches & HEAD (§3):** A branch is a 41-byte file holding one commit hash; `HEAD` points to the current branch (or directly to a hash when detached).
4. **Config & `.gitignore` (§4):** `system < global < local`; use `git check-ignore -v` to debug ignores and `git rm --cached` to untrack already-committed files.
5. **Deliberate staging (§5):** Stage hunk by hunk with `git add -p`, inspect with `git diff --staged`, and write imperative subject lines plus *why* in the body.
6. **Reading state (§6):** `git status -sb` for overview, `git diff` (unstaged) vs `git diff --staged` (staged), `git log --oneline --graph` for history.
7. **Undoing (§7):** `git restore` for disk/index, `git reset` for local unpushed commits, `git revert` for shared pushed commits.
8. **Merging & conflicts (§8–9):** Fast-forward slides a pointer; three-way merges join diverged histories via their merge base; conflicts pause for human resolution (`add` + `commit`, or `merge --abort`).
9. **Rebasing (§10):** Replays commits linearly with new hashes — great for tidying private feature branches, never on shared branches.
10. **Moving work (§11):** `git stash push -u` shelves uncommitted edits; `git cherry-pick -x` copies a single commit across branches.
11. **Remotes, tags & rescue (§12–14):** `fetch` safely downloads into `origin/*`, `pull --ff-only` integrates cleanly, `tag -a` marks releases, and `git reflog` rescues any committed mistake locally.

**You can now:**

1. Split messy working-tree edits into clean, atomic commits and review them before shipping.
2. Branch, merge, resolve conflicts, rebase private branches, and sync cleanly with `origin`.
3. Undo any local or shared mistake safely — and rescue "lost" commits via `reflog` without panicking.

Ready to see how Git actually pulls this off under the hood — and master the power tools senior engineers use on massive repos? Continue to **Advanced** below.

<a id="advanced"></a>

## Advanced

Everything under the hood and in the senior engineer's toolkit — the object database, plumbing, deep history surgery, team workflows, monorepo scaling, maintenance, and security.

<a id="unit-5"></a>

## Unit 5 — The Object Database & Plumbing Internals

In Basic you treated `.git/` as a black box holding snapshots and pointers. Here we open `.git/` and build every Git concept up from raw bytes, zlib-compressed blobs, binary index entries, and the commit DAG.

<a id="16-repository-on-disk"></a>

## 16. Inside `.git/` — The Repository on Disk

- **Repo type** `normal vs --bare` <!-- good -->
- **Object store** `.git/objects/` <!-- great -->
- **State files** `MERGE_HEAD, REBASE_HEAD` <!-- ok -->

A Git repository is not a background daemon or a SQL database — it is a plain directory named `.git/` sitting inside your project root (or standing alone as a **bare repository** on a server, with no working tree). Every command you run reads and atomically writes small files inside `.git/` using temp-file-plus-rename so concurrent readers never see half-written state.

> **Analogy** 🗄️
>
> **Picture it — a filing cabinet with no receptionist**
>
> Rather than talking to a central server, every `git` command walks straight up to the `.git/` filing cabinet, reads the index card (`HEAD`, `index`), pulls the numbered folders (`objects/`), and slides a new folder in.

### Directory layout of `.git/`

```text
.git/
├── HEAD              # symbolic ref (ref: refs/heads/main) or raw 40-char hash
├── config            # repo-local configuration (remotes, branches, hooksPath)
├── index             # binary staging area + stat cache for fast git status
├── objects/          # content-addressed store (loose xx/yyyy... + pack/*.pack)
├── refs/             # loose pointers: heads/, tags/, remotes/<name>/
├── packed-refs       # consolidated text file of cold refs
├── logs/             # reflog journals (HEAD + refs/heads/*)
├── info/exclude      # local-only ignore rules (never committed)
├── hooks/            # executable scripts triggered on Git lifecycle events
└── MERGE_HEAD        # transient state files present only mid-operation
```

```bash
ls -1 .git
# COMMIT_EDITMSG
# HEAD
# config
# description
# hooks
# index
# info
# logs
# objects
# refs

# Locate the real .git directory (works from any subdirectory or worktree)
git rev-parse --git-dir
# .git
```

### Bare vs non-bare repositories

A **bare repository** (`git init --bare repo.git`) puts `HEAD`, `objects/`, `refs/`, and `config` directly at the top level with no working tree. Servers always host bare repositories so a `git push` never collides with someone's checked-out working files.

```bash
git init --bare /tmp/demo-origin.git
# Initialized empty Git repository in /tmp/demo-origin.git/

git --git-dir=/tmp/demo-origin.git config --get core.bare
# true
```

- **Strength — transparent and inspectable** You can inspect almost any Git state with `cat`, `ls`, and plumbing commands, and a backup of `.git/` is a complete backup of every committed version.
- **Weakness — direct manual edits inside `.git/` bypass locks** Editing `.git/refs/heads/main` by hand while another process runs can race; always use plumbing (`git update-ref`, `git symbolic-ref`) in scripts.

> **Interview**
>
> Interviewers often ask: *"What happens if you push to a non-bare repository's currently checked-out branch?"* By default (`receive.denyCurrentBranch = refuse`), Git rejects the push because moving `HEAD` would leave the remote working tree out of sync with the new commit.

**Interview question**

*How does Git know it is in the middle of a merge, a rebase, or a cherry-pick when you run `git status`?*

Git checks for transient sentinel files inside `.git/`: `MERGE_HEAD` for an in-progress merge, `CHERRY_PICK_HEAD` for a cherry-pick, `REVERT_HEAD` for a revert, and a `rebase-merge/` (or `rebase-apply/`) directory for a rebase. Removing or completing the operation deletes those sentinels.

**Answer — inspect in-progress state files**

```bash
# Non-zero exit if no merge is active; prints the incoming commit hash if one is
git rev-parse --verify MERGE_HEAD 2>&1
# fatal: Needed a single revision
```

**Interview question**

*Where can you put personal ignore patterns (like `.idea/` or `scratch.py`) for a single repository without editing the shared `.gitignore` file?*

Put them in `.git/info/exclude`. It follows the exact same pattern syntax as `.gitignore`, applies only to your local clone, and is never committed or pushed.

**Answer — add a local-only exclude rule**

```bash
echo "scratch.py" >> .git/info/exclude
git check-ignore -v scratch.py
# .git/info/exclude:7:scratch.py	scratch.py
```

<a id="17-blobs-and-content-addressing"></a>

## 17. Content-Addressable Storage — Blobs, SHA-1/SHA-256 & Compression

- **Header format** `"blob <size>\0<bytes>"` <!-- great -->
- **On-disk compression** `zlib deflate` <!-- good -->
- **Fan-out path** `.git/objects/xx/yyyy...` <!-- great -->

In §2 you saw that identical files share one hash. Here is the exact byte format Git hashes: before computing SHA-1 (or SHA-256 in modern `git init --object-format=sha256` repos), Git prepends a header consisting of the object type, a space, the decimal byte length of the payload, and a NUL byte (`\0`). It hashes those concatenated bytes to get the 40-hex-character object ID, then zlib-compresses the header+payload and stores it at `.git/objects/<first-2-hex>/<remaining-38-hex>`.

> **Analogy** 🧪
>
> **Picture it — a chemical fingerprint with a typed label**
>
> A blob stores *only* raw file contents — never the filename, never permissions, never timestamps. Putting `"blob 15\0"` in front prevents a file containing commit text from colliding with a real commit object.

### Reproducing Git's exact hash from first principles

```bash
# Compute Git's exact blob hash using standard shasum
printf 'blob 15\0print("hello")\n' | shasum -a 1
# 11b15b1a4584b08fa423a57964bdbf018b0da0d5  -

# Compare with git hash-object
git hash-object src/app.py
# 11b15b1a4584b08fa423a57964bdbf018b0da0d5

# Write a loose blob directly into .git/objects with -w
printf 'hello plumbing\n' | git hash-object -w --stdin
# 3b18e512dba79e4c8300dd08aeb37f8e728b8dad
```

### Edge case — SHA-1 collisions and SHA-256 repos

Because theoretical SHA-1 collision attacks (SHAttered, 2017) exist, Git uses a hardened SHA-1 implementation (`sha1dc`) that detects collision-attack PDFs/payloads and refuses to hash them. For new repos requiring cryptographic collision resistance, Git supports `--object-format=sha256` (64-character IDs).

```bash
git cat-file -p 11b15b1a4584b08fa423a57964bdbf018b0da0d5
# print("hello")

# Corrupting a single byte in a loose object is caught immediately by fsck
git fsck --full
# Checking object directories: 100% (256/256), done.
```

- **Strength — automatic deduplication and end-to-end corruption detection** Renaming a file or copying it into 10 folders writes zero new blob bytes, and `git fsck` verifies every bit against its hash.
- **Weakness — 256-bucket loose fan-out creates many small files until packed** Thousands of loose objects waste filesystem inodes until `git gc` bundles them into a packfile (§39).

> **Interview**
>
> Interviewers love asking: *"Does a Git blob store the file's name?"* No! Only the file's raw bytes. Filenames and executable bits live in **tree** objects (§18), which is why two identically-named files with different contents have different blobs, and two differently-named files with identical contents share one blob.

**Interview question**

*Why does Git split `.git/objects/` into 256 two-character subdirectories (`11/b15b1a...`) instead of placing all loose objects in one flat directory?*

Filesystems slow down sharply when a single directory holds tens of thousands of entries. Sharding by the first byte (2 hex characters = 256 buckets) keeps each directory small and lookup times near `O(1)` across filesystems.

**Answer — inspect the loose object path on disk**

```bash
ls .git/objects/11
# b15b1a4584b08fa423a57964bdbf018b0da0d5
```

**Interview question**

*What happens if you run `git cat-file -p` on a hash that does not exist in `.git/objects`?*

Git checks loose objects first, then packfile indexes (`.idx`), and exits non-zero with a fatal error.

**Answer — missing object error**

```bash
git cat-file -p 0000000000000000000000000000000000000000 2>&1
# fatal: Not a valid object name 0000000000000000000000000000000000000000
```

<a id="18-trees-and-index-format"></a>

## 18. Trees, Modes, and the Binary Index

- **File modes** `100644, 100755, 120000, 160000` <!-- good -->
- **Tree entry** `mode + type + hash + name` <!-- great -->
- **Index purpose** `staging + stat cache` <!-- great -->

A **tree** object represents one directory level: a sorted list of entries, each mapping a filename and Git mode to either a **blob** hash (a file) or another **tree** hash (a subdirectory). Meanwhile, `.git/index` is a flat, sorted binary table of every tracked path in your repository, storing both the staged blob hash *and* filesystem `stat()` metadata (`mtime`, `ctime`, `inode`, `size`) so `git status` can skip re-hashing unchanged files.

> **Analogy** 🗂️
>
> **Picture it — nested folders vs a flat spreadsheet with timestamps**
>
> Trees are nested folders pointing to documents. The index is a flat spreadsheet listing every file path, its blob ID, and the exact millisecond it was last touched on disk — so Git only re-reads files whose timestamp or size changed.

> **Interactive animation:** `object-graph` — rendered by the page script in the HTML version.

### The five Git file modes

Git deliberately ignores full Unix permissions (like `0600` or `0775`) and tracks only five modes:

1. `100644` — normal non-executable file.
2. `100755` — executable file (`chmod +x`).
3. `120000` — symbolic link (the blob stores the symlink target path).
4. `040000` — subdirectory (points to a `tree` object).
5. `160000` — gitlink (a submodule commit pointer, §38).

```bash
# List the recursive tree of HEAD
git ls-tree -r HEAD
# 100755 blob 11b15b1a4584b08fa423a57964bdbf018b0da0d5	src/app.py

# Stage numbers in the index: 0 = normal, 1 = base, 2 = ours, 3 = theirs (during conflicts!)
git ls-files --stage
# 100755 11b15b1a4584b08fa423a57964bdbf018b0da0d5 0	src/app.py
```

### Why Git cannot track empty directories

Because trees only exist to hold entries, and the index only stores file paths, an empty directory has no index entry and produces no tree object. The standard convention is placing an empty `.gitkeep` file inside the directory.

- **Strength — stat caching makes `git status` sub-millisecond** On a 50,000-file repo, `git status` calls `lstat()` and skips hashing any file whose `mtime` and `size` match `.git/index`.
- **Weakness — "racy Git" and stale stat caches** If a script modifies a file within the same second the index was written without changing file size, Git flags the entry as "racily clean" and re-hashes its content to guarantee accuracy.

> **Interview**
>
> Interviewers ask: *"During a merge conflict, where does Git store the base, ours, and theirs versions of a conflicted file?"* Right inside `.git/index` under stage numbers `1` (common ancestor), `2` (`HEAD`/ours), and `3` (`MERGE_HEAD`/theirs)! Running `git add <file>` collapses stages 1–3 back to a single stage-`0` entry.

**Interview question**

*How do you make a shell script executable in Git from Windows (where `chmod +x` does not update POSIX bits natively)?*

Update the mode directly in the index with `git update-index --chmod=+x <file>`, then commit.

**Answer — set executable bit directly in the index**

```bash
git update-index --chmod=+x scripts/deploy.sh
git ls-files --stage scripts/deploy.sh
# 100755 8a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b 0	scripts/deploy.sh
```

**Interview question**

*How can you inspect the exact "ours" version of a conflicted file without digging through conflict markers?*

Read stage `2` directly from the index using `git show :2:<path>` (and `:1:<path>` for base, `:3:<path>` for theirs).

**Answer — read conflict stages from the index**

```bash
git show :1:config.txt   # common ancestor (base)
git show :2:config.txt   # HEAD (ours)
git show :3:config.txt   # incoming branch (theirs)
```

<a id="19-commits-parents-and-dag"></a>

## 19. Commits, Parents, and the DAG

- **Graph type** `DAG (Directed Acyclic Graph)` <!-- great -->
- **Parent count** `0 (root), 1 (normal), 2+ (merge)` <!-- good -->
- **Timestamps** `author vs committer` <!-- ok -->

A commit object is a tiny plain-text record pointing to one root `tree`, zero or more `parent` commit hashes, an `author` (who wrote the patch and when), a `committer` (who created this commit object and when), and the commit message. Because every commit points backward to its parent(s) by cryptographic hash, commits form a **Directed Acyclic Graph (DAG)** — cycles are cryptographically impossible because a commit cannot hash its own future child.

> **Analogy** ⛓️
>
> **Picture it — a Merkle chain of sealed envelopes**
>
> Each commit envelope contains the photo ID of the repo (`tree`) and the tamper-proof seal numbers of the previous envelope(s) (`parent`). You can walk backward in time with 100% certainty, and altering any old envelope invalidates every seal after it.

### Commit types by parent count

1. **Root commit (0 parents):** the first commit in a repo (or an orphan branch created via `git switch --orphan`).
2. **Ordinary commit (1 parent):** standard linear progression.
3. **Merge commit (2 parents):** first parent (`^1`) is the branch you were *on*; second parent (`^2`) is the branch you merged *in*.
4. **Octopus merge (3+ parents):** merges multiple non-conflicting topic branches at once (`git merge branchA branchB`).

### Navigating ancestors: `~` vs `^`

This trips up even experienced engineers:

1. `HEAD~3` follows the **first parent** 3 steps back (`HEAD^1^1^1`).
2. `HEAD^2` selects the **second parent** of a merge commit (the side branch that was merged in).
3. `HEAD~1^2` goes back 1 first-parent step, then steps into that commit's second parent.

```bash
# Inspect commit object fields
git cat-file -p HEAD
# tree ff4d7d8b31abbaaddfb0ee0f4eb2d7c2737ad315
# author Ada Lovelace <ada@example.com> 1768039200 +0000
# committer Ada Lovelace <ada@example.com> 1768039200 +0000
#
# init: add executable app

# Resolve commit and its root tree hash
git rev-parse HEAD HEAD^{tree}
# 86b6e8e3c361513ad1d6f418036a42ef8eb59582
# ff4d7d8b31abbaaddfb0ee0f4eb2d7c2737ad315
```

- **Strength — `git log --first-parent` gives a clean high-level mainline view** Walking only parent #1 hides every noisy side-branch commit and shows only the merges into `main`.
- **Weakness — `author` date and `committer` date diverge after rebases and cherry-picks** Sorting or filtering by date can surprise you if you forget that `git log` displays author date by default while commit ordering in the graph uses committer timestamps.

> **Interview**
>
> Interviewers ask: *"What is the difference between `HEAD~2` and `HEAD^2`?"* `HEAD~2` walks two generations back along the first-parent line (grandparent). `HEAD^2` stays one generation back and picks the *second* parent of a merge commit (and errors on a non-merge commit!).

**Interview question**

*You want to revert a merge commit `M` that merged a feature branch into `main`. Why does `git revert M` fail with `error: commit M is a merge but no -m option was given`, and what flag do you pass?*

A merge commit has two parents, so Git does not know which parent represents the "mainline" you want to keep. Passing `-m 1` tells Git to keep parent #1 (`main`) and undo all changes introduced by parent #2 (the merged feature branch).

**Answer — revert a merge commit safely**

```bash
git revert -m 1 <merge-commit-hash>
# [main 9d4e2a1] Revert "Merge branch 'feat/payments'"
```

**Interview question**

*What happens when you re-merge that same feature branch later after reverting its merge commit?*

Because the original feature commits are still ancestors of `main`, Git considers them "already merged" and will skip them unless you either revert the revert commit first or rebase the feature branch to create fresh commit hashes.

**Answer — inspect first-parent mainline history**

```bash
git log --oneline --first-parent -n 5
# 9d4e2a1 (HEAD -> main) Revert "Merge branch 'feat/payments'"
# 86b6e8e init: add executable app
```

<a id="20-refs-packed-refs-and-detached-head"></a>

## 20. Refs, `packed-refs`, Symrefs, and Detached HEAD

- **Loose refs** `.git/refs/heads/*` <!-- good -->
- **Packed refs** `.git/packed-refs` <!-- great -->
- **Resolution order** `loose beats packed` <!-- great -->

In §3 you learned that a branch is a 41-byte file in `.git/refs/heads/`. In a repository with 10,000 tags and branches, 10,000 tiny files waste disk blocks and slow down `git fetch`. So Git periodically packs cold refs into a single sorted text file, `.git/packed-refs`. When resolving any ref name, Git checks loose files first and falls back to `packed-refs` — updating a packed branch simply writes a new loose file that shadows the packed line.

> **Analogy** 📇
>
> **Picture it — a printed phone book with sticky notes on the cover**
>
> `.git/packed-refs` is the printed directory of all older branches and tags. When a branch moves, Git sticks a fresh loose file in `.git/refs/heads/` that overrides the printed entry until the next `git pack-refs` reprints the book.

> **Interactive animation:** `detached-head` — rendered by the page script in the HTML version.

### Inspecting loose refs, packed refs, and symbolic refs

```bash
# List every ref (branches, tags, remotes) and its target hash
git show-ref
# 86b6e8e3c361513ad1d6f418036a42ef8eb59582 refs/heads/main

# Pack all loose refs into .git/packed-refs
git pack-refs --all
cat .git/packed-refs
# # pack-refs with: peeled fully-peeled sorted 
# 86b6e8e3c361513ad1d6f418036a42ef8eb59582 refs/heads/main

# Read and update symbolic refs safely via plumbing
git symbolic-ref HEAD
# refs/heads/main
```

### The `reftable` backend (Git 2.45+)

For ultra-large monorepos with hundreds of thousands of refs, modern Git also supports the binary `reftable` backend (`git init --ref-format=reftable`), which stores refs and reflogs in sorted, prefix-compressed blocks with atomic multi-ref transactions and O(log N) lookups.

- **Strength — `git update-ref --stdin` supports atomic multi-branch transactions** Scripts can update or delete dozens of refs in one all-or-nothing transaction using `start` / `update` / `commit`.
- **Weakness — case-insensitive filesystems (macOS/Windows) collide on loose ref names** Creating two branches `Feature/login` and `feature/login` silently clobbers one loose ref file on APFS/NTFS (a major reason `reftable` was invented).

> **Interview**
>
> Interviewers ask: *"Why did `cat .git/refs/heads/main` say `No such file or directory` even though `main` exists?"* Because `git gc` ran `git pack-refs` and moved `refs/heads/main` into `.git/packed-refs`. Never read `.git/refs/` directly in scripts — always use `git rev-parse` or `git show-ref`.

**Interview question**

*How does Git distinguish between a branch named `v1.0` and a tag named `v1.0` if both exist?*

They live in separate namespaces: `refs/heads/v1.0` vs `refs/tags/v1.0`. Passing bare `v1.0` prints `warning: refname 'v1.0' is ambiguous`, and you disambiguate by passing the full ref name (`refs/heads/v1.0` or `refs/tags/v1.0`).

**Answer — disambiguate a ref with its full namespace**

```bash
git rev-parse refs/heads/main
# 86b6e8e3c361513ad1d6f418036a42ef8eb59582
```

**Interview question**

*You are in detached HEAD state and run `git symbolic-ref HEAD`. What happens?*

`git symbolic-ref` exits non-zero with `fatal: ref HEAD is not a symbolic ref` — which is actually the cleanest way for shell scripts to test whether `HEAD` is detached.

**Answer — detect detached HEAD in a script**

```bash
git symbolic-ref -q HEAD || echo "HEAD is detached"
# refs/heads/main
```

<a id="unit-6"></a>

## Unit 6 — Advanced Inspection, Staging & Undoing

Precision tools for filtering paths, querying the commit graph with range algebra, choosing better diff algorithms, doing code archaeology, and running surgical resets and cleans.

<a id="21-pathspecs-and-ignore-precedence"></a>

## 21. Pathspecs, `.gitignore` Precedence, and `.gitattributes`

- **Exclude pathspec** `':(exclude)tests/'` <!-- great -->
- **Ignore cascade** `command → local → global` <!-- good -->
- **Per-path rules** `.gitattributes` <!-- great -->

In §4 you used basic `.gitignore` rules. On real codebases, three deeper path mechanisms matter: **pathspec magic** lets you filter any Git command (`diff`, `log`, `add`, `grep`) with exclusions and root-relative paths; **ignore precedence** determines which rule wins when multiple `.gitignore` files disagree; and **`.gitattributes`** controls line endings, custom diff drivers, binary flags, and merge behavior per file pattern.

> **Analogy** 🎛️
>
> **Picture it — mail-sorting rules on top of a "no junk mail" sticker**
>
> `.gitignore` decides which envelopes never enter the building. `.gitattributes` stamps instructions onto envelopes that *do* enter: "keep LF line endings", "never auto-merge this lockfile", or "show Python function names in diff headers".

### Pathspec magic (`:(exclude)`, `:(top)`, `:(icase)`)

Always separate revisions from pathspecs with `--` so Git never confuses a filename with a branch name.

```bash
# Diff everything EXCEPT lockfiles and tests
git diff main -- . ':(exclude)package-lock.json' ':(exclude)tests/'
# diff --git a/src/tax.py b/src/tax.py
# ...

# Search case-insensitively across all Python files from any subdirectory
git grep -n "tax" -- ':(top)*.py'
# src/tax.py:1:def tax(x):
# tests/test_tax.py:1:assert tax(10) == 1
```

### `.gitignore` precedence (highest to lowest)

1. Command-line patterns (e.g., `git status --ignored`).
2. `.gitignore` in the same directory as the path, walking up to repo root (last matching line in a file wins; `!pattern` negates a previous rule *unless* a parent directory itself was ignored).
3. `.git/info/exclude` (repo-local, untracked).
4. Global excludes file (`core.excludesFile`, usually `~/.config/git/ignore`).

### `.gitattributes` for cross-platform teams

```ini
# .gitattributes — checked into the repo so every OS behaves identically
* text=auto eol=lf
*.bat text eol=crlf
*.png binary
*.py diff=python
package-lock.json linguist-generated=true -diff
```

- **Strength — `.gitattributes` eliminates CRLF/LF diff noise across Windows and macOS/Linux** Checking `* text=auto eol=lf` into the repo overrides individual developers' inconsistent `core.autocrlf` settings.
- **Weakness — negating a file inside an ignored directory silently fails** Writing `build/` followed by `!build/keep.txt` does *not* un-ignore `keep.txt` because Git never descends into an ignored directory. You must ignore `build/*` instead of `build/`.

> **Interview**
>
> Interviewers ask: *"Why did `!dist/README.md` fail when `dist/` was on the previous line?"* Because Git skips traversing ignored directories entirely for performance. Change `dist/` to `dist/*` so Git traverses `dist/` and applies the `!dist/README.md` negation.

**Interview question**

*You want to inspect `git log --stat` for `src/`, excluding all generated `*_pb2.py` files. What single command does this cleanly?*

Use `--` followed by the included path `src/` and an exclude pathspec `':(exclude)*_pb2.py'`.

**Answer — filter log with exclude pathspec**

```bash
git log --oneline --stat -- src/ ':(exclude)*_pb2.py'
# e82015d init: tax calc
#  src/tax.py | 2 ++
#  1 file changed, 2 insertions(+)
```

**Interview question**

*After adding `* text=auto eol=lf` to `.gitattributes`, existing files in the repo still have CRLF stored in Git's object database. How do you normalize them in one clean commit?*

Run `git add --renormalize .`, inspect `git status`, and commit the normalized line endings.

**Answer — renormalize line endings across a repository**

```bash
git add --renormalize .
git commit -m "chore: normalize line endings to LF"
```

<a id="22-log-revision-ranges-and-filtering"></a>

## 22. Revision Ranges (`..`, `...`), Graph Filtering, and `log` Archaeology

- **Two-dot log** `A..B (in B, not A)` <!-- great -->
- **Three-dot log** `A...B (symmetric diff)` <!-- good -->
- **Ancestry path** `--ancestry-path` <!-- ok -->

In §6 you ran `git log --oneline`. Under the hood, `git log` is a set-algebra engine over the commit DAG. Every revision range specifies which commits to *include* and which ancestors to *exclude* (`^A B` means "reachable from `B`, not reachable from `A`"). Mastering two-dot (`..`), three-dot (`...`), `--left-right`, and `--cherry-pick` lets you answer complex release and branch-comparison questions in one command.

> **Analogy** ⭕
>
> **Picture it — Venn diagrams over the commit graph**
>
> `A..B` is the right crescent of the Venn diagram (only in `B`). `A...B` is *both* crescents (in `A` or `B`, excluding their shared history). `--left-right` labels each commit `<` (from `A`) or `>` (from `B`).

### Two-dot (`..`) vs Three-dot (`...`) in `git log`

```bash
# Commits on feat/rate that are NOT yet on main
git log --oneline main..feat/rate
# 4160422 (feat/rate) feat: raise rate to 20%

# Commits on EITHER main or feat/rate since they diverged, tagged < or >
git log --oneline --left-right main...feat/rate
# < a5e5235 (HEAD -> main) docs: add readme
# > 4160422 (feat/rate) feat: raise rate to 20%

# Hide cherry-picked commits that introduce the exact same patch on both sides
git log --oneline --left-right --cherry-pick main...feat/rate
# < a5e5235 (HEAD -> main) docs: add readme
# > 4160422 (feat/rate) feat: raise rate to 20%
```

### Critical warning: `..` and `...` mean DIFFERENT things in `git diff` vs `git log`!

1. In **`git log`**: `A..B` = commits reachable from `B` not `A`; `A...B` = commits reachable from either `A` or `B`, not both.
2. In **`git diff`**: `A..B` = identical to `git diff A B` (compare the two tip snapshots directly); `A...B` = compare **merge-base(A, B)** to `B` (exactly what a GitHub Pull Request diff shows!).

- **Strength — `--cherry-mark` and `--cherry-pick` match commits by patch-id, not hash** Even if a commit was rebased or cherry-picked onto `main` with a new hash, `git log --cherry-pick --right-only main...feat` tells you which feature commits are *truly* still unmerged.
- **Weakness — `git log <file>` uses history simplification by default** If a merge threw away a side branch's change to `<file>`, default `git log <file>` hides that side branch; pass `--full-history` when investigating mysterious disappearances.

> **Interview**
>
> Interviewers love asking: *"What is the difference between `git diff main..feature` and `git diff main...feature`?"* `main..feature` compares the two branch tips — so it includes (as reverse diffs!) any new commits merged into `main` since you branched. `main...feature` compares the *merge base* to `feature`, showing **only** the changes introduced by your feature branch — which is why GitHub PRs use three dots.

**Interview question**

*How do you find every commit between `v1.0.0` and `v2.0.0` that touched `src/auth/`, formatted as `<short-hash> <date> <author> <subject>`?*

Combine a two-dot range, `--pretty=format`, `--date=short`, and `-- src/auth/`.

**Answer — generate a scoped release changelog**

```bash
git log v1.0.0..v2.0.0 --date=short --pretty=format:"%h %ad %an — %s" -- src/auth/
# 4160422 2026-01-10 Ada Lovelace — feat: raise rate to 20%
```

**Interview question**

*You want to see every commit on `feat/payments` that has NOT yet been applied to `main`, even if some commits were cherry-picked onto `main` earlier.*

Use `git log --cherry-pick --right-only --no-merges main...feat/payments`. Git computes each commit's patch-id and suppresses matching patches automatically.

**Answer — find unmerged commits ignoring cherry-picked duplicates**

```bash
git log --oneline --cherry-pick --right-only --no-merges main...feat/payments
# 4160422 (feat/payments) feat: raise rate to 20%
```

<a id="23-four-diffs-and-diff-algorithms"></a>

## 23. The Four Diffs, Patience/Histogram Algorithms, and `range-diff`

- **Default algo** `myers` <!-- ok -->
- **Better algo** `histogram` <!-- great -->
- **Compare rebases** `git range-diff` <!-- great -->

In §6 you learned the four basic `git diff` comparisons. Under the hood, Git's default diff algorithm (**Myers**) optimizes for the shortest edit script, which often matches stray closing braces `}` and blank lines across unrelated functions, creating unreadable diffs. Switching to **`histogram`** (an evolution of Patience diff) anchors on rare, meaningful lines first — producing dramatically cleaner diffs and fewer false merge conflicts. And when you rebase a branch during code review, **`git range-diff`** diffs two *commit ranges* to show reviewers only what changed between v1 and v2 of your PR.

> **Analogy** 🧬
>
> **Picture it — aligning two paragraphs by headings instead of by commas**
>
> Myers diff matches the first common `}` or blank line it sees, scrambling function boundaries. Histogram diff aligns unique function signatures first and diffs the bodies cleanly between them.

### Enabling `histogram` and moved-line highlighting globally

```ini
[diff]
    algorithm = histogram
    colorMoved = default
    renames = copies
```

### Comparing two versions of a rebased branch with `git range-diff`

Suppose you rebased `feat/rate` onto a newer `main` and fixed a reviewer's comment. Before force-pushing, run `git range-diff` against the remote-tracking branch (`origin/feat/rate`) or `feat/rate@{1}`:

```bash
# Compare old branch range (main..origin/feat/rate) vs new range (main..feat/rate)
git range-diff origin/main..origin/feat/rate main..feat/rate
# 1:  4160422 ! 1:  9d8a1c3 feat: raise rate to 20%
#     @@ src/tax.py
#       def tax(x):
#     -     return x * 0.2
#     +     return round(x * 0.2, 2)
```

Symbols in `range-diff` output: `=` identical commit, `!` commit modified (shows a diff-of-diffs!), `<` commit dropped, `>` commit added.

- **Strength — `histogram` improves both `git diff` readability and `git merge` conflict quality** Because the `ort` merge engine uses the diff algorithm internally, setting `diff.algorithm = histogram` reduces spurious conflicts too.
- **Weakness — `git diff` word-level changes in long prose/JSON lines are hard to read line-by-line** Use `git diff --word-diff` (or `--word-diff=color`) to highlight only the changed tokens inline.

> **Interview**
>
> Interviewers ask: *"When a teammate force-pushes a rebased PR, how can you review only the changes they made since your last review without re-reading the entire PR?"* Run `git range-diff <old-base>..<old-tip> <new-base>..<new-tip>` (or `git range-diff main origin/feat feat`).

**Interview question**

*How do you diff a single file using the histogram algorithm and ignore whitespace-only indentation changes?*

Pass `--diff-algorithm=histogram` and `-w` (`--ignore-all-space`).

**Answer — whitespace-insensitive histogram diff**

```bash
git diff --diff-algorithm=histogram -w main -- src/tax.py
# diff --git a/src/tax.py b/src/tax.py
# index 2a1b3c4..5d6e7f8 100644
# --- a/src/tax.py
# +++ b/src/tax.py
# @@ -1,2 +1,2 @@
#  def tax(x):
# -    return x * 0.1
# +    return x * 0.2
```

**Interview question**

*You renamed `tax.py` to `vat.py` and edited 30% of its lines. Why does `git diff` sometimes show a full delete + add instead of a rename, and how do you tune rename detection?*

Git detects renames dynamically at diff time using a similarity threshold (default `50%`). Pass `-M30%` (e.g., `git diff -M30%`) to lower the similarity threshold when a file was heavily edited during a rename.

**Answer — tune rename similarity threshold**

```bash
git diff -M30% --stat HEAD~1
#  src/{tax.py => vat.py} | 8 ++++----
#  1 file changed, 4 insertions(+), 4 deletions(-)
```

<a id="24-blame-pickaxe-and-show"></a>

## 24. `show`, `blame -C`, and Pickaxe (`-S` / `-G`) Archaeology

- **Line history** `git log -L` <!-- great -->
- **Code movement** `git blame -w -C -C -C` <!-- great -->
- **Pickaxe search** `git log -S / -G` <!-- great -->

Reading *current* code is easy; understanding *why* a mysterious workaround was added three years ago — or which commit deleted a function that used to exist — requires Git archaeology. Four tools solve every archaeology problem: **`git show`** inspects any object or commit, **`git blame -w -C -C -C`** traces lines past formatting commits and cross-file copy/moves, **`git log -L`** tracks the full evolution of a single function, and **pickaxe (`-S` and `-G`)** searches the entire history of diffs for when a string or regex was introduced or removed.

> **Analogy** 🦴
>
> **Picture it — X-raying layers of paint on a canvas**
>
> Ordinary `git blame` only shows who painted the top coat (often a linter or reformatting commit). `git blame -w -C -C -C` and `.git-blame-ignore-revs` look straight through the reformatting coat to the original author underneath.

### Pickaxe: `-S` vs `-G`

1. `git log -S "string"` finds commits where the **count of occurrences** of `"string"` changed (added or deleted — ignores commits that merely moved the line inside the same file!).
2. `git log -G "regex"` finds commits where any **added or deleted diff line** matches `"regex"` (catches edits and moves too).

```bash
# Find which commit introduced or removed the literal "0.2"
git log -S "0.2" --oneline feat/rate
# 4160422 (feat/rate) feat: raise rate to 20%

# Trace a specific line range with git blame
git blame -L 1,2 src/tax.py
# ^e82015d (Ada Lovelace 2026-01-10 10:00:00 +0000 1) def tax(x):
# ^e82015d (Ada Lovelace 2026-01-10 10:00:00 +0000 2)     return x * 0.1

# Follow the complete history of one function across edits and renames
git log -L :tax:src/tax.py
# commit e82015d...
# +def tax(x):
# +    return x * 0.1
```

### Ignoring noisy reformatting commits permanently

Create a `.git-blame-ignore-revs` file listing full 40-character hashes of Prettier/Black/gofmt bulk-format commits, and configure Git to skip them automatically:

```bash
git config blame.ignoreRevsFile .git-blame-ignore-revs
```

- **Strength — `git log -S` finds deleted code even if you forgot which file it lived in** Unlike `git grep`, pickaxe searches *historical diffs*, so deleted functions and removed feature flags show up instantly.
- **Weakness — `-G` scans every diff in history and can be slow on 100k-commit repos** Narrow it by path (`-- src/`) or date (`--since="1 year ago"`).

> **Interview**
>
> Interviewers ask: *"A function `calculate_discount` was deleted months ago and you don't know which file it lived in. How do you find the exact commit that deleted it?"* Run `git log -S "def calculate_discount" -p` (or `-G` if its signature changed).

**Interview question**

*Someone moved a 50-line helper function from `utils.py` to `auth.py`, so plain `git blame auth.py` attributes every line to the mover. How do you see the original authors?*

Pass `-w -C -C -C` to `git blame`: `-w` ignores whitespace changes, and triple `-C` detects lines moved or copied from any other file in any earlier commit.

**Answer — trace code across file moves and whitespace edits**

```bash
git blame -w -C -C -C src/auth.py
```

**Interview question**

*How do you view the contents of `src/tax.py` as it existed at commit `e82015d` without checking out that commit or touching your working tree?*

Use `git show <commit>:<path>`.

**Answer — read a historical file directly from the object database**

```bash
git show e82015d:src/tax.py
# def tax(x):
#     return x * 0.1
```

<a id="25-reset-and-clean-in-depth"></a>

## 25. `reset` Modes, Path-Level Reset, and `git clean`

- **Branch reset** `moves HEAD + ref` <!-- good -->
- **Path reset** `does NOT move HEAD` <!-- ok -->
- **Dry-run clean** `git clean -nd` <!-- great -->

In §7 you saw `git reset --soft`, `--mixed`, and `--hard`. Two deeper behaviors catch people off guard: first, passing a **path** (`git reset <commit> -- <file>`) completely changes what `reset` does — it skips moving `HEAD` and copies `<file>` directly from `<commit>` into the index (the modern equivalent is `git restore --source=<commit> --staged <file>`). Second, `git reset --hard` never removes **untracked** files — cleaning untracked build artifacts requires `git clean`.

> **Analogy** 🧹
>
> **Picture it — resetting furniture vs sweeping the floor**
>
> `git reset --hard` puts every tracked piece of furniture back where it was in the snapshot, but leaves newly dropped boxes (untracked files) lying on the floor. `git clean` sweeps those untracked boxes into the trash — permanently.

### Safe `git clean` workflow (always dry-run first!)

```bash
# Preview untracked files and directories (-n = dry-run, -d = include dirs)
git clean -nd
# Would remove junk.tmp

# Interactive cleanup menu (clean / filter / select / ask each)
git clean -di

# Actually delete untracked files + dirs (add -x to ALSO delete .gitignore'd files like .env!)
git clean -fd
# Removing junk.tmp
```

### Comparing undo commands by scope

1. **Discard unstaged edits to tracked file:** `git restore <file>` (copies index → working tree).
2. **Unstage file:** `git restore --staged <file>` (copies `HEAD` → index).
3. **Restore file from an older commit:** `git restore --source=HEAD~2 <file>`.
4. **Move branch pointer back (keep changes unstaged):** `git reset HEAD~1`.
5. **Delete untracked files:** `git clean -nd` then `git clean -fd`.

- **Strength — `git restore --source=<ref>` replaces the confusing dual-personality of `git reset <ref> -- <path>` and `git checkout <ref> -- <path>`** Every flag explicitly names which tree(s) get overwritten (`--worktree`, `--staged`, or both).
- **Weakness — `git clean -fdx` deletes `.env` and local secrets** Because `-x` ignores `.gitignore`, running `-fdx` wipes local credentials, virtualenvs, and IDE settings with zero recovery.

> **Interview**
>
> Interviewers ask: *"What is the difference between `git reset HEAD~1` and `git reset HEAD~1 -- app.py`?"* Without a path, `reset` moves the current branch pointer back one commit and resets the index to match. With a path, `reset` does **not** move the branch pointer or `HEAD` at all — it only copies `app.py` from `HEAD~1` into the index.

**Interview question**

*You want to squash your last 3 unpushed local commits into a single fresh commit without opening an interactive rebase editor. How can you do it in two commands?*

Run `git reset --soft HEAD~3` (moves the branch pointer back 3 commits while keeping all combined changes staged in the index), then run `git commit -m "..."`.

**Answer — instant squash with `reset --soft`**

```bash
git reset --soft HEAD~3
git commit -m "feat: implement complete tax calculator"
```

**Interview question**

*Why does `git clean` refuse to run when you invoke it with no flags?*

By default `clean.requireForce` is `true`, so bare `git clean` refuses to delete anything unless you explicitly pass `-f` (`--force`), `-n` (`--dry-run`), or `-i` (`--interactive`).

**Answer — default safety refusal of `git clean`**

```bash
git clean 2>&1
# fatal: clean.requireForce defaults to true and neither -i, -n, nor -f given; refusing to clean
```

<a id="unit-7"></a>

## Unit 7 — History Surgery & Merge Internals

Mastering the `ort` merge engine, `zdiff3` and `rerere` for painless conflict resolution, interactive rebase with `fixup!` and `--exec`, surgical `rebase --onto` and stacked branches, email patches, and recovering dangling objects even after the reflog expires.

<a id="26-merge-strategies-and-ort"></a>

## 26. Merge Strategies (`ort`, `ours`, `subtree`), Merge Base, and Options

- **Default engine** `ort ("Ostensibly Recursive's Twin")` <!-- great -->
- **Conflict bias** `-X ours / -X theirs` <!-- ok -->
- **Squash merge** `git merge --squash` <!-- good -->

In §8 you used default `git merge`. Under the hood, Git 2.34+ uses the **`ort`** merge strategy (replacing the older `recursive` engine): it is up to 10x faster on huge repos, handles directory renames cleanly, and computes a virtual merge base automatically when two branches have *multiple* common ancestors (criss-cross merges). Beyond `ort`, Git provides specialized merge strategies and strategy options (`-X`) for tricky integrations.

> **Analogy** 🔀
>
> **Picture it — choosing the right stitch for the seam**
>
> `ort` is the everyday lockstitch. `-s ours` records that a branch was merged while keeping 100% of our files unchanged. `--squash` folds an entire feature branch's diff into your index without recording a second parent.

### Strategy (`-s ours`) vs Strategy Option (`-X ours`) — do not confuse them!

1. **`git merge -s ours <branch>`** (strategy): ignores *every* change from `<branch>`, even in files `main` never touched! Useful only to retire a legacy branch while recording it as merged.
2. **`git merge -X ours <branch>`** (strategy option to `ort`): merges normally, taking non-conflicting changes from both sides, and only picks our version on *conflicting hunks*.
3. **`git merge -X ignore-space-change <branch>`**: resolves whitespace/re-indentation conflicts automatically.

```bash
# Compute the merge base(s) between two branches (add --all to spot criss-cross merges)
git merge-base --all main feat/a
# 9abb78641d2e5c7a8b9c0d1e2f3a4b5c6d7e8f9a

# Merge while auto-resolving only conflicting hunks in favor of incoming branch
git merge -X theirs feat/a

# Fold all feature commits into staged changes without creating a merge commit
git merge --squash feat/a
git commit -m "feat: configure port 3000"
```

- **Strength — `ort` runs merges entirely in memory without touching the working tree until the final write** That also powers `git merge-tree --write-tree A B`, allowing servers and CI to test whether two branches conflict without checking anything out!
- **Weakness — `git merge --squash` breaks branch-ancestry tracking** Because the resulting commit has only one parent, Git does not know `feat/a` was merged — delete `feat/a` immediately after squash-merging so nobody keeps committing to it and hitting giant conflicts later.

> **Interview**
>
> Interviewers ask: *"What is the difference between `git merge -s ours` and `git merge -X ours`?"* `-s ours` throws away the entire incoming branch's tree (even non-conflicting files). `-X ours` merges non-conflicting changes from both branches and breaks ties in our favor only on conflicting hunks.

**Interview question**

*How can a CI script check whether `feat/a` merges cleanly into `main` without modifying the working tree or index?*

Use `git merge-tree --write-tree main feat/a` (Git 2.38+). Exit code `0` means a clean merge; exit code `1` means conflicts and prints the conflicting paths.

**Answer — dry-run merge in memory**

```bash
git merge-tree --write-tree main feat/a
# (exit 0 + tree hash if clean; exit 1 + CONFLICT lines if conflicted)
```

**Interview question**

*What is a criss-cross merge, and how does `ort` handle it?*

When two branches repeatedly merge subsets of each other, they end up with *two* equally recent common ancestors. `ort` recursively merges those two ancestors first into a temporary virtual merge base, then runs the three-way merge against that virtual base.

**Answer — check if two branches have multiple merge bases**

```bash
git merge-base --all branchA branchB | wc -l
# 1
```

<a id="27-rerere-and-conflict-styles"></a>

## 27. `diff3`/`zdiff3` Conflict Styles and `git rerere`

- **Conflict style** `merge.conflictStyle = zdiff3` <!-- great -->
- **Auto-replay** `rerere.enabled = true` <!-- great -->
- **Cache path** `.git/rr-cache/` <!-- good -->

Two config lines transform painful merge and rebase conflicts into something manageable. First, **`merge.conflictStyle = zdiff3`** adds a middle `|||||||` section showing the **common ancestor (base)** alongside `HEAD` and the incoming branch, while trimming identical prefix/suffix lines so you immediately see *what each side actually changed*. Second, **`git rerere`** (*Reuse Recorded Resolution*) remembers how you resolved a conflict hunk and automatically replays that exact resolution whenever the same conflict appears again during a long rebase or repeated test merge.

> **Analogy** 🧠
>
> **Picture it — muscle memory for conflict resolution**
>
> Without `rerere`, rebasing a 10-commit branch or aborting and retrying a merge forces you to solve the exact same conflict repeatedly. With `rerere`, Git fingerprints the conflict ("preimage") and your fix ("postimage") inside `.git/rr-cache/` and applies your fix automatically next time.

> **Interactive animation:** `rerere-flow` — rendered by the page script in the HTML version.

### Turn both on globally right now

```ini
[merge]
    conflictStyle = zdiff3
[rerere]
    enabled = true
    autoUpdate = true
```

```bash
git merge feat/a
# Auto-merging cfg.txt
# CONFLICT (content): Merge conflict in cfg.txt
# Recorded preimage for 'cfg.txt'
# Automatic merge failed; fix conflicts and then commit the result.

cat cfg.txt
# <<<<<<< HEAD
# port = 4000
# ||||||| 9abb786
# port = 8080
# =======
# port = 3000
# >>>>>>> feat/a

# Resolve, stage, and commit — rerere records the postimage automatically
printf 'port = 4000\n' > cfg.txt
git add cfg.txt
git commit --no-edit
# Recorded resolution for 'cfg.txt'.
# [main 1feaece] Merge branch 'feat/a'
```

### Managing recorded resolutions

If you recorded a *wrong* resolution and want `rerere` to forget it for a file:

```bash
# Forget the recorded resolution for cfg.txt
git rerere forget cfg.txt

# Inspect what rerere would auto-resolve right now
git rerere diff
```

- **Strength — `zdiff3` eliminates guesswork on 3-way edits** Seeing `port = 8080` in the middle tells you instantly that `HEAD` changed 8080→4000 while `feat/a` changed 8080→3000, rather than wondering which side added or deleted a line.
- **Weakness — `rerere.autoUpdate = true` stages auto-resolved files immediately** If you prefer to review `rerere`'s replayed fix before staging it, leave `autoUpdate = false` and inspect `git diff` first.

> **Interview**
>
> Interviewers ask: *"Why is `zdiff3` better than default 2-way conflict markers?"* Default `merge` markers hide the original base text, making it impossible to distinguish whether side A added a line or side B deleted it. `zdiff3` shows the base (`|||||||`) and shrinks the conflict block by factoring out common surrounding lines.

**Interview question**

*You enabled `rerere`, resolved a conflict incorrectly during a rebase, aborted the rebase, and now every time you retry the rebase Git auto-applies your bad resolution. How do you clear it?*

When paused on the conflict, run `git rerere forget <path>` to erase the cached resolution for that conflict fingerprint, then re-resolve it cleanly.

**Answer — erase a bad rerere resolution**

```bash
git rerere forget cfg.txt
git checkout --conflict=zdiff3 cfg.txt
```

**Interview question**

*Can you temporarily view `zdiff3` markers on a single conflicted file even if you haven't set `merge.conflictStyle = zdiff3` globally?*

Yes — run `git checkout --conflict=zdiff3 <file>` (or `git restore --conflict=zdiff3 --merge <file>`) to rewrite the file's conflict markers from the index stages `:1:`, `:2:`, and `:3:`.

**Answer — re-render conflict markers with base context**

```bash
git checkout --conflict=zdiff3 cfg.txt
```

<a id="28-interactive-rebase-and-autosquash"></a>

## 28. Interactive Rebase, `fixup!`, `--autosquash`, and `--exec`

- **Tidy history** `git rebase -i <base>` <!-- great -->
- **Auto-fold fixes** `git commit --fixup=<hash>` <!-- great -->
- **Verify every commit** `git rebase --exec "pytest"` <!-- great -->

Interactive rebase (`git rebase -i`) turns your private feature branch's messy "wip", "fix typo", and "forgot file" commits into a clean, reviewable story before you open a PR. Combined with **`--fixup` + `--autosquash`** (which automatically reorders and folds review fixes into the exact commit they belong to) and **`--exec`** (which runs your test suite after *every* single replayed commit), you can guarantee that every commit in your PR compiles and passes tests.

> **Analogy** 🎬
>
> **Picture it — a film editor's cut list**
>
> Interactive rebase opens a script listing every scene (commit) in your branch. You reorder scenes, merge two short takes into one (`squash`/`fixup`), rewrite a title card (`reword`), pause to split a scene in two (`edit`), or cut a blooper (`drop`).

> **Interactive animation:** `interactive-rebase` — rendered by the page script in the HTML version.

### The todo-list verbs

1. `pick` (`p`) — keep commit as-is.
2. `reword` (`r`) — keep changes, edit commit message.
3. `edit` (`e`) — pause after applying so you can amend or split the commit.
4. `squash` (`s`) — fold into previous commit and combine messages.
5. `fixup` (`f`) — fold into previous commit and discard this commit's message.
6. `drop` (`d`) — delete the commit completely.
7. `exec` (`x`) — run a shell command; pause rebase if it exits non-zero.

### The `--fixup` + `--autosquash` workflow

```bash
# While addressing PR feedback on an earlier commit (e.g., 4160422):
git commit --fixup=4160422
# [feat/rate 8c1d9e0] fixup! feat: raise rate to 20%

# Automatically move and mark every fixup! commit right beneath its target
git rebase -i --autosquash main
# (opens todo list with 'fixup 8c1d9e0 fixup! feat: raise rate to 20%' already placed!)

# Run tests on EVERY commit in the branch automatically
git rebase main --exec "pytest -q"
# Executing: pytest -q
# 1 passed in 0.04s
# Successfully rebased and updated refs/heads/feat/rate.
```

- **Strength — `rebase.autoSquash = true` + `--exec` turns messy WIP branches into bisectable, review-ready commit series** Reviewers love small, self-contained commits where every step passes CI.
- **Weakness — splitting a commit (`edit`) mid-rebase requires remembering `git reset HEAD~1`** When paused on `edit`, you uncommit the paused commit into the working tree (`git reset HEAD~1`), make two smaller commits, and run `git rebase --continue`.

> **Interview**
>
> Interviewers ask: *"How do you ensure that every single commit in a 6-commit PR builds and passes tests — not just the final tip commit?"* Run `git rebase main --exec "npm test"` (or `pytest`). Git replays each commit one by one and stops immediately on any commit whose test command returns a non-zero exit code.

**Interview question**

*How do you split commit #2 of a 4-commit unpushed branch into two separate commits?*

Run `git rebase -i HEAD~4`, change commit #2's verb from `pick` to `edit`, save and close. When Git pauses at commit #2, run `git reset HEAD~1` (keeps its edits in the working tree), stage and commit the first half, stage and commit the second half, and run `git rebase --continue`.

**Answer — split a historical commit mid-rebase**

```bash
git rebase -i HEAD~4          # mark target commit as 'edit'
git reset HEAD~1              # unpack it into working tree
git add file_a.py && git commit -m "feat: part one"
git add file_b.py && git commit -m "feat: part two"
git rebase --continue
```

**Interview question**

*What does `git commit --fixup=amend:<hash>` (Git 2.32+) do differently from `git commit --fixup=<hash>`?*

Plain `--fixup` discards the fixup commit's message during `--autosquash`. `--fixup=amend:<hash>` (or `reword:<hash>`) replaces the target commit's message too when `--autosquash` runs.

**Answer — enable autosquash by default**

```bash
git config --global rebase.autoSquash true
```

<a id="29-rebase-onto-and-update-refs"></a>

## 29. `rebase --onto`, Stacked Branches (`--update-refs`), and History Surgery

- **Transplant range** `git rebase --onto <new> <old> <tip>` <!-- great -->
- **Stacked branches** `git rebase --update-refs` <!-- great -->
- **Range meaning** `excludes <old>, includes <tip>` <!-- ok -->

Sometimes you branched `feat/ui` off `feat/api` (because `ui` needed the API endpoints), and then `feat/api` got squash-merged into `main`. A plain `git rebase main` on `feat/ui` will try to replay all of `feat/api`'s old commits again and hit massive conflicts. **`git rebase --onto main feat/api feat/ui`** solves this cleanly: it tells Git *"take only the commits strictly after `feat/api` up to `feat/ui`, and transplant them onto `main`."* And when you maintain a stack of dependent PR branches (`part1` → `part2` → `part3`), **`git rebase --update-refs`** (Git 2.38+) moves all intermediate branch pointers automatically in one rebase!

> **Analogy** 🌿
>
> **Picture it — grafting a branch onto a new trunk**
>
> Plain `git rebase` moves the whole bough from where it forked. `git rebase --onto` makes a precise pruning cut at `<old-base>` and grafts only the upper twig onto `<new-base>`.

> **Interactive animation:** `rebase-onto` — rendered by the page script in the HTML version.

### Reading the three-argument `--onto` syntax

Read `git rebase --onto <new-base> <old-base> <branch>` as:
**"Take the commits in `<old-base>..<branch>` and replay them onto `<new-base>`."**

```bash
# feat/api was squash-merged into main; transplant ONLY feat/ui's commits onto main
git rebase --onto main feat/api feat/ui
# Successfully rebased and updated refs/heads/feat/ui.

# Remove a single bad commit (C2) from the middle of a branch without opening an editor
git rebase --onto C2~1 C2 HEAD
```

### Stacked branches with `--update-refs`

Suppose `main` → `feat/db` → `feat/api` → `feat/ui`. If you rebase `feat/ui` onto an updated `main` without `--update-refs`, `feat/db` and `feat/api` stay stranded on the old commits. With `--update-refs` (or `rebase.updateRefs = true`), Git updates all three branch pointers in lockstep!

```bash
# Enable stacked-branch pointer updates globally
git config --global rebase.updateRefs true

# Rebase the top of the stack onto main — intermediate branches move automatically!
git switch feat/ui
git rebase main
# Successfully rebased and updated refs/heads/feat/ui.
# Updated the following refs with --update-refs:
# 	refs/heads/feat/db
# 	refs/heads/feat/api
```

- **Strength — `--update-refs` makes stacked PR workflows native in Git** No more manually rebasing and re-pointing 4 dependent branches one by one.
- **Weakness — getting `<old-base>` off by one commit in `--onto` drops or duplicates a commit** Always inspect `git log --oneline <old-base>..<branch>` *before* running `--onto` to verify the exact list of commits that will be transplanted.

> **Interview**
>
> Interviewers ask: *"Branch B was created from Branch A. Branch A was squash-merged into `main`. What happens if you run `git rebase main` on Branch B, and how should you do it instead?"* Plain `git rebase main` replays Branch A's original commits on top of the squash commit, causing duplicate conflicts. Run `git rebase --onto main branchA branchB` to transplant only Branch B's commits.

**Interview question**

*Before running `git rebase --onto main feat/api feat/ui`, how do you preview the exact commits that will be moved?*

Run `git log --oneline feat/api..feat/ui`. That two-dot range is the exact set of commits `--onto` will replay.

**Answer — preview commits before transplanting**

```bash
git log --oneline feat/api..feat/ui
# 7b3e1a9 (feat/ui) feat(ui): render payment form
# 2c9f4d0 feat(ui): wire API client
```

**Interview question**

*How do you preserve merge commits inside a branch when rebasing it onto a new base?*

Pass `--rebase-merges` (`git rebase --rebase-merges main`). Without it, `rebase` linearizes and flattens merge commits.

**Answer — rebase while keeping internal merge topology**

```bash
git rebase --rebase-merges main
```

<a id="30-patches-format-patch-and-am"></a>

## 30. Patches, `format-patch`, `am`, and `apply`

- **Export commits** `git format-patch` <!-- great -->
- **Import commits** `git am` <!-- great -->
- **Apply raw diff** `git apply` <!-- ok -->

Before GitHub existed, Git was built to exchange commits over email (and projects like the Linux kernel and Git itself still work this way). Even on modern teams, patches are indispensable when moving commits across air-gapped networks, forks without push access, or two unrelated repositories. **`git format-patch`** exports each commit as an `.patch` mailbox file preserving author, date, and full commit message; **`git am`** (*apply mailbox*) imports those files back as real commits. By contrast, **`git apply`** applies a plain diff directly to your working tree without creating a commit.

> **Analogy** ✉️
>
> **Picture it — exporting sealed letters vs photocopied loose pages**
>
> `git format-patch` + `git am` mails complete sealed commit envelopes (author, timestamp, message, and diff). `git diff` + `git apply` hands over a loose diff sheet with no commit metadata attached.

```bash
# Export the last 1 commit on feat/a as a patch file
git format-patch -1 feat/a --stdout | head -n 12
# From 65dd78ff1a9e1b829e1abd0b8fba4cf741ffc490 Mon Sep 17 00:00:00 2001
# From: Ada Lovelace <ada@example.com>
# Date: Sat, 10 Jan 2026 11:00:00 +0000
# Subject: [PATCH] feat: port 3000
#
# ---
#  cfg.txt | 2 +-
#  1 file changed, 1 insertion(+), 1 deletion(-)

# Apply a series of patch files with three-way fallback (-3) if context drifted
git am -3 0001-feat-port-3000.patch
# Applying: feat: port 3000

# Dry-run a plain diff before touching the working tree
git apply --check changes.diff
```

- **Strength — `git am -3` falls back to a three-way merge when patch context lines have drifted** If the patch's blob hashes exist in your repo, `-3` resolves minor line-offset mismatches cleanly instead of rejecting the hunk.
- **Weakness — `git apply` is all-or-nothing and produces no commit** If even one hunk fails to apply, `git apply` aborts cleanly (unless you pass `--reject`, which writes `.rej` files).

> **Interview**
>
> Interviewers ask: *"When would you use `git format-patch` + `git am` instead of `git diff` + `git apply`?"* Whenever you want to preserve commit boundaries, author attribution, timestamps, and commit messages across a series of commits (for example, moving 5 commits across an air-gapped environment).

**Interview question**

*You want to send a teammate all commits on your `feat/fix` branch that are not on `main` as numbered `.patch` files inside a `patches/` directory. What command creates them?*

Run `git format-patch main..feat/fix -o patches/`.

**Answer — export a branch range as numbered patch files**

```bash
git format-patch main..feat/fix -o patches/
# patches/0001-feat-port-3000.patch
```

**Interview question**

*You ran `git am` on a 3-patch series and patch #2 failed with a conflict. How do you finish or abort?*

Either resolve the conflict, `git add` the file, and run `git am --continue`, or cancel the entire series with `git am --abort`.

**Answer — continue or abort `git am`**

```bash
git am --abort   # restores repo to pre-am state
```

<a id="31-reflog-internals-and-dangling-recovery"></a>

## 31. Reflog Expiration, `fsck --lost-found`, and Dangling Object Recovery

- **Reflog logs** `.git/logs/HEAD` <!-- good -->
- **Find orphans** `git fsck --lost-found` <!-- great -->
- **GC grace** `gc.pruneExpire (2 weeks)` <!-- ok -->

In §14 you used `git reflog` to jump back after a bad reset or rebase. What if the reflog itself was expired, or you staged a file with `git add`, never committed it, and then accidentally ran `git reset --hard`? Because `git add` already wrote a **blob** into `.git/objects/`, that file is *still on disk* as a **dangling blob** until `git gc` prunes unreachable objects (default grace period: 2 weeks). **`git fsck --lost-found`** scans `.git/objects/` for every unreachable commit and blob and dumps them into `.git/lost-found/` so you can inspect and recover them!

> **Analogy** 🤿
>
> **Picture it — diving into the vault after the index cards were shredded**
>
> Deleting a branch or expiring the reflog removes the pointer, not the objects in `.git/objects/`. Until garbage collection empties the vault, `git fsck --lost-found` fishes every unreferenced commit and staged file back to the surface.

### Recovering a staged-but-never-committed file

```bash
# Find all unreachable (dangling) commits and blobs in .git/objects
git fsck --full --no-reflogs --unreachable --lost-found
# Checking object directories: 100% (256/256), done.
# dangling blob 3b18e512dba79e4c8300dd08aeb37f8e728b8dad
# dangling commit 9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b

# Inspect recovered dangling commits by date
git log --oneline --no-walk $(git fsck --lost-found 2>/dev/null | awk '/dangling commit/{print $3}')
# 9a8b7c6 wip: payment retry logic

# Search recovered dangling blobs in .git/lost-found/other/ for a known snippet
grep -rn "retry_backoff" .git/lost-found/other/
```

### Reflog expiration defaults

1. `gc.reflogExpire` = **90 days** (entries reachable from the ref's current tip).
2. `gc.reflogExpireUnreachable` = **30 days** (entries from resets, amended commits, and rebases).
3. `gc.pruneExpire` = **2 weeks** (time an unreachable loose object stays on disk before `git gc` deletes it).

- **Strength — even an accidental `git add` followed by `git reset --hard` is recoverable** Once bytes enter `.git/objects/`, they survive until pruned by `git gc`.
- **Weakness — `git gc --prune=now` deletes unreachable objects immediately** Never run `--prune=now` while you are still trying to recover lost work.

> **Interview**
>
> Interviewers ask: *"You wrote 200 lines in a new file, ran `git add new.py`, then accidentally ran `git reset --hard` before committing. Is the file lost forever?"* No! `git add` hashed and wrote the file as a loose blob in `.git/objects/`. Running `git fsck --lost-found` writes every dangling blob to `.git/lost-found/other/`, where you can grep for a known line and copy the file right back.

**Interview question**

*How do you recover a branch you accidentally force-deleted with `git branch -D feat/x`?*

Look up its last commit hash in `git reflog` (or `git fsck --lost-found` if the reflog expired) and recreate the branch pointer with `git switch -c feat/x <hash>`.

**Answer — recreate a force-deleted branch**

```bash
git reflog | grep "feat/x" | head -n 3
# 4160422 HEAD@{4}: checkout: moving from feat/x to main

git switch -c feat/x 4160422
# Switched to a new branch 'feat/x'
```

**Interview question**

*Where on disk does Git store the reflog for a specific branch like `main`?*

In `.git/logs/refs/heads/main` (and `HEAD`'s global trail in `.git/logs/HEAD`), which you can read with `git reflog show main`.

**Answer — inspect branch-specific reflog**

```bash
git reflog show main -n 3
# 1feaece (HEAD -> main) main@{0}: merge feat/a: Merge made by the 'ort' strategy.
# 7c8a9b0 main@{1}: commit: feat: port 4000
# 9abb786 main@{2}: commit (initial): init: port 8080
```

<a id="unit-8"></a>

## Unit 8 — Remotes, Collaboration & Team Workflows

How remotes actually map references via refspecs, safer force-pushing, choosing a branching strategy that fits your team's release cadence, and automating quality gates with Git hooks.

<a id="32-remote-model-and-refspecs"></a>

## 32. The Remote Model, Fetch/Push Refspecs, and Pruning

- **Refspec syntax** `[+]<src>:<dst>` <!-- great -->
- **Leading `+`** `allow non-fast-forward` <!-- ok -->
- **Delete remote ref** `git push origin :<branch>` <!-- good -->

In §12 you used `git fetch` and `git push`. Under the hood, every remote is just two lines in `.git/config`: a `url` and a **refspec** (`+refs/heads/*:refs/remotes/origin/*`) that tells Git how to map branch names on the remote to namespaces in your local `.git/refs/`. The leading `+` means "update even if it is not a fast-forward" — which is why `git fetch` can safely overwrite `origin/main` when someone force-pushes, while `git push` omits `+` by default so you cannot accidentally clobber teammates' commits.

> **Analogy** 🗺️
>
> **Picture it — a customs translation table**
>
> A refspec is the mapping rule between two airports: "every branch under the server's `refs/heads/*` lands in my local `refs/remotes/origin/*` namespace." You can write custom refspecs to fetch GitHub pull requests (`refs/pull/*/head`) directly into your local repo!

> **Interactive animation:** `remote-model` — rendered by the page script in the HTML version.

### Inspecting and customizing refspecs

```bash
# View how origin is configured in .git/config
git config --get-regexp '^remote\.origin\.'
# remote.origin.url https://github.com/org/repo.git
# remote.origin.fetch +refs/heads/*:refs/remotes/origin/*

# Fetch a single GitHub PR (#42) locally without adding a fork remote
git fetch origin pull/42/head:pr-42
# From https://github.com/org/repo.git
#  * [new ref]         refs/pull/42/head -> pr-42

# Push a local branch to a differently named remote branch
git push origin local-name:remote-name

# Delete a remote branch (empty <src> means "push nothing to <dst>")
git push origin :old-feature
# (equivalent to: git push origin --delete old-feature)
```

### Pruning stale remote-tracking branches

When a teammate deletes `feat/login` on GitHub, your local `origin/feat/login` stays around forever unless you prune it.

```bash
git fetch --prune          # or set: git config --global fetch.prune true
```

- **Strength — refspecs let you fetch PRs, notes, or specific release branches without cloning everything** Adding `fetch = +refs/pull/*/head:refs/remotes/origin/pr/*` lets you check out any PR with `git switch --detach origin/pr/42`.
- **Weakness — `fetch.prune` does NOT delete your local branches** It only removes stale `origin/*` tracking refs; you still delete merged local branches yourself (`git branch -d`).

> **Interview**
>
> Interviewers ask: *"What does the `+` in `+refs/heads/*:refs/remotes/origin/*` mean?"* It authorizes non-fast-forward updates during `git fetch`, ensuring your local `origin/*` mirrors stay accurate even if a remote branch was rebased or force-pushed.

**Interview question**

*You work on an open-source fork where `origin` is your fork and `upstream` is the original repository. How do you sync your local `main` with `upstream/main` cleanly?*

Add `upstream`, fetch it, fast-forward your local `main` to `upstream/main`, and push to `origin`.

**Answer — sync a fork with upstream**

```bash
git remote add upstream https://github.com/original/repo.git
git fetch upstream
git switch main
git merge --ff-only upstream/main
git push origin main
```

**Interview question**

*How do you inspect all branches and tags currently on a remote server without downloading any commit objects?*

Run `git ls-remote origin`.

**Answer — list remote refs without fetching**

```bash
git ls-remote --heads origin
# 888531b1873db660c3b87db6cfb695e075e66dd3	refs/heads/main
```

<a id="33-tracking-branches-and-push-policies"></a>

## 33. Tracking Branches, `push.default`, `--force-with-lease`, and `--force-if-includes`

- **Safe force push** `--force-with-lease` <!-- great -->
- **Extra safety** `--force-if-includes` <!-- great -->
- **Auto-upstream** `push.autoSetupRemote = true` <!-- good -->

When you rebase your own PR branch (§10, §28), a normal `git push` is rejected because the commit hashes changed. Reaching for `git push --force` (`-f`) is dangerous: if a teammate (or a CI bot) pushed a commit to your PR branch five seconds earlier, `--force` silently overwrites their commit. **`--force-with-lease`** tells the server *"only accept my force-push if the remote branch is still at the exact hash my local `origin/<branch>` thinks it is."* Pairing it with **`--force-if-includes`** (Git 2.30+) adds a second check: that remote tip must actually appear in your local reflog — blocking the race where a background IDE `git fetch` silently updated `origin/<branch>` without you seeing it!

> **Analogy** 🔒
>
> **Picture it — optimistic concurrency (compare-and-swap) for Git**
>
> `--force` is blindly overwriting a database row. `--force-with-lease` is `UPDATE ... WHERE version = 42`: if someone else updated it to version 43 behind your back, your write is rejected instead of clobbering their work.

### Safe force-pushing after a rebase

```bash
# Always prefer --force-with-lease --force-if-includes over bare --force
git push --force-with-lease --force-if-includes
# To https://github.com/org/repo.git
#  + 4160422...9d8a1c3 feat/rate -> feat/rate (forced update)

# If someone else pushed while you were rebasing, Git protects their commit:
# ! [rejected]        feat/rate -> feat/rate (stale info)
```

### Understanding `push.default` and upstream config

1. `simple` (default since Git 2.0): pushes the current branch to its configured upstream *only* if both have the same name.
2. `current`: pushes the current branch to a remote branch of the same name (handy with `push.autoSetupRemote = true`).
3. `git branch -u origin/main`: explicitly sets or changes the upstream tracking branch of `HEAD`.

```bash
# Inspect tracking relationship in .git/config
git config --get-regexp '^branch\.main\.'
# branch.main.remote origin
# branch.main.merge refs/heads/main
```

- **Strength — `--force-with-lease --force-if-includes` makes rebasing PR branches safe even in IDEs that auto-fetch** You can alias it (`git config --global alias.pushf "push --force-with-lease --force-if-includes"`).
- **Weakness — `--force-with-lease` alone can be fooled by background `git fetch`** If VS Code or a cron job ran `git fetch` in the background, your local `origin/feat` moved forward without you noticing — which is exactly why `--force-if-includes` was added.

> **Interview**
>
> Interviewers ask: *"Why is `git push --force-with-lease` still vulnerable to a subtle race condition, and how does `--force-if-includes` close it?"* If an IDE runs `git fetch` in the background, `origin/feat` silently advances to the teammate's new commit, so `--force-with-lease` sees a match and overwrites it anyway. `--force-if-includes` verifies that the remote's tip commit was actually integrated into your local branch's reflog before allowing the force-push.

**Interview question**

*You created a local branch `feat/search` and want to push it to `origin` without typing `-u origin feat/search` every time. What single Git 2.37+ config setting automates this?*

Set `git config --global push.autoSetupRemote true`.

**Answer — enable automatic upstream tracking on first push**

```bash
git config --global push.autoSetupRemote true
git push   # automatically creates origin/feat/search and sets upstream
```

**Interview question**

*How do you check how many commits your local branch is ahead of and behind its upstream in a machine-readable way?*

Use `git rev-list --left-right --count HEAD...@{upstream}`.

**Answer — count ahead/behind commits**

```bash
git rev-list --left-right --count HEAD...@{upstream}
# 0	0
```

<a id="34-branching-strategies-and-pr-workflows"></a>

## 34. Branching Strategies (Trunk-Based, GitHub Flow, Git Flow) and PR Hygiene

- **Web / SaaS default** `Trunk-Based / GitHub Flow` <!-- great -->
- **Versioned releases** `Release Branches` <!-- good -->
- **Legacy / heavy** `Git Flow` <!-- ok -->

Git imposes no workflow on your team — a branch is just a pointer. The three classic team models differ mainly in **how long branches live** and **how releases are cut**. Modern high-performing teams overwhelmingly favor **Trunk-Based Development** (short-lived feature branches lasting hours to 2 days, merged continuously into `main` behind feature flags) over **Git Flow** (long-lived `develop`, `release/*`, and `hotfix/*` branches that accumulate merge pain).

> **Analogy** 🚦
>
> **Picture it — continuous conveyor belt vs monthly cargo ship**
>
> Trunk-Based Development ships tiny, low-risk packages onto `main` continuously (using feature flags to hide unfinished UI). Git Flow stacks weeks of changes onto a separate `develop` dock and tries to load the whole ship at once on release day.

> **Interactive animation:** `branching-strategies` — rendered by the page script in the HTML version.

### Comparing the three main workflows

1. **Trunk-Based Development (TBD):** Every engineer branches from `main` for ≤1–2 days, merges via small PRs, keeps `main` always deployable, and hides incomplete features behind runtime feature flags. Best for SaaS, microservices, and CI/CD.
2. **GitHub Flow:** Essentially TBD with mandatory PR review + CI checks before merging into `main`, and deploying from `main` (or tags on `main`).
3. **Release-Branch Flow (e.g., Kubernetes, Linux, mobile apps):** Develop on `main`; when cutting `v2.4`, create a `release/2.4` branch; fix bugs on `main` first and `git cherry-pick -x` them to `release/2.4` ("upstream-first").
4. **Git Flow:** Permanent `main` + `develop` + `feature/*` + `release/*` + `hotfix/*`. High ceremony; usually overkill unless you strictly maintain multiple scheduled long-term versions without CI/CD.

### Choosing a PR merge button: Merge vs Squash vs Rebase

1. **Squash and merge:** Turns a noisy PR into one clean commit on `main`. Great default for teams with varied Git skill; keep PRs small so one squashed commit stays cohesive.
2. **Rebase and merge:** Keeps individual atomic commits linearly on `main` without merge commits. Best when engineers curate clean commits (§28).
3. **Create a merge commit (`--no-ff`):** Preserves full branch topology and allows reverting an entire multi-commit PR with one `git revert -m 1`.

- **Strength — short-lived branches + feature flags shrink merge conflicts to near zero** Integrating daily means branches never drift weeks apart.
- **Weakness — long-lived `develop` or feature branches cause "merge hell"** Two branches diverging for three weeks routinely collide on shared configs, migrations, and refactors.

> **Interview**
>
> Interviewers ask: *"Why do most modern SaaS teams prefer Trunk-Based Development over Git Flow?"* Long-lived branches delay integration, causing large merge conflicts, slow feedback loops, and risky "big bang" releases. Trunk-Based Development integrates small changes daily into an always-deployable `main`, decoupling deployment from feature release via feature flags.

**Interview question**

*Your team ships an on-premise enterprise product where customers run `v1.8` and `v1.9` simultaneously. A security bug is found in `v1.8`. Should you fix it on `release/1.8` first or on `main` first?*

Fix it on `main` first ("upstream-first"), then `git cherry-pick -x` the fix into `release/1.9` and `release/1.8`. Fixing on `release/1.8` first risks forgetting to port it to `main`, causing the vulnerability to reappear in `v2.0`!

**Answer — upstream-first backport workflow**

```bash
# After fixing and merging commit 9a1b2c3 on main:
git switch release/1.8
git cherry-pick -x 9a1b2c3
```

**Interview question**

*Why should you delete a feature branch immediately after squash-merging it into `main`?*

Because squash-merging creates a single new commit on `main` with no parent link to the feature branch. If someone keeps committing on the old feature branch and merges it again later, Git replays all previously squashed changes and triggers severe conflicts.

**Answer — prune merged branches locally**

```bash
git branch -d feat/completed   # or -D after a squash merge
```

<a id="35-hooks-and-automation"></a>

## 35. Client & Server Hooks, `core.hooksPath`, and CI Automation

- **Local hooks** `pre-commit, commit-msg, pre-push` <!-- good -->
- **Shared hooks** `git config core.hooksPath .githooks` <!-- great -->
- **Enforcement** `server hooks / CI only` <!-- bad -->

Git hooks are executable scripts triggered automatically around lifecycle events like committing, pushing, or receiving commits on a server. By default they live in `.git/hooks/` (which is **not** version-controlled or cloned). To share hooks across a team, commit them into a `.githooks/` directory and point **`core.hooksPath`** at it — or use a framework like `pre-commit`. Crucially, client-side hooks are a **convenience**, never a security boundary, because any user can bypass them with `git commit --no-verify`.

> **Analogy** 🚧
>
> **Picture it — a spell-checker on your laptop vs airport security**
>
> Client-side hooks (`pre-commit`, `pre-push`) are a spell-checker that catches typos before you push. Server-side hooks (`pre-receive`, `update`) and CI branch protection are airport security — nobody can bypass them with `--no-verify`.

### The most useful client & server hooks

1. **`pre-commit`** (client): runs before the commit message editor opens; lints/formats staged files (exit non-zero aborts commit).
2. **`commit-msg`** (client): validates the commit message (e.g., Conventional Commits format or ticket ID).
3. **`pre-push`** (client): runs fast unit tests before uploading commits to the remote.
4. **`pre-receive`** (server): receives all `<old-sha> <new-sha> <ref>` lines on stdin; rejects the entire push if any policy fails (e.g., leaked secret, unsigned commit, force-push to `main`).

```bash
# Share version-controlled hooks across a team using core.hooksPath
git config core.hooksPath .githooks

# Example .githooks/pre-commit (must be chmod +x)
cat .githooks/pre-commit
# #!/usr/bin/env bash
# set -euo pipefail
# # Check ONLY staged Python files, never unstaged working-tree edits!
# staged=$(git diff --cached --name-only --diff-filter=ACM -- '*.py')
# [ -z "$staged" ] && exit 0
# ruff check $staged
```

- **Strength — fast local hooks catch lint errors and secrets in <1 second instead of waiting 10 minutes for CI** Developers fix issues while context is fresh.
- **Weakness — slow `pre-commit` hooks train developers to reflexively type `--no-verify`** Keep `pre-commit` under 2–3 seconds by running only on staged files (`git diff --cached --name-only`); move slow tests to `pre-push` or CI.

> **Interview**
>
> Interviewers ask: *"Why is running a linter on the working tree inside a `pre-commit` hook buggy when a developer uses `git add -p`?"* Because the working tree may contain unstaged edits that are *not* part of the commit! A proper `pre-commit` hook inspects staged content (or uses `git stash push --keep-index` / `pre-commit` framework) so unstaged edits don't cause false failures or get accidentally formatted.

**Interview question**

*Can client-side Git hooks guarantee that no secrets or unformatted code ever reach `main`?*

No. Client hooks are not automatically installed on `git clone` and can be skipped anytime with `git commit --no-verify` or `git push --no-verify`. Real enforcement must happen server-side (GitHub/GitLab branch protection + required CI checks, or `pre-receive` server hooks).

**Answer — test a commit while explicitly bypassing local hooks (emergency only)**

```bash
git commit --no-verify -m "wip: checkpoint before travel"
```

**Interview question**

*How do you make a hook script executable in Git so teammates who clone the repo don't have to run `chmod +x` manually?*

Commit it with mode `100755` (`chmod +x .githooks/pre-commit && git add .githooks/pre-commit`), which Git preserves across clones.

**Answer — verify hook executable mode in Git**

```bash
git ls-files --stage .githooks/pre-commit
# 100755 9c8b7a6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b 0	.githooks/pre-commit
```

<a id="unit-9"></a>

## Unit 9 — Power Tools, Scaling, Maintenance & Security

Binary-searching regressions automatically with `bisect`, parallel checkouts with `worktree`, scaling giant monorepos, packfile and commit-graph internals, cryptographic commit signing and secret scrubbing, plus the complete Cheat Sheet and Decision Playbook.

<a id="36-bisect-and-automated-bug-hunting"></a>

## 36. `git bisect` and Automated Bug Hunting (`bisect run`)

- **Complexity** `O(log N) steps` <!-- great -->
- **1,000 commits** `~10 checks` <!-- great -->
- **Untestable commit** `exit 125 (skip)` <!-- ok -->

When a bug appeared somewhere in the last 1,000 commits, reading diffs by hand takes hours. **`git bisect`** performs a **binary search over the commit DAG**: you tell Git one known `bad` commit (usually `HEAD`) and one known `good` older commit (like last week's release tag), and Git checks out the midpoint repeatedly until it pinpoints the exact commit that introduced the regression in $\lceil \log_2 N \rceil$ steps. Better still, **`git bisect run <script>`** automates the entire search while you grab coffee!

> **Analogy** 🔎
>
> **Picture it — finding a torn page in a 1,000-page dictionary**
>
> Open straight to page 500. If it is intact, the tear is in 501–1,000; open to 750. After just 10 flips you are staring at the exact guilty page.

> **Interactive animation:** `bisect` — rendered by the page script in the HTML version.

### Interactive & automated `git bisect`

```bash
# Start bisecting between HEAD (bad) and v1.0.0 (good)
git bisect start HEAD v1.0.0
# Bisecting: 512 revisions left to test after this (roughly 9 steps)
# [a3f19c0] feat: optimize parser cache

# Option A — manual testing:
# git bisect good   (if test passes)
# git bisect bad    (if test fails)
# git bisect skip   (if commit fails to compile)

# Option B — fully automated with a test command!
git bisect run pytest tests/test_tax.py -q
# running 'pytest' 'tests/test_tax.py' '-q'
# ...
# 4160422 is the first bad commit
# commit 4160422
# Author: Ada Lovelace <ada@example.com>
#     feat: raise rate to 20%

# ALWAYS reset back to your original branch when done
git bisect reset
# Previous HEAD position was 4160422 feat: raise rate to 20%
# Switched to branch 'main'
```

### Exit-code contract for `git bisect run`

1. **`0`** → commit is **good**.
2. **`1`–`127` (except `125`)** → commit is **bad**.
3. **`125`** → commit **cannot be tested** (e.g., build error unrelated to the bug) → Git automatically skips it and tries a neighbor.
4. **`>127`** → abort `bisect run` immediately.

- **Strength — finds the exact culprit commit out of 10,000 commits in ~14 steps** Works for bugs, performance regressions, or even finding which commit *fixed* a bug (`git bisect start --term-old=broken --term-new=fixed`).
- **Weakness — non-building intermediate commits slow down bisecting** That is why keeping every commit buildable (`git rebase --exec`, §28) pays huge dividends months later.

> **Interview**
>
> Interviewers ask: *"How do you tell `git bisect run` to skip a commit that fails to compile without falsely marking it as 'bad'?"* Make your test script return exit code **`125`** on compile failure (e.g., `make || exit 125; ./run_test`).

**Interview question**

*You want to find which commit in the last 6 months *fixed* a memory leak (so the old commits are broken and `HEAD` is fixed). How do you use `git bisect` when "bad" is older than "good"?*

Use custom terms (`--term-old=broken --term-new=fixed`) so you don't have to mentally invert `good`/`bad`.

**Answer — bisect for a fix using custom terms**

```bash
git bisect start --term-old=broken --term-new=fixed
git bisect fixed HEAD
git bisect broken v1.0.0
```

**Interview question**

*You already know the regression only affects files under `src/billing/`. How do you make `git bisect` test far fewer commits?*

Pass pathspecs to `git bisect start`: `git bisect start HEAD v1.0.0 -- src/billing/`. Git skips commits that never touched `src/billing/`.

**Answer — path-scoped bisect**

```bash
git bisect start HEAD v1.0.0 -- src/billing/
```

<a id="37-worktrees"></a>

## 37. Parallel Checkouts with `git worktree`

- **Shared storage** `one .git/objects for all` <!-- great -->
- **Branch rule** `one branch per worktree` <!-- ok -->
- **Clean up** `git worktree remove` <!-- good -->

Ever been halfway through a large refactor when a production incident hits, forcing you to `git stash`, switch branches, rebuild dependencies, fix the bug, switch back, and `git stash pop`? **`git worktree`** eliminates that context-switch completely: it attaches **multiple independent working directories** to the *same* `.git/` object database, each checked out to a different branch simultaneously. No stashing, no duplicate clones, and commits made in one worktree are instantly visible in all others.

> **Analogy** 🖥️
>
> **Picture it — two desks sharing one filing cabinet**
>
> Instead of clearing your main desk into a cardboard box (`stash`) every time an urgent file arrives, `git worktree` sets up a second desk in the next room pointing to the exact same `.git/` filing cabinet.

> **Interactive animation:** `worktrees-flow` — rendered by the page script in the HTML version.

### Creating, listing, and removing worktrees

```bash
# Check out a new hotfix branch in a sibling directory without touching your current work
git worktree add -b hotfix/1 ../wt-hotfix main
# Preparing worktree (new branch 'hotfix/1')
# HEAD is now at 888531b init: ok

# List all active worktrees and their checked-out branches
git worktree list
# /work/local     888531b [main]
# /work/wt-hotfix 888531b [hotfix/1]

# When the hotfix is pushed, remove the temporary worktree cleanly
git worktree remove ../wt-hotfix
```

### How a linked worktree connects back to `.git/`

Inside `../wt-hotfix`, `.git` is not a directory — it is a tiny **file** containing `gitdir: /work/local/.git/worktrees/wt-hotfix`. Each worktree gets its own `HEAD` and `index`, while sharing `objects/`, `refs/`, and `config`.

- **Strength — zero-overhead parallel builds, code reviews, and agent sandboxes** Run long tests or review a colleague's PR in `../wt-review` while keeping your IDE and uncommitted edits untouched in your primary directory.
- **Weakness — Git refuses to check out the *same* branch in two worktrees at once** That prevents two working trees from silently diverging on one branch pointer; use `--detach` if you just want a read-only checkout of `main`.

> **Interview**
>
> Interviewers ask: *"Why is `git worktree` better than `git clone` for working on two branches simultaneously?"* A worktree shares `.git/objects` and `.git/refs`, taking milliseconds and minimal disk space, and commits or fetches in one worktree are immediately available to the other without pushing/pulling between local clones.

**Interview question**

*You deleted a worktree directory manually with `rm -rf ../wt-hotfix`, and now Git refuses to let you check out `hotfix/1` because it thinks it is still checked out there. How do you fix it?*

Run `git worktree prune` to clean up stale administrative metadata in `.git/worktrees/`.

**Answer — prune deleted worktree metadata**

```bash
git worktree prune -v
# Removing worktrees/wt-hotfix: gitdir file points to non-existent location
```

**Interview question**

*How do you open a second worktree at `main` just to run benchmarks without creating a throwaway branch?*

Pass `--detach` (`git worktree add --detach ../wt-bench main`).

**Answer — detached benchmark worktree**

```bash
git worktree add --detach ../wt-bench main
```

<a id="38-submodules-subtrees-and-monorepos"></a>

## 38. Submodules, Subtrees, Sparse Checkout, Partial Clone, and LFS

- **Nested repo** `git submodule (gitlink 160000)` <!-- ok -->
- **Large binaries** `Git LFS (pointer files)` <!-- good -->
- **Giant monorepos** `partial clone + sparse-checkout` <!-- great -->

Standard Git clones every file of every commit in history — which breaks down in two real-world scenarios: **multi-repo composition** (embedding one repo inside another) and **giant repositories** (gigabytes of binaries or 100,000+ monorepo files). Git provides four specialized tools for these regimes: **submodules** (pin another repo at an exact commit via mode `160000` gitlinks), **subtrees** (copy another repo's files directly into a subdirectory), **Git LFS** (replace large binaries with 130-byte pointer files fetched on demand), and **partial clone + sparse checkout** (download blobs only for the directories you actually work in!).

> **Analogy** 📦
>
> **Picture it — hyperlinking a book vs stapling a chapter vs on-demand library shelves**
>
> A **submodule** puts a bookmark ("see Library Repo @ commit `a1b2c3`") in your repo. A **subtree** photocopies that chapter straight into your binder. **Partial clone + sparse checkout** fetches only the one shelf of a massive library that your team owns.

### Submodules: the essentials

```bash
# Clone a repo AND initialize all its submodules recursively
git clone --recurse-submodules https://github.com/org/app.git

# Update submodules to the exact commit pinned by the parent repo after pulling
git submodule update --init --recursive
```

### Scaling massive monorepos: Partial Clone + Sparse Checkout

On a 50 GB monorepo, a full clone can take 30 minutes. Combining **`--filter=blob:none`** (partial clone: downloads all commits and trees, zero blobs until needed) with **`--sparse`** (cone-mode sparse checkout: populates only root files + the folders you ask for) cuts clone time to seconds!

```bash
# Blobless partial clone with sparse checkout enabled
git clone --filter=blob:none --sparse https://github.com/org/monorepo.git
cd monorepo

# Materialize ONLY the two directories your team works on
git sparse-checkout set services/payments libs/shared-auth
git sparse-checkout list
# libs/shared-auth
# services/payments
```

### Git LFS for large binary assets

```bash
git lfs install
git lfs track "*.psd" "*.onnx"
# Tracking "*.psd"
# Tracking "*.onnx"
# (commits pointer rules into .gitattributes; blobs are uploaded to LFS storage)
```

- **Strength — `--filter=blob:none --sparse` lets standard Git scale to multi-million-file monorepos** You still have full `git log` history offline, while disk and network costs stay proportional to your team's directories.
- **Weakness — submodules leave contributors in detached HEAD inside the submodule** Forgetting to push the submodule commit before pushing the parent repo breaks CI for everyone else.

> **Interview**
>
> Interviewers ask: *"What is the difference between a shallow clone (`--depth=1`) and a blobless partial clone (`--filter=blob:none`)?"* A shallow clone truncates *commit history* (breaking `git log`, `git blame`, and `git bisect`). A blobless partial clone downloads the *entire* commit and tree graph (so `log` works locally) and lazily fetches file blobs only when you check them out or diff them.

**Interview question**

*When should you choose `git subtree` over `git submodule`?*

Choose `git subtree` when downstream contributors should be able to `git clone` and build with zero extra submodule commands and you rarely push changes back upstream. Choose `git submodule` when strict version pinning and independent repo lifecycles matter.

**Answer — pull an external repo into a subdirectory with subtree**

```bash
git subtree add --prefix=vendor/lib https://github.com/org/lib.git main --squash
```

**Interview question**

*How does a Git LFS pointer file look inside `.git/objects`?*

It is a tiny 3-line text file holding the LFS spec version, the SHA-256 of the real binary, and its byte size — so Git commits stay fast even for 2 GB model weights.

**Answer — inspect a Git LFS pointer**

```text
version https://git-lfs.github.com/spec/v1
oid sha256:4d7a214614ab2935c943f9e0ff69d22eadbb8f32b1258daaa5e2ca24d17e2393
size 123450000
```

<a id="39-packfiles-gc-and-maintenance"></a>

## 39. Packfiles, Delta Compression, `gc`, Commit-Graph, and `git maintenance`

- **On-disk storage** `loose → .pack + .idx` <!-- great -->
- **Fast `log`/merge** `commit-graph file` <!-- great -->
- **Auto-upkeep** `git maintenance start` <!-- great -->

In §2 and §17 you learned that Git's *logical* model stores full snapshots, never diffs. So how does a 20-year-old repository with 1,000,000 commits fit in a few hundred megabytes? Periodically (during `git gc` or network transfers), Git bundles loose objects into a single **packfile** (`.git/objects/pack/*.pack`) plus a binary lookup index (`.idx`). Inside a packfile, Git sorts similar objects by filename and size and stores older versions as **compressed binary deltas** against the newest version — giving you the speed of snapshots for `HEAD` and the tiny disk footprint of delta compression for old history!

> **Analogy** 🗜️
>
> **Picture it — vacuum-sealing winter coats while keeping today's jacket on the hook**
>
> Loose objects are individual garments hanging in the closet. `git gc` vacuum-seals older versions into a compact `.pack` bag, storing the newest version whole so checking out `HEAD` is instant while storing older versions as tiny diffs against it.

> **Interactive animation:** `packfile` — rendered by the page script in the HTML version.

### Watching loose objects pack into a `.pack` file

```bash
# Before gc: 3 loose objects in .git/objects/
git count-objects -v
# count: 3
# size: 12
# in-pack: 0
# packs: 0

git gc --quiet

# After gc: 0 loose objects, 3 packed into 1 packfile
git count-objects -v
# count: 0
# size: 0
# in-pack: 3
# packs: 1
# size-pack: 1

# Inspect objects inside a packfile
git verify-pack -v .git/objects/pack/*.idx | head -n 4
# 888531b1873db660c3b87db6cfb695e075e66dd3 commit 169 120 12
# 9766475a4185a151dc9d56d614ffb9aaea3bfd42 blob   3 12 132
# 82c3c76131e7964d464885f3306eebf831253928 tree   35 46 144
# non delta: 3 objects
```

### Commit-graph and background `git maintenance`

On large repos, `git log --graph` and `git merge-base` used to decompress thousands of commit objects. Modern Git writes a binary **commit-graph** (`.git/objects/info/commit-graph`) with precomputed topological generation numbers, making graph walks 10–50x faster. Running **`git maintenance start`** schedules lightweight background tasks (hourly prefetch + commit-graph refresh, daily incremental repack) so you never wait on a foreground `Auto packing the repository` pause again!

```bash
# Enable background maintenance (macOS launchd / Linux systemd / Windows Task Scheduler)
git maintenance start

# Manually build or verify the commit-graph
git commit-graph write --reachable --changed-paths
```

- **Strength — newest versions are stored whole, oldest as deltas** That is the opposite of legacy VCS (CVS/SVN), which stored the *first* version whole and replayed deltas forward — making Git checkouts of `HEAD` fast forever.
- **Weakness — `git gc --aggressive` can take hours and explode RAM on giant repos** Prefer standard `git gc` or `git maintenance` unless you explicitly need to rebuild a corrupted/poorly packed repo.

> **Interview**
>
> Interviewers ask: *"If Git stores snapshots logically, why does a 10,000-commit repo not take 10,000× the size of the codebase on disk?"* Two layers of savings: identical files share one blob via content-addressing, and `git gc` delta-compresses modified versions of the same file inside packfiles (`.pack`), keeping the newest version whole and older versions as zlib-compressed deltas.

**Interview question**

*How do you find the 5 largest blobs ever committed to your repository (for example, to diagnose why `.git/` grew to 2 GB)?*

Walk `git rev-list --objects --all` piped into `git cat-file --batch-check` sorted by size.

**Answer — list the largest blobs in repo history**

```bash
git rev-list --objects --all \
  | git cat-file --batch-check='%(objecttype) %(objectname) %(objectsize) %(rest)' \
  | awk '/^blob/ {print $3, $2, $4}' | sort -n | tail -n 5
```

**Interview question**

*What does `git fsck` check, and when should you run it?*

`git fsck` verifies the cryptographic hash and structural integrity of every object in `.git/objects` and every packfile, and reports corrupted objects or dangling unreachable objects. Run it after a disk crash or when rescuing lost work.

**Answer — verify full repository integrity**

```bash
git fsck --full
# Checking object directories: 100% (256/256), done.
```

<a id="40-security-signing-and-scrubbing"></a>

## 40. Commit Signing (GPG & SSH), Verification, and Scrubbing Secrets (`git-filter-repo`)

- **SSH signing** `gpg.format = ssh` <!-- great -->
- **Verify log** `git log --show-signature` <!-- good -->
- **Scrub secrets** `git filter-repo` <!-- great -->

Because `user.name` and `user.email` in a Git commit are unverified plain text, anyone can commit as `Linus Torvalds <torvalds@linux-foundation.org>`. **Cryptographic signing** proves who actually created a commit or release tag — and modern Git (2.34+) lets you sign directly with the **SSH key you already use** (`gpg.format = ssh`), avoiding GPG keyring headaches! On the defensive side, when someone accidentally commits an API key or `.env` file, simply deleting the file in a new commit leaves the secret readable forever in history — you must **rotate the secret immediately** and scrub history with **`git filter-repo`**.

> **Analogy** 🔏
>
> **Picture it — wax seal vs shredding a leaked ledger page**
>
> Commit signing stamps a verifiable cryptographic wax seal onto every commit. Scrubbing a leaked secret with `git filter-repo` rewrites the entire ledger from scratch omitting that secret — and because someone may have already copied the old page, **rotating the credential always comes first**.

### Signing commits with SSH keys (modern, simplest setup)

```ini
# ~/.gitconfig — sign every commit and tag automatically with your SSH key
[gpg]
    format = ssh
[user]
    signingkey = ~/.ssh/id_ed25519.pub
[commit]
    gpgsign = true
[tag]
    gpgsign = true
```

```bash
# Verify signatures on recent commits
git log --show-signature -n 2
# commit 888531b1873db660c3b87db6cfb695e075e66dd3 (HEAD -> main)
# Good "git" signature for ada@example.com with ED25519 key SHA256:...
```

### Scrubbing a leaked secret from history (`git-filter-repo`)

Never use the deprecated, slow, error-prone `git filter-branch`. Install and use **`git-filter-repo`** on a fresh mirror clone:

```bash
# 1. FIRST: revoke/rotate the leaked key immediately!
# 2. Clone a fresh mirror and purge the file from EVERY commit in history
git clone --mirror https://github.com/org/repo.git
cd repo.git
git filter-repo --path .env --invert-paths

# Or replace specific secret strings across all files in history:
# git filter-repo --replace-text expressions.txt

# 3. Force-push rewritten refs and have teammates re-clone (or reset hard)
git push --force --all
git push --force --tags
```

- **Strength — SSH commit signing takes 4 config lines and integrates natively with GitHub/GitLab "Verified" badges** No GPG agent or expiring subkeys to manage.
- **Weakness — rewriting history to scrub a secret does NOT delete cached forks, CI logs, or pull-request refs on GitHub** Rotation is mandatory; `git filter-repo` is secondary hygiene.

> **Interview**
>
> Interviewers ask: *"A developer accidentally pushed an AWS secret key to a public repo 2 minutes ago. What is your exact step-by-step response?"* Step 1: **Immediately revoke and rotate the AWS key** (automated bots scrape public GitHub commits within seconds). Step 2: Audit CloudTrail for unauthorized usage. Step 3: Scrub the secret from Git history with `git filter-repo`, force-push, and ask the host to purge cached PR/commit views. Step 4: Add secret scanning (`gitleaks` / GitHub Push Protection) to prevent recurrence.

**Interview question**

*Why does `git rm .env && git commit` fail to remove a leaked secret from a repository?*

Because commits are immutable snapshots (§2). The new commit removes `.env` from `HEAD`, but the earlier commit containing `.env` is still intact in `.git/objects` and readable via `git log -p` or `git show <old-hash>:.env`.

**Answer — prove a "deleted" file is still readable in history**

```bash
git log --all --full-history -- .env
```

**Interview question**

*What is the difference between `git commit -s` (`--signoff`) and `git commit -S` (`--gpg-sign`)?*

Lowercase `-s` merely appends a plain-text `Signed-off-by: Name <email>` trailer (Developer Certificate of Origin — no cryptography). Uppercase `-S` attaches a real cryptographic GPG or SSH signature to the commit object.

**Answer — sign a single commit cryptographically**

```bash
git commit -S -m "release: v2.0.0"
```

<a id="41-cheat-sheet"></a>

## 41. Git Cheat Sheet

- **Daily loop** `status → add -p → diff --staged → commit` <!-- great -->
- **Sync safely** `fetch --prune`, `pull --ff-only`, `push --force-with-lease` <!-- great -->
- **Emergency** `git reflog`, `git merge --abort`, `git bisect reset` <!-- good -->

A compact, copy-ready reference organized by task:

1. **Inspect & orient:**
   - `git status -sb` — short branch + file status
   - `git diff` / `git diff --staged` / `git diff main...HEAD` — unstaged / staged / PR diff
   - `git log --oneline --graph --decorate -n 15` — visual history
   - `git show <hash>:<path>` — read file at any historical commit
   - `git log -S "<string>" -p` — pickaxe search for when a string was added/deleted
   - `git blame -w -C -C -C <file>` — trace original author across moves/formatting
2. **Stage & commit:**
   - `git add -p` — stage hunk by hunk
   - `git commit --amend --no-edit` — add staged edits to last local commit
   - `git commit --fixup=<hash>` — mark fix for later `rebase -i --autosquash`
   - `git rm --cached <file>` — untrack committed file without deleting from disk
3. **Undo & recover:**
   - `git restore <file>` — discard unstaged edits (destructive)
   - `git restore --staged <file>` — unstage without touching disk
   - `git reset --soft HEAD~1` / `--mixed` / `--hard` — move local branch pointer
   - `git revert <hash>` / `git revert -m 1 <merge>` — safe inverse commit on shared branch
   - `git clean -nd` → `git clean -fd` — preview then delete untracked files
   - `git reflog` → `git switch -c rescue <hash>` — recover lost commits
   - `git fsck --lost-found` — recover dangling staged blobs or expired commits
4. **Branch, merge & rewrite:**
   - `git switch -c <branch>` / `git switch -` — create branch / toggle previous branch
   - `git merge --ff-only <branch>` / `git merge --abort` — fast-forward only / cancel conflict
   - `git rebase -i --autosquash main` — tidy branch & fold `fixup!` commits
   - `git rebase main --exec "pytest"` — test every commit in branch
   - `git rebase --onto <new> <old> <tip>` — transplant commit range
   - `git cherry-pick -x <hash>` — copy one commit with provenance trailer
   - `git stash push -u -m "msg"` / `git stash pop` — shelve & restore WIP
5. **Remotes, tags & power tools:**
   - `git fetch --prune` — update `origin/*` and drop deleted remote branches
   - `git push --force-with-lease --force-if-includes` — safe force-push after rebase
   - `git tag -a v1.0.0 -m "Release v1.0.0"` — annotated release tag
   - `git bisect start HEAD <good>` → `git bisect run <cmd>` → `git bisect reset` — auto bug hunt
   - `git worktree add -b <branch> ../<dir> main` — parallel checkout
   - `git range-diff <old-base>..<old-tip> <new-base>..<new-tip>` — diff two rebased PR versions

<a id="42-pattern-recognition-playbook"></a>

## 42. Pattern-Recognition & Decision Playbook

- **Mindset** `symptom → exact Git move` <!-- great -->

When you hit a real-world Git situation, match the symptom to the right tool immediately:

1. **You committed to `main` instead of a new feature branch (not pushed yet):**
   `git branch feat/x && git reset --hard HEAD~1 && git switch feat/x`.
2. **You need to undo a commit already pushed to `main`:**
   `git revert <hash>` (never `reset` or force-push `main`).
3. **You staged a file, edited it again, and `git status -s` shows `MM`:**
   Run `git add <file>` again if you want the latest edit in the commit, or `git diff --staged` to verify what is actually staged.
4. **A file is in `.gitignore` yet still shows as modified:**
   It is already tracked. Run `git rm --cached <file>` and commit.
5. **You committed while in detached HEAD and want to save your work:**
   `git switch -c <new-branch>` right where you are.
6. **You ran `git reset --hard` or botched a rebase and "lost" commits:**
   Run `git reflog`, find the pre-disaster hash, and `git reset --hard <hash>` (or `git switch -c rescue <hash>`).
7. **You branched `feat/ui` off `feat/api`, and `feat/api` was squash-merged into `main`:**
   Run `git rebase --onto main feat/api feat/ui` (not plain `git rebase main`).
8. **You rebased your own PR branch and need to push it safely:**
   Run `git push --force-with-lease --force-if-includes`.
9. **You need to switch branches for a hotfix without stashing or breaking your IDE state:**
   Run `git worktree add -b hotfix/x ../wt-hotfix main`.
10. **A bug appeared somewhere in the last 500 commits and you have a failing test:**
    Run `git bisect start HEAD <last-good> && git bisect run <test-cmd>`.
11. **You accidentally pushed a secret/API key:**
    **Rotate/revoke the key first**, then purge history with `git filter-repo` and force-push.
12. **A 20 GB monorepo takes forever to clone:**
    Use `git clone --filter=blob:none --sparse <url>` and `git sparse-checkout set <dirs>`.

<a id="43-where-to-go-next"></a>

## 43. Where to Go Next

- **Next steps** `catalog + official references` <!-- great -->

1. [Git Courses Catalog](git-courses.html) — return to the TechToday Git catalog page.
2. [Pro Git Book (2nd Edition)](https://git-scm.com/book/en/v2) — the free, official deep-dive book by Scott Chacon and Ben Straub (especially Chapter 10: *Git Internals*).
3. [Official Git Reference Manual (`git-scm.com/docs`)](https://git-scm.com/docs) — authoritative documentation for every porcelain and plumbing command, config key, and revision syntax.
4. [Learn Git Branching](https://learngitbranching.js.org/) — interactive visual sandbox for drilling branching, merging, rebasing, and `--onto` muscle memory.
