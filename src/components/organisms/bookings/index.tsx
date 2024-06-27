import { SideFilterTableMolecule } from "@/components/molecules/sideFilterTable";
import { ButtonAtom, ContainerAtom, GridAtom, TableAtom } from "../../atoms";
import { colDefs } from "./data/colDefs";
import testData from "./data/testData.json";
import { SideFilterData } from "./components/sideFilterData";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { navigateTo } from "@/utils";

const ExtraActionNode = () => {
  return (
    <ButtonAtom onClick={() => {navigateTo('/')}} startIcon={<AddRoundedIcon />}>
      Nova reserva
    </ButtonAtom>
  );
};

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
              onCellClicked={() => {}}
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
