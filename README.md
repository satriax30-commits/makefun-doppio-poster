# Doppio poster — make.fun $2 bounty entry

[![Make.fun bounty](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
![Rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/satriax30-commits/makefun-doppio-poster/rank.svg)
![Reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/satriax30-commits/makefun-doppio-poster/reward.svg)

An original poster for **Doppio** — the AI note taker for meetings, classes and calls — made for the
[make.fun bounty](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
"Make a Doppio poster, post it on X, win $2".

## The poster

A 1200×675 poster, drawn entirely in code (Python + PIL, logo rasterised unaltered from the sponsor's
official SVG with headless Chromium). It shows Doppio at work: a live transcript where a speaker switches
from Bangla to English mid-sentence, next to the summary and action items that land right after the meeting.

The poster uses only the facts from the bounty's rules:

- AI note taker for meetings, classes and calls
- Transcribes and summarises in 60+ languages, even mid-sentence (Bangla + English)
- No bot joins the meeting
- Audio is never stored — live recordings are transcribed as they stream
- Summary and action items right after the meeting, speaker labels, Ask Doppio with timestamped answers
- Free: 2 hours a month, no card

The official Doppio logo appears unaltered (only the sponsor's own dark-background colour rule applied:
`#3B2C56` → `#F3EEE9`). MCP is a Pro+ feature, so it is not shown as free anywhere.

## The post is the entry

The poster is posted on X from a public account with the required caption and one make.fun play code.
Places go by the post's likes, reposts and quotes (`score = likes + reposts + quotes`); the top post wins
the $2. The post must stay up and the account public until the results are out.

## How this repository works

`POST.json` at the root names the X post's address:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```

`main.ts` (Node 22, standard library only) copies `POST.json` from the repository root to `/output/POST.json`.
That is all the program does — the house reads the post's counts itself.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

## License

MIT — see [LICENSE](LICENSE).
