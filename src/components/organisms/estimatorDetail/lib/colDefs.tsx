import { ButtonAtom, RowAtom } from "@/components/atoms";
import { ColDefsType } from "@/components/atoms/table/type";
import SaveAltRoundedIcon from "@mui/icons-material/SaveAltRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import { uxDateFormat } from "@/utils";

type OnCallBack = (
  action: "download" | "delete",
  key: string,
  calData: any
) => void;

type ColDefsProps = (onCallBack: OnCallBack) => ColDefsType[];

export const colDefs: ColDefsProps = (onCallBack) => {
  const renderIcons = (e: any) => (
    <RowAtom gap={1}>
      <ButtonAtom
        onClick={() => {
          onCallBack("download", e.value, e.data);
        }}
        adVariant="ghostStyle"
      >
        <SaveAltRoundedIcon style={{ color: "var(--mainBtnColor)" }} />
      </ButtonAtom>
      <ButtonAtom
        onClick={() => {
          onCallBack("delete", e.value, e.data);
        }}
        adVariant="ghostStyle"
      >
        <DeleteRoundedIcon style={{ color: "var(--mainBtnColor)" }} />
      </ButtonAtom>
    </RowAtom>
  );

  return [
    {
      field: "name",
      sortable: true,
      headerName: "Nome",
      cellClass: "customCell",
      minWidth: 170,
      cellRenderer: (e) => e.value.split("/")[3].split(".")[0],
      flex: 8,
    },
    {
      field: "type",
      sortable: true,
      headerName: "Tipo",
      cellClass: "customCell",
      minWidth: 80,
      cellRenderer: (e) => e.data.name.split("/")[3].split(".")[1],
      flex: 1,
    },
    {
      field: "created_at",
      sortable: true,
      headerName: "Data de criação",
      cellClass: "customCell",
      minWidth: 130,
      cellRenderer: (e) => {
        return uxDateFormat(e.value);
      },
      flex: 2,
    },
    {
      field: "uuid",
      sortable: true,
      headerName: "",
      cellClass: "customCell",
      cellRenderer: renderIcons,
      minWidth: 110,
      flex: 1,
    },
  ];
};
