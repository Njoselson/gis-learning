# Week 5: field work, ethics and first code

**Big ideas:** finish [where and when need evidence](../concepts/3-where-and-when.md) with field work and ethics,
then start [make it repeatable](../concepts/4-make-it-repeatable.md). Read it on Day 24.

**By Friday you can:** collect points and photos on your phone, decide when a location shouldn't be published, put
together a verification case file, redo an analysis in SQL, and write small Python programs.

**Portfolio piece:** a verification case file for one image (Day 23).

**How much help this week:** goals and folded-away hints for Days 21–23. From Day 24, a brief for each day: your
recipe book is your main reference now. The coding starter files have the setup done and the steps written as
`TODO`s; you write the code.

---

## Day 21: field work with QField

> [!IMPORTANT]
> **Big idea:** a phone is a field data collector: GPS, camera and your Day 20 form in one. What you record on the
> street comes back to QGIS as data, photos included.

**Why it matters:** reporters and public bodies survey places this way: damaged pavements, empty shops, trees, murals.

### Learn (80 min)

- [ ] QField documentation (docs.qfield.org): *Get started*, the QFieldSync tutorial, and *Storage* (how projects get
      onto your phone and back)
- [ ] Install the **QFieldSync** plugin in QGIS

### Worked example: a sample project

On your phone, open QField and one of its sample projects. Add one point with a photo, then find it again in the list
of features.

<details>
<summary>Check your answer</summary>

- The point is where you're standing, within the accuracy QField shows: often 3–10 m outdoors, worse between tall buildings.
- The photo opens from the point's form.

</details>

### Your turn: ten points from a walk

**Goal:** 10 points with photos in your `field_points` layer (Day 20), collected on your phone and back in QGIS.

<details>
<summary>Hints</summary>

Put `field_points` in a project of its own, with a quiet base map. With the **QFieldSync** plugin, package the project
for QField, collect points on a walk, then sync back. Getting the project onto your phone is the fiddliest step. The
simplest way is QFieldCloud's free Community plan (sign up at app.qfield.cloud, then upload the project from the
QFieldSync plugin); the other is copying the packaged folder over by cable (see *Storage* in the QField docs).

</details>

### Common mistake

> [!WARNING]
> Editing the original layer in QGIS while the packaged copy is out on your phone. Collect, sync back, *then* edit.

### Before you stop (20 min)

- **Recipe book:** QFieldSync packaging; moving the project to the phone and back.
- **Explain it back:** what does QFieldSync do?
- **Recall questions:** How accurate is phone GPS between tall buildings? Which way did you move the project to your phone? Did your drop-down have the categories you needed?

---

## Day 22: metadata and location ethics

> [!IMPORTANT]
> **Big idea:** knowing where something is gives you power over it. Collect locations carefully, strip them when
> they're not needed, and don't publish an exact point that could harm someone.

**Why it matters:** photographers handle other people's locations all the time, often without noticing.

### Learn (80 min)

- [ ] [verification-checklist.md](../reference/verification-checklist.md), the ethics section
- [ ] Journalism ethics codes: the IFJ's **Global Charter of Ethics for Journalists**, and the Belgian press councils'
      codes (the CDJ in French, the Raad voor de Journalistiek in Dutch)

### Worked example: strip a photo and prove it

Copy five of your photos to a new folder and work on the copies. Run `exiftool -GPSPosition photo.jpg` on one, then
`exiftool -gps:all= photo.jpg`, then the first command again. Then run `exiftool photo.jpg` and read everything that's left.

<details>
<summary>Check your answer</summary>

- After stripping, `exiftool -GPSPosition` prints nothing. ExifTool kept the untouched file as `photo.jpg_original`,
  which still has the location: delete it before sharing the folder.
- `exiftool photo.jpg` still shows the camera model, the time and, on many cameras, a serial number. Removing the
  location isn't removing everything that identifies you.

</details>

### Your turn: exact or aggregated?

**Goal:** your field points shown two ways, exact and aggregated into 200 m hexagons, and a one-page
**location ethics policy** in `portfolio/location-ethics.md`.

<details>
<summary>Hints</summary>

*Vector creation → Create grid* (hexagon, 200 m, EPSG:31370), then Count points in polygon (Day 10). Your policy
should say when you publish exact points, when you aggregate, and when you leave a place off the map entirely
(shelters, sources' homes, people who haven't consented).

</details>

<details>
<summary>Check your answer</summary>

The hexagon counts add up to your number of field points. Hexagons with one point in them still point at a single
place: decide in your policy what you do about those.

</details>

### Common mistake

> [!WARNING]
> Uploading originals to a public web map. Photos taken at home carry your home's coordinates.

### Before you stop (20 min)

- **Recipe book:** ExifTool strip and check; hexagon aggregation.
- **Explain it back:** when would you aggregate points rather than show them?
- **Recall questions:** What does `exiftool -gps:all=` remove, and what does it leave? Where does ExifTool put the original? Name one place you'd never put on a map.

---

## Day 23: build day, portfolio piece 4

**Brief:** a verification case file for one image, using the template in
[verification-checklist.md](../reference/verification-checklist.md): provenance, location, time, evidence side by side, confidence.

- [ ] An image whose claim you can check: one of your Day 18 photos, or a public one. Write the claim down first
- [ ] Location matched on three independent features (Day 18) and a time window from two methods (Day 19)
- [ ] The ethics check (Day 22): who's in the image, and should the exact location be published?
- [ ] The case file and a short write-up in `portfolio/04-verification/`
- [ ] [Rubric](../reference/rubrics.md#piece-4-verification-case-file) scored, and the weakest criterion fixed

---

## Day 24: spatial SQL

> [!IMPORTANT]
> **Big idea:** SQL describes *what* you want ("count the points in each sector"), and the database works out how.
> A query is a written, repeatable record of your analysis.

**Brief:** redo Day 10's count per sector in DuckDB, and match QGIS exactly.

### Learn (80 min)

- [ ] Read [big idea 4](../concepts/4-make-it-repeatable.md)
- [ ] New to SQL? **SQLBolt** (sqlbolt.com), lessons 1 to 6: SELECT, WHERE, ORDER BY, JOIN, GROUP BY
- [ ] DuckDB's spatial extension docs (duckdb.org/docs, *Extensions → Spatial*): `ST_Read`, `ST_Contains`, `COPY`

### Build

1. Work through [exercises/code/01-spatial-sql.sql](../exercises/code/01-spatial-sql.sql).
2. **Then ask an AI to explain it back:** once your counts match, paste your finished query into a free AI chat and
   ask it to explain each line. Does its explanation match yours? Where they differ, the DuckDB docs settle it.

<details>
<summary>Check your answer</summary>

- Your per-sector counts match the `NUMPOINTS` field from Day 10 for any three sectors you pick.
- The total across sectors equals the number of points in `points.gpkg`.
- Sectors with no points show 0, not missing (that's what `LEFT JOIN` and `count(p.geom)` are for).

</details>

**Stretch:** follow the Overture Maps DuckDB guide (docs.overturemaps.org, *Getting data → DuckDB*) to download
**places** for a small box around your neighbourhood. Compare Overture's cafés with OpenStreetMap's from Day 9: which
source has more, and which matched your ground truth better? Skip this first if you're short of time.

### Before you stop (20 min)

- **Recipe book:** `ST_Read`; spatial join with `LEFT JOIN … ON ST_Contains`; `COPY … TO` a GeoPackage.
- **Recall questions:** Why `LEFT JOIN` for counting? Why `count(p.geom)` rather than `count(*)`? What does `always_xy := true` fix?

---

## Day 25: Python foundations

> [!IMPORTANT]
> **Big idea:** a script is a recipe the computer follows exactly, every time. You only need a small part of Python
> to start: variables, lists, loops, functions and reading files.

**Brief:** work through the core of the Python course, typing every example.

### Learn and build (190 min, with breaks)

- [ ] **Spatial Thoughts, Python Foundation for Spatial Analysis** (free): <https://courses.spatialthoughts.com/python-foundation.html>
- [ ] Its **Installation and Setting up the Environment** section. You installed Miniforge on Day 0, so skip *Install
      Conda* and start at *Create an Environment and Install Packages*. Where the course says Anaconda Powershell
      Prompt, use the **Miniforge Prompt** app on Windows, or Terminal on a Mac. Read its **Using AI-Coding
      Assistance** section too: it recommends a free Claude account, and any free assistant from Day 0 works.
- [ ] Today, in order: Using Jupyter Notebooks, Variables, Data Structures, String Operations, Loops and Conditionals,
      Functions, The Python Standard Library, Third-party Modules. Then jump ahead to **Review of Common Python
      Errors**: reading errors yourself is the skill that gets you unstuck, and it makes your questions to an AI far better
- [ ] Change one thing in each example and predict the result before you run it
- [ ] Stuck on an example? Open it in Google Colab, turn on **Learn Mode** in the Gemini chat, and ask there: it
      explains step by step instead of writing the code for you

<details>
<summary>Check your answer</summary>

Without looking anything up or asking an AI, write a function that takes a list of focal lengths and returns their horizontal fields
of view (the Day 5 formula; `import math`, then `math.atan` and `math.degrees`). For 50 mm it should return about 39.6.

</details>

### Before you stop (20 min)

- **Recipe book:** activating the course environment; starting JupyterLab; reading an error from the bottom up.
- **Recall questions:** List vs dictionary? What does a `for` loop over a dictionary give you? Where in an error message is the actual problem?

---

## Friday: weekly review (30 min)

Show piece 4, the verification case file, to your reviewer and go through its rubric together, using the agenda in
[rubrics.md](../reference/rubrics.md#weekly-review-30-minutes). Do the self-quiz first, in your journal.

---

## Week 5 self-quiz

1. What does QFieldSync do?
2. What does `exiftool -gps:all=` remove, and what does it leave?
3. When should you aggregate or leave out a location?
4. How do you read a GeoPackage in DuckDB, and what's the geometry column called?
5. Why `LEFT JOIN` and `count(p.geom)` when counting points per sector?
6. What does `always_xy := true` do in `ST_Transform`?
7. What's the difference between a list and a dictionary in Python?
8. Where in a Python error message is the actual problem?

<details>
<summary>Show answers</summary>

1. It packages a QGIS project for QField (copying the layers your phone needs) and brings the changes made in the
   field back into the project.
2. The location tags. It leaves everything else (camera, time, often a serial number) and keeps the untouched file as
   `photo.jpg_original`.
3. When an exact point could put someone at risk or isn't needed for the story: shelters, sources' and victims' homes,
   protesters, people who haven't consented.
4. `SELECT * FROM ST_Read('file.gpkg')`. The geometry column is `geom`.
5. `LEFT JOIN` keeps sectors with no points; `count(p.geom)` counts only matched points, so those sectors get 0
   (`count(*)` would give them 1).
6. EPSG:4326's official axis order is latitude first, but most data stores longitude first (x, y). `always_xy` tells
   DuckDB to treat the first number as x.
7. A list is an ordered sequence you reach by position (`photos[0]`); a dictionary stores values under keys
   (`lens["focal_length"]`).
8. At the bottom: the last line says what went wrong, and the lines above it say where.

</details>
