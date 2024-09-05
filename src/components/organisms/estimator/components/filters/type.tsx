import { ListCollectionsData } from "@/api/packages/collections/type";
import { AgGridReact } from "ag-grid-react";

export interface FilterType {
    setGridData: React.Dispatch<React.SetStateAction<ListCollectionsData[] | null>>;
    gridRef: React.RefObject<AgGridReact<any>>;
    mainGridData: ListCollectionsData[];
}