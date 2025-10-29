// src/AnimatedMarker.jsx
import React, { useEffect, useRef } from "react";
import { Marker, useMap } from "react-leaflet";
import L from "leaflet";

function AnimatedMarker({ position, icon, duration = 2000 }) {
  const markerRef = useRef(null);
  const map = useMap(); // Access the Leaflet map instance

  useEffect(() => {
    if (markerRef.current && position) {
      const marker = markerRef.current;
      const startLatLng = marker.getLatLng();
      const endLatLng = L.latLng(position);

      // If this is the first time marker is set, just place it directly
      if (startLatLng.lat === 0 && startLatLng.lng === 0) {
        marker.setLatLng(endLatLng);
        return;
      }

      const startTime = performance.now();

      const animate = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(1, elapsedTime / duration); // 0 → 1

        // Linear interpolation for smooth movement
        const lat =
          startLatLng.lat + (endLatLng.lat - startLatLng.lat) * progress;
        const lng =
          startLatLng.lng + (endLatLng.lng - startLatLng.lng) * progress;

        marker.setLatLng([lat, lng]);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          // Make sure it ends exactly on the final coordinate
          marker.setLatLng(endLatLng);
        }
      };

      requestAnimationFrame(animate);

      // Optionally pan the map to follow the moving vehicle
      map.panTo(endLatLng, { animate: true, duration: 1 });
    }
  }, [position, duration, map]);

  return <Marker ref={markerRef} position={position} icon={icon} />;
}

export default AnimatedMarker;
