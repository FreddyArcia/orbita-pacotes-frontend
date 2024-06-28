import { SideFilterTableMolecule } from "@/components/molecules/sideFilterTable";
import { ContainerAtom, GridAtom, TableAtom, TitleAtom } from "../../atoms";
import { ExtraActionNode } from "./components/extraTableAction";
import { SideFilterData } from "./components/sideFilterData";
import testData from "./data/testData.json";
import { AgGridReact } from "ag-grid-react";
import { colDefs } from "./data/colDefs";
import { useRef, useState } from "react";
import { navigateTo } from "@/utils";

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
  const [gridData, setGridData] = useState<DataGrid[]>(testData);
  const gridRef = useRef<AgGridReact>(null);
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
              mainGridData={testData}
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
                if (e.colDef.field !== "id") {
                  navigateTo("/booking/detail");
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
