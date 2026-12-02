"""Week 4, Day 24: redo Day 10 (points per statistical sector) in Python with geopandas.

Run from the repo folder, in the course environment from Day 23
(on Windows, in the Miniforge Prompt app):

    python exercises/week-4/02-geopandas-rates.py

The setup is done. Write each TODO yourself, run the script after every one, and print
what you made before moving on. Docs: geopandas.org → User Guide.
"""

import geopandas as gpd

SECTORS = "data/processed/sectors_pop.gpkg"
POINTS = "data/processed/points.gpkg"
OUT = "work/week-4/rates_python.gpkg"

sectors = gpd.read_file(SECTORS)
points = gpd.read_file(POINTS)

# Step 1. Look before you analyse.
print("CRS:", sectors.crs, "|", points.crs)
print("Sector columns:", sectors.columns.tolist())
print(len(sectors), "sectors,", len(points), "points")

# TODO 2. Make sure both layers use the same CRS.
#   Hint: points.to_crs(sectors.crs) returns a new GeoDataFrame; it doesn't change the old one.


# TODO 3. Give every point the code of the sector it falls in.
#   Hint: gpd.sjoin(points, sectors[["<your sector code column>", "geometry"]], predicate="within")


# TODO 4. Count points per sector code.
#   Hint: .groupby("<code column>").size() gives a Series; .rename("count") names it.


# TODO 5. Put the counts back on the sectors.
#   Hint: sectors.merge(counts, on="<code column>", how="left"), then fill missing counts with 0
#   (.fillna(0).astype(int), so the counts stay whole numbers).
#   Why how="left"? (The same reason as LEFT JOIN on Day 22.)


# TODO 6. Points per 1,000 residents, missing (NaN) where a sector has fewer than 100 residents.
#   Hint: compute the rate for every sector, then use .where(<population column> >= 100).


# TODO 7. Print the 10 sectors with the highest rate, with their counts and populations.
#   Compare with QGIS (Day 10) and SQL (Day 22). Do all three agree?


# TODO 8. Save to OUT (sectors.to_file(OUT, driver="GPKG")) and make a quick map:
#   sectors.plot(column="rate", legend=True), then import matplotlib.pyplot as plt and call plt.show().
