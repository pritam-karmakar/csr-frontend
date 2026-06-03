import React from 'react';
import GoogleMapReact from 'google-map-react';

const ReactGoogleMap = ({ center, zoom, apiKey, mapdata, markers }) => {
    const positions = mapdata.map((item) => ({
        lat: parseFloat(item.lat),
        lng: parseFloat(item.lng),
    }))
    const APIKEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;
  return (
    <div style={{ height: '500px', width: '100%' }}>
      <GoogleMapReact
        bootstrapURLKeys={{
          key: APIKEY,
          libraries: ['visualization'],
        }}
        zoom={10}
        center={{lat: 19.622200, lng: 83.503349}}
        heatmapLibrary={true}
        heatmap={ {
          positions: positions,
          options: {
            radius: 50,
            opacity: 0.6,
          }
        } }
      >
        {markers}
      </GoogleMapReact>
    </div>
  );
};

export default ReactGoogleMap;
