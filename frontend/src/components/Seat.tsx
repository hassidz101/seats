import React from "react";
import { Seat as SeatType } from "../types";

interface Props {
  seat: SeatType;
  selected: boolean;
  onSelect: (seat: SeatType) => void;
}

export const Seat = React.memo(function Seat({
  seat,
  selected,
  onSelect
}: Props) {
  const disabled = seat.status !== "available";

  return (
    <circle
      className="seat"
      cx={seat.x}
      cy={seat.y}
      r={10}
      role="button"
      aria-label={`Seat ${seat.id}, ${seat.status}`}
      aria-selected={selected}
      tabIndex={disabled ? -1 : 0}
      fill={selected ? "green" : disabled ? "gray" : "blue"}
      onClick={() => !disabled && onSelect(seat)}
      onKeyDown={(e) => {
        if (e.key === "Enter" && !disabled) {
          onSelect(seat);
        }
      }}
    />
  );
});
