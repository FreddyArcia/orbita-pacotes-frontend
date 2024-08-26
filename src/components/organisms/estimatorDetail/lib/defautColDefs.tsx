import { ButtonAtom, RowAtom } from "@/components/atoms";
import { ColDefsType } from "@/components/atoms/table/type";
import SaveAltRoundedIcon from "@mui/icons-material/SaveAltRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";

export const defautColDefs: (
  onCallBack: (action: "download" | "delete", key: string, data: any) => void
) => ColDefsType[] = (onCallBack: (action: "download" | "delete", id: string, data: any) => void) => {
  
  const renderIcons = (e: any) => (
    <RowAtom gap={1}>
      <ButtonAtom
        onClick={() => {
          onCallBack("download", e.data.url, e.data);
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
      flex: 8,
    },
    {
      field: "type",
      sortable: true,
      headerName: "Tipo",
      cellClass: "customCell",
      flex: 1,
    },
    {
      field: "created_at",
      sortable: true,
      headerName: "Data de criação",
      cellClass: "customCell",
      flex: 2,
    },
    {
      field: "id",
      sortable: true,
      headerName: "",
      cellClass: "customCell",
      cellRenderer: renderIcons,
      flex: 1,
    },
  ];
};
