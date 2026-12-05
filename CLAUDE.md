# Dailies — a new web artwork every day

Static site on GitHub Pages at https://dailies-art.github.io/ (repo `dailies-art/dailies-art.github.io`, a separate personal account). `werth-code` is the default gh login and pushes as a collaborator; for repo settings use `GH_TOKEN=$(gh auth token --user dailies-art) gh api ...`. One self-contained piece per day, shown as an art piece, plus Instagram posts.

## Layout
- `index.html` — gallery. New pieces go at the **top** of the `PIECES` array (and set `INSTAGRAM` once the account exists).
- `NNN-slug/index.html` — one folder per piece, fully self-contained (inline CSS/JS, no build step, no images unless essential).
- `assets/thumbs/NNN-slug.jpg` — 1200×750 gallery/OG thumbnail.
- `instagram/NNN-slug/` — 1080×1350 stills, clips and `caption.md` for that day's post.

## Conventions every piece follows
- Number is 3 digits (`001`), dated, titled in one word or two.
- Brand mark top-left: `Dailies` + `No. NNN — Title`, linking to `../`.
- Title card on load (number · date, big serif title, one-line description, one interaction hint), fades after first interaction.
- Frosted pill dock at bottom, auto-hides when idle. Keyboard shortcuts. An About panel naming the techniques used.
- `H` hides UI; `?clean` starts with UI hidden; `?frame=4x5` / `?frame=9x16` letterboxes to Instagram ratios; `?hd` forces 2× pixels.
- Photo (`P`) and 15-second clip recording (`R`, MediaRecorder → MP4 where supported) built in, for Instagram.
- Fonts: Instrument Serif + Inter. Must work on phones (touch, portrait) and keep 60 fps.
- Each day should use a *different* interesting technique and be interactive and fun.

## How pieces are built, rendered and published
See the `web-art-piece` skill: `.claude/skills/web-art-piece/SKILL.md` (page skeleton, rendering patterns, headless screenshots with `scripts/shoot.mjs`, thumbnail + Instagram capture, publish checks).

## Local preview
`python3 -m http.server 8731` from the repo root, then open http://localhost:8731/.
