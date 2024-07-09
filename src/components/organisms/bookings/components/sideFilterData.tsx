import { CardAtom, GridAtom, TitleAndActionBtnAtom } from "@/components/atoms";
import { AgGridReact } from "ag-grid-react";
import useSideFilterData from "../hook/useSideFilterData";
import {
  FilterByCheckInCheckOut,
  FilterByDate,
  FilterByReference,
  FilterByState,
} from "./filters";
import { GetBookingsData } from "@/api/packages/bookings/type";

export const SideFilterData = ({
  setGridData,
  mainGridData,
  gridRef,
}: {
  setGridData: React.Dispatch<React.SetStateAction<GetBookingsData[]>>;
  gridRef: React.RefObject<AgGridReact<any>>;
  mainGridData: GetBookingsData[];
}) => {
  const { width, clearFilters } = useSideFilterData(
    setGridData,
    gridRef,
    mainGridData
  );

  if (width <= 768) {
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
