"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useProgressStore } from "./useProgressStore";

type ProgressApi = ReturnType<typeof useProgressStore>;

const ProgressContext = createContext<ProgressApi | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const store = useProgressStore();
  return <ProgressContext.Provider value={store}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressApi {
  const context = useContext(ProgressContext);
  if (context === null) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return context;
}
