import { ColDefsType } from "@/components/atoms/table/type";
import { ActionMenuTable } from "../components/actionMenuTable";
import { GetBookingsData } from "@/api/packages/bookings/type";
// import { ButtonAtom } from "../../../atoms";
// import DoneRoundedIcon from "@mui/icons-material/DoneRounded";
// import { decoderPensionType } from "@/api/utils";

// const CustomButtonComponent = () => {
//   return (
//     <ButtonAtom
//       variant="outlined"
//       onClick={() => {}}
//       startIcon={<DoneRoundedIcon style={{ color: "var(--mainBtnColor)" }} />}
//     >
//       <span className="noSelected">Selecionar</span>
//       <span className="Selected">Selecionado</span>
//     </ButtonAtom>
//   );
// };

// const RenderPensionType = (e: any) => {
//   return <span>{decoderPensionType(e.value)}</span>;
// };
// const RenderPrice = (e: any) => {
//   return (
//     <span>{e.value > 0 ? "+" + e.value.toFixed(2) : e.value.toFixed(2)} €</span>
//   );
// };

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
    minWidth: 160,
    flex: 3,
  },
  {
    field: "refCode",
    sortable: true,
    headerName: "Referência",
    cellClass: "customCell",
    minWidth: 140,
    flex: 2,
  },
  {
    field: "state",
    sortable: true,
    filter: "agSetColumnFilter",
    headerName: "Estado",
    cellClass: "customCell",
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
    minWidth: 120,
    flex: 1,
  },
  {
    field: "checkin",
    sortable: false,
    headerName: "Check-in",
    cellClass: "CellAction",
    minWidth: 180,
    flex: 1,
  },
  {
    field: "checkout",
    sortable: false,
    headerName: "Check-out",
    cellClass: "CellAction",
    minWidth: 180,
    flex: 1,
  },
];
