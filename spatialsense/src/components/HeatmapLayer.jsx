import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet.heat";

const HeatmapLayer = ({ points, opacity = 0.7, radius = 25, blur = 15 }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !points || points.length === 0) return;

    // L.heatLayer is added to Leaflet (L) by the leaflet.heat plugin
    const heatLayer = L.heatLayer(points, {
      radius: radius,
      blur: blur,
      maxZoom: 17,
      opacity: opacity,
      gradient: {
        0.4: 'blue',
        0.65: 'yellow',
        1: 'red'
      }
    }).addTo(map);

    return () => {
      map.removeLayer(heatLayer);
    };
  }, [map, points, opacity, radius, blur]);

  return null;
};

export default HeatmapLayer;
