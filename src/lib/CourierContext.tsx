// context.ts
import React, { createContext, useContext, useState, ReactNode } from "react";

interface Courier {
  severity?: "error" | "info" | "success" | "warning";
  isOpen: boolean;
  message: string;
  duration: number;
  type: "snackbar" | "alert" | "modal";
}

interface CourierContextType {
  courier: Courier;
  setCourier: (courier: Courier) => void;
}

const CourierContext = createContext<CourierContextType | null>(null);

export const CourierProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [courier, setCourier] = useState<Courier>({
    isOpen: false,
    message: "",
    duration: 0,
    type: "snackbar",
  });

  return (
    <CourierContext.Provider value={{ courier, setCourier }}>
      {children}
    </CourierContext.Provider>
  );
};

export const useCourier = (): CourierContextType => {
  const context = useContext(CourierContext);
  if (context === null) {
    throw new Error("useCourier must be used within a CourierProvider");
  }
  return context;
};
