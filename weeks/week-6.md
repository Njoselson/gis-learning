# Week 6: code and publishing

**Big idea:** [make it repeatable](../concepts/4-make-it-repeatable.md).

**By the end you can:** repeat an analysis in Python and get the same numbers as QGIS and SQL, publish an
interactive map, and present your work as a finished photo story and a portfolio page.

**Portfolio piece:** a **photo story map**: a scrolling web page where each photo is a chapter and the map moves to
where it was taken. Template in [exercises/story-map/](../exercises/story-map/). Then a portfolio page for all five pieces.

**How much help this week:** a brief for each day and folded-away hints. Your recipe book is your main reference.

If you fall behind, cut the Day 27 qgis2web comparison before cutting anything on Days 28–30.

---

## Day 26: the same analysis in Python

> [!IMPORTANT]
> **Big idea:** when three methods (QGIS, SQL, Python) give the same number, you understand the analysis. When they
> don't, finding out why teaches you more than anything else.

**Brief:** redo Day 10 in Python with geopandas, and get the numbers to match.

### Learn (80 min)

- [ ] Python Foundation: **Reading Files**, **Reading CSV Files**, **Working with Pandas**, **Working with Geopandas**,
      **Creating Spatial Data**, and **Writing Standalone Python Scripts** (today's exercise is a script you run from the terminal)
- [ ] geopandas user guide (geopandas.org): **Managing projections** and **Merging data**

### Build

1. Work through [exercises/code/02-geopandas-rates.py](../exercises/code/02-geopandas-rates.py).
2. **From clicks to code:** in QGIS, open *Processing → History*, find your Day 10 "Count points in polygon", and read
   the Python. Run it in the QGIS Python Console (*Plugins → Python Console*).
3. **Your first agent task:** open the repo folder in VS Code and, with Copilot in agent mode, ask for one addition to
   your finished script: a bar chart of the 10 highest rates, saved as a PNG, without changing the calculation. Follow
   the [agent rules](../reference/learning-with-ai.md#coding-with-a-free-agent-weeks-5-and-6): commit first, read
   every changed line, run it, and check the top 10 hasn't moved.

<details>
<summary>Check your answer</summary>

Your top 10 sectors by rate are the same in QGIS, SQL and Python, with the same counts. If one differs, write down why
in your journal (a filter applied in one tool only? a point exactly on a boundary? a different input file?).

</details>

### Before you stop (20 min)

- **Recipe book:** `to_crs`; `sjoin(predicate="within")`; `groupby().size()`; `merge`.
- **Recall questions:** What does `predicate="within"` do? Why check both layers' CRS before a spatial join? Where does QGIS show the Python for a tool you ran?

---

## Day 27: web maps

> [!IMPORTANT]
> **Big idea:** a web map is a page that loads map tiles and your data in the reader's browser. Your data has to be
> in latitude and longitude (EPSG:4326), and anything you upload is public.

**Brief:** your photo walk as an interactive map, published at a public link.

### Learn (80 min)

- [ ] **MapLibre GL JS** examples (maplibre.org): "Display a map", "Draw GeoJSON points", "Display a popup on click",
      and "Add a GeoJSON polygon" (the pattern for your view cones)
- [ ] The **qgis2web** plugin: it exports a QGIS project as a web page
- [ ] OpenFreeMap (openfreemap.org): free map tiles, no account needed

### Build

1. Export the photo points as `photos.geojson` (EPSG:4326) into `exercises/code/web-map/`, and work through the TODOs
   in [index.html](../exercises/code/web-map/index.html). In the export dialog, untick the `photo` and `directory`
   fields: they hold folder paths from your computer, often with your name in them. Everything else in the file
   (exact points, times) will be public, so check it against your ethics policy (Day 22). Do the title and credits
   TODOs yourself; the view-cone TODO is a good job for the agent: ask for it, read the change, reload, and check
   every cone against QGIS.
2. Browsers block pages that load local files, so serve the folder: in the terminal, `cd exercises/code/web-map`, then
   `python -m http.server 8000` with your course environment active (on Windows, in the Miniforge Prompt; on a Mac
   without the environment, `python3 -m http.server 8000`), and open <http://localhost:8000>.
3. Publish: drag the folder onto **Netlify Drop** (app.netlify.com/drop).
4. Compare: export the same project with qgis2web. What did it do that you'd have had to write yourself?

<details>
<summary>Hints</summary>

- Before uploading, use resized copies of your photos (1,600 pixels wide is plenty) with location data stripped where
  it should be (Day 22).
- Map blank? Open the browser's developer console (F12 on Windows, Cmd+Option+I on a Mac) and read the first red error.
  Yellow warnings about images that "could not be loaded" come from the base map's style and are harmless.

</details>

### Before you stop (20 min)

- **Recipe book:** GeoJSON export; `python -m http.server`; Netlify Drop; the browser console.
- **Recall questions:** Why must web GeoJSON be EPSG:4326? Why can't you just double-click `index.html` here? What did you check before uploading photos?

---

## Day 28: the photo story map, planning

> [!IMPORTANT]
> **Big idea:** a story map is a photo essay where the map is part of the sequence. Plan it like an edit: the
> order, the pacing, what each frame adds.

**Brief:** choose the story, select the photos, and get a working draft of the template with your first three chapters.

### Learn (60 min)

- [ ] Read [exercises/story-map/README.md](../exercises/story-map/README.md) and open the template's `index.html` in a browser
- [ ] Look at two or three published scrolling map stories (search "scrollytelling map") and note how they pace text, photos and map moves

### Build (130 min)

1. Pick the story: your photo walk, your data map's subject, your before/after place, your field points, or something
   new. One sentence: *what will the reader understand by the end?*
2. Choose 6–10 photos, in order. For each: where it was taken, one or two sentences, and what the map should show
   (close up, wide, angled).
3. Fill in the first three chapters in `story.js`, and check the page in a browser after each one.

<details>
<summary>Hints</summary>

- Get coordinates from your QGIS photo layer (the attribute table has `longitude` and `latitude`) or by right-clicking
  in a web map. Write them **longitude first**, with **dots** for decimals: `[4.3525, 50.8467]`. Most tools show
  latitude first, and QGIS with French or Dutch settings may show commas, so check every pair.
- A page that suddenly shows nothing usually means a missing comma or quote in `story.js`. The browser console
  (F12, or Cmd+Option+I) gives the line number.

</details>

### Before you stop (20 min)

- **Explain it back:** in two sentences, what's your story about, and why does it need a map?

---

## Day 29: build day, portfolio piece 5

**Brief:** finish the story map and publish it.

- [ ] All chapters written, with captions, credits and alt text
- [ ] Photos resized, with location data stripped where your ethics policy says so
- [ ] A short "How this was made" note at the end of the page: sources, tools, your name
- [ ] Checked on a phone as well as a computer
- [ ] Optional: one design change to `index.html` made with the agent (a progress bar, say), reviewed line by line,
      checked on a phone, and mentioned in the "How this was made" note
- [ ] Published with Netlify Drop; link saved in `portfolio/05-story-map/`
- [ ] [Rubric](../reference/rubrics.md#piece-5-photo-story-map) scored, and the weakest criterion fixed

## Day 30: ship it

- [ ] **Portfolio page:** copy [exercises/portfolio-page/](../exercises/portfolio-page/), fill in your five pieces
      (image, two sentences, tools, link), and publish it with Netlify Drop
- [ ] **One line per piece for a CV or an application**, saying what you did with which tools, for example: "Mapped
      Brussels' comic-strip murals per resident by statistical sector in QGIS, DuckDB and Python; published an
      interactive map with a methods note"
- [ ] Redo all six weekly self-quizzes cold; anything you miss goes on your recall list
- [ ] Optional: read [careers.md](../reference/careers.md) and write a 90-day plan in your journal
- [ ] **Final weekly review:** show the portfolio page from start to finish

---

## Week 6 self-quiz

1. What does `gpd.sjoin(points, sectors, predicate="within")` return?
2. Where does QGIS show the Python for a tool you've run?
3. Why must GeoJSON for a web map be in EPSG:4326?
4. Why serve a web map with `python -m http.server` instead of double-clicking it?
5. Which two fields of the photo layer should you drop before publishing it, and why?
6. What should you check before uploading photos to a public web page?
7. In `story.js`, which number comes first in a location, and what do you use for decimals?
8. Before you accept a change a coding agent made, what do you do?

<details>
<summary>Show answers</summary>

1. The points, each with the attributes of the sector it falls in. Points outside every sector are dropped.
2. *Processing → History*, or *Advanced → Copy as Python Command* in a tool's dialog.
3. Web mapping libraries expect longitude and latitude, the way GeoJSON is defined.
4. Browsers block pages opened from disk from loading other local files (like your GeoJSON); a local web server avoids that.
5. `photo` and `directory`: they hold folder paths from your computer, often with your name in them.
6. Location data (strip it where it could harm someone, including you), people's consent, image size, and credits.
7. Longitude first, then latitude, with dots for decimals: `[4.3525, 50.8467]`.
8. Read every changed line and make sure you can explain it, run it, and check the result against a number you
   already know. Then say in your methods note what the agent did.

</details>
