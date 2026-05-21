import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in react-leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Xarita chegaralarini markerlarga moslashtiruvchi qism
function MapBounds({ locations }) {
  const map = useMap();
  useEffect(() => {
    if (locations && locations.length > 0) {
      const bounds = L.latLngBounds(locations.map(loc => [loc.latitude, loc.longitude]));
      // Xarita barcha markerlarni ichiga olib, eng aniq darajada yaqinlashtiradi (maxZoom 20)
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 20 });
    }
  }, [locations, map]);
  return null;
}

const MapComponent = () => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const response = await fetch('https://location-14kd.onrender.com/api/locations');
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const result = await response.json();
        if (result.success) {
          setLocations(result.data);
        } else {
          setError(result.message || 'Error loading locations');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLocations();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Xarita yuklanmoqda...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h3>Xatolik yuz berdi</h3>
        <p>{error}</p>
      </div>
    );
  }

  // O'zbekiston markazi bo'yicha boshlang'ich joylashuv
  const centerPosition = [41.2995, 69.2401]; 

  return (
    <div className="map-wrapper">
      <MapContainer center={centerPosition} zoom={6} maxZoom={20} scrollWheelZoom={true} className="leaflet-map">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          maxZoom={20}
        />
        <MapBounds locations={locations} />
        {locations.map((loc) => (
          <Marker key={loc.id} position={[loc.latitude, loc.longitude]}>
            <Popup>
              <div className="popup-content">
                <h4>{loc.name}</h4>
                <p>Kenglik: {Number(loc.latitude).toFixed(7)}</p>
                <p>Uzunlik: {Number(loc.longitude).toFixed(7)}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;
