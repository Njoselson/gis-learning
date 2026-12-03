# GIS in 6 Weeks: a photographer's route into maps

A six-week plan for learning GIS (geographic information systems) from scratch, four hours a day on weekdays. It's
written for a photographer in Brussels, and it has two goals:

1. **Understand the technology**: what map data is, how it's measured, analysed and checked, and why maps can mislead.
2. **Build a portfolio**: five finished pieces you can show people, each with a short note on how you made it.

Everything is free. It works on **Mac and Windows** (nothing needs one or the other), and **nothing needs paying for,
AI included**: you learn from courses, documentation, your own notes, other people, and free AI assistants, which are
your tutors from Day 1 and your coding partners in Weeks 5 and 6.

## Six weeks at a glance

| Week | What you'll learn | Big idea | Portfolio piece |
| --- | --- | --- | --- |
| [1](weeks/week-1.md) | QGIS, coordinate systems, styling, layouts, your photos as data | [Every flat map distorts something](concepts/1-every-map-distorts.md) | The parts of piece 1 |
| [2](weeks/week-2.md) | View cones, joining tables, points, counts and rates | Big idea 1, then [counts mislead; rates compare](concepts/2-counts-vs-rates.md) | 1: a photo-walk map with a view cone for each shot |
| [3](weeks/week-3.md) | Classes and colour, who lives near what, satellite images, old maps | Big idea 2, then [where and when need evidence](concepts/3-where-and-when.md) | 2: a data map of Brussels with a methods note |
| [4](weeks/week-4.md) | Then and now, where and when a photo was taken, making your own data | Big idea 3 | 3: a before/after of a Brussels place |
| [5](weeks/week-5.md) | Field work, location ethics, first SQL and Python | Big idea 3, then [make it repeatable](concepts/4-make-it-repeatable.md) | 4: a verification case file |
| [6](weeks/week-6.md) | Analysis in Python, web maps, publishing | Big idea 4 | 5: a photo story map, plus a portfolio page |

Thirty days, Monday to Friday, about 120 hours. Each week has lesson days and one or two build days for the
portfolio, and ends with a weekly review on Friday. Weekends are free, and they're your catch-up time if you need it.
Day 0, before you start, is for installing things.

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

The **help fades** over the six weeks. Week 1 spells out every click. Weeks 2 and 3 leave gaps for you to fill from
your notes. Weeks 4 and 5 give goals, with hints folded away. Week 6 gives you a brief. That's deliberate: by the end
you can work out the steps yourself.

### The daily four hours

| Block | Time |
| --- | --- |
| Warm-up: answer yesterday's recall questions **from memory**, then check | 15 min |
| Learn | 80 min |
| Break, away from the screen | 15 min |
| Worked example and your turn | 110 min |
| Before you stop | 20 min |

**Low-energy day?** Do the 90-minute version: warm-up, worked example, check your answer, recall questions.
Pick up "your turn" later in the week, or at the weekend if you choose.

**Winter light:** Brussels gets about eight hours of daylight in December. Do photo walks and field work at midday,
and screen work when it's dark.

## Reading these pages

The pages are Markdown files. If you're reading this on a website that shows the folded answers and diagrams, you're
set. Otherwise open them in a Markdown viewer rather than a plain text editor: the answers are folded away under
*Check your answer* and only open with a click in a viewer. VS Code's preview works on Mac and Windows (open the
folder, then *Open Preview*, Cmd/Ctrl+Shift+V), and you'll use it for free AI coding help later ([SETUP.md](SETUP.md), section 6).
The diagrams on the concept pages need its free *Markdown Preview Mermaid Support* extension; without it they show as
text, which still reads in order.

## Start here

1. Read [learning with free AI](reference/learning-with-ai.md) (10 minutes).
2. Do **Day 0** in [SETUP.md](SETUP.md) (about 2½ hours).
3. Open [Week 1](weeks/week-1.md).

Keep [troubleshooting](reference/troubleshooting.md) and the [glossary](reference/glossary.md) open in a tab.

## Feedback

Self-study is weakest on feedback, so build some in:

- **Answer checks** in every worked example tell you whether you did it right.
- **Rubrics** ([rubrics.md](reference/rubrics.md)) say what a working, solid and portfolio-ready piece looks like.
- **A weekly review:** every Friday, 30 minutes with someone who looks at your latest piece against the rubric. The agenda is in rubrics.md.
- **Flashcards** ([flashcards.csv](reference/flashcards.csv)) import into Anki for a few minutes of review a day.
- **A free AI tutor** explains what went wrong, after you've tried yourself ([learning with free AI](reference/learning-with-ai.md)).

## What's in here

```text
README.md            this page
SETUP.md             Day 0: installs and accounts, Mac and Windows
concepts/            the four big ideas, each with a diagram and a photography comparison
weeks/               the day-by-day plan with checkboxes, one file per week
exercises/
  story-map/         the photo story map template (Week 6 portfolio piece)
  code/              starter files for spatial SQL, Python and a web map (Weeks 5 and 6)
  portfolio-page/    the page that shows all five pieces (Day 30)
reference/
  learning-with-ai.md      how to get unstuck, and use free AI without skipping the learning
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
portfolio/           the five pieces you'll show people
work/                your project files, one folder per week
data/                downloads (git ignores this folder: the files get big)
```

## Progress

- [ ] Day 0: setup done
- [ ] Week 1: base map, layout and photo layer
- [ ] Week 2: piece 1, the photo-walk map with view cones
- [ ] Week 3: piece 2, the Brussels data map with a methods note
- [ ] Week 4: piece 3, the before/after
- [ ] Week 5: piece 4, the verification case file
- [ ] Week 6: piece 5, the photo story map, published; portfolio page live

---

Claude Code (Opus 5.5) · GIS learning plan
