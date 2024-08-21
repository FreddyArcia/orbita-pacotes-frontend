// context.ts
import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Courier {
  size?: 'big' | 'regular' | 'small'
  severity?: "error" | "info" | "success" | "warning";
  type?: "snackbar" | "alert" | "modal" | "dialog" | "loading";
  isOpen: boolean;
  title?: string;
  message?: string;
  contentNode?: React.ReactNode;
  actionDialog?: React.ReactNode;
  duration?: number;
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
