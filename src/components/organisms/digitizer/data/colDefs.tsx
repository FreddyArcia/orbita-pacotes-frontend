import {
  BudgetStatus,
  ListDigitizersData,
} from "@/api/packages/digitizers/type";
import { ColDefsType } from "@/components/atoms/table/type";
import { uxDateFormat } from "@/utils";
import { ActionType } from "../hook/useActionMenuTable";
import { ActionMenuTable } from "../components/actionMenuTable";
import { IconAtom, RowAtom } from "@/components/atoms";

type OnCallBack = (action: ActionType, digitizer_uuid: string) => void;

type ColDefsProps = (
  data: ListDigitizersData[],
  onCallBack: OnCallBack
) => ColDefsType[];

export const colDefs: ColDefsProps = (data, onCallBack) => {
  const handleActionMenu = (e: any, data: ListDigitizersData[]) => {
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
      field: "digitizer_uuid",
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
      field: "name",
      sortable: true,
      headerName: "Nome",
      cellClass: "customCell",
      cellRenderer: (e) => (
        <RowAtom alignItems="center" gap={1}>
          <IconAtom
            icon={e.data.quantity > 1 ? "many-files" : "one-file"}
            color="#78858C"
          />
          {e.value}
        </RowAtom>
      ),
      minWidth: 160,
      flex: 4,
    },
    {
      field: "state",
      sortable: true,
      filter: "agSetColumnFilter",
      headerName: "Estado",
      cellClass: "customCell",
      minWidth: 120,
      flex: 3,
      cellStyle: (params: any) => {
        const value: BudgetStatus = params.value;
        if (value === "in-process") {
          return { color: "#A3ABB0" };
        } else {
          return { color: "#5E6D76" };
        }
      },
    },
    {
      field: "format",
      sortable: true,
      headerName: "Tipo",
      cellClass: "customCell uppercase",
      minWidth: 140,
      flex: 2,
    },
    {
      field: "created_at",
      sortable: true,
      headerName: "Data de criação",
      cellClass: "customCell",

      cellRenderer: (e) => uxDateFormat(e.value, true),
      minWidth: 120,
      flex: 3,
    },
  ];
};
