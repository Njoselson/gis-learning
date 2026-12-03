# Week 3: fair maps, then images

**Big ideas:** finish [counts mislead; rates compare](../concepts/2-counts-vs-rates.md), then start
[where and when need evidence](../concepts/3-where-and-when.md). Read its part 1 on Day 14.

**By Friday you can:** choose classes and colours that don't mislead, work out how many people live near something,
finish a data map with a methods note, measure greenery from satellite images, and line up an old map with today's streets.

**Portfolio piece:** a data map of Brussels about something you can photograph (your Day 9 subject), with a methods note (Day 13).

**How much help this week:** Days 11–13 leave gaps for you to fill from your notes. Days 14 and 15 give a goal and
folded-away hints: try for 20 minutes before opening them.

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
- [ ] **Methods note** (template in [map-checklist.md](../reference/map-checklist.md)): sources and download dates, steps, decisions (the 100-resident guard, the classes, the stations), limits (OpenStreetMap completeness from your ground truth, the people who couldn't be placed in a sector, small areas)
- [ ] Map checklist run; [rubric](../reference/rubrics.md#piece-2-data-map) scored
- [ ] Everything in `portfolio/02-data-map/`

---

## Day 14: a satellite image is a photo with more channels

> [!IMPORTANT]
> **Big idea:** satellite images are photos with extra bands, including infrared your camera can't see. Plants glow
> in near-infrared, so you can measure greenery from space.

**Why it matters:** greenery, heat, flooding and construction can all be measured from imagery, for any place and,
often, for any year.

### Learn (80 min)

- [ ] Read [big idea 3](../concepts/3-where-and-when.md), part 1
- [ ] Gentle Introduction: **Raster data**; Training Manual: **Rasters**
- [ ] Copernicus Browser (browser.dataspace.copernicus.eu): find the date filter, the cloud-cover filter, and the
      *True color*, *False color* and *NDVI* visualisations

### Worked example: Brussels from space

In the Copernicus Browser, find a cloud-free **Sentinel-2 L2A** image of Brussels from last summer (filter cloud
cover to under 10%). Switch between true colour, false colour and NDVI.

<details>
<summary>Check your answer</summary>

- In false colour, the **Sonian Forest** (Forêt de Soignes / Zoniënwoud) in the south-east glows deep red, and so do
  the big parks. The city centre and the canal zone are grey-blue.
- In NDVI, the forest is the highest (dense summer forest is usually above about 0.6), streets and roofs are near 0,
  and water (the canal, the ponds) is below 0.
- In winter images everything looks less green: deciduous trees have no leaves. Season matters as much as place.

</details>

### Your turn: greenery by sector

**Goal:** a map of average NDVI per statistical sector, and the five greenest and least green sectors.

<details>
<summary>Hints</summary>

- In the Copernicus Browser's download tool, choose the analytical download, tick the raw bands **B04** (red) and
  **B08** (near-infrared), and pick TIFF, 32-bit float. Those values are ready to use.
- *Raster → Raster Calculator*: `("B08@1" - "B04@1") / ("B08@1" + "B04@1")` (use your layer names).
- Only if you download a full product (a `.SAFE` folder) from the Data Space catalogue instead: bands from 2022
  onwards are stored as reflectance × 10,000 plus an offset of 1,000, so subtract 1000 from each band inside the
  formula. The Browser's downloads already have this corrected.
- Zonal Statistics (Day 12) with *Mean* instead of *Sum*, on your sectors layer. Reproject so both are in the same CRS first.

</details>

**Interleave:** compare your greenery map with your Day 8 population data (residents per km²). Do the most crowded
sectors have the least green?

### Common mistake

> [!WARNING]
> Comparing a summer image with a winter one and calling the difference "loss of green". Compare the same season.

### Before you stop (20 min)

- **Recipe book:** Copernicus Browser download; Raster Calculator; Zonal Statistics (Mean).
- **Explain it back:** using Aerochrome, explain why plants are red in false colour.
- **Recall questions:** What do spatial, temporal and spectral resolution mean? What's the NDVI formula? Why compare the same season?

---

## Day 15: georeferencing an old map

> [!IMPORTANT]
> **Big idea:** a scanned map becomes data when you pin it to the real world: pick spots you can find on both maps,
> and let QGIS stretch the scan to fit. The errors tell you how well it fits.

**Why it matters:** old maps and plans show what a place used to be. Lined up with today's streets, they show change
that nobody photographed.

### Learn (80 min)

- [ ] Course: **3 Georeferencing** (3.1 to 3.3)
- [ ] Wikimedia Commons: search "plan of Brussels" (or "plan de Bruxelles") and look at plans from the 18th and 19th
      centuries. Note which are public domain and sharp enough to read street corners

### Worked example: Bengaluru in 1924

Follow 3.2: georeference `Bangalore_1924.png` with at least 6 control points and a second-order polynomial transformation.

<details>
<summary>Check your answer</summary>

- The course's own control points (`solutions/bangalore_gcps.points`) are **7** points, with an average error of about
  **0.7 pixels** and a worst point of about **2.3**. If your errors are tens of pixels, a point is misplaced: delete it and try again.
- Compare your result with `solutions/Bangalore_1924_modified.tif`.

</details>

### Your turn: a historical map of Brussels

**Goal:** one historical plan of Brussels lined up with today's streets, saved as a GeoTIFF in `data/processed/`.

<details>
<summary>Hints</summary>

- Use corners of streets and squares that still exist as control points: the Grand-Place, the cathedral, junctions on
  the boulevards, the Porte de Hal (the last of the old city gates). Keep at least 6, spread over the whole sheet.
- Use OpenStreetMap as the reference layer and EPSG:31370 as the target CRS.
- Delete the point with the biggest error, add another somewhere else, and watch the errors change.

</details>

### Common mistake

> [!WARNING]
> Bunching the control points in the middle of the map. The edges then warp freely. Spread them out, corners included.

### Before you stop (20 min)

- **Recipe book:** Georeferencer steps; transformation types; reading the residuals.
- **Explain it back:** what's a control point, and what does its error tell you?
- **Recall questions:** How many control points for a second-order polynomial? Why spread them out? What's a residual?

---

## Friday: weekly review (30 min)

Show piece 2, the data map and its methods note, to your reviewer and go through its rubric together, using the agenda
in [rubrics.md](../reference/rubrics.md#weekly-review-30-minutes). Do the self-quiz first, in your journal.

---

## Week 3 self-quiz

1. Quantile, equal interval, natural breaks: which is like histogram equalization, and what's its risk?
2. When is a diverging palette right?
3. Why dissolve buffers before summing population?
4. Name three things that belong in a methods note.
5. How big is one Sentinel-2 pixel on the ground, and how often is the same place photographed?
6. Why does vegetation look red in false colour?
7. What's the NDVI formula, and roughly what values do forest, roofs and water have?
8. How many control points does a second-order polynomial need, and what does one large error tell you?

<details>
<summary>Show answers</summary>

1. Quantile. It can make tiny differences look dramatic.
2. When the data has a meaningful middle, like zero change or the regional average, and you care about above vs below.
3. Overlapping buffers would count the same people more than once.
4. Any three of: data sources with download dates; processing steps; decisions and thresholds; classification method;
   limits and known gaps; tools and versions.
5. 10 × 10 m (for the visible and near-infrared bands), with a new image every few days.
6. Healthy leaves reflect near-infrared strongly, and false colour displays near-infrared in the red channel.
7. (NIR − red) / (NIR + red). Dense forest above about 0.6, roofs and streets near 0, water below 0.
8. At least 6. One point with a much larger error than the rest is probably misplaced: delete it and place it again.

</details>
