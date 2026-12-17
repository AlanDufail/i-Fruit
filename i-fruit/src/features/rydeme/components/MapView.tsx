"use client";

import { MapContainer, TileLayer, Marker, Popup, Polyline, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Location } from "../types";

// Custom icons
const playerIcon = L.divIcon({
  html: '<div style="width:16px;height:16px;background:#3b82f6;border-radius:50%;border:3px solid white;box-shadow:0 0 10px rgba(59,130,246,0.5)"></div>',
  className: "",
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

const vehicleIcon = L.divIcon({
  html: '<div style="font-size:24px">🚗</div>',
  className: "",
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

const destIcon = L.divIcon({
  html: '<div style="font-size:20px">📍</div>',
  className: "",
  iconSize: [20, 20],
  iconAnchor: [10, 20],
});

interface MapViewProps {
  center: Location;
  onMapClick: (loc: Location) => void;
  pickup: Location | null;
  destination: Location | null;
  vehiclePosition: Location | null;
}

function ClickHandler({ onMapClick }: { onMapClick: (loc: Location) => void }) {
  useMapEvents({
    click(e) {
      onMapClick({ lat: e.latlng.lat, lng: e.latlng.lng, name: "" });
    },
  });
  return null;
}

export function MapView({ center, onMapClick, pickup, destination, vehiclePosition }: MapViewProps) {
  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={14}
      className="w-full h-full"
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      <ClickHandler onMapClick={onMapClick} />

      {pickup && <Marker position={[pickup.lat, pickup.lng]} icon={playerIcon} />}
      {destination && <Marker position={[destination.lat, destination.lng]} icon={destIcon} />}
      {vehiclePosition && (
        <Marker position={[vehiclePosition.lat, vehiclePosition.lng]} icon={vehicleIcon} />
      )}

      {pickup && destination && (
        <Polyline
          positions={[
            [pickup.lat, pickup.lng],
            [destination.lat, destination.lng],
          ]}
          pathOptions={{ color: "#3b82f6", weight: 3, dashArray: "8 8" }}
        />
      )}
    </MapContainer>
  );
}   