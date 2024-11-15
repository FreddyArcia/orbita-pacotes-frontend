import {
  BudgetStatus,
  GetDigitizersData,
} from "@/api/packages/digitizers/type";
import { ColDefsType } from "@/components/atoms/table/type";
import { uxDateFormat } from "@/utils";
import { ActionType } from "../hook/useActionMenuTable";
import { ActionMenuTable } from "../components/actionMenuTable";
import { IconAtom, RowAtom, TextAtom } from "@/components/atoms";

type OnCallBack = (action: ActionType, digitizer_uuid: string) => void;

type ColDefsProps = (
  data: GetDigitizersData[],
  onCallBack: OnCallBack
) => ColDefsType[];

function removeDuplicates(input: string): string {
  const items = input.split(',');
  const uniqueItems = Array.from(new Set(items.map(item => item.trim())));
  return uniqueItems.join(', ');
}

export const colDefs: ColDefsProps = (data, onCallBack) => {
  const handleActionMenu = (e: any, data: GetDigitizersData[]) => {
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
      field: "request_uuid",
      sortable: false,
      headerName: "",
      cellClass: "customCell",
      minWidth: 50,
      cellRenderer: (e) => {
        return handleActionMenu(e, data);
      },
      flex: 1,
    },
    {
      field: "file_name",
      sortable: true,
      headerName: "Nome",
      cellClass: "customCell",
      cellRenderer: (e) => (
        <RowAtom alignItems="center" gap={1}>
          <IconAtom
            icon={e.data.number_of_files > 1 ? "many-files" : "one-file"}
            color="#78858C"
          />
          <TextAtom
            style={{
              width: "calc(100% - 24px)",
              textOverflow: "ellipsis",
              overflow: "hidden",
              cursor: "pointer",
            }}
          >
            {removeDuplicates(e.value)}
          </TextAtom>
        </RowAtom>
      ),
      minWidth: 280,
      flex: 10,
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
        const value: BudgetStatus = params.value;
        if (value === "in-progress") {
          return { color: "#A3ABB0" };
        } else {
          return { color: "#5E6D76" };
        }
      },
    },
    {
      field: "file_type",
      sortable: true,
      headerName: "Tipo",
      cellClass: "customCell uppercase",
      minWidth: 150,
      cellRenderer: (e) => (
        <RowAtom alignItems="center" gap={1}>
          <IconAtom
            icon={e.data.number_of_files > 1 ? "many-files" : "one-file"}
            color="#78858C"
          />
          <TextAtom
            style={{
              width: "calc(100% - 24px)",
              textOverflow: "ellipsis",
              overflow: "hidden",
              cursor: "pointer",
            }}
          >
            {removeDuplicates(e.value)}
          </TextAtom>
        </RowAtom>
      ),
      flex: 4,
    },
    {
      field: "created_at",
      sortable: true,
      headerName: "Data de criação",
      cellClass: "customCell",

      cellRenderer: (e) => uxDateFormat(e.value, true),
      minWidth: 150,
      flex: 3,
    },
  ];
};
