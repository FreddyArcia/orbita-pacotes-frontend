import { ColDefsType } from "@/components/atoms/table/type";
import { ActionMenuTable } from "../components/actionMenuTable";
import { GetBookingsData } from "@/api/packages/bookings/type";

const handleActionMenu = (e: any, data: GetBookingsData[]) => {
  return <ActionMenuTable id={e.value} data={data} />;
};

export const colDefs = (data: GetBookingsData[]): ColDefsType[] => [
  {
    field: "booking_uuid",
    sortable: false,
    headerName: "",
    cellClass: "customCell",
    minWidth: 40,
    cellRenderer: (e) => {
      return handleActionMenu(e, data);
    },
    flex: 1,
  },
  {
    field: "booking",
    sortable: true,
    headerName: "Reserva",
    cellClass: "customCell",
    minWidth: 140,
    flex: 2,
  },
  {
    field: "refCode",
    sortable: true,
    headerName: "Referência",
    cellClass: "customCell",
    minWidth: 140,
    flex: 3,
  },
  {
    field: "state",
    sortable: true,
    filter: "agSetColumnFilter",
    headerName: "Estado",
    cellClass: "customCell",
    minWidth: 140,
    flex: 3,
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
    minWidth: 140,
    flex: 5,
  },
  {
    field: "checkin",
    sortable: false,
    headerName: "Check-in",
    cellClass: "CellAction",
    minWidth: 140,
    flex: 2,
  },
  {
    field: "checkout",
    sortable: false,
    headerName: "Check-out",
    cellClass: "CellAction",
    minWidth: 140,
    flex: 2,
  },
];
