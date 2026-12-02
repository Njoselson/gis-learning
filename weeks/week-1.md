# Week 1: every flat map distorts something

**Big idea:** [every flat map distorts something](../concepts/1-every-map-distorts.md). Read it on Day 2.

**By Sunday you can:** load and style data in QGIS, choose a coordinate system on purpose, lay out a map ready to
print, and turn a folder of your photos into a map showing where you stood and what each lens could see.

**Portfolio piece:** a photo-walk map of a Brussels neighbourhood, with a view cone for each shot.

**How much help this week:** full step-by-step instructions. Follow them closely; next week leaves gaps.

Course: [Introduction to QGIS](https://courses.spatialthoughts.com/introduction-to-qgis.html) (Spatial Thoughts, free),
data in `data/raw/introduction_to_qgis/`.

---

## Day 1: layers, attributes and your first map

> [!IMPORTANT]
> **Big idea:** a GIS map is a stack of layers. Each layer is geometry (points, lines or polygons) plus a table of
> attributes, one row per feature.

**Why it matters:** it's the same as layers in an editing app, except every pixel or shape knows where on Earth it is,
and each feature has data you can query.

### Learn (80 min)

- [ ] [Gentle Introduction to GIS](https://docs.qgis.org/latest/en/docs/gentle_gis_introduction/): the chapters on vector data and attribute data
- [ ] Course section **1.1 Importing Vector Data**: follow it all the way through

### Worked example: the course's earthquake map

1. In QGIS, add `ne_10m_land.shp`, `gem_active_faults_harmonized.gpkg`, and `significant_earthquakes_2000_2020.tsv`
   (as a delimited text layer, X = `Longitude`, Y = `Latitude`).
2. Open the earthquake attribute table (F6). Use *Select by Expression* to select `"Year" = 2020`, then add `AND "Mag" > 7`.
3. Sort by `Total Deaths`, select the top 10, and save them as `large_earthquakes.gpkg` in `work/week-1/`.

<details>
<summary>Check your answer</summary>

- The file has **1,207** earthquakes. One has no coordinates, so QGIS may load **1,206** (look for a message about a discarded record).
- `"Year" = 2020` selects **29**. Adding `AND "Mag" > 7` leaves **6**.
- The top 10 by total deaths starts with **Haiti, 2010 (316,000)** and ends with **Sulawesi, Indonesia, 2018 (4,340)**.
- The land layer has **10** features and the faults layer **13,696**.

</details>

### Your turn: Brussels

1. Download the **statistical sectors** from Statbel's open data (statbel.fgov.be, *Open data → Statistical sectors
   2026*). Take the file ending `_3812_20260101.sqlite.zip`: Lambert 2008, in a single file that keeps the full
   field names. (The shapefile version uses short, different names, like `CNIS5_2026`.) Unzip it into `data/raw/belgium/`.
2. Add the `.sqlite` file to a new project, `work/week-1/week1.qgz`. It covers all of Belgium, about 21,000 sectors,
   so it takes a moment to draw. In the Browser panel, open *XYZ Tiles → OpenStreetMap* and drag it to the bottom of
   the layer list.
3. Open the attribute table and find the municipality code field, `cd_munty_refnis`. Brussels' 19 municipalities have
   codes **21001 to 21019**. Filter the layer to them (*right-click → Filter*): `"cd_munty_refnis" LIKE '21%'`. Then
   save the filtered layer as `data/processed/brussels_sectors.gpkg` (*right-click → Export → Save Features As*): a
   small file you'll use for the rest of the month instead of the whole country.
4. *Vector geometry → Dissolve*, dissolving on `cd_munty_refnis`, to turn the sectors into municipalities.
   Save as `data/processed/brussels_municipalities.gpkg`.
5. Pick the neighbourhood you'll photograph this week. Write it in your journal.

<details>
<summary>Check your answer</summary>

- The filtered layer has **749** sectors, and the dissolved layer **19** features, one per municipality.
- Statbel publishes new boundaries every year (and redrew many sectors in 2025), so a file from another year may have
  a slightly different number of sectors. The 19 municipalities don't change.

</details>

### Common mistake

> [!WARNING]
> Saving outputs into `data/raw/`. Raw downloads stay untouched, so you can always start over. Outputs go in
> `data/processed/` or `work/`.

### Before you stop (20 min)

- **Recipe book:** adding layers; delimited text; filtering, then saving the filtered layer; dissolving.
- **Explain it back:** in three sentences for a friend: what's a layer, and what's an attribute table?
- **Recall questions for tomorrow:** What's the difference between vector and raster data? What's one row in an attribute table? Why dissolve?

---

## Day 2: coordinate systems

> [!IMPORTANT]
> **Big idea:** a coordinate system says what your numbers mean. Measure distances and areas only in a projected
> system in metres, never in degrees or Web Mercator.

**Why it matters:** "within 500 m of the station" is wrong if the buffer was drawn in degrees. This mistake turns up
in published maps all the time.

### Learn (80 min)

- [ ] Read [big idea 1](../concepts/1-every-map-distorts.md) (15 min)
- [ ] Gentle Introduction: **Coordinate Reference Systems**
- [ ] Look up EPSG:4326, EPSG:3857, EPSG:31370 and EPSG:3812 on [epsg.io](https://epsg.io): note each one's units

### Worked example: is the course's area field right?

1. Load `nynta2010.shp` (New York neighbourhoods). Check its CRS in *Layer Properties → Information*.
2. Open the Field Calculator and create a decimal field `calc_area` = `area($geometry)`. Compare it with the `Shape_Area` field.
3. Find **Crown Heights North** (`"NTACode" = 'BK61'`). Reproject the layer to EPSG:3857 (*Vector general → Reproject
   layer*) and compute `area($geometry)` again for that neighbourhood.

<details>
<summary>Check your answer</summary>

- The layer is in **EPSG:2263** (New York State Plane, US feet). `area($geometry)` matches `Shape_Area` to within
  0.01% for every neighbourhood: the area field is right, in square feet.
- Crown Heights North is about **4.80 km²** in EPSG:2263 and about **8.35 km²** in EPSG:3857: Web Mercator makes it
  **1.74×** too big at New York's latitude.

</details>

### Your turn: Brussels, measured three ways

1. Dissolve your municipalities layer into one polygon: the Brussels-Capital Region.
2. Compute its area in km² three ways: in the layer's own CRS (`area($geometry) / 1000000`), after reprojecting to
   EPSG:3857, and after reprojecting to EPSG:4326.
3. **Make the mistake on purpose (10 min):** make a copy of the region layer and use *Assign projection* to label it
   with the *wrong* Belgian CRS (if it's EPSG:3812, label it EPSG:31370, or the other way round). Zoom to it. Then
   delete the copy.
4. **Make another one:** buffer the EPSG:4326 version by `500`. Look at the result, then buffer the metre version by `500`.

<details>
<summary>Check your answer</summary>

- In a Belgian Lambert CRS the region is about **162 km²** (Statbel's figure).
- In EPSG:3857 it's about **2.5× bigger, around 400 km²**.
- In EPSG:4326 the "area" is a tiny number of square degrees, about 0.02, which isn't a real area at all.
- The mislabelled copy lands about **700 km away**: same numbers, wrong label. Lambert 2008 data labelled as Lambert 72
  ends up in the **Baltic Sea**; Lambert 72 data labelled as Lambert 2008 ends up in the **Atlantic, off western France**.
- The 500-degree buffer covers the whole world; the 500-metre buffer is a band around the region.

</details>

### Common mistake

> [!WARNING]
> Changing the project CRS (bottom right of the window) only changes the display. To convert data, reproject the
> layer and save it.

### Before you stop (20 min)

- **Recipe book:** reproject layer; `area($geometry)`; *Assign projection* vs *Reproject layer*.
- **Explain it back:** using a lens comparison, explain why every flat map distorts something.
- **Recall questions:** Which EPSG code would you use to measure distances in Brussels? Why did the mislabelled layer jump 700 km? Why are areas 2.5× too big in Web Mercator in Brussels but only 1.74× in New York?

---

## Day 3: styling and labels

> [!IMPORTANT]
> **Big idea:** symbology is an editorial choice. Every colour, line weight and label either helps the reader or gets in the way.

**Why it matters:** you already know how much framing and grading change a photo. Map styling does the same to data.

### Learn (80 min)

- [ ] Course sections **1.2 Symbology** and **1.3 Labelling**
- [ ] [Training Manual](https://docs.qgis.org/latest/en/docs/training_manual/index.html): **Classifying Vector Data**

### Worked example: the course's earthquake map, styled

Follow 1.2 and 1.3: proportional circles for total deaths, labels with the place and the death toll, and the project
CRS set to **Equal Earth (EPSG:8857)**.

<details>
<summary>Check your answer</summary>

- Circles scale from size 3 at 5,000 deaths to size 10 at 500,000, with legend classes at 5,000, 50,000 and 500,000.
- **9** of your 10 large earthquakes have 5,000 deaths or more; the 10th (Sulawesi, 4,340) falls below the smallest legend class.
- In Equal Earth, the continents keep their true relative sizes: Africa looks much bigger than Greenland, as it really is.

</details>

### Your turn: your neighbourhood's base map

1. Install the **QuickOSM** plugin (*Plugins → Manage and Install Plugins*).
2. With QuickOSM, download for your neighbourhood (choose *Canvas extent* after zooming to it): buildings
   (key `building`), parks (key `leisure`, value `park`) and streets (key `highway`).
3. Reproject all three to **EPSG:31370** and save them as GeoPackages in `data/processed/`.
4. Style them: light grey buildings, green parks, streets by type with *Categorized* symbology (main roads heavier),
   and a label halo on street names so they stay readable. Save each layer's style (*Layer Properties → Style → Save Style*).

<details>
<summary>Check your answer</summary>

There's no single right number here (OpenStreetMap changes daily), but check: every layer's CRS is EPSG:31370; the
streets layer has a `highway` field with values like `primary`, `residential` and `footway`; and you can read the street
labels at a scale of 1:5,000.

</details>

### Common mistake

> [!WARNING]
> Styling first and asking questions later. Decide what the map is for first, then style towards that.
> A map of photo locations needs a quiet base map.

### Before you stop (20 min)

- **Recipe book:** QuickOSM query; Categorized symbology; label halos; saving styles.
- **Explain it back:** why did the course switch to Equal Earth for a world map?
- **Recall questions:** Categorized vs Graduated vs Rule-based: when do you use each? What does a label halo fix? Which licence credit does OpenStreetMap data need?

---

## Day 4: print layouts

> [!IMPORTANT]
> **Big idea:** a map isn't finished until a stranger can read it without you: title, legend, scale, credits.

**Why it matters:** this is the step that turns analysis into something you can print, publish or put in a portfolio.

### Learn (80 min)

- [ ] Course section **1.4 Print Layout**
- [ ] Training Manual: **Laying out the Maps**
- [ ] Read [map-checklist.md](../reference/map-checklist.md)

### Worked example: the course's earthquake layout

Follow 1.4: an A4 landscape layout at 1:120,000,000 with a title, legend and credits, exported as `large_earthquakes.png`.

<details>
<summary>Check your answer</summary>

Compare your PNG with `solutions/large_earthquakes.png` in the course data. The circles, legend classes and title
should match closely; fonts and colours are up to you.

</details>

### Your turn: your neighbourhood on A3

1. *Project → New Print Layout*, A3 landscape. Add your neighbourhood map at about 1:5,000.
2. Add a title, a legend (only the layers that need explaining), a scale bar in metres, a north arrow, and a credit line:
   "Data © OpenStreetMap contributors", plus your name and the date.
3. Add an inset map of the whole region, with an overview frame marking your main map's extent (*Item Properties → Overviews*).
4. Export PDF and PNG (300 dpi) to `work/week-1/`. Go through the map checklist and fix whatever fails.

<details>
<summary>Check your answer</summary>

Hold the PNG at arm's length: can you read the title and street names? Does the inset show where in Brussels this is?
Does the scale bar say metres? Is the OpenStreetMap credit there? (It's a licence requirement, not a courtesy.)

</details>

### Common mistake

> [!WARNING]
> Leaving every layer in the legend. A legend explains what isn't obvious. Nobody needs "streets" explained.

### Before you stop (20 min)

- **Recipe book:** inset map with overview frame; export settings.
- **Explain it back:** what does an inset map tell a reader that the main map can't?
- **Recall questions:** What must every published map include? Why 300 dpi? What credit does OpenStreetMap require?
- **For tomorrow:** Day 5 starts from 20–40 photos of your neighbourhood taken with location on. If there's light
  left, do the photo walk today (60 minutes); otherwise do it at midday tomorrow, before you start.

---

## Day 5: your photos on the map, with view cones

> [!IMPORTANT]
> **Big idea:** a photo's metadata is spatial data. Position, compass direction and focal length together describe
> a wedge of the world: what the camera could see.

**Why it matters:** this is where your photography and GIS meet. The same wedge is used to plan shots, to show readers
what a photographer saw, and to check whether a photo could have been taken where someone claims.

### Learn (80 min)

- [ ] Read the photo metadata section of [verification-checklist.md](../reference/verification-checklist.md)
- [ ] QGIS User Manual: **Import geotagged photos** and **Create wedge buffers** (search the Processing Toolbox; each tool has a help panel)
- [ ] Field of view from focal length: horizontal angle = 2 × atan(36 / (2 × the 35 mm-equivalent focal length)).
      Work it out for a lens you own.

### Worked example: the maths

Using the formula, calculate the horizontal field of view for 24, 26, 35, 50 and 85 mm (35 mm-equivalent), landscape orientation.

<details>
<summary>Check your answer</summary>

| Focal length | Horizontal field of view |
| --- | --- |
| 24 mm | 73.7° |
| 26 mm (a typical phone's main camera) | 69.4° |
| 35 mm | 54.4° |
| 50 mm | 39.6° |
| 85 mm | 23.9° |

For a portrait-orientation shot, use 24 instead of 36 in the formula: the frame is narrower across.

</details>

### Your turn: your photo walk

1. **Your photos:** the 20–40 photos from your walk (Day 4), taken with location on, ideally with a mix of focal
   lengths. Copy the original files to `data/raw/photos/`.
2. *Processing Toolbox → Vector creation → **Import geotagged photos***: save as `data/processed/photos.gpkg`.
   Note how many photos were skipped for having no location data. The new layer already has the compass direction
   (`direction`) and time (`timestamp`) of each photo.
3. Get the focal lengths, which the QGIS tool doesn't read. In the terminal, from the repo folder (on Windows, use
   Command Prompt for this one: PowerShell's `>` saves the file in an encoding QGIS reads badly):

   ```text
   exiftool -n -csv -FileName -FocalLengthIn35mmFormat data/raw/photos > data/processed/photos_exif.csv
   ```

4. Add the CSV to QGIS (*Layer → Add Layer → Add Delimited Text Layer*, with *No geometry*), then join it to the photos
   layer on file name (*Layer Properties → Joins*: `filename` = `FileName`). You've just done your first table join,
   which Week 2 covers properly. QGIS puts the table's name in front of every field it joins, so the focal length
   arrives as `photos_exif_FocalLengthIn35mmFormat`. (The join dialog's *Custom field name prefix* changes this.)
5. Reproject the photos to EPSG:31370 (wedge sizes are in metres).
6. Add a decimal field `fov` = `2 * degrees(atan(36 / (2 * "photos_exif_FocalLengthIn35mmFormat")))`.
7. *Vector geometry → **Create wedge buffers***: azimuth from the `direction` field, width from `fov`, outer radius 40 m.
   Use the data-defined override button next to each setting to pick the field.
8. Style the wedges semi-transparent. To see each photo, open the attribute table of the layer the import tool made
   (step 2) and switch to form view (button at the bottom right): the tool sets the `photo` field up to show the
   picture. On other layers, set it yourself: the `photo` field's widget to *Attachment*, with the integrated viewer
   set to *Image* (*Layer Properties → Attributes Form*).

<details>
<summary>Check your answer</summary>

- Each wedge points the way you faced: check one against what's in the photo.
- Wide shots make wide wedges and telephoto shots narrow ones, roughly matching the table above.
- No direction recorded? The `direction` field is empty and there's no wedge. Phones usually record direction; many
  cameras don't. Note which of your devices do.
- `FocalLengthIn35mmFormat` empty or 0? Some cameras don't write it. Multiply the real focal length by your sensor's
  crop factor instead (1.5 for most APS-C, 1.6 for Canon APS-C, 2 for Micro Four Thirds).

</details>

### Common mistake

> [!WARNING]
> Drawing wedges in EPSG:4326, where 40 means 40 degrees, so each wedge spans a continent. Reproject to metres first (Day 2).

**Stretch:** camera without GPS? Record a GPX track on your phone during the walk, then add locations to the photos by
matching timestamps. darktable (free, Mac and Windows) can apply a GPX file in its map view, and Lightroom Classic's
Map module can too. Check that the camera clock and time zone are right first.

### Before you stop (20 min)

- **Recipe book:** Import geotagged photos; ExifTool CSV; table join and its field prefix; wedge buffers with data-defined values.
- **Explain it back:** how does a focal length become an angle on a map?
- **Recall questions:** Which metadata fields make a view cone? Why reproject before making wedges? What's the field of view of a 50 mm lens?

---

## Day 6: build day, portfolio piece 1

**Brief:** a printed photo-walk map of your neighbourhood showing where each photo was taken and what it could see.

- [ ] A3 layout: base map (Day 3), photo points and view cones, 4–6 photos placed around the map with lines to their points (picture items in the layout)
- [ ] Title, legend for the cones, scale bar, north arrow, credits ("Data © OpenStreetMap contributors", your name, date)
- [ ] PDF and 300 dpi PNG in `portfolio/01-photo-walk/`
- [ ] A 150-word write-up (template in [portfolio/README.md](../portfolio/README.md))
- [ ] Score it with the [rubric](../reference/rubrics.md#piece-1-photo-walk-map) and fix the weakest criterion
- [ ] Week 1 self-quiz (below), in your journal before looking at the answers
- [ ] **Weekly review:** 30 minutes with your reviewer (agenda in [rubrics.md](../reference/rubrics.md#weekly-review-30-minutes))

## Day 7: buffer

Rest, or catch up on anything unchecked. Optional: read [big idea 2](../concepts/2-counts-vs-rates.md) to get ahead.

---

## Week 1 self-quiz

1. What's the difference between a geographic and a projected coordinate system?
2. Why does a buffer of `500` on an EPSG:4326 layer cover the world?
3. Which EPSG codes are Belgium's two Lambert systems, and what are their units?
4. What's the difference between *Assign projection* and *Reproject layer*?
5. Which metadata fields do you need to draw a view cone?
6. What's the horizontal field of view of a 35 mm lens (35 mm-equivalent)?
7. What credit must appear on a map that uses OpenStreetMap data?
8. List the elements a published map should have.

<details>
<summary>Show answers</summary>

1. Geographic CRSs use latitude and longitude in degrees on a model of the Earth. Projected CRSs flatten it, with x and
   y in metres (or feet), so distances and areas make sense.
2. The distance is read as 500 degrees, more than the Earth's circumference in either direction.
3. EPSG:31370 (Belgian Lambert 72) and EPSG:3812 (Belgian Lambert 2008), both in metres.
4. *Assign projection* only changes the label; the coordinates stay the same. *Reproject layer* recalculates the
   coordinates into a new system.
5. Position (GPS latitude and longitude), compass direction (`GPSImgDirection`) and focal length (ideally `FocalLengthIn35mmFormat`).
6. About 54°: 2 × atan(36 / 70).
7. "© OpenStreetMap contributors".
8. Title, legend (if anything needs explaining), scale, north arrow (when north isn't obvious), data sources and credits,
   date, author, and an inset or locator map when readers may not know the place.

</details>
