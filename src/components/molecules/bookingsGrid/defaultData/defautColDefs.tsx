import { SortDirection } from "ag-grid-community";

type FieldType = 'reserva' | 'referencia' | 'estado' | 'titular' | 'check_in' | 'check_out' | 'cancelamento'; 

export interface ColDefsType {
  field: FieldType;
  cellRenderer?: ()=>{};
  cellStyle?: (params: any)=>{};
  maxWidth?: number;
  sort?: SortDirection;
  initialSort?: SortDirection;
  sortable: boolean;
  headerName: string;
  minWidth?: number;
  cellClass?: string
}

export const defautColDefs: ColDefsType[] = [
  {
    field: "reserva",
    sortable: true,
    headerName: "Reserva",
    cellClass: 'customCell'
  },
  {
    field: "referencia",
    sortable: true,
    headerName: "N. de Referência",
    cellClass: 'customCell'
  },
  {
    field: "estado",
    sort: 'asc',
    sortable: true,
    headerName: "Estado",
    cellClass: 'customCell',
    cellStyle: (params: any) => {
      if (params.value === "---") {
        return { color: "#8c3e3e" };
      } else if (params.value === "Ativo") {
        return { color: "#4992B1" };
      } else if (params.value === "Cancelado") {
        return { color: "#414b52" };
      } else {
        return { color: "#7f93a0" };
      }
    },
  },
  {
    field: "titular",
    sortable: true,
    headerName: "Titular",
    cellClass: 'customCell',
  },
  {
    field: "check_in",
    sortable: true,
    headerName: "Check-in",
    cellClass: 'customCell',
  },
  {
    field: "check_out",
    sortable: true,
    headerName: "Check-out",
    cellClass: 'customCell',
  },
  {
    field: "cancelamento",
    sortable: true,
    headerName: "Cancelamento até",
    cellClass: 'customCell',
  }
];
