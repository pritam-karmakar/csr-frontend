import React, { useState, useEffect } from "react";
import { GoogleMap, HeatmapLayer, LoadScript } from "@react-google-maps/api";

const Heatmap = () => {
  let data = [
    { lat: 37.782, lng: -122.447 },
    { lat: 37.782, lng: -122.445 },
]
  const libraries = ["visualization"];
  const APIKEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

  return (
    <LoadScript googleMapsApiKey={APIKEY} libraries={libraries}>
      <GoogleMap
        mapContainerStyle={{ width: "100%", height: "500px" }}
        center={{ lat: 37.7749, lng: -122.4194 }}
        zoom={10}
      >
          <HeatmapLayer
            data={data}
          />
      </GoogleMap>
    </LoadScript>
  );
};

export default Heatmap;