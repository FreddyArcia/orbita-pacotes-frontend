import { CardAtom, GridAtom, TitleAndActionBtnAtom } from "@/components/atoms";
import { AgGridReact } from "ag-grid-react";
import { GetDigitizersData } from "@/api/packages/digitizers/type";
import { FilterByReference } from "@/components/atoms/table/filters/filterByRef";
import { FilterByCheckBoxs } from "@/components/atoms/table/filters";
import useSideFilterData from "@/components/atoms/table/hooks/useSideFilterData";
import { formatOptions, stateOptions } from "../lib";
import { FilterByDateRange } from "@/components/atoms/table/filters/filterByDateRange";

export const SideFilterData = ({
  setGridData,
  mainGridData,
  gridRef,
}: {
  setGridData: React.Dispatch<React.SetStateAction<GetDigitizersData[] | null>>;
  gridRef: React.RefObject<AgGridReact<any>>;
  mainGridData: GetDigitizersData[];
}) => {
  const {
    width,
    clearFilters,
    onFilterByTextBox,
    onFilterByCheckBox,
    onFilterByDateRange,
  } = useSideFilterData(setGridData, gridRef, mainGridData);

  if (width <= 768) {
    return null;
  }

  return (
    <CardAtom
      style={{ position: "sticky", top: 20, overflow: "initial", zIndex: 9 }}
    >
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

        <FilterByCheckBoxs
          onChangeCallback={onFilterByCheckBox}
          name="Tipo de ficheiro"
          options={formatOptions}
          columnName={"file_type"}
        />
        <FilterByDateRange
          onChangeCallback={onFilterByDateRange}
          nameFrom="Desde"
          nameTo="Até"
          columnName={"created_at"}
        />
      </GridAtom>
    </CardAtom>
  );
};
