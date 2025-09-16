import React from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

function WorldMap() {
  return (
    <ComposableMap projection="geoEqualEarth" width={500} height={250}>
      <Geographies geography={geoUrl}>
        {({ geographies }) =>
          geographies.map((geo) => (
            <Geography
              key={geo.rsmKey}
              geography={geo}
              fill="#E5E7EB" // Tailwind gray-200
              stroke="#9CA3AF" // Tailwind gray-400
              style={{
                default: { outline: "none" },
                hover: { fill: "#3B82F6", outline: "none" }, // Tailwind blue-500
                pressed: { fill: "#1E3A8A", outline: "none" }, // Tailwind blue-900
              }}
            />
          ))
        }
      </Geographies>
    </ComposableMap>
  );
}

export default WorldMap;
