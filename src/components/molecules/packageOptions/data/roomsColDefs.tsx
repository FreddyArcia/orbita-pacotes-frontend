import { ColDefsType } from "@/components/atoms/table/type";
import { ButtonAtom } from "../../../atoms";
import DoneRoundedIcon from "@mui/icons-material/DoneRounded";
import { decoderPensionType } from "@/api/utils";
import { formatNumberWithCommas } from "@/utils";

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

const RenderPensionType = (e: any) => {
  return <span>{decoderPensionType(e.value)}</span>;
};
const RenderPrice = (e: any, selectedPrice: number) => {
  const newValue = Number(e.value ?? 0) - selectedPrice;
  if (newValue >= 0)
    return (
      <span>{`+${formatNumberWithCommas(Number(newValue.toFixed(2)))}`} €</span>
    );
  return (
    <span>{`${formatNumberWithCommas(Number(newValue.toFixed(2)))}`} €</span>
  );
  return (
    <span>{e.value > 0 ? "+" + e.value.toFixed(2) : e.value.toFixed(2)} €</span>
  );
};

export const roomsColDefs = (selectedPrice: number): ColDefsType[] => [
  {
    field: "room_type",
    sortable: true,
    headerName: "Tipo de Quarto",
    cellClass: "customCell",
    minWidth: 160,
    flex: 3,
  },
  {
    field: "pension_type",
    sortable: true,
    headerName: "Regime",
    cellClass: "customCell",
    minWidth: 140,
    cellRenderer: RenderPensionType,
    flex: 2,
  },
  {
    field: "price",
    sortable: true,
    headerName: "Preço Total",
    cellClass: "customCell",
    minWidth: 120,
    cellRenderer: (e) => RenderPrice(e, selectedPrice),
    flex: 1,
  },
  {
    field: "action",
    sortable: false,
    headerName: "Selecione 1 opção",
    cellClass: "CellAction",
    minWidth: 180,
    cellRenderer: CustomButtonComponent,
    flex: 1,
  },
];
