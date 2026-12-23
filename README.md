# ChemTutor

A free General Chemistry I and II study app that runs in the browser. It starts from zero and covers both semesters.

![ChemTutor home screen](docs/screenshot.png)

## What is in it

- **114 sections in 18 chapters**, from atoms and the mole to equilibrium, acids and bases, and electrochemistry. Each section has a lesson, a short quiz and flashcards.
- **319 practice problems** with worked solutions, grouped by chapter.
- **799 flashcards** on a spaced schedule: cards you miss come back sooner.
- **Exam mode.** Choose chapters and a length, and get a mixed test with no feedback until the end.
- **18 calculators** that show their steps, including an equation balancer, molar mass, weak acid pH, buffers and cell potential.
- An interactive periodic table, reference tables, search, and light and dark themes.

Progress is saved in your browser. There is no account and no server. Settings can export it as text to move it to another device.

## Run it

On a Mac, double-click `start.command`. Anywhere else, use Python 3:

```bash
python3 tools/serve.py 8299
```

Then open http://localhost:8299. There is nothing to install or build.

## How it is made

Plain JavaScript, HTML and CSS with no libraries. Chapters live in `content/`, and the app code is in `js/`.

Node runs the content check. It tests every quiz question, problem and formula for missing or broken parts:

```bash
node tools/check.mjs --strict
```

## Notes

This is a study aid, not a course. Classes differ on rounding, constants and which ions to memorise, so check yours.
