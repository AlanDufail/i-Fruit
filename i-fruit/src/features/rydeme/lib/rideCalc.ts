import type { Location, RideQuote } from "../types";

// Haversine distance in km
export function distanceKm(a: Location, b: Location): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

const VEHICLES = [
  { name: "RydeGo", pricePerKm: 1.2, base: 2.5, eta: 3 },
  { name: "RydeXL", pricePerKm: 1.8, base: 4.0, eta: 5 },
  { name: "RydeLux", pricePerKm: 3.2, base: 8.0, eta: 8 },
];

export function getQuote(pickup: Location, destination: Location): RideQuote {
  const dist = distanceKm(pickup, destination);
  const durationMin = Math.max(1, Math.round((dist / 30) * 60)); // ~30 km/h avg
  const vehicle = VEHICLES[Math.floor(Math.random() * VEHICLES.length)];
  const price = vehicle.base + dist * vehicle.pricePerKm;

  return {
    distanceKm: Math.round(dist * 100) / 100,
    durationMin,
    price: Math.round(price * 100) / 100,
    vehicle: vehicle.name,
    etaMin: vehicle.eta,
  };
}

// Interpolate position between two points (for vehicle animation)
export function lerpLocation(
  a: Location,
  b: Location,
  t: number
): Location {
  return {
    lat: a.lat + (b.lat - a.lat) * t,
    lng: a.lng + (b.lng - a.lng) * t,
    name: "",
  };
}