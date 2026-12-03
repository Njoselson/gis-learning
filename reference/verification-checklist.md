# Verification checklist

For working out where and when a photo was taken, what its metadata says, and when not to publish a location.
Based on methods published by Bellingcat, GIJN and others: read their guides for depth.

## Photo metadata

A digital photo carries **EXIF** data written by the camera, and often **IPTC/XMP** data added by people and software.

| Field | What it holds | Watch out for |
| --- | --- | --- |
| `GPSLatitude`, `GPSLongitude` | Where the camera was | Phone GPS can be tens of metres off, worse among tall buildings |
| `GPSImgDirection` | The compass direction the camera faced | Many cameras don't record it; phone compasses drift near metal |
| `FocalLengthIn35mmFormat` | Focal length in 35 mm terms | Not every camera writes it; use real focal length × crop factor |
| `DateTimeOriginal`, `OffsetTimeOriginal` | When it was taken, and the offset from UTC | Camera clocks are often wrong; many ignore daylight saving |
| `Make`, `Model`, `SerialNumber` | The device | A serial number can link photos to one camera, and so to you |
| IPTC caption, credit, copyright | Who made it and what it shows | Added by people, so only as good as they were |
| Content Credentials (C2PA) | A signed record of how the image was made and edited, written by some newer cameras and apps | Still rare, and lost when platforms re-save images: a missing record proves nothing |

**ExifTool commands** (on Windows, run these in Command Prompt):

- Everything in a file: `exiftool photo.jpg`
- Just the location: `exiftool -GPSPosition photo.jpg`
- A table for a folder: `exiftool -n -csv -FileName -Composite:GPSLatitude -Composite:GPSLongitude -GPSImgDirection -FocalLengthIn35mmFormat -DateTimeOriginal folder > photos.csv`
  (the `Composite:` versions give signed numbers, so southern and western locations come out negative)
- Remove location: `exiftool -gps:all= photo.jpg` (keeps the original as `photo.jpg_original`)
- Remove all metadata: `exiftool -all= photo.jpg` (also removes your caption and credit; add them back)

**What platforms do:** most social and messaging apps strip or rewrite metadata, so the copy you were sent rarely
carries the original's EXIF data. Missing metadata proves nothing, and metadata that is there can be edited. Treat it as a lead.

## Geolocation: where?

1. **Provenance first.** Reverse image search (Google Lens, TinEye) for the **earliest** copy and who posted it. Many
   "new" photos are old, or from somewhere else.
2. **List every clue** before searching: text on signs (in Brussels, street signs in both French and Dutch), shop
   names, number plates, road markings, transport signs, architecture, vegetation, terrain, the skyline, the light.
3. **Narrow the area:** country from language and plates, city from landmarks, neighbourhood from shops and buildings.
4. **Search for combinations:** Overpass Turbo or Bellingcat's OpenStreetMap Search ("a bakery within 50 m of a
   pharmacy") turns a city into a shortlist. AI chats and "AI geolocation" tools can suggest places too: treat their
   answers as leads, like EXIF data, however sure they sound.
5. **Confirm with imagery:** Street View, Mapillary, aerial and 3D views. Match **at least three independent features**
   and check they line up the same way from where the camera stood.
6. **Record it:** the photo and the match side by side, matching features marked, coordinates noted.

## Chronolocation: when?

1. **Shadows:** measure the shadow's direction against something with a known bearing (a street, a wall), then find the
   times in **SunCalc** when the sun is opposite it. Shadow length against an object's height gives the sun's height,
   which narrows it further (Bellingcat's Shadow Finder does this).
2. **Weather:** compare the sky, wet ground or snow with records for the claimed date (opendata.meteo.be, meteostat.net).
3. **Dated details:** posters, works, shop signs, cars, seasonal decorations, events.
4. **Imagery history:** dated aerial or street-level imagery showing when things in the scene appeared or disappeared.
5. **Corroborate:** at least two independent methods before stating a time. Mind the time zone: Belgium is UTC+1 in
   winter and UTC+2 in summer.

## Confidence

Use the same words every time:

- **Confirmed:** matched on several independent features or methods, with no contradictions
- **Likely:** a strong match with small gaps
- **Possible:** consistent, but other answers fit too
- **Unverified:** not enough evidence either way

## Case file template

```markdown
# Verification: <short description of the image>

**Image:** <where you got it, when, link or file>
**Claim:** <what the image is said to show: place, time, event>

## Provenance
- Earliest copy found: <link, date, account>
- Reverse searches run: <tools, results>

## Location
- Clues: <...>
- Search method: <Overpass query, OSM Search, landmarks>
- Match: <coordinates>; matched features: <1>, <2>, <3> (side-by-side images below)
- Confidence: <confirmed / likely / possible / unverified>

## Time
- Method 1: <shadows: bearing, SunCalc window>
- Method 2: <weather, dated details, imagery history>
- Window: <date and time range, with time zone>
- Confidence: <...>

## What would change my mind
- <evidence that would overturn the finding>

## Ethics check
- <who's in the image, consent, whether to blur faces or fuzz the location>
```

## Ethics and safety

- **Minimise harm.** Read the IFJ's *Global Charter of Ethics for Journalists*, and the codes of the Belgian press
  councils (the CDJ in French, the Raad voor de Journalistiek in Dutch).
- **Don't publish exact locations that put people at risk:** sources' and victims' homes, shelters, protesters, people
  who haven't consented. Aggregate (to a hexagon, sector or neighbourhood), offset the point, or leave it off.
- **People in photos:** image rights and data protection law (GDPR) apply to identifiable people in Belgium, and
  journalism has its own rules. If you're unsure, ask an editor before publishing.
- **Strip metadata** before publishing photos that don't need to carry a location, and before sending files to anyone
  who doesn't need it.
- **AI tools:** don't upload unpublished photos, identifiable people or sources' details to AI services. Never present
  an AI-generated or AI-altered image as a photograph. If AI helped with a piece, say so in the methods note.
- **Protect yourself:** photos taken at home carry your home's coordinates.
- **Say what you don't know.** A careful "likely" is more useful than a wrong "confirmed".
