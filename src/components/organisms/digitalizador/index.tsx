import { SideFilterTableMolecule } from "@/components/molecules/sideFilterTable";
import { ContainerAtom, GridAtom, TableAtom, TitleAtom } from "../../atoms";
import { ExtraActionNode } from "./components/extraTableAction";
import { SideFilterData } from "./components/sideFilterData";
import { AgGridReact } from "ag-grid-react";
import { colDefs } from "./data/colDefs";
import { useEffect, useRef, useState } from "react";
import { navigateTo } from "@/utils";
import { ListCollectionsData } from "@/api/packages/collections/type";
import { useGetCollections } from "@/hooks/apiQueri/useGetCollections";
import { CircularProgress } from "@mui/material";

export const DigitalizadorOrganism = () => {
  const [gridData, setGridData] = useState<ListCollectionsData[] | null>(null);
  const gridRef = useRef<AgGridReact>(null);
  const { handleGetCollections, loading } = useGetCollections();

  useEffect(() => {
    handleGetCollections(setGridData);
  }, []);

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <GridAtom>
          <TitleAtom type="h1">Digitalizador (Em construção)</TitleAtom>
        </GridAtom>
        {(loading || !gridRef) ? (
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
                  mainColDefs={colDefs()}
                  onCellClicked={(e) => {
                    navigateTo("estimator/detail/" + e.data.collection_uuid);
                  }}
                  defaultSelectedRowId={undefined}
                  externalGridRef={gridRef}
                  extraActionNode={
                    <ExtraActionNode
                      onCallBack={() => handleGetCollections(setGridData)}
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

export default DigitalizadorOrganism;
