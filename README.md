[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/ruirui120/best-spot-the-difference-game-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/ruirui120/best-spot-the-difference-game-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

# Second Glance — The Museum of Almosts

A forger has been busy after closing time. As the museum’s night inspector, compare each genuine painting with its suspected copy. Mark the changes, issue a verdict and recover six originals before the museum opens.

![Inspection of The Clockmaker’s Parlour](screenshots/1-play.jpg)

## Play offline

Open [game/index.html](game/index.html) in desktop Chrome. The game runs directly from disk. You can also serve the files locally from the repository root.

```sh
python3 -m http.server 8080 --directory game
```

Visit [the gallery](http://localhost:8080/). Select **Gentle** for five differences, **Classic** for seven or **Sharp-eyed** for nine. Press Enter to step into the hall and open the first painting. Click any changed detail on either canvas. A numbered gold ring marks it on both, and the evidence strip names your discovery.

Each verdict unlocks the next exhibit in that difficulty. The hall shows the best stars and time for each painting. Daily and random visits are standalone inspections. The daily visit uses the current UTC date. To replay a particular shift, append its seed to the address, for example [seed 1238](game/index.html?seed=1238).

## Controls

| Action | Mouse or keyboard |
| --- | --- |
| Choose difficulty | Click a level, press 1–3, or use the title screen arrows |
| Enter the hall, select a painting or advance | Click, or use the arrow keys and Enter |
| Daily or random visit | D or X from the title or hall |
| Move the inspection crosshair | Mouse, arrow keys or WASD |
| Switch canvas at the same position | Tab |
| Mark a change | Click either painting, Enter or Space |
| Enlarge the opposite painting at the pointer | Hold Shift for a closer look and finer movement, or toggle Z |
| Use the UV lamp | H or the UV lamp button |
| Pause or resume | P |
| Mute or restore sound | M |
| Open or close the guide | ? |
| Retry the painting or restart after the shift | R |
| Return to the gallery or close the guide | Esc |

## Scoring and systems

- Every find earns 100 points. Consecutive finds add 10 more per step up to a bonus of 50 per find. A miss costs 25 points and briefly locks marking. A UV hint costs 75. Both reset the streak.
- Three UV charges per exhibit illuminate a quarter of the painting, then narrow to one unfound detail. The magnifier is free.
- Finish under par for two extra points per whole second left. The clock keeps running beyond par. Three stars require a finish within par, no hints and at most one mistake. Two stars allow twice par, two hints and four mistakes. Every completed inspection earns at least one star.
- Your final rank uses the best stars across the six exhibits at the selected difficulty. The shift total sums their best scores. Progress and mute settings use local storage when available.
- Six original SVG scenes each have 12 possible changes. Both canvases use the same drawing functions. The seed chooses the changes and palette variants. Every quarter contains at least one clue. Later rooms have shorter par times.
- The scene files, drawing helpers, difference selection, scoring, audio, menus, inspection tools and input handling live in [game/src](game/src). Web Audio synthesizes the chimes and paper sounds after the first interaction. All artwork, scripts and styling are local.

## Package the entry

Use Node.js 22.18 or later. No package installation is needed.

```sh
mkdir -p /tmp/spot16-out
MAKEFUN_OUTPUT_DIR=/tmp/spot16-out node main.ts
```

The runner copies `game/` and `screenshots/` and writes `dossier.json` using the kit’s vendored library. Its default destination is `/output`.

[shots.json](shots.json) lists the four reproducible browser views in cover order. Open [inspection](game/index.html?shot=play), [hall](game/index.html?shot=gallery), [lens](game/index.html?shot=lens) or [verdict](game/index.html?shot=verdict) at 1280 × 720. These visits start with a fixed clock and seed and leave saved records untouched. The first input resumes play. For testing, `window.__secondGlance` exposes state snapshots, active differences and all exhibit positions in 560 × 460 painting coordinates.

[MIT license](LICENSE)

<sub>Entered on [make.fun](https://make.fun/?ref=wp99nnnj&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
