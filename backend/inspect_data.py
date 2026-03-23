import geopandas as gpd
import pandas as pd
import json

print("--- SHAPEFILE INSPECTION ---")
try:
    shp_path = r"C:\college\Hackathon\Data Samples\tamilnadu_accident_testdata_shapefile\tn_accidents_500.shp"
    gdf_shp = gpd.read_file(shp_path)
    print("Columns:", gdf_shp.columns.tolist())
    print("Sample:\n", gdf_shp.head(2))
except Exception as e:
    print("SHP Error:", e)

print("\n--- GEOJSON INSPECTION ---")
try:
    geojson_path = r"C:\college\Hackathon\Data Samples\Accidents_TN.geojson"
    gdf_geojson = gpd.read_file(geojson_path)
    print("Columns:", gdf_geojson.columns.tolist())
    print("Sample:\n", gdf_geojson.head(2))
except Exception as e:
    print("GeoJSON Error:", e)
