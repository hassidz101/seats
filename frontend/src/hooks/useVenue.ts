import { useEffect, useState } from "react";
import { Venue } from "../types";

export function useVenue() {
  const [venue, setVenue] = useState<Venue | null>(null);

  useEffect(() => {
    fetch("/venue.json")
      .then(res => res.json())
      .then(setVenue);
  }, []);

  return venue;
}
