import { SideFilterTableMolecule } from "@/components/molecules/sideFilterTable";
import { ContainerAtom, GridAtom, TableAtom, TitleAtom } from "../../atoms";
import { ExtraActionNode } from "./components/extraTableAction";
import { SideFilterData } from "./components/sideFilterData";
import { AgGridReact } from "ag-grid-react";
import { colDefs } from "./data/colDefs";
import { useEffect, useRef, useState } from "react";
import { navigateTo } from "@/utils";
import { ListCollectionsData } from "@/api/packages/collections/type";
import { get_collections } from "@/api/packages/collections";

export const EstimatorOrganism = () => {
  const [gridData, setGridData] = useState<ListCollectionsData[] | null>(null);
  const gridRef = useRef<AgGridReact>(null);

  const handleGetCollections = () => {
    get_collections()
      .then((rep) => setGridData(rep.data as ListCollectionsData[]))
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    handleGetCollections();
  }, []);

  if (!gridData) {
    return;
  }

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <GridAtom>
          <TitleAtom type="h1">Orçamentador (Em construção)</TitleAtom>
        </GridAtom>
        <GridAtom>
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
                length={10}
                tableStyle="table"
                rowData={gridData}
                mainColDefs={colDefs()}
                onCellClicked={(e) => {
                  navigateTo("estimator/detail/" + e.data.collection_uuid);
                }}
                externalGridRef={gridRef}
                extraActionNode={<ExtraActionNode onCallBack={handleGetCollections} />}
              />
            }
          />
        </GridAtom>
      </GridAtom>
    </ContainerAtom>
  );
};

export default EstimatorOrganism;
