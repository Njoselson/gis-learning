# Week 3: where and when need evidence

**Big idea:** [where and when need evidence](../concepts/3-where-and-when.md). Read it on Day 15.

**By Sunday you can:** find and use free satellite and aerial images, show change over time, line up a historical map
with today's streets, work out where a photo was taken and when, collect geotagged notes in the field, and decide when
a location shouldn't be published.

**Portfolio piece:** a before/after piece about a Brussels place that changed, *or* a verification case file for one image.

**How much help this week:** goals and hints. Each "your turn" says what to achieve; the hints are folded away. Try
for 20 minutes before opening them.

---

## Day 15: a satellite image is a photo with more channels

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

**Interleave:** compare your greenery map with your Week 2 population map. Do the densest sectors have the least green?

### Common mistake

> [!WARNING]
> Comparing a summer image with a winter one and calling the difference "loss of green". Compare the same season.

### Before you stop (20 min)

- **Recipe book:** Copernicus Browser download; Raster Calculator; Zonal Statistics (Mean).
- **Explain it back:** using Aerochrome, explain why plants are red in false colour.
- **Recall questions:** What do spatial, temporal and spectral resolution mean? What's the NDVI formula? Why compare the same season?

---

## Day 16: change over time, and old maps

> [!IMPORTANT]
> **Big idea:** a before/after is only fair if both images show the same area at the same scale, and each one's date
> and source is stated.

**Why it matters:** before/afters are some of the most-read pieces in visual journalism. Brussels has aerial photos
going back to 1930.

### Learn (80 min)

- [ ] Course: **3 Georeferencing** (3.1 to 3.3)
- [ ] **BruCiel** (bruciel.brussels): Brussels aerial photos from different years, side by side. Find the years available
- [ ] Brussels' **orthophotos** (UrbIS): in the [Geobru catalogue](https://geobru-geonetwork.irisnet.be/geonetwork/srv/eng/catalog.search),
      search "ortho". You'll find recent years and historical ones (1944, 1953, 1961, 1987 and more). Open one
      record and find its WMS address and licence

### Worked example: Bengaluru in 1924

Follow 3.2: georeference `Bangalore_1924.png` with at least 6 control points and a second-order polynomial transformation.

<details>
<summary>Check your answer</summary>

- The course's own control points (`solutions/bangalore_gcps.points`) are **7** points, with an average error of about
  **0.7 pixels** and a worst point of about **2.3**. If your errors are tens of pixels, a point is misplaced: delete it and try again.
- Compare your result with `solutions/Bangalore_1924_modified.tif`.

</details>

### Your turn: a Brussels place that changed

**Goal:** a before/after layout of one place, plus one historical map lined up with today's streets.

Ideas: the North Quarter (Quartier Nord / Noordwijk) around the North Station, largely demolished and rebuilt from the
late 1960s; the central boulevards, made a pedestrian zone from 2015; the canal zone; a park or a site you've photographed.

<details>
<summary>Hints</summary>

- Use BruCiel to find the years that show the change best. For the layout, use images you're allowed to publish:
  orthophotos from the Geobru catalogue through their WMS (check each record's licence and credit the source), or
  Sentinel-2 for large changes.
- In the layout, put two map items side by side and set the same scale on both. Add a date and source to each.
- For the historical map, Wikimedia Commons has public-domain plans of Brussels from the 18th and 19th centuries.
  Use corners of streets and squares that still exist as control points, and keep at least 6.

</details>

### Common mistake

> [!WARNING]
> Different scales in the before and after. Readers compare sizes, so a building that "grew" may just be zoomed in.

### Before you stop (20 min)

- **Recipe book:** Georeferencer steps; adding a WMS; matching scale in two layout maps.
- **Explain it back:** what's a control point, and what does its error tell you?
- **Recall questions:** How many control points for a second-order polynomial? Why state the date of each image? Where do Brussels' yearly orthophotos come from?

---

## Day 17: where was this taken?

> [!IMPORTANT]
> **Big idea:** geolocation is a method, not a hunch: provenance, clues, candidates, then a match on at least three
> independent features.

**Why it matters:** newsrooms and investigators verify photos and videos this way every day, and photographers are
good at it because they read images closely.

### Learn (80 min)

- [ ] [verification-checklist.md](../reference/verification-checklist.md), the geolocation section
- [ ] Bellingcat's guides (bellingcat.com/resources) and GIJN's (gijn.org) on geolocation
- [ ] Tools: reverse image search (Google Lens, TinEye) for a photo's earliest copy; **Overpass Turbo**
      (overpass-turbo.eu) and Bellingcat's **OpenStreetMap Search** (osm-search.bellingcat.com) to find places where
      certain things are close together; **Mapillary** and Google Street View to confirm

### Worked example: the Overpass search

In Overpass Turbo, zoom the map to central Brussels, type this out and run it. It finds bakeries within 50 m of a pharmacy:

```text
[out:json][timeout:60];
nwr["amenity"="pharmacy"]({{bbox}})->.pharmacies;
nwr["shop"="bakery"](around.pharmacies:50);
out center;
```

Then change it: a different pair of features, a different distance.

<details>
<summary>Check your answer</summary>

- `{{bbox}}` means "the area on screen", so zooming out finds more. If you get nothing, zoom out or increase 50.
- This is how a clue like "a bakery next to a pharmacy" becomes a shortlist of street corners to check in Street View.

</details>

### Your turn: five known-answer photos

**Goal:** geolocate five photos whose answer you can check, and record your confidence before checking.

<details>
<summary>Hints</summary>

- Swap 5 photos with a friend, with location data stripped (`exiftool -gps:all= photo.jpg`; see Day 19). Or ask
  someone to send you 5 photos from places you don't know.
- Brussels clues: street signs in both French and Dutch mean you're in the Brussels region; STIB stop signs; Belgian
  number plates (red characters on white).
- Write your answer, your confidence (confirmed, likely, possible) and the clues you used *before* checking.

</details>

### Common mistake

> [!WARNING]
> Confirming on one matching feature. Lots of corners have a bakery. Match three independent things.

### Before you stop (20 min)

- **Recipe book:** the Overpass `around` query; your geolocation steps in order.
- **Explain it back:** why look for the earliest copy of a photo first?
- **Recall questions:** What does `{{bbox}}` do? Name three clues in a Brussels street photo. How many matching features before "confirmed"?

---

## Day 18: when was this taken?

> [!IMPORTANT]
> **Big idea:** chronolocation is golden-hour planning in reverse: from the light in a photo, work out the time.
> Back it up with a second, independent method.

**Why it matters:** "this photo is from today" is one of the most common false claims online.

### Learn (80 min)

- [ ] Bellingcat (bellingcat.com/resources): **Using the Sun and the Shadows for Geolocation** (2020), **Unsure When a
      Video or Photo was Taken? How to Tell by Measuring the Length of Shadows** (2021) and **Chronolocation** (2023)
- [ ] **SunCalc** (suncalc.org): sun direction and height for any place, date and time. If you use a sun-planning app
      for shoots, it works the same way
- [ ] Bellingcat's **Shadow Finder** tool (2024)
- [ ] Time zones in metadata: Belgium is on UTC+1 in winter and UTC+2 in summer. Check whether your camera records the
      offset (`exiftool -OffsetTimeOriginal photo.jpg`)

### Worked example: your own shadow

Photograph a lamppost and its shadow and note the exact time. Measure the street's bearing: draw a line along it in a
scratch layer (EPSG:31370) and use `degrees(azimuth(start_point($geometry), end_point($geometry)))` in the Field Calculator.
Estimate the shadow's direction against the street, and find the time in SunCalc when the sun is opposite it.

<details>
<summary>Check your answer</summary>

- Within an hour of the real time is a good first result. Shadows move about 15° an hour around midday, slower near
  sunrise and sunset.
- If you're out by exactly an hour, check daylight saving time.

</details>

### Your turn: two methods for one photo

**Goal:** for one outdoor photo (yours or a public one), a time window from shadows, checked against a second method.

<details>
<summary>Hints</summary>

- Second methods: the weather that day (the Royal Meteorological Institute's open data at opendata.meteo.be, or
  meteostat.net); dated details in the scene (posters, works, shop signs); dated aerial or street-level imagery.
- **Practice puzzle:** measure the bearing of the Rue de la Loi / Wetstraat. With SunCalc, find the dates when the sun
  rises or sets in line with it.

</details>

<details>
<summary>Puzzle answer</summary>

The street runs at about **109°** from west to east (289° the other way). The sun rises in line with it around
**19 February** and **23 October**, and sets in line with it around **20 April** and **21 August**. Within a few days
is a good answer. Buildings hide the real horizon, so you see the sun in the gap only once it's a few degrees up:
about a week later in spring, and about a week earlier in late summer and autumn.

</details>

### Common mistake

> [!WARNING]
> Trusting the EXIF time. Camera clocks are often wrong, many cameras ignore daylight saving, and metadata is easy to edit.

### Before you stop (20 min)

- **Recipe book:** street bearing with `azimuth()`; SunCalc workflow; weather lookup.
- **Explain it back:** how is chronolocation like planning a golden-hour shoot?
- **Recall questions:** How fast do shadows turn around midday? What's Belgium's UTC offset in summer? Name two independent ways to check a time.

---

## Day 19: field work, metadata and ethics

> [!IMPORTANT]
> **Big idea:** knowing where something is gives you power over it. Collect locations carefully, strip them when
> they're not needed, and don't publish an exact point that could harm someone.

**Why it matters:** photographers handle other people's locations all the time, often without noticing.

### Learn (80 min)

- [ ] QField documentation, "Getting started" (docs.qfield.org)
- [ ] [verification-checklist.md](../reference/verification-checklist.md), the ethics section
- [ ] Journalism ethics codes: the IFJ's **Global Charter of Ethics for Journalists**, and the Belgian press councils'
      codes (the CDJ in French, the Raad voor de Journalistiek in Dutch)

### Your turn: three tasks

Short on time? Do goals 2 and 3 today (Week 4 needs both) and goal 1 on the buffer day.

**Goal 1:** 10 field points with photos, collected on your phone and back in QGIS.

<details>
<summary>Hints</summary>

Make a GeoPackage point layer with fields `category`, `note` and `photo` (Attachment widget). Install the
**QFieldSync** plugin, package the project for QField, collect points on a walk, then sync back. Getting the project
onto your phone is the fiddliest step. The simplest way is QFieldCloud's free Community plan (sign up at
app.qfield.cloud, then upload the project from the QFieldSync plugin); the other is copying the packaged folder over by
cable (see *Storage* in the QField docs).

</details>

**Goal 2:** five photos with their location removed, and proof that it's gone.

<details>
<summary>Hints</summary>

Work on copies. `exiftool photo.jpg` shows everything; `exiftool -gps:all= photo.jpg` removes location (ExifTool keeps
the original as `photo.jpg_original`). Run `exiftool photo.jpg` again to check. Also look for anything else that
identifies you, like a camera serial number or owner name.

</details>

**Goal 3:** your field points shown two ways, exact and aggregated into 200 m hexagons, and a one-page
**location ethics policy** in `portfolio/location-ethics.md`.

<details>
<summary>Hints</summary>

*Vector creation → Create grid* (hexagon, 200 m, EPSG:31370), then Count points in polygon (Day 10). Your policy
should say when you publish exact points, when you aggregate, and when you leave a place off the map entirely
(shelters, sources' homes, people who haven't consented).

</details>

### Common mistake

> [!WARNING]
> Uploading originals to a public web map. Photos taken at home carry your home's coordinates.

### Before you stop (20 min)

- **Recipe book:** QFieldSync; ExifTool strip and check; hexagon aggregation.
- **Explain it back:** when would you aggregate points rather than show them?
- **Recall questions:** What does `exiftool -gps:all=` remove, and what does it leave? What does QFieldSync do? Name one place you'd never put on a map.

---

## Day 20: build day, portfolio piece 3

**Brief, option A:** a before/after of your Day 16 place: two matched images, dates and sources, a caption saying what
changed and how you know, and one of your own photos of the place today.

**Brief, option B:** a verification case file for one image, using the template in
[verification-checklist.md](../reference/verification-checklist.md): provenance, location, time, evidence side by side, confidence.

- [ ] Piece in `portfolio/03-change-or-verification/`, with a short write-up
- [ ] Credits for every image, checked against each source's terms
- [ ] [Rubric](../reference/rubrics.md#piece-3-before-and-after-or-verification) scored
- [ ] Week 3 self-quiz, then the weekly review

## Day 21: buffer

Rest, or catch up. Optional: read [big idea 4](../concepts/4-make-it-repeatable.md).

---

## Week 3 self-quiz

1. How big is one Sentinel-2 pixel on the ground, and how often is the same place photographed?
2. Why does vegetation look red in false colour?
3. What's the NDVI formula, and roughly what values do forest, roofs and water have?
4. Why must a before/after use the same scale?
5. What's the difference between geolocation and chronolocation?
6. Name two independent ways to check when a photo was taken.
7. What's Belgium's UTC offset in winter and in summer?
8. When should you aggregate or leave out a location?

<details>
<summary>Show answers</summary>

1. 10 × 10 m (for the visible and near-infrared bands), with a new image every few days.
2. Healthy leaves reflect near-infrared strongly, and false colour displays near-infrared in the red channel.
3. (NIR − red) / (NIR + red). Dense forest above about 0.6, roofs and streets near 0, water below 0.
4. Readers compare sizes and distances between the two images; a scale change looks like a real change.
5. Geolocation works out where; chronolocation works out when.
6. Any two of: shadows with SunCalc; weather records; dated details in the scene; dated aerial or street-level imagery.
7. UTC+1 in winter, UTC+2 in summer.
8. When an exact point could put someone at risk or isn't needed for the story: shelters, sources' and victims' homes,
   protesters, people who haven't consented.

</details>
