-- Week 4, Day 22: redo Day 10 (points per statistical sector) in SQL.
--
-- From the repo folder, start DuckDB with a database file:
--     duckdb work/week-4/week4.duckdb
-- Then type each step in yourself, one at a time, and read every result.
-- Docs: duckdb.org/docs → Extensions → Spatial (overview and function list)
--
-- Inputs from Week 2, both in the same CRS:
--   data/processed/sectors_pop.gpkg   Brussels statistical sectors with population (Day 8)
--   data/processed/points.gpkg        your Day 9 points, clipped to the region

INSTALL spatial;
LOAD spatial;

-- DuckDB 2.0 wants to know which number comes first in a coordinate pair before it will write map files.
-- true means x (longitude, or easting) first, the way QGIS and most files store them.
-- Without this line, step 7 stops with an error that mentions geometry_always_xy.
SET geometry_always_xy = true;

-- Step 1. Load both layers. ST_Read opens anything GDAL can (GeoPackage, GeoJSON, shapefile).
-- The geometry column it creates is called geom.
CREATE OR REPLACE TABLE sectors AS
SELECT * FROM ST_Read('data/processed/sectors_pop.gpkg');

CREATE OR REPLACE TABLE points AS
SELECT * FROM ST_Read('data/processed/points.gpkg');

-- Step 2. Look before you analyse. Write down the exact names of the sector code and population columns.
DESCRIBE sectors;
SELECT count(*) FROM points;

-- TODO 3. How many sectors are there, and what's the total population? (count, sum)
--   Check: the total should match what QGIS showed you on Day 8.


-- TODO 4. Count points per sector with a spatial join.
--   Hint: FROM sectors s LEFT JOIN points p ON ST_Contains(s.geom, p.geom), then GROUP BY the sector code and the
--   population column (anything you SELECT that isn't counted has to be in GROUP BY, and step 5 needs population).
--   In your journal: why LEFT JOIN and not JOIN? Why count(p.geom) and not count(*)?
--   (Try both on a sector with no points.)


-- TODO 5. Turn the count into points per 1,000 residents, NULL where a sector has fewer than 100 residents.
--   Hint: CASE WHEN ... THEN ... ELSE NULL END. Multiply by 1000.0, not 1000, so the result is a decimal.


-- TODO 6. Check against QGIS: pick 3 sectors and compare your counts with their NUMPOINTS values from Day 10.
--   Also check that the counts add up to the total from step 2.


-- TODO 7. Export the result so QGIS or Datawrapper can use it. Pattern:
--   COPY (SELECT ...) TO 'work/week-4/rates_sql.gpkg' WITH (FORMAT GDAL, DRIVER 'GPKG');


-- For later: to reproject from latitude/longitude into Belgian Lambert 72, use
--   ST_Transform(geom, 'EPSG:4326', 'EPSG:31370', always_xy := true)
-- always_xy := true does for one call what the SET line at the top does for the whole session. With neither,
-- DuckDB uses the official EPSG:4326 axis order (latitude first), and your points land somewhere else entirely.
