import { SideFilterTableMolecule } from "@/components/molecules/sideFilterTable";
import { ContainerAtom, GridAtom, TableAtom, TitleAtom } from "../../atoms";
import { ExtraActionNode } from "./components/extraTableAction";
import { SideFilterData } from "./components/sideFilterData";
import { AgGridReact } from "ag-grid-react";
import { colDefs } from "./data/colDefs";
import { useEffect, useRef, useState } from "react";
import { navigateTo } from "@/utils";
import { get_booking_details, get_bookings } from "@/api/packages/bookings";
import { GetBookingsData } from "@/api/packages/bookings/type";
import { useCourier } from "@/lib/CourierContext";

export interface DataGrid {
  id: number;
  colectionUUID: string;
  booking: string;
  refCode: string;
  state: string;
  holder: string;
  checkin: string;
  checkout: string;
}

export const BookingsOrganism = () => {
  const { setCourier } = useCourier();
  const [gridData, setGridData] = useState<GetBookingsData[]>([]);
  const gridRef = useRef<AgGridReact>(null);

  const handleOnCellClicked = (booking_uuid: string) => {
    get_booking_details({ booking_uuid: booking_uuid })
      .then((response) => {
        console.log(response);
      })
      .catch((error) => {
        console.error(error);
      });
    navigateTo("/booking/detail");
  };

  useEffect(() => {
    get_bookings().then((response) => {
      if (response.status_code === 422) {
        console.error("[error] [get_bookings]", response);
        setGridData([]);
        setCourier({
          severity: "error",
          type: "snackbar",
          isOpen: true,
          duration: 9000,
          title: "Nenhum dado",
          message:
            "Não existem dados disponíveis neste momento, tente novamente mais tarde!",
        });
      } else if (response.errorData) {
        console.error("[error] [get_bookings]", response);
        setGridData([]);
        setCourier({
          severity: "error",
          type: "snackbar",
          isOpen: true,
          duration: 9000,
          title: response.errorData.name,
          message: response.errorData.body,
        });
      } else {
        setGridData(response.data as GetBookingsData[]);
      }
    });
  }, []);
  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <GridAtom>
          <TitleAtom type="h1">Reservas</TitleAtom>
        </GridAtom>
        <SideFilterTableMolecule
          sideNode={
            <SideFilterData
              gridRef={gridRef}
              mainGridData={gridData}
              setGridData={setGridData}
            />
          }
          tableNode={
            <TableAtom
              filter
              onlyOne
              length={20}
              tableStyle="table"
              rowData={gridData}
              mainColDefs={colDefs(gridData)}
              onCellClicked={(e) => {
                if (e.colDef.field !== "booking_uuid") {
                  handleOnCellClicked(e.data.booking_uuid);
                }
              }}
              externalGridRef={gridRef}
              extraActionNode={<ExtraActionNode />}
            />
          }
        />
      </GridAtom>
    </ContainerAtom>
  );
};

export default BookingsOrganism;
