# GIS in 4 Weeks: a photographer's route into maps

A four-week, four-hours-a-day plan for learning GIS (geographic information systems) from scratch. It's written for a
photographer in Brussels, and it has two goals:

1. **Understand the technology**: what map data is, how it's measured, analysed and checked, and why maps can mislead.
2. **Build a portfolio**: four finished pieces you can show people, each with a short note on how you made it.

Everything is free. It works on **Mac and Windows** (nothing needs one or the other), and it assumes **no AI tools**:
you learn from courses, documentation, your own notes and other people.

## The month at a glance

| Week | Big idea | What you'll learn | Portfolio piece |
| --- | --- | --- | --- |
| [1](weeks/week-1.md) | [Every flat map distorts something](concepts/1-every-map-distorts.md) | QGIS, map data, coordinate systems, cartography, mapping your own photos | A photo-walk map with a view cone for each shot |
| [2](weeks/week-2.md) | [Counts mislead; rates compare](concepts/2-counts-vs-rates.md) | Joining tables, points from data, counting, rates, classification and colour | A data map of Brussels with a methods note |
| [3](weeks/week-3.md) | [Where and when need evidence](concepts/3-where-and-when.md) | Satellite and aerial images, change over time, geolocation, chronolocation, field work, ethics | A before/after piece or a verification case file |
| [4](weeks/week-4.md) | [Make it repeatable](concepts/4-make-it-repeatable.md) | Spatial SQL, Python, web maps, publishing | A photo story map: a scrolling web page that moves the map to each photo |

Each week has 5 lesson days, 1 build day (portfolio) and 1 buffer day (rest or catch up). Week 4 ends with a shipping
day instead of a buffer. Day 0, before you start, is for installing things.

## How each day works

Every lesson day has the same parts, in the same order, so you always know where you are:

| Part | What it is |
| --- | --- |
| **Big idea** | The one thing to understand today, in a sentence |
| **Why it matters** | Where this shows up in photography, journalism or public work |
| **Learn** (80 min) | A course section or reading. Do the exercises, don't just read |
| **Worked example** | The skill on the course's own data, which stays put (unlike OpenStreetMap), so you can check your answer exactly |
| **Check your answer** | The numbers you should get, hidden until you click |
| **Your turn** | The same skill on Brussels or your own photos. This is what goes in your portfolio |
| **Common mistake** | The error most people make here. Some days you'll make it on purpose to see what it does |
| **Before you stop** (20 min) | Recipe book, explain it back, recall questions for tomorrow |

The **help fades** over the month. Week 1 spells out every click. Week 2 leaves gaps for you to fill from your notes.
Week 3 gives goals and hints. Week 4 gives you a brief. That's deliberate: by the end you can work out the steps yourself.

### The daily four hours

| Block | Time |
| --- | --- |
| Warm-up: answer yesterday's recall questions **from memory**, then check | 15 min |
| Learn | 80 min |
| Break, away from the screen | 15 min |
| Worked example and your turn | 110 min |
| Before you stop | 20 min |

**Low-energy day?** Do the 90-minute version: warm-up, worked example, check your answer, recall questions.
Pick up "your turn" on the buffer day.

**Winter light:** Brussels gets about eight hours of daylight in December. Do photo walks and field work at midday,
and screen work when it's dark.

## Reading these pages

The pages are Markdown files. If you're reading this on a website that shows the folded answers and diagrams, you're
set. Otherwise open them in a Markdown viewer rather than a plain text editor: the answers are folded away under
*Check your answer* and only open with a click in a viewer. VS Code's preview works on Mac and Windows (open the
folder, then *Open Preview*, Cmd/Ctrl+Shift+V); switch off its AI features first ([SETUP.md](SETUP.md), section 6).
The diagrams on the concept pages need its free *Markdown Preview Mermaid Support* extension; without it they show as
text, which still reads in order.

## Start here

1. Read [learning without AI](reference/learning-without-ai.md) (10 minutes).
2. Do **Day 0** in [SETUP.md](SETUP.md) (about 2 hours).
3. Open [Week 1](weeks/week-1.md).

Keep [troubleshooting](reference/troubleshooting.md) and the [glossary](reference/glossary.md) open in a tab.

## Feedback

Self-study is weakest on feedback, so build some in:

- **Answer checks** in every worked example tell you whether you did it right.
- **Rubrics** ([rubrics.md](reference/rubrics.md)) say what a working, solid and portfolio-ready piece looks like.
- **A weekly review:** 30 minutes with someone who looks at your build-day piece against the rubric. The agenda is in rubrics.md.
- **Flashcards** ([flashcards.csv](reference/flashcards.csv)) import into Anki for a few minutes of review a day.

## What's in here

```text
README.md            this page
SETUP.md             Day 0: installs and accounts, Mac and Windows
concepts/            the four big ideas, each with a diagram and a photography comparison
weeks/               the day-by-day plan with checkboxes
exercises/
  story-map/         the photo story map template (Week 4 portfolio piece)
  week-4/            starter files for spatial SQL, Python and a web map
reference/
  learning-without-ai.md   how to get unstuck on your own
  troubleshooting.md       the common errors and their fixes
  glossary.md              terms in plain language, with French and Dutch for Belgian ones
  flashcards.csv           review cards for Anki
  rubrics.md               what good looks like, plus the weekly review agenda
  map-checklist.md         check every map before it's done; the methods-note template
  verification-checklist.md  where, when, photo metadata and ethics
  data-sources.md          course data, Brussels, Belgium, Europe and worldwide
  free-tools.md            every tool, what it's for, what it costs
  careers.md               optional: GIS and visual journalism work in Belgium and the EU
journal/             one file per day (copy TEMPLATE.md)
recipes.md           your own how-to notebook
portfolio/           the four pieces you'll show people
work/                your project files, one folder per week
data/                downloads (git ignores this folder: the files get big)
```

## Progress

- [ ] Day 0: setup done
- [ ] Week 1: photo-walk map with view cones
- [ ] Week 2: Brussels data map with methods note
- [ ] Week 3: before/after piece or verification case file
- [ ] Week 4: photo story map published, portfolio page live

---

Claude Code (Opus 5.5) · GIS learning plan
