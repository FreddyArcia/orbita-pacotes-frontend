import { ColDefsType } from "@/components/atoms/table/type";

export const colDefs = (): ColDefsType[] => [
  {
    field: "booking",
    sortable: true,
    headerName: "Reserva",
    cellClass: "customCell",
    minWidth: 115,
    flex: 1,
  },
  {
    field: "refCode",
    sortable: true,
    headerName: "Referência",
    cellClass: "customCell",
    minWidth: 140,
    flex: 2,
  },
  {
    field: "state",
    sortable: true,
    filter: "agSetColumnFilter",
    headerName: "Estado",
    cellClass: "customCell",
    flex: 1,
    minWidth: 115,
    cellStyle: (params: any) => {
      if (params.value === "---") {
        return { color: "#8c3e3e" };
      } else if (params.value === "active") {
        return { color: "#4992B1" };
      } else if (params.value === "canceled") {
        return { color: "#414b52" };
      } else {
        return { color: "#7f93a0" };
      }
    },
  },
  {
    field: "holder",
    sortable: true,
    headerName: "Titular",
    cellClass: "customCell",
    minWidth: 130,
    flex: 2,
  },
  {
    field: "checkin",
    sortable: false,
    headerName: "Check-in",
    cellClass: "CellAction",
    minWidth: 115,
    flex: 1,
  },
  {
    field: "checkout",
    sortable: false,
    headerName: "Check-out",
    cellClass: "CellAction",
    minWidth: 115,
    flex: 1,
  },
];
