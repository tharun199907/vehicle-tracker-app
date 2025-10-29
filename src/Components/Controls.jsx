// src/Components/Controls.jsx
import React from "react";
import { calculateSpeedKmH } from "./utils";

const Controls = ({
  currentPosition,
  currentIndex,
  routeData,
  isPlaying,
  togglePlay,
  resetSimulation,
  speed,
  setSpeed
}) => {
  return (
    <div className="absolute top-4 right-4 z-[1000] p-4 bg-gray-800 text-white shadow-xl rounded-lg w-full max-w-xs md:max-w-sm">
      <h2 className="text-lg font-bold mb-3">Vehicle Status</h2>

      <div className="space-y-1 text-md">
        <p>
          Coordinate:{" "}
          <span className="font-mono text-green-400">
            {currentPosition.lat?.toFixed(6)}, {currentPosition.lng?.toFixed(6)}
          </span>
        </p>
        <p>
          Timestamp:{" "}
          <span className="font-medium text-gray-300">
            {currentPosition.timestamp
              ? new Date(currentPosition.timestamp).toLocaleTimeString()
              : "N/A"}
          </span>
        </p>
        <p>
          Speed:{" "}
          <span className="font-medium text-red-400">
            {calculateSpeedKmH(currentIndex, routeData)} km/h
          </span>
        </p>
      </div>

      {/* 🚗 Speed Toggle */}
      <div className="mt-4">
        <label className="block font-semibold mb-1">Playback Speed</label>
        <input
          type="range"
          min="1"
          max="10"
          step="1"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="w-full cursor-pointer accent-green-500"
        />
        <div className="text-sm text-gray-300 mt-1 text-right"> play speed {speed}</div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={togglePlay}
          className="flex-1 px-4 py-2 text-white font-semibold rounded-lg transition"
          style={{ backgroundColor: isPlaying ? "#ef4444" : "#22c55e" }}
        >
          {isPlaying ? "Pause" : "Play"}
        </button>
        <button
          onClick={resetSimulation}
          className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Controls;
