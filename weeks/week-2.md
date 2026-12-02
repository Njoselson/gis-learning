# Week 2: counts mislead; rates compare

**Big idea:** [counts mislead; rates compare](../concepts/2-counts-vs-rates.md). Read it on Day 8.

**By Sunday you can:** join tables to shapes, turn data into points, count points in areas, turn counts into fair
rates, choose classes and colours that don't mislead, and write a methods note someone else could follow.

**Portfolio piece:** a data map of Brussels about something you can photograph (murals, cafés, bakeries, drinking
fountains, benches, whatever you choose on Day 9), with a methods note.

**How much help this week:** the worked examples are still step by step. The "your turn" steps leave gaps: when a step
says *which tool?*, find it in your recipe book or the Processing Toolbox search box before looking anywhere else.

---

## Day 8: joining tables

> [!IMPORTANT]
> **Big idea:** data often comes in two pieces: shapes in one file, numbers in another. A **join** matches them on a
> shared code, and the code must match exactly, character for character.

**Why it matters:** almost every statistics map (population, income, housing) is built this way.

### Learn (80 min)

- [ ] Read [big idea 2](../concepts/2-counts-vs-rates.md)
- [ ] Course: **Concept: Joins** and **2.1 Table Join**

### Worked example: New York population by neighbourhood

Follow 2.1: filter the CSV to `"Year" = 2010`, join it to `nynta2010` on `NTACode` = `NTA Code`, save the result, and
add the `Density` field (people per square mile).

<details>
<summary>Check your answer</summary>

- The CSV has **390** rows; **195** after filtering to 2010.
- All **195** neighbourhoods match, and **none** are left empty.
- **2** neighbourhoods have a population of 0 (places like parks and airports have no residents).
- **10** neighbourhoods have more than 100,000 people per square mile. The densest is **Yorkville, about 159,000**.

</details>

### Your turn: Brussels population by statistical sector

1. From Statbel's open data, download **Population by statistical sector** for the same year as your sector boundaries
   from Day 1: for the 2026 boundaries, that's the 1 January 2026 file, `OPENDATA_SECTOREN_2026.zip`. Different years
   have different sector codes, so the years must match.
2. Load the `.txt` file from the zip in QGIS as a delimited text layer (*No geometry*). If you get one column with
   everything in it, the separator is wrong: Statbel files often use `|` or `;`. In the delimited text dialog, also
   check for a comma as the decimal separator, and pick UTF-8 encoding if accents look garbled (Windows-1252 for
   Statbel's older files).
3. Filter the table to Brussels (`CD_REFNIS` starting with 21). Your sectors are already filtered (Day 1).
4. Join the table to `brussels_sectors` on the sector code. *Which settings?* Your recipe book from Day 5 has a join,
   and its field prefix.
5. Open the attribute table, sort by the population column, and look for empty rows. Each one is a sector that didn't
   match: find out why before going on.
6. Save the joined layer as `data/processed/sectors_pop.gpkg`. Joins aren't saved until you export.

<details>
<summary>Check your answer</summary>

- All **749** sectors find a population: no empty rows.
- Use *Basic statistics for fields* on the joined population column and look at Sum: **1,253,049**.
- Statbel's figure for the whole region on 1 January 2026 is **1,255,834** (add up every Brussels row in the table to
  see it). The 2,785 people missing from your map are in 19 rows whose codes end in `ZZZZ`, like `21004ZZZZ`:
  residents Statbel couldn't place in a sector. They have no shape, so they can't join. That's normal, and it belongs
  in your methods note.
- Sector codes mix numbers and letters (`21004A71-`). If QGIS read them as numbers in one file, the join fails. Make
  sure they're text in both.
- **25** sectors have no residents at all (parks, the Sonian Forest, rail yards). That's normal too.

</details>

### Common mistake

> [!WARNING]
> Joining a 2026 table to 2025 boundaries. Codes that changed won't match, and you'll lose people without noticing.
> Always compare the total against the official figure, and account for the difference.

### Before you stop (20 min)

- **Recipe book:** separators, decimal commas and encodings in the delimited text dialog; *Basic statistics for fields*.
- **Explain it back:** what has to be true about two codes for a join to work?
- **Recall questions:** Why do the years of the two files have to match? Where in QGIS do you check a column's sum? What does an empty joined row mean?

---

## Day 9: getting points

> [!IMPORTANT]
> **Big idea:** points come from three places: coordinates in a table, addresses (geocoding), or a database like
> OpenStreetMap. Each has gaps, and the gaps are rarely random.

**Why it matters:** you're choosing the subject of your portfolio piece. Pick something you can photograph and count.

### Learn (80 min)

- [ ] Course: **Concept: Introduction to OpenStreetMap** and **5.1 Download OpenStreetMap Data**
- [ ] The OpenStreetMap wiki pages for the tags you might use (wiki.openstreetmap.org, search "Map features")

### Worked example: Bengaluru's metro stations

Follow 5.1: QuickOSM query `railway` = `station` in Bengaluru, then filter to the metro operator.

<details>
<summary>Check your answer</summary>

The course's own result (`solutions/railway_station_Bangalore.gpkg`) has **74** stations. Yours may differ: OpenStreetMap
changes every day, and Bengaluru has opened stations since. This is why a methods note always gives the download date.

</details>

### Your turn: choose your subject in Brussels

1. Pick a subject you'd like to photograph and map. Some OpenStreetMap tags to start from:

   | Subject | Key = value |
   | --- | --- |
   | Murals, including the comic-strip walls | `tourism` = `artwork`, plus `artwork_type` = `mural` |
   | Cafés | `amenity` = `cafe` |
   | Bakeries | `shop` = `bakery` |
   | Drinking fountains | `amenity` = `drinking_water` |
   | Benches | `amenity` = `bench` |

2. Download it for the whole region with QuickOSM. *Which extent setting?* Use your region polygon from Day 2 as the layer extent.
3. QuickOSM downloads a rectangle around the region, so it also catches points just outside Brussels. Clip the points
   to the region polygon (*Vector overlay → Clip*), reproject to the same CRS as your sectors, and save as
   `data/processed/points.gpkg`.
4. Ground-truth it: on your next walk, check 10 of the points. How many exist? Did you pass any that are missing?
   Write the numbers down; they go in your methods note.
5. **Second source:** find one dataset with coordinates on Brussels' open data portal (opendata.brussels.be) and load it
   as delimited text, using what you learned yesterday about separators and decimal commas.

<details>
<summary>Check your answer</summary>

- After clipping, every point falls inside the region. A cluster of points off the coast of Africa (at 0, 0) in the
  open-data table means rows with missing coordinates were read as zero.
- Your ground-truth check gives you a rough completeness figure, such as "9 of 10 points existed; 3 cafés I passed
  were missing". That's a real finding about the data, and it belongs in the methods note.

</details>

### Common mistake

> [!WARNING]
> Treating OpenStreetMap as complete. It's very good in Brussels, but it's mapped by volunteers. Some subjects
> (benches, fountains) are much less complete than others (stations, roads).

### Before you stop (20 min)

- **Recipe book:** QuickOSM with two tags; layer extent; loading coordinates from a table.
- **Explain it back:** why does a methods note need the date you downloaded OpenStreetMap data?
- **Recall questions:** Name three sources of point data. What does a cluster of points at 0, 0 mean? How would you check completeness?

---

## Day 10: counting and rates

> [!IMPORTANT]
> **Big idea:** a count only means something next to its denominator. Divide, guard the small numbers, and compare.

**Why it matters:** this is the step that separates analysis from decoration.

### Learn (80 min)

- [ ] QGIS User Manual: **Count points in polygon** and **Raster layer statistics** (Processing Toolbox help panels)
- [ ] Re-read the "small numbers are noisy" section of [big idea 2](../concepts/2-counts-vs-rates.md)

### Worked example: are Bengaluru's pubs near the metro?

1. Load `bangalore_pubs.gpkg` and the course's own buffer, `solutions/metro_station_buffer_reprojected.gpkg` (1 km
   around every metro station).
2. *Vector analysis → Count points in polygon*: how many pubs are inside the buffer?
3. *Raster analysis → Raster layer statistics* on `bangalore_ppp_2020_constrained.tif`: the Sum is the city's population.
4. The population inside the buffer is in `solutions/metro_station_buffer_pop.gpkg` (field `population_sum`).
5. Work out pubs per 100,000 residents inside and outside the buffer.

<details>
<summary>Check your answer</summary>

- **75** of the **205** pubs are inside the buffer (37%).
- The city's population is about **11.78 million**; about **3.51 million** (30%) live inside the buffer.
- Inside: 75 / 3.51 million = about **2.1 pubs per 100,000** residents. Outside: 130 / 8.27 million = about **1.6**.
- So pubs are somewhat more concentrated near the metro than people are. The raw count alone (75 vs 130) would
  have suggested the opposite.

</details>

### Your turn: your subject per sector

1. Count your Day 9 points in each Brussels sector (`sectors_pop.gpkg`). *Which tool?*
2. Add a rate field: points per 1,000 residents, empty when a sector has fewer than 100 residents:
   `CASE WHEN "population" >= 100 THEN "NUMPOINTS" / "population" * 1000 END` (use your field names: after the Day 8
   join, the population field is probably `OPENDATA_SECTOREN_2026_TOTAL`).
3. List the top 10 sectors by count and the top 10 by rate in your journal. How many appear on both lists?
4. **Make the mistake on purpose:** map the raw counts with a dark-to-light ramp. Where does it say "most"? Then map
   the rate. Write two sentences on what changed.

<details>
<summary>Check your answer</summary>

- The total of `NUMPOINTS` across all sectors should equal the number of points in your clipped layer. If it's lower,
  some points fall outside every sector: check that you clipped to the same boundary the sectors use.
- The two top-10 lists will usually differ a lot. Central sectors with few residents often top the rate list; that's
  why the 100-resident guard exists.

</details>

### Common mistake

> [!WARNING]
> Storing a rate in a whole-number field. If your rate comes out as 0 everywhere, the new field's type is integer,
> so values below 1 are cut to 0. Create the field as a decimal number.

### Before you stop (20 min)

- **Recipe book:** Count points in polygon; Raster layer statistics; `CASE WHEN` in the Field Calculator.
- **Explain it back:** using the pubs example, why can raw counts point the wrong way?
- **Recall questions:** Why guard small denominators? What's in the `NUMPOINTS` field? What does *Raster layer statistics* give you?

---

## Day 11: classes and colour

> [!IMPORTANT]
> **Big idea:** class breaks and colours are editorial choices. Look at the histogram, try more than one method, and
> pick the one that's fairest to the data.

**Why it matters:** the same numbers can look like a crisis or like nothing, depending on two dropdown menus.

### Learn (80 min)

- [ ] Course: **Concept: Data Normalization** and **2.2 Creating a Choropleth Map**
- [ ] ColorBrewer (colorbrewer2.org): sequential vs diverging, and the colour-blind-safe filter
- [ ] Datawrapper's guides (datawrapper.de/docs): the articles on choropleth maps

### Worked example: New York density

Follow 2.2: Graduated symbology on `Density`, YlOrBr colours, 6 classes, Quantile. Open the **Histogram** tab.
Then **make the mistake on purpose**: switch to a rainbow ramp, then to Equal Interval. Screenshot all three.

<details>
<summary>Check your answer</summary>

- The histogram is skewed: most neighbourhoods sit between about 15,000 and 70,000 people per square mile, with a long tail.
- Equal Interval puts most neighbourhoods into the bottom classes and hides the variation; quantile spreads them out.
- Extracting `"Density" > 100000` (the course's challenge) gives **10** neighbourhoods.
- With the rainbow ramp, ask someone which colour is "highest". People usually can't say without the legend.

</details>

### Your turn: your Brussels rate map, three ways

1. Map your rate three ways: quantile, equal interval and natural breaks, 5 classes, the same sequential palette.
   Put all three side by side in one layout at the same scale.
2. Write a paragraph: which would you publish, and what does each of the others exaggerate or hide?
3. Show the guarded sectors (fewer than 100 residents) in grey, with a legend entry that says so.
4. **Interactive version in Datawrapper:** export the sectors to GeoJSON in EPSG:4326, shrink the file at
   mapshaper.org (*Simplify* to about 10%), upload it to a new Datawrapper choropleth as a custom basemap, then upload
   a CSV of sector code, rate, count and population, and match on the code. Tooltips should show the rate *and* the count.

<details>
<summary>Check your answer</summary>

- In the three-map comparison, quantile will make the most of small differences. If your data is very skewed (many
  sectors with zero), natural breaks or manual round-number breaks are usually fairer.
- If the Datawrapper map shows nothing, the GeoJSON probably isn't in EPSG:4326, or the codes don't match exactly
  (Datawrapper lists the unmatched ones).

</details>

### Common mistake

> [!WARNING]
> Using a diverging palette (red to blue) for data with no meaningful middle. Diverging is for above and below
> something, like the regional average.

### Before you stop (20 min)

- **Recipe book:** classification modes; the Histogram tab; Mapshaper simplify; Datawrapper custom basemap.
- **Explain it back:** using levels and histogram equalization, explain quantile vs equal interval.
- **Recall questions:** When does a quantile map mislead? Why sequential colours for a rate? Why put the count in the tooltip?

---

## Day 12: distance and population

> [!IMPORTANT]
> **Big idea:** "how many people live near X?" combines everything so far: a buffer in metres (Week 1), a population
> layer, and a sum.

**Why it matters:** questions about access (to transport, green space, services) are central to public-sector work
and a lot of journalism.

### Learn (80 min)

- [ ] Course: **5.2 Reproject and Buffer**, **Concept: Gridded Population Datasets**, **5.3 Calculate Zonal Statistics**
- [ ] WorldPop (worldpop.org): what a constrained 100 m population grid is

### Worked example: Bengaluru's metro catchment

Follow 5.2 and 5.3: reproject the stations to **EPSG:32643** (UTM zone 43N, metres), buffer 1 km with *Dissolve*,
then Zonal Statistics (Sum) on the population grid. To match the answer exactly, use the course's station file,
`solutions/railway_station_Bangalore.gpkg`, rather than a fresh download.

<details>
<summary>Check your answer</summary>

- About **3.51 million** people live within 1 km of the course's 74 stations, out of about **11.78 million** in the
  city: roughly **30%**.
- With a fresh OpenStreetMap download you'll probably get more, because Bengaluru has opened stations since the course was written.

</details>

### Your turn: who lives near the Brussels metro?

1. Download metro stations with QuickOSM (`station` = `subway`, region layer extent) and clip them to the region.
   Compare the count with STIB's network map: are pre-metro (underground tram) stations included or not? Decide, and
   write the decision down. (In OpenStreetMap, pre-metro stops are the ones with `tram` = `yes`.)
2. Reproject to EPSG:31370 and buffer 500 m, dissolved. *Which setting stops the buffers overlapping?*
3. Download WorldPop's population grid for Belgium from hub.worldpop.org: *Population Counts → Individual countries
   2015–2030 (100 m resolution) R2025A*, Belgium, **2026**. The file is `bel_pop_2026_CN_100m_R2025A_v1.tif`, in
   EPSG:4326. (R2025A is WorldPop's newest release, marked as an early version: say so in your methods note.)
4. As the course does in 5.2, reproject your buffer and your region polygon to the grid's CRS (EPSG:4326). Then
   Zonal Statistics (Sum) on each. What share of residents live within 500 m of a metro station?

<details>
<summary>Check your answer</summary>

- About **70** stations, including about a dozen pre-metro stops (Anneessens, Lemonnier, Albert, Horta and others).
  OpenStreetMap changes, so a few either way is fine.
- WorldPop's total for the region is about **1.24 million**: close to Statbel's 1,255,834 but not equal, because
  WorldPop is a model estimate, not a count. If yours is far off, check that you chose Sum, not Mean, and that both
  layers are in the same CRS.
- With the pre-metro stops, about **34%** of residents live within 500 m of a station; without them, about **29%**.
  Your station decision moves the answer by 5 points: exactly the kind of choice that goes in a methods note.

</details>

### Common mistake

> [!WARNING]
> Buffering stations without *Dissolve*, then summing population for each buffer. Overlapping buffers count the
> same people twice or more: done that way, the buffers "contain" about 58% of Brussels' residents instead of 34%.

### Before you stop (20 min)

- **Recipe book:** buffer with Dissolve; Zonal Statistics; WorldPop download.
- **Explain it back:** why does dissolving the buffers change the answer?
- **Recall questions:** What's a constrained population grid? Why 500 m and not 500? What decision did you make about pre-metro stations?

---

## Day 13: build day, portfolio piece 2

**Brief:** a Brussels data map about your Day 9 subject, fair enough that a city planner or an editor would trust it.

- [ ] Print layout: your rate map, grey guarded sectors explained in the legend, a title that states the finding, credits and date
- [ ] Optional second panel: the metro catchment, or your ground-truth photos of a few of the points
- [ ] The Datawrapper interactive version, linked from the write-up
- [ ] **Methods note** (template in [map-checklist.md](../reference/map-checklist.md)): sources and download dates, steps, decisions (the 100-resident guard, the classes, the stations), limits (OpenStreetMap completeness from your ground truth, small areas)
- [ ] Map checklist run; [rubric](../reference/rubrics.md#piece-2-data-map) scored
- [ ] Everything in `portfolio/02-data-map/`
- [ ] Week 2 self-quiz, then the weekly review

## Day 14: buffer

Rest, or catch up. Optional: read [big idea 3](../concepts/3-where-and-when.md).

---

## Week 2 self-quiz

1. Why must a join's codes match exactly, and what's the classic way they fail?
2. Your rate field shows 0 everywhere. What's the likely cause?
3. Why guard sectors with fewer than 100 residents?
4. In the Bengaluru example, why did the rate tell a different story from the raw count?
5. Quantile, equal interval, natural breaks: which is like histogram equalization, and what's its risk?
6. When is a diverging palette right?
7. Why dissolve buffers before summing population?
8. Name three things that belong in a methods note.

<details>
<summary>Show answers</summary>

1. The software compares them character by character. Classic failures: a code read as a number in one file and text
   in the other, leading zeros lost, extra spaces, or codes from different years.
2. The new field was created as a whole-number (integer) type, so values below 1 are stored as 0. Create it as a decimal.
3. With few residents, one or two points create huge rates that are just noise.
4. Most pubs (130 of 205) are outside the buffer, but far more people live outside it too. Per resident, pubs are more
   common near the metro (about 2.1 vs 1.6 per 100,000).
5. Quantile. It can make tiny differences look dramatic.
6. When the data has a meaningful middle, like zero change or the regional average, and you care about above vs below.
7. Overlapping buffers would count the same people more than once.
8. Any three of: data sources with download dates; processing steps; decisions and thresholds; classification method;
   limits and known gaps; tools and versions.

</details>
