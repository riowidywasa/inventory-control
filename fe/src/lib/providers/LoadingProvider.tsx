import React, { useState, useMemo, type ReactNode } from "react";

import LoadingScreen from "@/components/LoadingScreen";
import { LoadingContext } from "../contexts/LoadingContext";

export const LoadingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);

  const actions = useMemo(
    () => ({
      showLoading: () => setIsLoading(true),
      hideLoading: () => setIsLoading(false),
    }),
    []
  );

  return (
    <LoadingContext.Provider value={actions}>
      {isLoading && <LoadingScreen />}
      {children}
    </LoadingContext.Provider>
  );
};
