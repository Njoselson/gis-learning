# Data sources

Note the download date and the dataset's own "last updated" date for everything you use: both go in your methods note.
Check each source's licence before publishing, and credit it. The check values in this plan were worked out from these
sources as downloaded in December 2026.

## Course data (worked examples)

| Source | What's in it |
| --- | --- |
| **Spatial Thoughts, Introduction to QGIS** data package (see [SETUP.md](../SETUP.md)) | World earthquakes 2000–2020, land and faults; New York neighbourhoods and population; Bengaluru boundary, pubs, a 1924 map and a WorldPop population grid; plus a `solutions` folder with the course's own results |

## Brussels

| Source | What you'll use from it |
| --- | --- |
| **UrbIS** (made by Paradigm, the region's IT agency; downloads at datastore.brussels) | The region's official map data: buildings, parcels, streets, addresses, administrative units, orthophotos. In EPSG:31370. Open licence, except some administrative boundaries (check the licence) |
| **[Geobru catalogue](https://geobru-geonetwork.irisnet.be/geonetwork/srv/eng/catalog.search)** | Search for any Brussels dataset and find its download or WMS address, including orthophotos from 1944 onwards |
| **opendata.brussels.be** | Open data portal, including the boundaries of the 145 neighbourhoods of the neighbourhood monitoring |
| **Neighbourhood monitoring** (monitoringdesquartiers.brussels) | Over 200 indicators for each of the 145 neighbourhoods |
| **BruCiel** (bruciel.brussels) | Aerial photos of Brussels from 1930 onwards, side by side |
| **Brussels Environment** (environnement.brussels / leefmilieu.brussels) | Green space, noise and other environmental maps |

## Belgium

| Source | What you'll use from it |
| --- | --- |
| **Statbel open data** (statbel.fgov.be, *Open data*) | Statistical sector boundaries (a new set each year, in EPSG:31370 and 3812; this plan uses the 2026 `.sqlite` in 3812), population by statistical sector, income and more |
| **Royal Meteorological Institute open data** (opendata.meteo.be) | Weather observations, for checking claims about a photo's date |
| **National Geographic Institute** (ngi.be) | National topographic maps and imagery |

## Europe and worldwide

| Source | What you'll use from it |
| --- | --- |
| **OpenStreetMap** (via QuickOSM, Overpass Turbo or the HOT Export Tool) | Almost anything: streets, buildings, shops, art, transport. Credit "© OpenStreetMap contributors" |
| **Overture Maps** (overturemaps.org) | Open places, buildings and roads, queried with DuckDB |
| **Copernicus Data Space** (dataspace.copernicus.eu) | Sentinel-2 satellite images. Credit "Contains modified Copernicus Sentinel data [year]" |
| **USGS EarthExplorer** (earthexplorer.usgs.gov) | Landsat images back to the 1980s, worldwide (free account) |
| **WorldPop** (hub.worldpop.org) | 100 m population grids for every country (this plan uses the R2025A release for 2026) |
| **Meteostat** (meteostat.net) | Free historical weather for stations worldwide |
| **Natural Earth** (naturalearthdata.com) | Coastlines, countries and rivers for small-scale and locator maps |
| **Wikimedia Commons** | Public-domain historical maps to georeference |

## Imagery at a glance

| Source | Resolution | Coverage | Credit and terms |
| --- | --- | --- | --- |
| UrbIS orthophotos | 5–40 cm for recent years | Brussels, recent years plus historical ones from 1944 | Check each record's licence in the Geobru catalogue; credit the source |
| BruCiel aerial photos | Varies | Brussels, 1930 onwards | Check urban.brussels's terms before publishing |
| Sentinel-2 | 10 m | Worldwide, every few days since 2015 | Free, with credit |
| Landsat | 30 m | Worldwide, back to the 1980s | Public domain; credit USGS |
| Google Earth Pro | Very high | Worldwide, with history | Follow Google's attribution rules before publishing a screenshot |
| Mapillary | Street level | Crowd-sourced | Openly licensed |
