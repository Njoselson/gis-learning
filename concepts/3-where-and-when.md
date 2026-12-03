# Big idea 3: where and when need evidence

**Weeks 3 to 5** · used again on Days 28 and 29

> [!IMPORTANT]
> A location or a time is a claim, like a caption. Before you publish it, find at least two independent pieces of
> evidence, and say how sure you are.

## Part 1: a satellite image is a photo with more channels

Everything you know about digital images carries over:

| Photography | Satellite imagery |
| --- | --- |
| Pixel | A patch of ground: one Sentinel-2 pixel covers 10 × 10 m |
| Colour channels (R, G, B) | **Bands**: red, green, blue, plus near-infrared and others your camera can't see |
| Megapixels | **Spatial resolution** (metres per pixel) |
| Burst rate | **Temporal resolution** (how often the same place is photographed: every few days for Sentinel-2) |
| Bit depth, colour range | **Spectral resolution** (how many bands, and how narrow) |
| Infrared film (Aerochrome) | **False colour**: near-infrared shown as red, so healthy plants glow red |

Plants turn red in false colour for the same reason they did on Aerochrome: healthy leaves reflect near-infrared light
strongly. The **NDVI** (normalised difference vegetation index) turns that into a number:
NDVI = (near-infrared − red) / (near-infrared + red). Dense forest scores high (above about 0.6), streets and roofs
near zero, and water below zero.

## Part 2: the verification chain

```mermaid
flowchart TD
    P["Provenance<br/>earliest copy, who posted it"] --> W["Where: geolocation<br/>clues, candidate places, match 3+ features"]
    P --> T["When: chronolocation<br/>shadows, weather, dated details"]
    W --> C["Confidence<br/>confirmed, likely, possible, unverified"]
    T --> C
    C --> E["Ethics check<br/>who could this location harm?"]
```

## Your photographer's advantage

- **You read light.** Sun-position apps help you plan a shot: pick a place and a date, and see where the light falls.
  Chronolocation runs that backwards: from the light in a photo, work out the time.
- **You know lenses.** Focal length and perspective tell you roughly where a camera stood and how far away things were.
- **You know metadata.** You know how easily EXIF data is lost, stripped or edited, so you won't treat it as proof.

## Common mistakes

1. **"The EXIF data proves it."** Metadata is a lead, not proof: it's easy to edit, and camera clocks are often wrong.
2. **Stopping at one match.** One matching building could be a coincidence. Match at least three independent features
   and check they line up the same way from where the camera stood.
3. **Forgetting the image's own date.** A sharp aerial photo may be years old. Check when it was taken before using it as evidence.

## Check yourself

1. Why is a park red in a false-colour satellite image?
2. You've matched a church tower in a photo to one in Street View. What do you need before you call it confirmed?
3. A photo's EXIF says 14:00. Name two independent ways to check it.

<details>
<summary>Answers</summary>

1. Healthy leaves reflect near-infrared light strongly, and false-colour images display near-infrared in the red channel.
2. More independent matches (other buildings, signs, street furniture, the skyline) that line up from the same
   camera position, plus provenance: where the photo first appeared.
3. Any two of: shadow direction and length compared with the sun's position (SunCalc); weather records for that day;
   dated details in the scene (posters, works, shop fronts); dated satellite or street-level imagery.

</details>
