import { SortDirection } from "ag-grid-community";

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
}

type TableStyle = "table" | "list";

export interface TableAtomProps {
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
}
