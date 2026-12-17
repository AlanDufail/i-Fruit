export interface Location {
  lat: number;
  lng: number;
  name: string;
}

export interface RideQuote {
  distanceKm: number;
  durationMin: number;
  price: number;
  vehicle: string;
  etaMin: number;
}

export type RideStatus = "idle" | "selecting" | "quoted" | "waiting" | "enRoute" | "arrived";

export interface RideState {
  status: RideStatus;
  pickup: Location | null;
  destination: Location | null;
  quote: RideQuote | null;
  driverPosition: Location | null;
}