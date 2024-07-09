import { SideFilterTableMolecule } from "@/components/molecules/sideFilterTable";
import { ContainerAtom, GridAtom, TableAtom, TitleAtom } from "../../atoms";
import { ExtraActionNode } from "./components/extraTableAction";
import { SideFilterData } from "./components/sideFilterData";
import testData from "./data/testData.json";
import { AgGridReact } from "ag-grid-react";
import { colDefs } from "./data/colDefs";
import { useRef, useState } from "react";
import { navigateTo } from "@/utils";
import { GetBookingsData } from "@/api/packages/bookings/type";

export const EstimatorOrganism = () => {
  const [gridData, setGridData] = useState<GetBookingsData[]>(testData);
  const gridRef = useRef<AgGridReact>(null);
  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <GridAtom>
          <TitleAtom type="h1">Orçamentador (Em construção)</TitleAtom>
        </GridAtom>
        <GridAtom style={{ pointerEvents: "none", opacity: 0.2 }}>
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
      </GridAtom>
    </ContainerAtom>
  );
};

export default EstimatorOrganism;
