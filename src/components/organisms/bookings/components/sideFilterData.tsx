import { CardAtom, GridAtom, TitleAndActionBtnAtom } from "@/components/atoms";
import useSideFilterData from "@/components/atoms/table/hooks/useSideFilterData";
import { stateOptions } from "../lib";
import { uxDateFormat } from "@/utils";
import { useMemo } from "react";
import {
  FilterByCheckBoxs,
  FilterBySelect,
  FilterByReference,
} from "@/components/atoms/table/filters";
import { FilterByDateRange } from "@/components/atoms/table/filters/filterByDateRange";
import { GetBookingsData } from "@/api/packages/bookings/type";
import { AgGridReact } from "ag-grid-react";

export const SideFilterData = ({
  setGridData,
  mainGridData,
  gridRef,
}: {
  setGridData: React.Dispatch<React.SetStateAction<GetBookingsData[] | null>>;
  gridRef: React.RefObject<AgGridReact<any>>;
  mainGridData: GetBookingsData[];
}) => {
  const {
    width,
    originalData,
    clearFilters,
    onFilterBySelect,
    onFilterByTextBox,
    onFilterByCheckBox,
    onFilterByDateRange,
  } = useSideFilterData(setGridData, gridRef, mainGridData);

  if (width <= 768) {
    return null;
  }
  const dateOptions = useMemo(() => {
    return originalData.map((item) => ({
      option: uxDateFormat(String(item.booking)),
      value: String(item.booking),
    }));
  }, [originalData]);

  return (
    <CardAtom style={{ position: "sticky", top: 20, overflow: "initial", zIndex: 9 }}>
      <GridAtom p={3} gap={4}>
        <GridAtom>
          <TitleAndActionBtnAtom
            title="Filtrar Resultados"
            labelBtn="Limpar"
            clickCallBack={clearFilters}
          />
        </GridAtom>

        <FilterByReference onFilterByTextBox={onFilterByTextBox} />

        <FilterByCheckBoxs
          onChangeCallback={onFilterByCheckBox}
          name="Estado"
          options={stateOptions}
          columnName={"state"}
        />

        <GridAtom gap={1}>
          <FilterBySelect
            onChangeCallback={onFilterBySelect}
            name="Data de"
            options={dateOptions}
            columnName={"created_at"}
          />
        
          <FilterByDateRange
            onChangeCallback={onFilterByDateRange}
            nameFrom="Desde"
            nameTo="Até"
            columnName={"created_at"}
          />
        </GridAtom>
      </GridAtom>
    </CardAtom>
  );
};
