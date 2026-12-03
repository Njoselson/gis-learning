# Troubleshooting

The problems learners hit most, what causes them, and how to fix them. On Mac and Windows unless marked. If yours
isn't here, work through the [getting unstuck](learning-with-ai.md#getting-unstuck) list, and add the fix here once you find it.

## Data in the wrong place, or not showing

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Course files aren't where the plan says | The zip was unzipped one folder too deep (`introduction_to_qgis/introduction_to_qgis/`) | Move the inner folder up a level |
| Layer loads but you can't see it | It's somewhere else on the map | Right-click the layer → *Zoom to Layer*. Then check its CRS (*Layer Properties → Information*) |
| Layer is hundreds of kilometres away (the Baltic, the Atlantic) | Wrong CRS label, often Belgian Lambert 72 (31370) and Lambert 2008 (3812) mixed up | Find the right CRS from the data's documentation, then *Assign projection* (don't reproject) |
| Points in the sea off West Africa | Rows with missing coordinates were read as 0, 0 | Filter out empty coordinates, and count them for your methods note |
| Points in the Indian Ocean off Somalia, not Belgium | Latitude and longitude swapped | In the import dialog, X = longitude, Y = latitude |
| Buffer covers the whole world | Layer is in degrees (EPSG:4326) | Reproject to EPSG:31370 or 3812 first ([big idea 1](../concepts/1-every-map-distorts.md)) |
| Areas look about 2.5× too big | Measured in Web Mercator (EPSG:3857) | Measure in a Belgian Lambert CRS |

## Tables, joins and numbers

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Whole table in one column | Wrong separator. Belgian and European files often use `;` or `\|` | In the delimited text dialog, choose *Custom delimiters* and tick the right one |
| Numbers like `1,5` read as text or wrong | Comma used as the decimal separator | Tick *Decimal separator is comma* in the delimited text dialog |
| Accents garbled (`Ã©` instead of `é`) | Text encoding mismatch | Set the encoding to UTF-8 in the import dialog (or try Windows-1252 for older files) |
| Statbel fields are called `CNIS5_2026` and `CS01012026`, not `cd_munty_refnis` and `cd_sector` | You downloaded the shapefile version, which shortens the names | Use the `.sqlite` download (or the GeoJSON), which keeps the full names |
| "Field not found" in a formula after a join | QGIS puts the joined table's name in front of its fields (`photos_exif_FocalLengthIn35mmFormat`) | Use the full name from the attribute table, or set *Custom field name prefix* in the join |
| Join gives empty values everywhere | Codes don't match: number vs text, different years, spaces | Check both fields' types in *Layer Properties → Fields*; compare a few codes side by side |
| Joined population a few thousand short of Statbel's total | Rows with codes ending in `ZZZZ` (residents not placed in a sector) have no shape to join to | Expected. Say so in your methods note |
| Join is missing some rows | Codes from different years (Statbel reformed its sectors in 2025) | Use boundaries and statistics from the same year |
| A rate is 0 everywhere | The new field is a whole-number type | Create it as a decimal number |
| Map shows nothing after a join | Joins only exist in the project | Export the joined layer to a new GeoPackage |

## Photos and metadata

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| *Import geotagged photos* finds no photos | Location stripped on the way to the computer, or HEIC files | Check with `exiftool -GPSPosition photo.jpg`; export JPEGs; see [SETUP.md](../SETUP.md) section 3 |
| `exiftool` not found (Windows) | The program wasn't renamed, or isn't where the terminal looks | Follow the Windows steps on exiftool.org: `exiftool.exe` with its `exiftool_files` folder next to it, in a folder on your PATH |
| Mac won't open the ExifTool installer (or QGIS) | macOS 15 and later block files Apple hasn't checked | *System Settings → Privacy & Security*, scroll down, *Open Anyway*. (Control-click → Open no longer works) |
| CSV from ExifTool loads as gibberish (Windows) | PowerShell's `>` saved it as UTF-16 | Run the command in Command Prompt instead |
| No view cone for some photos | No compass direction recorded | Many cameras don't record it. Note which in your methods |
| View cones far too wide or narrow | `FocalLengthIn35mmFormat` missing, so the formula used the wrong number | Use real focal length × crop factor (Day 5's check) |
| Photo times off by an hour | Daylight saving time, or the camera clock | Check `OffsetTimeOriginal`; compare with a photo of a clock |

## Imagery

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| NDVI values squashed towards 0 | Bands from a full product (`.SAFE` folder) since 2022 carry an offset of 1,000 | Subtract 1000 from each band in the formula. (Copernicus Browser downloads are already corrected) |
| NDVI values look odd or stepped | Bands downloaded as 8-bit images rather than raw values | Download again: raw bands, TIFF 32-bit float |
| NDVI all 0 or blank | Wrong band order, or no-data pixels | Check B08 is near-infrared and B04 is red; check the bands' no-data values |
| Georeferenced map badly warped | Too few control points, or one misplaced | Use at least 6 for a second-order polynomial; delete the point with the biggest error |
| WMS layer blank | Zoomed out too far, or the wrong layer name | Zoom in; check the layer list in the WMS connection |

## Plugins and QGIS itself

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| A tool from the course isn't in the menu | It's a plugin you haven't installed | *Plugins → Manage and Install Plugins*, search for it |
| Plugin errors after updating QGIS | The plugin doesn't support the new version yet | Update the plugin; if it still fails, stay on the LTR |
| QGIS slow or crashing on big files | Too much data at once | Clip to your area first; save as GeoPackage; close other projects |
| Can't find *Settings → Options* on a Mac | It's under the app menu | *QGIS → Preferences* |

## Code, the terminal and web pages

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| `conda` or `python` not found | The terminal doesn't know about Miniforge | Windows: use the *Miniforge Prompt* app. Mac: open a new Terminal window after installing |
| Web map blank, but the page loads | The browser blocked local files | Serve the folder with `python -m http.server 8000` (course environment active; on a Mac without it, `python3`) and open <http://localhost:8000> |
| `python` opens the Microsoft Store (Windows) | You're not in the course environment | Use the *Miniforge Prompt* app and activate the course environment first |
| Coordinates with commas, like `4,3525` | QGIS uses your system's language settings | Web pages and code need dots: `4.3525` |
| Web map blank on a server too | A JavaScript error | Open the browser console (F12, or Cmd+Option+I on a Mac) and read the first red error |
| Console full of yellow "Image … could not be loaded" warnings | The base map's style asks for icons it doesn't include | Harmless. Look for red errors instead |
| Story map says story.js has a mistake | A missing comma or quote | The browser console names the line |
| Map flies to the sea off Africa | Coordinates written `[latitude, longitude]` | Web maps want `[longitude, latitude]` |
| DuckDB: "Catalog Error: function ST_Read does not exist" | The spatial extension isn't loaded | `INSTALL spatial; LOAD spatial;` |
| DuckDB: `COPY … TO` stops with an error about `geometry_always_xy` | DuckDB 2.0 wants the coordinate order stated before it writes map files | `SET geometry_always_xy = true;`, then run the `COPY` again |
| Overpass Turbo times out | Too big an area or too many results | Zoom in, or raise `[timeout:60]` to 120 |

## AI helpers

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| An AI's menu path doesn't exist in your QGIS | It described another QGIS version, or guessed | Tell it "QGIS 3.44, menus in English", and check the answer in the QGIS manual |
| AI code runs, but the numbers differ from your check | It changed the calculation, or made something up | Compare its code with yours line by line; keep only what you can explain |
| Copilot says you've used your free allowance | Copilot Free's monthly limit | Wait for the reset, or switch to Antigravity's free plan or Codex with a free ChatGPT account. Never pay to continue |
| A tool asks for a card to "start your free trial" | It's a paid plan with a trial | Close it: every tool in this plan has a free plan that needs no card |
