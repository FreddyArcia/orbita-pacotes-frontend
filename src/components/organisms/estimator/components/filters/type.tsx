import { GetEstimatorData } from "@/api/packages/bookings/type";
import { AgGridReact } from "ag-grid-react";

export interface FilterType {
    setGridData: React.Dispatch<React.SetStateAction<GetEstimatorData[]>>;
    gridRef: React.RefObject<AgGridReact<any>>;
    mainGridData: GetEstimatorData[];
}