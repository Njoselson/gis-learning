# Week 4: then and now, where and when

**Big idea:** [where and when need evidence](../concepts/3-where-and-when.md). Read its part 2 on Day 18.

**By Friday you can:** make a fair before/after of a Brussels place, work out where and when a photo was taken, and
make your own data by tracing it, with a form that keeps it consistent.

**Portfolio piece:** a before/after of a Brussels place that changed (Day 17).

**How much help this week:** goals and folded-away hints. Try for 20 minutes before opening them.

---

## Day 16: Brussels then and now

> [!IMPORTANT]
> **Big idea:** a before/after is only fair if both images show the same area at the same scale, and each one's date
> and source is stated.

**Why it matters:** before/afters are some of the most-read pieces in visual journalism. Brussels has aerial photos
going back to 1930.

### Learn (80 min)

- [ ] **BruCiel** (bruciel.brussels): Brussels aerial photos from different years, side by side. Find the years available
- [ ] Brussels' **orthophotos** (UrbIS): in the [Geobru catalogue](https://geobru-geonetwork.irisnet.be/geonetwork/srv/eng/catalog.search),
      search "ortho". You'll find recent years and historical ones (1944, 1953, 1961, 1987 and more). Open one
      record and find its WMS address and licence
- [ ] Training Manual: **Web Mapping Services** (how to add a WMS layer to QGIS)

### Worked example: measure the Grand-Place

1. Add the most recent orthophoto as a WMS layer: *Layer → Data Source Manager → WMS/WMTS*, *New*, paste the address
   from the catalogue, *Connect*, and add the layer.
2. Zoom to the Grand-Place at about 1:1,000.
3. Measure its length and width with the *Measure Line* tool.

<details>
<summary>Check your answer</summary>

- The open square is roughly **110 m long and 65–70 m wide**. If you get kilometres or a tiny number, check the
  measurement units in *Project → Properties → General*.
- If the image is blank, zoom in further: many WMS layers only draw at street scales.

</details>

### Your turn: a Brussels place that changed

**Goal:** two dated images of one place, matched in area and scale, side by side in a layout, ready to finish tomorrow.

Ideas: the North Quarter (Quartier Nord / Noordwijk) around the North Station, largely demolished and rebuilt from the
late 1960s; the central boulevards, made a pedestrian zone from 2015; the canal zone; a park or a site you've photographed.

<details>
<summary>Hints</summary>

- Use BruCiel to find the years that show the change best. For the layout, use images you're allowed to publish:
  orthophotos from the Geobru catalogue through their WMS (check each record's licence and credit the source), or
  Sentinel-2 for large changes.
- In the layout, put two map items side by side and set the same scale on both. Add a date and source to each.

</details>

### Common mistake

> [!WARNING]
> Different scales in the before and after. Readers compare sizes, so a building that "grew" may just be zoomed in.

### Before you stop (20 min)

- **Recipe book:** adding a WMS; *Measure Line*; matching scale in two layout maps.
- **Explain it back:** what makes a before/after fair?
- **Recall questions:** Why state the date of each image? Where do Brussels' orthophotos come from? Why set both maps to the same scale?

---

## Day 17: build day, portfolio piece 3

**Brief:** a before/after of your Day 16 place: two matched images, dates and sources, a caption saying what changed
and how you know, and one of your own photos of the place today.

- [ ] Today's photo of the place (midday light), from a spot you mark on the map
- [ ] Layout finished: both images at the same scale, each with its date and source, your photo, and a caption
- [ ] Credits for every image, checked against each source's terms
- [ ] The piece and a short write-up in `portfolio/03-before-after/`
- [ ] [Rubric](../reference/rubrics.md#piece-3-before-and-after) scored, and the weakest criterion fixed

---

## Day 18: where was this taken?

> [!IMPORTANT]
> **Big idea:** geolocation is a method, not a hunch: provenance, clues, candidates, then a match on at least three
> independent features.

**Why it matters:** newsrooms and investigators verify photos and videos this way every day, and photographers are
good at it because they read images closely.

### Learn (80 min)

- [ ] Read [big idea 3](../concepts/3-where-and-when.md), part 2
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

- Swap 5 photos with a friend, with the location removed first (`exiftool -gps:all= photo.jpg` does it; Day 22 covers
  this properly). Or ask someone to send you 5 photos from places you don't know.
- Brussels clues: street signs in both French and Dutch mean you're in the Brussels region; STIB stop signs; Belgian
  number plates (red characters on white).
- Write your answer, your confidence (confirmed, likely, possible) and the clues you used *before* checking.
- **AI as a lead:** give a free AI chat one of your own test photos (location stripped) and ask where it was taken.
  Check its answer the way you check your own, with three independent matching features. Note how sure it sounded,
  and whether it was right.

</details>

### Common mistake

> [!WARNING]
> Confirming on one matching feature. Lots of corners have a bakery. Match three independent things.

### Before you stop (20 min)

- **Recipe book:** the Overpass `around` query; your geolocation steps in order.
- **Explain it back:** why look for the earliest copy of a photo first?
- **Recall questions:** What does `{{bbox}}` do? Name three clues in a Brussels street photo. How many matching features before "confirmed"?

---

## Day 19: when was this taken?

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

## Day 20: making your own data

> [!IMPORTANT]
> **Big idea:** when the data you need doesn't exist, you make it: trace it from a map or an image, or record it on
> the spot. A form with fixed choices keeps it consistent, so you can count it later.

**Why it matters:** newsrooms and public bodies make their own data all the time: lost green spaces, empty shopfronts,
damaged buildings. A dataset you made yourself, with a clear method, is often the story.

### Learn (80 min)

- [ ] Course: **4 Data Editing** (4.1 Attribute Forms and 4.2 Digitizing Polygons)
- [ ] QGIS User Manual: **snapping** (search "snapping and digitizing options"): why neighbouring shapes should share edges

### Worked example: Bengaluru's lost lakes

Follow 4.1 and 4.2: open `Digitizing.qgz`, make the `banglore_lakes` layer with a `status` drop-down (Value Map:
1 Healthy, 2 Partially Lost, 3 Lost) that can't be left empty, then trace every lake on the 1924 map.

<details>
<summary>Check your answer</summary>

- **24** lakes, and the form won't save a lake without a status.
- The course's own version (`solutions/banglore_lakes_final.gpkg`) marks **3** healthy, **5** partially lost and
  **16** lost: two-thirds of the lakes on the 1924 map are gone. Your outlines and some status calls will differ a
  little; the count shouldn't.
- Open the solution next to yours and compare a few outlines. Where they differ, which follows the scan more closely?

</details>

### Your turn: two layers of your own

**Goal 1:** in your Day 16 place, trace at least five things that changed between the two orthophoto years, as
polygons with a `change` drop-down (for example demolished, new, rebuilt). Add the layer to your before/after if it
helps the reader.

**Goal 2:** the layer you'll take into the field on Monday: a GeoPackage point layer `field_points` with a `category`
drop-down (your own categories), a `note`, a `photo` (*Attachment* widget) and a `date` that fills itself in.

<details>
<summary>Hints</summary>

- Turn on snapping (*Snapping Toolbar*) before tracing shapes that touch, so they share edges with no gaps.
- A date that fills itself in: in *Attributes Form*, select the field, and under *Defaults* set the default value to `now()`.
- Make the drop-downs required (*Constraints → Not null*, enforced), as the course does, so nothing gets saved half-filled.

</details>

### Common mistake

> [!WARNING]
> Typing categories freehand ("Mural", "mural", "murals"). Every spelling becomes its own category when you count.
> Use a drop-down.

### Before you stop (20 min)

- **Recipe book:** new GeoPackage layer; Value Map; Not null; snapping; default values.
- **Explain it back:** why does a drop-down make your data more trustworthy than free text?
- **Recall questions:** What does snapping prevent? Where do you set a field's default value? What share of the 1924 lakes are lost?

---

## Friday: weekly review (30 min)

Show piece 3, the before/after, to your reviewer and go through its rubric together, using the agenda in
[rubrics.md](../reference/rubrics.md#weekly-review-30-minutes). Do the self-quiz first, in your journal.

---

## Week 4 self-quiz

1. Why must a before/after use the same scale?
2. What's the difference between geolocation and chronolocation?
3. How many matching features do you need before calling a location confirmed?
4. What does `{{bbox}}` do in Overpass Turbo?
5. Name two independent ways to check when a photo was taken.
6. What's Belgium's UTC offset in winter and in summer?
7. What does a Value Map widget do, and why make a field Not null?
8. What does snapping prevent when you trace shapes that touch?

<details>
<summary>Show answers</summary>

1. Readers compare sizes and distances between the two images; a scale change looks like a real change.
2. Geolocation works out where; chronolocation works out when.
3. At least three independent features that line up the same way from where the camera stood.
4. It stands for the area on screen, so the query searches only what you're looking at.
5. Any two of: shadows with SunCalc; weather records; dated details in the scene; dated aerial or street-level imagery.
6. UTC+1 in winter, UTC+2 in summer.
7. It gives the field a drop-down of fixed choices. Not null makes the form refuse to save until it's filled in, so
   every feature can be counted.
8. Gaps and overlaps (slivers) along edges that should be shared.

</details>
