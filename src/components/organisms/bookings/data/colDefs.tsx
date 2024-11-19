import { ColDefsType } from "@/components/atoms/table/type";
import { ActionMenuTable } from "../components/actionMenuTable";
import { GetBookingsData } from "@/api/packages/bookings/type";
import { uxDateFormat } from "@/utils";
import { ActionType } from "../hook/useActionMenuTable";

type OnCallBack = (
  action: ActionType,
  booking_uuid: string
) => void;

type ColDefsProps = (
  data: GetBookingsData[],
  onCallBack: OnCallBack
) => ColDefsType[];

export const colDefs: ColDefsProps = (data, onCallBack) => {
  const handleActionMenu = (e: any, data: GetBookingsData[]) => {
    console.log({data: e.data.is_external})
    return (
      <ActionMenuTable
        onCallBack={onCallBack}
        id={e.value}
        data={data}
        fullItemData={e.data}
      />
    );
  };

  return [
    {
      field: "booking_uuid",
      sortable: false,
      headerName: "",
      cellClass: "customCell",
      minWidth: 60,
      cellRenderer: (e) => {
        return handleActionMenu(e, data);
      },
      flex: 1,
    },
    {
      field: "created_at",
      sortable: true,
      headerName: "Criado",
      cellClass: "customCell",
      cellRenderer: (e) => uxDateFormat(e.value, true),
      minWidth: 120,
      flex: 2,
    },
    {
      field: "refCode",
      sortable: true,
      headerName: "Referência",
      cellClass: "customCell",
      minWidth: 140,
      flex: 4,
    },
    {
      field: "state",
      sortable: true,
      // filter: "agSetColumnFilter",
      headerName: "Estado",
      cellClass: "customCell",
      minWidth: 100,
      flex: 2,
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
      flex: 4,
    },
    {
      field: "collections",
      sortable: true,
      headerName: "Coleção",
      cellClass: "customCell",
      cellRenderer: (e) => e.value[0]?.reference_code,
      minWidth: 140,
      flex: 4,
    },
    {
      field: "checkin",
      sortable: false,
      headerName: "Check-in",
      cellClass: "CellAction",
      cellRenderer: (e) => uxDateFormat(e.value, true),
      minWidth: 120,
      flex: 2,
    },
    {
      field: "checkout",
      sortable: false,
      headerName: "Check-out",
      cellClass: "CellAction",
      cellRenderer: (e) => uxDateFormat(e.value, true),
      minWidth: 120,
      flex: 2,
    },
  ];
};
