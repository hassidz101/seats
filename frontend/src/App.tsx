import { useCallback, useEffect, useState } from "react";
import { Seat } from "./types";
import { useVenue } from "./hooks/useVenue";
import { SeatMap } from "./components/SeatMap";
import "./styles.css";

const MAX = 8;

export default function App() {
  const venue = useVenue();
  const [selected, setSelected] = useState<Seat[]>([]);
  const [activeSeat, setActiveSeat] = useState<Seat | null>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const saved = localStorage.getItem("seats");
    if (saved) setSelected(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("seats", JSON.stringify(selected));
  }, [selected]);

  const handleSelect = useCallback((seat: Seat) => {
    setActiveSeat(seat);
    setSelected(prev => {
      if (prev.some(s => s.id === seat.id)) {
        return prev.filter(s => s.id !== seat.id);
      }
      if (prev.length >= MAX) return prev;
      return [...prev, seat];
    });
  }, []);

  if (!venue) return <p>Loading…</p>;

  return (
    <div className="layout">
      <div className="map-container">
        <SeatMap venue={venue} selected={selected} onSelect={handleSelect} zoom={zoom} />
      </div>

      <div className="sidebar">
        <button onClick={() => setZoom(z => Math.min(z + 0.2, 2))}>+</button>
        <button onClick={() => setZoom(z => Math.max(z - 0.2, 0.5))}>−</button>

        <h3>Selected Seats {selected.length}/{MAX}</h3>
        <p>Total ${selected.reduce((s, seat) => s + seat.priceTier * 50, 0)}</p>

        {activeSeat && (
          <>
            <h4>Seat Details</h4>
            <p>ID: {activeSeat.id}</p>
            <p>Status: {activeSeat.status}</p>
            <p>Price Tier: {activeSeat.priceTier}</p>
          </>
        )}
      </div>
    </div>
  );
}
