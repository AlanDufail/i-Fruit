"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { Location, RideState } from "./types";
import { getQuote, lerpLocation } from "./lib/rideCalc";
import { MapView } from "./components/MapView";
import { RideCard } from "./components/RideCar";

// Fixed "player" position (center of Leonida map)
const PLAYER_POS: Location = { lat: 34.0522, lng: -118.2437, name: "Votre position" };

export default function RydeMeApp() {
  const [ride, setRide] = useState<RideState>({
    status: "idle",
    pickup: PLAYER_POS,
    destination: null,
    quote: null,
    driverPosition: null,
  });
  const animRef = useRef<number | null>(null);

  const handleMapClick = useCallback((loc: Location) => {
    if (ride.status === "idle" || ride.status === "selecting") {
      const quote = getQuote(PLAYER_POS, loc);
      setRide((prev) => ({
        ...prev,
        status: "quoted",
        destination: loc,
        quote,
      }));
    }
  }, [ride.status]);

  const handleConfirm = useCallback(() => {
    setRide((prev) => ({ ...prev, status: "waiting" }));

    // Simulate driver appearing after 2s
    setTimeout(() => {
      // Driver starts 2km away
      const driverStart: Location = {
        lat: PLAYER_POS.lat + 0.02,
        lng: PLAYER_POS.lng + 0.02,
        name: "",
      };
      setRide((prev) => ({ ...prev, status: "enRoute", driverPosition: driverStart }));

      // Animate driver to pickup
      let t = 0;
      const animate = () => {
        t += 0.02;
        if (t >= 1) {
          setRide((prev) => ({ ...prev, status: "arrived" }));
          return;
        }
        const pos = lerpLocation(driverStart, PLAYER_POS, t);
        setRide((prev) => ({ ...prev, driverPosition: pos }));
        animRef.current = requestAnimationFrame(animate);
      };
      animRef.current = requestAnimationFrame(animate);
    }, 2000);
  }, []);

  const handleCancel = useCallback(() => {
    setRide({ status: "idle", pickup: PLAYER_POS, destination: null, quote: null, driverPosition: null });
  }, []);

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <div className="h-full relative">
      <MapView
        center={PLAYER_POS}
        onMapClick={handleMapClick}
        pickup={ride.pickup}
        destination={ride.destination}
        vehiclePosition={ride.driverPosition}
      />
      {/* Overlay card */}
      <div className="absolute bottom-4 left-3 right-3 z-[1000]">
        <RideCard
          status={ride.status}
          quote={ride.quote}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}   