# Glossary

Plain-language meanings. Terms you'll see in Belgian data, in French and Dutch, are in the table at the end. Add your
own definitions as you go: writing a definition in your own words is one of the best ways to learn it.

| Term | Meaning |
| --- | --- |
| **AI coding agent** | An AI assistant that reads and changes the files in your project and can run commands, not just chat |
| **Attribute table** | The table behind a layer: one row per feature, one column per attribute |
| **Azimuth / bearing** | A direction in degrees clockwise from north (90 = east). A photo's compass direction (`GPSImgDirection`) is one |
| **Band** | One layer of values in a raster, for one range of light. Satellite images have several, including near-infrared |
| **Base map** | The background map (streets, terrain) under your data |
| **Buffer** | A zone at a set distance around features |
| **Choropleth** | A map that colours areas by a value |
| **Class breaks** | The values where one colour class ends and the next begins |
| **Clip** | Cut a layer to the shape of another |
| **Control point (GCP)** | A spot you can identify on both a scanned map and a real map, used to line them up |
| **Coordinate reference system (CRS)** | What a layer's numbers mean: degrees on the globe, or metres on a projection |
| **Digitizing** | Drawing features by hand, usually by tracing a map or an image |
| **Dissolve** | Merge features that share a value into one |
| **EPSG code** | A number that names a CRS exactly (4326, 31370, …) |
| **EXIF** | Metadata the camera writes into a photo: time, settings, sometimes location and direction |
| **False colour** | An image showing bands the eye can't see, such as near-infrared shown as red |
| **Feature** | One thing in a layer: a point, a line or a polygon, with its attributes |
| **Field of view** | The angle a lens sees: 2 × atan(36 / (2 × focal length)) across, in 35 mm terms |
| **Geocoding** | Turning addresses into coordinates |
| **Geolocation / chronolocation** | Working out where / when an image was taken |
| **GeoJSON** | A text format for map data, used on the web. Always in EPSG:4326 |
| **GeoPackage (.gpkg)** | A single-file format for map data. Use it instead of shapefiles |
| **Georeferencing** | Giving a scanned map or image real-world coordinates using control points |
| **GIS** | Geographic information system: software and methods for data about places |
| **GPX** | A file format for GPS tracks, often used to add locations to photos afterwards |
| **Join** | Attaching one table to another through a shared code |
| **Layer** | One dataset on the map |
| **MAUP** | Modifiable areal unit problem: results change with the areas you count in |
| **NDVI** | A greenery index from red and near-infrared: (NIR − red) / (NIR + red) |
| **Normalising** | Dividing a count by a denominator (people, homes, area) to make a fair rate |
| **OpenStreetMap (OSM)** | A free world map built by volunteers. Credit: "© OpenStreetMap contributors" |
| **Orthophoto** | An aerial photo corrected so that it lines up with a map everywhere |
| **Overture Maps** | Open map data (places, buildings, roads) published by a group of companies |
| **Pixel size (spatial resolution)** | How much ground one pixel covers: 10 m for Sentinel-2 |
| **Projection** | The method that flattens the globe onto a plane |
| **Provenance** | Where an image or dataset came from, and its earliest known copy |
| **QGIS** | The free GIS program this plan is built on |
| **Raster** | Data stored as a grid of pixels: images, elevation, population grids |
| **Reprojecting** | Recalculating coordinates into a different CRS |
| **Sentinel-2** | Free European satellite imagery: 10 m pixels, every few days, since 2015 |
| **Snapping** | Making a new point jump onto a nearby existing one, so shapes that touch share their edges exactly |
| **Spatial join** | Attaching data by location instead of by code ("which sector is this point in?") |
| **SQL** | A language for asking questions of tables. DuckDB runs it on your map files |
| **Symbology** | How a layer is drawn: colours, sizes, line styles |
| **Tiles** | Small square images or data packets that web maps load as you pan and zoom |
| **Value Map** | A drop-down in a QGIS form: you pick from fixed values instead of typing |
| **Vector** | Data stored as points, lines and polygons with attributes |
| **View cone** | A wedge from a photo's position, in its compass direction, as wide as its field of view: what the camera could see |
| **Web Mercator (EPSG:3857)** | The projection of most web maps. Inflates areas away from the equator (about 2.5× in Brussels) |
| **WMS** | A web service that sends map images to QGIS, such as Brussels' orthophotos |
| **Zonal statistics** | A summary (sum, mean) of raster values inside each polygon |

## Belgian terms

| English | French | Dutch | Notes |
| --- | --- | --- | --- |
| Brussels-Capital Region | Région de Bruxelles-Capitale | Brussels Hoofdstedelijk Gewest | 19 municipalities, about 162 km² |
| Municipality | commune | gemeente | Codes 21001–21019 in Brussels |
| Statistical sector | secteur statistique | statistische sector | Statbel's smallest area for statistics |
| Neighbourhood | quartier | wijk | The 145 areas of the Brussels neighbourhood monitoring |
| Municipality code | code INS | NIS-code | Statbel's numeric code for each municipality |
| Orthophoto | orthophotoplan | orthofoto | |
| Map | carte, plan | kaart, plattegrond | |
| Street, square | rue, place | straat, plein | Brussels street signs show both languages |
