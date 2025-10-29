// src/Components/VehicleMap.jsx
import React, { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Polyline } from "react-leaflet";
import L from "leaflet";
import { renderToString } from "react-dom/server";
import { FaCarSide } from "react-icons/fa";
import "leaflet/dist/leaflet.css";
import "./VehicleMap.css";
import Controls from "./Controls";
import AnimatedMarker from "./AnimatedMarker";

import { TailSpin } from "react-loader-spinner";


const vehicleIcon = L.divIcon({
  html: renderToString(
    <FaCarSide style={{ color: "red", fontSize: "28px", background: "transparent" }} />
  ),
  className: "custom-car-icon",
  iconSize: [30, 30],
  iconAnchor: [15, 15],
});

export default function VehicleMap() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [routeData, setRouteData] = useState([]);
  const [speed, setSpeed] = useState(5); // default 5 speed //
  const intervalRef = useRef(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch("http://localhost:3001/api/route");
        const data = await res.json();
        const transformed = data.map((p) => ({
          lat: p.latitude,
          lng: p.longitude,
          timestamp: p.timestamp,
        }));
        setRouteData(transformed);
      } catch (err) {
        console.error("Failed to load route:", err);
      }
    };
    loadData();
  }, []);

  // 🚗 Adjust interval duration based on selected speed
  useEffect(() => {
    if (isPlaying && routeData.length > 0 && currentIndex < routeData.length - 1) {
      const intervalMs = 2000 * (5 / speed); // faster speed → shorter delay
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => prev + 1);
      }, intervalMs);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, currentIndex, routeData, speed]);

  if (routeData.length === 0) {
    return (
    <div className="h-screen flex flex-col items-center justify-center text-gray-200 bg-gray-900">
      <TailSpin
        height="80"
        width="80"
        color="#4fa94d"
        ariaLabel="tail-spin-loading"
        radius="1"
        visible={true}
      />
      <p className="mt-4 text-lg">Loading route data...</p>
    </div> )
  }

  const currentPosition = routeData[currentIndex] || routeData[0];
  const togglePlay = () => setIsPlaying(!isPlaying);
  const resetSimulation = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
  };

  return (
    <div className="relative h-screen">
      <MapContainer
        center={[17.385044, 78.486671]}
        zoom={13}
        className="h-full w-full"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        <Polyline
          pathOptions={{ color: "red", weight: 5, opacity: 0.8 }}
          positions={routeData.slice(0, currentIndex + 1).map((p) => [p.lat, p.lng])}
        />

        <AnimatedMarker
          position={[currentPosition.lat, currentPosition.lng]}
          icon={vehicleIcon}
          duration={1500}
        />
      </MapContainer>

      <Controls
        currentPosition={currentPosition}
        currentIndex={currentIndex}
        routeData={routeData}
        isPlaying={isPlaying}
        togglePlay={togglePlay}
        resetSimulation={resetSimulation}
        speed={speed}
        setSpeed={setSpeed}
      />
    </div>
  );
}
