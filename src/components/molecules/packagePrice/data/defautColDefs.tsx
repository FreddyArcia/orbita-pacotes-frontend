import { ColDefsType } from "@/components/atoms/table/type";


export const defautColDefs: () => ColDefsType[] = () => {
return [
  {
    field: "date_created",
    sortable: true,
    headerName: "Criação",
    cellClass: 'customCell'
  },
  {
    field: "code",
    sortable: true,
    headerName: "Cód. de Referência",
    cellClass: 'customCell'
  },
  {
    field: "customer",
    sortable: true,
    headerName: "Cliente",
    cellClass: 'customCell',
  },
  {
    field: "state",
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
  }
];
}