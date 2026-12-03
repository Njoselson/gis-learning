# Big idea 1: every flat map distorts something

**Week 1** · used again on Days 6, 12 and 24

> [!IMPORTANT]
> The Earth is round and maps are flat. Every way of flattening it distorts something: size, shape, distance or direction.
> You choose which distortion you can live with, based on what you're measuring.

## You already know this from lenses

A lens projects a three-dimensional scene onto a flat sensor, and no lens gets everything right. A rectilinear wide
angle keeps straight lines straight but stretches things near the corners. A fisheye takes in more of the scene but
bends the lines. You pick the lens for the shot.

A **map projection** is the same choice for the whole Earth. Some projections keep **areas** true (use them when you
compare sizes or densities). Some keep **local shapes and angles** true (good for street maps). None keeps everything true.

## What a coordinate reference system is

A **coordinate reference system (CRS)** tells the software what your numbers mean. There are two kinds:

- **Geographic:** latitude and longitude, in degrees, on a model of the Earth's shape. GPS and your photos' EXIF data use this.
- **Projected:** the Earth flattened by a projection, with x and y in metres (or feet). Use one of these whenever you
  measure distances or areas.

```mermaid
flowchart LR
    E["The Earth"] --> G["Geographic CRS<br/>latitude and longitude, degrees<br/>EPSG:4326: GPS, photo EXIF"]
    G -->|"a projection: the lens"| P["Projected CRS<br/>x and y in metres"]
    P --> A["Equal-area: true sizes<br/>EPSG:8857 Equal Earth (world maps)"]
    P --> C["Conformal: true local shapes<br/>EPSG:31370 and EPSG:3812, Belgian Lambert"]
    P --> W["Web Mercator: made for web tiles<br/>sizes inflated away from the equator<br/>EPSG:3857"]
```

Each CRS has an **EPSG code**, a number that names it exactly. The ones you'll meet:

| EPSG | Name | Units | Where you'll see it |
| --- | --- | --- | --- |
| 4326 | WGS 84 | degrees | GPS, photo metadata, GeoJSON files for the web |
| 3857 | Web Mercator | metres (distorted) | Web basemaps (OpenStreetMap, Google, most web maps) |
| 31370 | Belgian Lambert 72 | metres | UrbIS (Brussels' official map data) and many Belgian datasets |
| 3812 | Belgian Lambert 2008 | metres | The Statbel files this plan uses (Statbel offers 31370 versions too) |
| 8857 | Equal Earth | metres | World maps where sizes must be fair (the course's earthquake map) |
| 2263, 32643 | New York State Plane (feet); UTM 43N (metres) | | The course's New York and Bengaluru examples |

## Two numbers worth remembering

- In Web Mercator, areas grow with distance from the equator, by a factor of 1 / cos²(latitude). In Brussels that's
  **about 2.5×**: the region's real area is about 162 km², but measured in EPSG:3857 it comes out around 400 km².
- A degree isn't a fixed distance. In Brussels, one degree of latitude is about 111 km, but one degree of longitude is
  only about 70 km.

## Common mistakes

1. **Changing the project's CRS doesn't convert your data.** It only changes how layers are drawn. Analysis tools use
   each layer's own CRS. To convert a layer, use *Reproject layer* and save the result.
2. **Assigning a CRS isn't reprojecting.** *Assign projection* (or *Set layer CRS*) just changes the label, and the
   numbers stay the same. Label Statbel's Lambert 2008 data as Lambert 72 and Brussels moves about 700 km to the
   north-east, into the Baltic Sea. (You'll do this on purpose on Day 2.)
3. **Distances in degrees.** A buffer of `500` on a layer in EPSG:4326 means 500 degrees, which goes round the planet.
   Reproject to metres first.

## Check yourself

1. You want the area of each Brussels municipality. Which CRS from the table, and why?
2. A layer lines up perfectly on screen, but its buffer is enormous. What's going on?
3. Why do web maps use Web Mercator if it distorts sizes so badly?

<details>
<summary>Answers</summary>

1. Belgian Lambert 72 (31370) or Lambert 2008 (3812): both are in metres and designed for Belgium, so local areas
   are accurate. Not 4326 (degrees) and not 3857 (areas inflated about 2.5×).
2. The layer is in a geographic CRS (degrees). QGIS draws it in the right place, but the buffer distance is read as degrees.
3. It keeps local shapes and angles true (streets meet at the right angles at any zoom), and the whole world fits in
   square tiles, which makes web maps fast. The size distortion matters less when you're looking at a street.

</details>
