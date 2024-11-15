import { SideFilterTableMolecule } from "@/components/molecules/sideFilterTable";
import { ContainerAtom, GridAtom, TableAtom, TitleAtom } from "../../atoms";
import { ExtraActionNode } from "./components/extraTableAction";
import { SideFilterData } from "./components/sideFilterData";
import { AgGridReact } from "ag-grid-react";
import { colDefs } from "./data/colDefs";
import { useEffect, useRef, useState } from "react";
import { navigateTo } from "@/utils";
import { CircularProgress } from "@mui/material";
import { useGetDigitizers } from "@/hooks/apiQueri/useGetDigitizers";
import { GetDigitizersData } from "@/api/packages/digitizers/type";

export const DigitizerOrganism = () => {
  const [gridData, setGridData] = useState<GetDigitizersData[] | null>(null);
  const gridRef = useRef<AgGridReact>(null);
  const { handleGetDigitizers, loading } = useGetDigitizers();

  useEffect(() => {
    handleGetDigitizers(setGridData);
  }, []);

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <GridAtom>
          <TitleAtom type="h1">Digitalizador (Em construção)</TitleAtom>
        </GridAtom>
        {loading || !gridRef ? (
          <CircularProgress />
        ) : (
          <GridAtom>
            <SideFilterTableMolecule
              sideNode={
                <SideFilterData
                  gridRef={gridRef}
                  mainGridData={gridData! ?? []}
                  setGridData={setGridData}
                />
              }
              tableNode={
                <TableAtom
                  filter
                  onlyOne
                  length={20}
                  tableStyle="table"
                  rowData={gridData! ?? []}
                  mainColDefs={colDefs(
                    gridData!,
                    (action) =>
                      action === "delete" && handleGetDigitizers(setGridData)
                  )}
                  onCellClicked={(e) => {
                    if (
                      e.colDef.field !== "request_uuid" &&
                      e.data.state !== "in-progress"
                    ) {
                      navigateTo("/digitizer/detail/" + e.data.request_uuid);
                    }
                  }}
                  defaultSelectedRowId={undefined}
                  externalGridRef={gridRef}
                  extraActionNode={
                    <ExtraActionNode
                      onCallBack={() => handleGetDigitizers(setGridData)}
                    />
                  }
                />
              }
            />
          </GridAtom>
        )}
      </GridAtom>
    </ContainerAtom>
  );
};

export default DigitizerOrganism;
