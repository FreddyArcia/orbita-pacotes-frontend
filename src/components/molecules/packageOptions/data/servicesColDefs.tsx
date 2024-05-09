import { ColDefsType } from "@/components/atoms/table/type";
import { ButtonAtom } from "../../../atoms";
import DoneRoundedIcon from "@mui/icons-material/DoneRounded";

const CustomButtonComponent = () => {
  return (
    <ButtonAtom
      variant="outlined"
      onClick={() => {}}
      startIcon={<DoneRoundedIcon style={{ color: "var(--mainBtnColor)" }} />}
    >
      <span className="noSelected">Selecionar</span>
      <span className="Selected">Selecionado</span>
    </ButtonAtom>
  );
};

const RenderPrice = (e: any) => {
  return <span>{e.value.toFixed(2)} €</span>;
};

export const servicesColDefs = (): ColDefsType[] => [

  {
    field: "title",
    sortable: true,
    headerName: "Descrição",
    cellClass: "customCell",
    minWidth: 200,
    flex: 4,
  },
  {
    field: "price",
    sortable: true,
    headerName: "Preço (Adulto)",
    cellClass: "customCell",
    minWidth: 140,
    cellRenderer: RenderPrice,
    flex: 1,
    maxWidth: 160
  },
  {
    field: "action",
    sortable: false,
    headerName: "Selecione opções desejadas",
    cellClass: "CellAction",
    minWidth: 180,
    cellRenderer: CustomButtonComponent,
    flex: 1,
  },
];
