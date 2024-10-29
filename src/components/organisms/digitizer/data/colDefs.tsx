import { BudgetStatus } from "@/api/packages/collections/type";
import { ColDefsType } from "@/components/atoms/table/type";
import { uxDateFormat } from "@/utils";

export const colDefs = (): ColDefsType[] => [
  {
    field: "created_at",
    sortable: true,
    headerName: "Criação",
    cellClass: "customCell",
    cellRenderer: (e) => uxDateFormat(e.value, true),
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
      const value: BudgetStatus = params.value
      if (value === 'in-progress') {
        return { color: "#414b52" };
      } else if (value === 'pending') {
        return { color: "#4992B1" };
      } else if (value === 'sent') {
        return { color: "#397189" };
      } else {
        return { color: "#7f93a0" };
      }
    },
  }
];
