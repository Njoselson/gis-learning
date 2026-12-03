# Map checklist and methods note

Run the checklist on every map before you call it done. Then write the methods note.

## Map checklist

### Purpose

- [ ] I can say what this map shows in one sentence, and the title says it
- [ ] Everything on the map helps answer that; anything that doesn't is gone

### Data and analysis

- [ ] Distances and areas were calculated in a projected CRS
- [ ] Counts are normalised (per resident, per home, per km²), or the map says clearly that it shows raw counts and why
- [ ] Small denominators are handled (grayed out, and the legend says why)
- [ ] I know how many records I couldn't map, and I've said so

### Classification and colour

- [ ] The classification method fits the data, and I tried at least one other
- [ ] Sequential colours for low-to-high data, diverging only where there's a meaningful middle (such as zero change or the regional average)
- [ ] The palette is colour-blind-safe (ColorBrewer's filter) and works in greyscale
- [ ] No-data areas look different from low values

### Reading the map

- [ ] Legend with units, and class breaks a reader can understand (round numbers)
- [ ] Labels readable at the size people will see it; nothing important is hidden under a label
- [ ] A scale bar, and a north arrow if north isn't up or isn't obvious
- [ ] A locator or inset map if readers may not know the place
- [ ] Credit line: data sources, date of data, your name, the date you made it

### Web maps

- [ ] Works on a phone: legend visible, tooltips readable, no tiny tap targets
- [ ] Tooltips show the raw numbers behind each rate
- [ ] Loads quickly (shapes simplified)

### Ethics

- [ ] No exact location that could put a person at risk (see the ethics section of [verification-checklist.md](verification-checklist.md))
- [ ] The map supports the headline, and doesn't overstate it

## Methods note template

Copy this into the piece's folder in `portfolio/`. Keep it under a page: specific enough that someone could repeat
your work, short enough that they'll read it.

```markdown
# Methods: <title>

**Question:** <the one question the map answers>

**Data**
- <dataset name>, <publisher>, <URL>, downloaded <date>, last updated <date>. <What one row or one feature is.>
- <...>

**Steps**
1. <Filtering: what you kept and why, with counts before and after>
2. <Joins: which key, how many matched, what didn't and why>
3. <Calculations: the exact formula, and the guard for small numbers>
4. <Classification: method, number of classes, why>

**Decisions**
- <What you counted, and why (for example: all cafés, or only those open in the evening)>
- <Thresholds and their reasons (for example: sectors with fewer than 100 residents left grey)>

**Limits**
- <Records you couldn't map, and how they might be distributed>
- <How complete the data is (your ground-truth check), and which numbers are estimates (such as WorldPop)>
- <Boundary effects: would different areas change the story?>
- <What this map can't tell you>

**Tools:** QGIS <version>, <other tools>

**AI use:** <which tool, what it did, and how you checked it; or "none">
```
