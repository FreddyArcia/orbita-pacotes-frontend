import { CardAtom, GridAtom, TitleAndActionBtnAtom } from "@/components/atoms";
import { AgGridReact } from "ag-grid-react";
import useSideFilterData from "../hook/useSideFilterData";
import { DataGrid } from "..";
import {
  FilterByCheckInCheckOut,
  FilterByDate,
  FilterByReference,
  FilterByState,
} from "./filters";

export const SideFilterData = ({
  setGridData,
  mainGridData,
  gridRef,
}: {
  setGridData: React.Dispatch<React.SetStateAction<DataGrid[]>>;
  gridRef: React.RefObject<AgGridReact<any>>;
  mainGridData: DataGrid[];
}) => {
  const { windowSize, clearFilters } = useSideFilterData(
    setGridData,
    gridRef,
    mainGridData
  );

  if (windowSize <= 768) {
    return null;
  }

  return (
    <CardAtom style={{ position: "sticky", top: 20 }}>
      <GridAtom p={3} gap={4}>
        <GridAtom>
          <TitleAndActionBtnAtom
            title="Filtrar Resultados"
            labelBtn="Limpar"
            clickCallBack={clearFilters}
          />
        </GridAtom>

        <FilterByReference
          setGridData={setGridData}
          mainGridData={mainGridData}
          gridRef={gridRef}
        />

        <FilterByState
          setGridData={setGridData}
          mainGridData={mainGridData}
          gridRef={gridRef}
        />

        <GridAtom gap={1}>
          <FilterByDate
            setGridData={setGridData}
            mainGridData={mainGridData}
            gridRef={gridRef}
          />

          <FilterByCheckInCheckOut
            setGridData={setGridData}
            mainGridData={mainGridData}
            gridRef={gridRef}
          />
        </GridAtom>
      </GridAtom>
    </CardAtom>
  );
};
