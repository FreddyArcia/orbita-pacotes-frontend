import { ColDefsType } from "@/components/atoms/table/type";
import { ButtonAtom } from "../../../atoms";
import DoneRoundedIcon from "@mui/icons-material/DoneRounded";

const CustomButtonComponent = (e: any, onCallBack: (data: any) => void) => {
  if (e.data.option_type === "included") {
    return <span>Serviços Incluído</span>;
  }
  return (
    <ButtonAtom
      variant="outlined"
      onClick={() => onCallBack(e)}
      startIcon={<DoneRoundedIcon style={{ color: "var(--mainBtnColor)" }} />}
    >
      <span className="noSelected">Selecionar</span>
      <span className="Selected">Selecionado</span>
    </ButtonAtom>
  );
};

const RenderPrice = (e: any) => {
  if (e.data.option_type === "included") {
    return <span></span>;
  }
  return <span>+{e.value.toFixed(2)} €</span>;
};
const Description = (e: any) => {
  return <span>{e.value}</span>;
};

export const servicesColDefs = (
  onCallBack: (data: any) => void
): ColDefsType[] => [
  {
    field: "description",
    sortable: true,
    headerName: "Descrição",
    cellClass: "customCell",
    minWidth: 200,
    cellRenderer: Description,
    flex: 4,
  },
  {
    field: "price",
    sortable: true,
    headerName: "Preço",
    cellClass: "customCell",
    minWidth: 140,
    cellRenderer: RenderPrice,
    flex: 1,
    maxWidth: 160,
  },
  {
    field: "action",
    sortable: false,
    headerName: "Selecione opções desejadas",
    cellClass: "CellAction",
    minWidth: 180,
    cellRenderer: (e) => CustomButtonComponent(e, (e)=>onCallBack(e)),
    flex: 1,
  },
];
