# Week 2: from your photos to fair counts

**Big ideas:** finish [every flat map distorts something](../concepts/1-every-map-distorts.md) with your view cones,
then start [counts mislead; rates compare](../concepts/2-counts-vs-rates.md). Read it on Day 8.

**By Friday you can:** draw what each photo's lens could see, finish a printed photo-walk map, join tables to shapes,
turn data into points, and turn counts into fair rates.

**Portfolio piece:** the photo-walk map with a view cone for each shot (Day 7).

**How much help this week:** Days 6 and 7 still spell out each step. From Day 8 the "your turn" steps leave gaps: when
a step says *which tool?*, find it in your recipe book or the Processing Toolbox search box before looking anywhere else.

---

## Day 6: view cones

> [!IMPORTANT]
> **Big idea:** a view cone is the lens's field of view drawn on the map: a wedge from where you stood, pointing where
> you faced, as wide as the lens could see.

**Why it matters:** the wedge shows readers what the photographer saw, and it's a quick test of a claim: could a photo
of that building have been taken from there?

### Learn (80 min)

- [ ] QGIS User Manual: **Create wedge buffers** (Processing Toolbox help panel)
- [ ] QGIS User Manual: the **data-defined override** button (search "data defined override"). It lets a tool take a
      value from a field, feature by feature, instead of one number for every feature
- [ ] Re-read the units section of [big idea 1](../concepts/1-every-map-distorts.md): wedges, like buffers, are measured
      in the layer's units

### Worked example: one wedge you can check

1. *Layer → Create Layer → New Temporary Scratch Layer*: geometry type Point, CRS EPSG:31370. Toggle editing, click
   *Add Point Feature*, click once anywhere in Brussels, and save the edit.
2. *Vector geometry → Create wedge buffers* on that point: azimuth `90` (east), wedge width `39.6` (a 50 mm lens),
   outer radius `40`.
3. Open the wedge's attribute table and add a decimal field `area` = `area($geometry)`.
4. Run the tool again with a width of `73.7` (a 24 mm lens) and compare.

<details>
<summary>Check your answer</summary>

- The 50 mm wedge covers about **553 m²** and the 24 mm one about **1,029 m²**: slices of a 40 m circle, 39.6° and
  73.7° wide. (Yours may be a touch lower: QGIS draws the curve with short straight segments.)
- The wedge is centred on east: the width is the *whole* angle, split either side of the azimuth.
- If the wedge covers half of Europe, the point layer is in EPSG:4326, where 40 means 40 degrees.

</details>

### Your turn: your photo walk's view cones

Open your Week 1 project (`work/week-1/week1.qgz`): the photo layer and its join are there.

1. Reproject the photos to EPSG:31370 (wedge sizes are in metres). The reprojected copy keeps the joined fields.
2. Add a decimal field `fov` = `2 * degrees(atan(36 / (2 * "photos_exif_FocalLengthIn35mmFormat")))`.
3. *Vector geometry → **Create wedge buffers***: azimuth from the `direction` field, width from `fov`, outer radius 40 m.
   Use the data-defined override button next to each setting to pick the field.
4. Style the wedges semi-transparent. To see each photo, open the attribute table of the layer the import tool made
   (Day 5) and switch to form view (button at the bottom right): the tool sets the `photo` field up to show the
   picture. On other layers, set it yourself: the `photo` field's widget to *Attachment*, with the integrated viewer
   set to *Image* (*Layer Properties → Attributes Form*).

<details>
<summary>Check your answer</summary>

- Each wedge points the way you faced: check one against what's in the photo.
- Wide shots make wide wedges and telephoto shots narrow ones, roughly matching Day 5's table.
- No direction recorded? The `direction` field is empty and there's no wedge. Phones usually record direction; many
  cameras don't. Note which of your devices do.

</details>

### Common mistake

> [!WARNING]
> Trusting every compass reading. Phone compasses drift near metal, cars and steel-framed buildings. Check a few
> wedges against their photos, and say in your notes how many you corrected or left out.

### Before you stop (20 min)

- **Recipe book:** wedge buffers with data-defined values; form view for photos.
- **Explain it back:** how does a focal length become an angle on a map?
- **Recall questions:** Why reproject before making wedges? Is the wedge width the whole angle or half of it? Which field holds the compass direction?

---

## Day 7: build day, portfolio piece 1

**Brief:** a printed photo-walk map of your neighbourhood showing where each photo was taken and what it could see.

- [ ] A3 layout: base map (Day 3), photo points and view cones (Day 6), 4–6 photos placed around the map with lines to their points (picture items in the layout)
- [ ] Title, legend for the cones, scale bar, north arrow, credits ("Data © OpenStreetMap contributors", your name, date)
- [ ] PDF and 300 dpi PNG in `portfolio/01-photo-walk/`
- [ ] A 150-word write-up (template in [portfolio/README.md](../portfolio/README.md))
- [ ] Score it with the [rubric](../reference/rubrics.md#piece-1-photo-walk-map) and fix the weakest criterion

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

**Why it matters:** you're choosing the subject of your next portfolio piece. Pick something you can photograph and count.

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

## Friday: weekly review (30 min)

Show piece 1, the photo-walk map, to your reviewer and go through its rubric together, using the agenda in
[rubrics.md](../reference/rubrics.md#weekly-review-30-minutes). Do the self-quiz first, in your journal.

---

## Week 2 self-quiz

1. Which metadata fields do you need to draw a view cone?
2. Why reproject before making wedges?
3. Why must a join's codes match exactly, and what's the classic way they fail?
4. What does QGIS call a field that comes in through a join?
5. Your joined Brussels population is 2,785 short of Statbel's total. Why?
6. Your rate field shows 0 everywhere. What's the likely cause?
7. Why guard sectors with fewer than 100 residents?
8. In the Bengaluru example, why did the rate tell a different story from the raw count?

<details>
<summary>Show answers</summary>

1. Position (GPS latitude and longitude), compass direction (`GPSImgDirection`) and focal length (ideally `FocalLengthIn35mmFormat`).
2. The outer radius is in the layer's units. In EPSG:4326, 40 means 40 degrees, so each wedge spans a continent.
3. The software compares them character by character. Classic failures: a code read as a number in one file and text
   in the other, leading zeros lost, extra spaces, or codes from different years.
4. The joined table's name, an underscore, then the field's name, like `photos_exif_FocalLengthIn35mmFormat`, unless
   you set a different prefix in the join.
5. Statbel lists residents it couldn't place in a sector under codes ending in `ZZZZ`. Those rows have no shape, so
   they can't join.
6. The new field was created as a whole-number (integer) type, so values below 1 are stored as 0. Create it as a decimal.
7. With few residents, one or two points create huge rates that are just noise.
8. Most pubs (130 of 205) are outside the buffer, but far more people live outside it too. Per resident, pubs are more
   common near the metro (about 2.1 vs 1.6 per 100,000).

</details>
