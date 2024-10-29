import { ListDigitizersData } from "@/api/packages/digitizers/type";
import { AgGridReact } from "ag-grid-react";

export interface FilterType {
    setGridData: React.Dispatch<React.SetStateAction<ListDigitizersData[] | null>>;
    gridRef: React.RefObject<AgGridReact<any>>;
    mainGridData: ListDigitizersData[];
}