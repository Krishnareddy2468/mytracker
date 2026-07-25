"use client";

import { useEffect, useState } from "react";

// Returns null until mounted (deterministic server/client first render),
// then ticks every second. Consumers should render a fallback while null.
export function useLiveClock(): Date | null {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    // Justified exception: syncing with the system clock, a browser-only
    // external source that can't be read during SSR/first paint.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return now;
}
