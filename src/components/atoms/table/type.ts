import { SortDirection } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";

export interface ColDefsType {
  field: string;
  cellRenderer?: (e: any) => void;
  cellStyle?: (params: any) => {};
  maxWidth?: number;
  sort?: SortDirection;
  initialSort?: SortDirection;
  sortable: boolean;
  headerName: string;
  minWidth?: number;
  cellClass?: string;
  flex?: number;
  filter?: string;
}

type TableStyle = "table" | "list";

export interface TableAtomProps {
  suppressSelection?: boolean;
  extraActionNode?: React.ReactNode; 
  mainColDefs: ColDefsType[];
  rowData: any;
  onCellClicked: (params: any) => void;
  tableStyle: TableStyle;
  filter?: boolean;
  length: number;
  onlyOne?: boolean;
  clearRowsSelected?: boolean;
  defaultSelectedRowId?: number;
  defaultSelectedRowIds?: number[];
  externalGridRef?: React.RefObject<AgGridReact<any>>
}

export interface FilterType <T,>{
  setGridData: React.Dispatch<React.SetStateAction<T[] | null>>;
  gridRef: React.RefObject<AgGridReact<any>>;
  mainGridData: T[];
}