import { ColDefsType } from "@/components/atoms/table/type";

export const colDefs = (): ColDefsType[] => [
  {
    field: "created_at",
    sortable: true,
    headerName: "Criação",
    cellClass: "customCell",
    minWidth: 160,
    flex: 1,
  },
  {
    field: "refCode",
    sortable: true,
    headerName: "Referência",
    cellClass: "customCell",
    minWidth: 140,
    flex: 1,
  },
  {
    field: "holder",
    sortable: true,
    headerName: "Cliente",
    cellClass: "customCell",
    minWidth: 120,
    flex: 1,
  },
  {
    field: "state",
    sortable: true,
    filter: "agSetColumnFilter",
    headerName: "Estado",         
    cellClass: "customCell",
    minWidth: 120,
    flex: 1,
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
  }
];
