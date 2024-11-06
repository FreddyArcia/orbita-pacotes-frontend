import { CardAtom, GridAtom, TitleAndActionBtnAtom } from "@/components/atoms";
import { AgGridReact } from "ag-grid-react";

import { ListCollectionsData } from "@/api/packages/collections/type";
import {
  FilterByCheckBoxs,
  FilterByReference,
} from "@/components/atoms/table/filters";
import { stateOptions } from "../lib";
import useSideFilterData from "@/components/atoms/table/hooks/useSideFilterData";

export const SideFilterData = ({
  setGridData,
  mainGridData,
  gridRef,
}: {
  setGridData: React.Dispatch<
    React.SetStateAction<ListCollectionsData[] | null>
  >;
  gridRef: React.RefObject<AgGridReact<any>>;
  mainGridData: ListCollectionsData[];
}) => {
  const { width, clearFilters, onFilterByTextBox, onFilterByCheckBox } =
    useSideFilterData(setGridData, gridRef, mainGridData);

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
        <FilterByReference onFilterByTextBox={onFilterByTextBox} />

        <FilterByCheckBoxs
          onChangeCallback={onFilterByCheckBox}
          name="Estado"
          options={stateOptions}
          columnName={"state"}
        />
      </GridAtom>
    </CardAtom>
  );
};
