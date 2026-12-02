# Week 4: make it repeatable, then publish

**Big idea:** [make it repeatable](../concepts/4-make-it-repeatable.md). Read it on Day 22.

**By the end you can:** repeat an analysis in SQL and in Python and get the same numbers as QGIS, publish an
interactive map, and present your work as a finished photo story and a portfolio page.

**Portfolio piece:** a **photo story map**: a scrolling web page where each photo is a chapter and the map moves to
where it was taken. Template in [exercises/story-map/](../exercises/story-map/).

**How much help this week:** a brief for each day and folded-away hints. Your recipe book is your main reference now.
The coding starter files have the setup done and the steps written as `TODO`s; you write the code.

There's no buffer day this week: Day 28 is for shipping. If you fall behind, cut the Day 22 Overture step and the Day 25
qgis2web comparison before cutting anything on Days 26–28.

---

## Day 22: spatial SQL

> [!IMPORTANT]
> **Big idea:** SQL describes *what* you want ("count the points in each sector"), and the database works out how.
> A query is a written, repeatable record of your analysis.

**Brief:** redo Day 10's count per sector in DuckDB, and match QGIS exactly.

### Learn (80 min)

- [ ] Read [big idea 4](../concepts/4-make-it-repeatable.md)
- [ ] New to SQL? **SQLBolt** (sqlbolt.com), lessons 1 to 6: SELECT, WHERE, ORDER BY, JOIN, GROUP BY
- [ ] DuckDB's spatial extension docs (duckdb.org/docs, *Extensions → Spatial*): `ST_Read`, `ST_Contains`, `COPY`

### Build

Work through [exercises/week-4/01-spatial-sql.sql](../exercises/week-4/01-spatial-sql.sql).

<details>
<summary>Check your answer</summary>

- Your per-sector counts match the `NUMPOINTS` field from Day 10 for any three sectors you pick.
- The total across sectors equals the number of points in `points.gpkg`.
- Sectors with no points show 0, not missing (that's what `LEFT JOIN` and `count(p.geom)` are for).

</details>

**Stretch:** follow the Overture Maps DuckDB guide (docs.overturemaps.org, *Getting data → DuckDB*) to download
**places** for a small box around your neighbourhood. Compare Overture's cafés with OpenStreetMap's from Day 9: which
source has more, and which matched your ground truth better?

### Before you stop (20 min)

- **Recipe book:** `ST_Read`; spatial join with `LEFT JOIN … ON ST_Contains`; `COPY … TO` a GeoPackage.
- **Recall questions:** Why `LEFT JOIN` for counting? Why `count(p.geom)` rather than `count(*)`? What does `always_xy := true` fix?

---

## Day 23: Python foundations

> [!IMPORTANT]
> **Big idea:** a script is a recipe the computer follows exactly, every time. You only need a small part of Python
> to start: variables, lists, loops, functions and reading files.

**Brief:** work through the core of the Python course, typing every example.

### Learn and build (190 min, with breaks)

- [ ] **Spatial Thoughts, Python Foundation for Spatial Analysis** (free): <https://courses.spatialthoughts.com/python-foundation.html>
- [ ] Its **Installation and Setting up the Environment** section. You installed Miniforge on Day 0, so skip *Install
      Conda* and start at *Create an Environment and Install Packages*. Where the course says Anaconda Powershell
      Prompt, use the **Miniforge Prompt** app on Windows, or Terminal on a Mac. **Skip** the "Using AI-Coding
      Assistance" section.
- [ ] Today, in order: Using Jupyter Notebooks, Variables, Data Structures, String Operations, Loops and Conditionals,
      Functions, The Python Standard Library, Third-party Modules. Then jump ahead to **Review of Common Python
      Errors**: without an assistant to ask, reading errors is the skill that gets you unstuck
- [ ] Change one thing in each example and predict the result before you run it

<details>
<summary>Check your answer</summary>

Without looking anything up, write a function that takes a list of focal lengths and returns their horizontal fields
of view (the Day 5 formula; `import math`, then `math.atan` and `math.degrees`). For 50 mm it should return about 39.6.

</details>

### Before you stop (20 min)

- **Recipe book:** activating the course environment; starting JupyterLab; reading an error from the bottom up.
- **Recall questions:** List vs dictionary? What does a `for` loop over a dictionary give you? Where in an error message is the actual problem?

---

## Day 24: the same analysis in Python

> [!IMPORTANT]
> **Big idea:** when three methods (QGIS, SQL, Python) give the same number, you understand the analysis. When they
> don't, finding out why teaches you more than anything else.

**Brief:** redo Day 10 in Python with geopandas, and get the numbers to match.

### Learn (80 min)

- [ ] Python Foundation: **Reading Files**, **Reading CSV Files**, **Working with Pandas**, **Working with Geopandas**,
      **Creating Spatial Data**, and **Writing Standalone Python Scripts** (today's exercise is a script you run from the terminal)
- [ ] geopandas user guide (geopandas.org): **Managing projections** and **Merging data**

### Build

1. Work through [exercises/week-4/02-geopandas-rates.py](../exercises/week-4/02-geopandas-rates.py).
2. **From clicks to code:** in QGIS, open *Processing → History*, find your Day 10 "Count points in polygon", and read
   the Python. Run it in the QGIS Python Console (*Plugins → Python Console*).

<details>
<summary>Check your answer</summary>

Your top 10 sectors by rate are the same in QGIS, SQL and Python, with the same counts. If one differs, write down why
in your journal (a filter applied in one tool only? a point exactly on a boundary? a different input file?).

</details>

### Before you stop (20 min)

- **Recipe book:** `to_crs`; `sjoin(predicate="within")`; `groupby().size()`; `merge`.
- **Recall questions:** What does `predicate="within"` do? Why check both layers' CRS before a spatial join? Where does QGIS show the Python for a tool you ran?

---

## Day 25: web maps

> [!IMPORTANT]
> **Big idea:** a web map is a page that loads map tiles and your data in the reader's browser. Your data has to be
> in latitude and longitude (EPSG:4326), and anything you upload is public.

**Brief:** your Week 1 photo walk as an interactive map, published at a public link.

### Learn (80 min)

- [ ] **MapLibre GL JS** examples (maplibre.org): "Display a map", "Draw GeoJSON points", "Display a popup on click",
      and "Add a GeoJSON polygon" (the pattern for your view cones)
- [ ] The **qgis2web** plugin: it exports a QGIS project as a web page
- [ ] OpenFreeMap (openfreemap.org): free map tiles, no account needed

### Build

1. Export the photo points as `photos.geojson` (EPSG:4326) into `exercises/week-4/web-map/`, and work through the TODOs
   in [index.html](../exercises/week-4/web-map/index.html). In the export dialog, untick the `photo` and `directory`
   fields: they hold folder paths from your computer, often with your name in them. Everything else in the file
   (exact points, times) will be public, so check it against your ethics policy (Day 19).
2. Browsers block pages that load local files, so serve the folder: in the terminal, `cd exercises/week-4/web-map`, then
   `python -m http.server 8000` with your course environment active (on Windows, in the Miniforge Prompt; on a Mac
   without the environment, `python3 -m http.server 8000`), and open <http://localhost:8000>.
3. Publish: drag the folder onto **Netlify Drop** (app.netlify.com/drop).
4. Compare: export the same project with qgis2web. What did it do that you'd have had to write yourself?

<details>
<summary>Hints</summary>

- Before uploading, use resized copies of your photos (1,600 pixels wide is plenty) with location data stripped where
  it should be (Day 19).
- Map blank? Open the browser's developer console (F12 on Windows, Cmd+Option+I on a Mac) and read the first red error.
  Yellow warnings about images that "could not be loaded" come from the base map's style and are harmless.

</details>

### Before you stop (20 min)

- **Recipe book:** GeoJSON export; `python -m http.server`; Netlify Drop; the browser console.
- **Recall questions:** Why must web GeoJSON be EPSG:4326? Why can't you just double-click `index.html` here? What did you check before uploading photos?

---

## Day 26: the photo story map, planning

> [!IMPORTANT]
> **Big idea:** a story map is a photo essay where the map is part of the sequence. Plan it like an edit: the
> order, the pacing, what each frame adds.

**Brief:** choose the story, select the photos, and get a working draft of the template with your first three chapters.

### Learn (60 min)

- [ ] Read [exercises/story-map/README.md](../exercises/story-map/README.md) and open the template's `index.html` in a browser
- [ ] Look at two or three published scrolling map stories (search "scrollytelling map") and note how they pace text, photos and map moves

### Build (130 min)

1. Pick the story: your Week 1 walk, your Week 2 subject, your Week 3 place, or something new. One sentence: *what will
   the reader understand by the end?*
2. Choose 6–10 photos, in order. For each: where it was taken, one or two sentences, and what the map should show
   (close up, wide, angled).
3. Fill in the first three chapters in `story.js`, and check the page in a browser after each one.

<details>
<summary>Hints</summary>

- Get coordinates from your QGIS photo layer (the Identify tool shows them) or by right-clicking in a web map.
  Write them **longitude first**, with **dots** for decimals: `[4.3525, 50.8467]`. Most tools show latitude first,
  and QGIS with French or Dutch settings may show commas, so check every pair.
- A page that suddenly shows nothing usually means a missing comma or quote in `story.js`. The browser console
  (F12, or Cmd+Option+I) gives the line number.

</details>

### Before you stop (20 min)

- **Explain it back:** in two sentences, what's your story about, and why does it need a map?

---

## Day 27: the photo story map, building

**Brief:** finish the story map and publish it.

- [ ] All chapters written, with captions and credits
- [ ] Photos resized, with location data stripped where your ethics policy says so
- [ ] A short "How this was made" note at the end of the page: sources, tools, your name
- [ ] Checked on a phone as well as a computer
- [ ] Published with Netlify Drop; link saved in `portfolio/04-story-map/`
- [ ] [Rubric](../reference/rubrics.md#piece-4-photo-story-map) scored, and the weakest criterion fixed

## Day 28: ship it

- [ ] **Portfolio page:** copy [exercises/portfolio-page/](../exercises/portfolio-page/), fill in your four pieces
      (image, two sentences, tools, link), and publish it with Netlify Drop
- [ ] **One line per piece for a CV or an application**, saying what you did with which tools, for example: "Mapped
      Brussels' comic-strip murals per resident by statistical sector in QGIS, DuckDB and Python; published an
      interactive map with a methods note"
- [ ] Redo all four weekly self-quizzes cold; anything you miss goes on tomorrow's recall list
- [ ] Optional: read [careers.md](../reference/careers.md) and write a 90-day plan in your journal
- [ ] Final weekly review: show the portfolio page from start to finish

---

## Week 4 self-quiz

1. How do you read a GeoPackage in DuckDB, and what's the geometry column called?
2. Why `LEFT JOIN` and `count(p.geom)` when counting points per sector?
3. What does `always_xy := true` do in `ST_Transform`?
4. What does `gpd.sjoin(points, sectors, predicate="within")` return?
5. Where does QGIS show the Python for a tool you've run?
6. Why must GeoJSON for a web map be in EPSG:4326?
7. Why serve a web map with `python -m http.server` instead of double-clicking it?
8. What should you check before uploading photos to a public web page?

<details>
<summary>Show answers</summary>

1. `SELECT * FROM ST_Read('file.gpkg')`. The geometry column is `geom`.
2. `LEFT JOIN` keeps sectors with no points; `count(p.geom)` counts only matched points, so those sectors get 0
   (`count(*)` would give them 1).
3. EPSG:4326's official axis order is latitude first, but most data stores longitude first (x, y). `always_xy` tells
   DuckDB to treat the first number as x.
4. The points, each with the attributes of the sector it falls in. Points outside every sector are dropped.
5. *Processing → History*, or *Advanced → Copy as Python Command* in a tool's dialog.
6. Web mapping libraries expect longitude and latitude, the way GeoJSON is defined.
7. Browsers block pages opened from disk from loading other local files (like your GeoJSON); a local web server avoids that.
8. Location data (strip it where it could harm someone, including you), people's consent, image size, and credits.

</details>
