import React from "react";
import "@/components/molecules/modern-calendar-datepicker/DatePicker.css";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { SearchPackagesOrganism } from "@/components/organisms";

export const Home: React.FC = () => {
  return <SearchPackagesOrganism />;
};
