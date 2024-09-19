import { SideFilterTableMolecule } from "@/components/molecules/sideFilterTable";
import { ContainerAtom, GridAtom, TableAtom, TitleAtom } from "../../atoms";
import { ExtraActionNode } from "./components/extraTableAction";
import { SideFilterData } from "./components/sideFilterData";
import { AgGridReact } from "ag-grid-react";
import { colDefs } from "./data/colDefs";
import { useEffect, useRef, useState } from "react";
import { navigateTo } from "@/utils";
import { GetBookingsData } from "@/api/packages/bookings/type";
import { useCourier } from "@/lib/CourierContext";
import { handleGetBookings } from "./lib";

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
    navigateTo("/booking/detail/" + booking_uuid);
  };

  useEffect(() => {
    handleGetBookings(setCourier, setGridData);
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
              mainColDefs={colDefs(gridData, () => {
                handleGetBookings(setCourier, setGridData);
              })}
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
