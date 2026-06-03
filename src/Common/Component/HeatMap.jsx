import React, { useState } from "react";
import {
  GoogleMap,
  HeatmapLayer,
  InfoWindow,
  Marker,
  useJsApiLoader,
} from "@react-google-maps/api";

const HeatMap = ({ heatmapData, center, icon }) => {
  const [activeMarker, setActiveMarker] = useState(null);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [hover, setHover] = useState(false);

  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    libraries: ["visualization", "drawing"],
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAP_API_KEY,
  });

  const [map, setMap] = useState(null);

  const onLoad = React.useCallback((map) => {
    setMap(map);
  }, []);

  const onUnmount = React.useCallback((map) => {
    setMap(null);
  }, []);

  const handleActiveMarker = (marker) => {
    if (marker === activeMarker) {
      return;
    }
    setActiveMarker(marker);
  };

  const toggleLayer = (type) => {
    setShowHeatmap(type === "heatmap");
    setHover(false);
  };

  return (
    <div style={{ position: "relative", height: "500px", width: "100%" }}>
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={{
            height: "100%",
            width: "100%",
          }}
          mapTypeId="hybrid"
          center={center}
          zoom={10}
          onLoad={onLoad}
          onUnmount={onUnmount}
        >
          {showHeatmap ? (
            <HeatmapLayer
              data={heatmapData.map(
                (point) => new window.google.maps.LatLng(point.lat, point.lng)
              )}
              options={{
                radius: 60,
                opacity: 0.7,
              }}
            />
          ) : (
            heatmapData.map(({ id, area_name, lat, lng }) => (
              <Marker
                onLoad={onLoad}
                key={id}
                icon={icon}
                position={{
                  lat: parseFloat(lat),
                  lng: parseFloat(lng),
                }}
                onClick={() => handleActiveMarker(id)}
              >
                {activeMarker === id ? (
                  <InfoWindow onCloseClick={() => setActiveMarker(null)}>
                    <span>{area_name}</span>
                  </InfoWindow>
                ) : null}
              </Marker>
            ))
          )}

          {/* Toggle Button with Drop-Up Menu */}
          <div
            style={{
              position: "absolute",
              bottom: "10px",
              left: "10px",
              zIndex: "5",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            {/* Dropdown Menu */}
            {hover && (
              <div
                style={{
                  position: "absolute",
                  bottom: "40px",
                  backgroundColor: "#ffffff",
                  boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)",
                  borderRadius: "4px",
                  overflow: "hidden",
                  zIndex: "6",
                }}
              >
                <button
                  onClick={() => toggleLayer("heatmap")}
                  style={{
                    padding: "8px 16px",
                    backgroundColor: showHeatmap ? "#cccccc" : "#ffffff",
                    color: "#000000",
                    border: "none",
                    width: "100%",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  Heatmap
                </button>
                <button
                  onClick={() => toggleLayer("markers")}
                  style={{
                    padding: "8px 16px",
                    backgroundColor: !showHeatmap ? "#cccccc" : "#ffffff",
                    color: "#000000",
                    border: "none",
                    width: "100%",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  Markers
                </button>
              </div>
            )}
            <button
              onClick={() => setHover(!hover)}
              style={{
                padding: "8px 16px",
                backgroundColor: "#FFFFFF",
                color: "#000000",
                border: "0px solid #000000",
                borderRadius: "2px",
                cursor: "pointer",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
              }}
            >
              {showHeatmap ? "Heatmap" : "Markers"}
            </button>
          </div>
        </GoogleMap>
      ) : null}
    </div>
  );
};

export default HeatMap;
