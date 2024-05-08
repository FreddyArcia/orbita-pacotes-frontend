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

export const roomsColDefs = (): ColDefsType[] => [
  {
    field: "room_type",
    sortable: true,
    headerName: "Tipo de Quarto",
    cellClass: "customCell",
    flex: 3,
  },
  {
    field: "pension_type",
    sortable: true,
    headerName: "Regime",
    cellClass: "customCell",
    flex: 2,
  },
  {
    field: "price",
    sortable: true,
    headerName: "Preço Total",
    cellClass: "customCell",
    cellRenderer: RenderPrice,
    flex: 1,
  },
  {
    field: "action",
    sortable: false,
    headerName: "Selecione 1 opção",
    cellClass: "CellAction",
    cellRenderer: CustomButtonComponent,
    flex: 1,
  },
];
