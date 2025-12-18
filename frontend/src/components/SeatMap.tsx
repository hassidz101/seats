import { Venue, Seat } from "../types";
import { Seat as SeatComponent } from "./Seat";

interface Props {
  venue: Venue;
  selected: Seat[];
  onSelect: (seat: Seat) => void;
  zoom: number;
}

export function SeatMap({ venue, selected, onSelect, zoom }: Props) {
  return (
    <svg
      width={venue.map.width * zoom}
      height={venue.map.height * zoom}
      viewBox={`0 0 ${venue.map.width} ${venue.map.height}`}
    >
      {venue.sections.flatMap(section =>
        section.rows.flatMap(row =>
          row.seats.map(seat => (
            <SeatComponent
              key={seat.id}
              seat={seat}
              selected={selected.some(s => s.id === seat.id)}
              onSelect={onSelect}
            />
          ))
        )
      )}
    </svg>
  );
}
