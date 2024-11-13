import {
  CardAtom,
  DateInputsAtom,
  GridAtom,
  LabelAtom,
  TitleAndActionBtnAtom,
} from "@/components/atoms";
import useSideFilterData from "@/components/atoms/table/hooks/useSideFilterData";
import { FilterType } from "@/components/atoms/table/type";
import { stateOptions } from "../lib";
import { uxDateFormat } from "@/utils";
import { useMemo } from "react";
import {
  FilterByCheckBoxs,
  FilterBySelect,
  FilterByReference,
} from "@/components/atoms/table/filters";

export const SideFilterData = <T extends { state?: string; booking?: string }>({
  setGridData,
  mainGridData,
  gridRef,
}: FilterType<T>) => {
  const {
    width,
    originalData,
    clearFilters,
    onFilterBySelect,
    onFilterByTextBox,
    onFilterByCheckBox,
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

        <GridAtom gap={1}>
          <FilterBySelect
            onChangeCallback={onFilterBySelect}
            name="Data de"
            options={dateOptions}
            columnName={"booking"}
          />

          <GridAtom direction="row" gap={2}>
            <GridAtom style={{ flex: 1 }}>
              <LabelAtom htmlFor="">Desde</LabelAtom>
              <DateInputsAtom
                onChangeCallback={(value) => {
                  console.info(value);
                }}
              />
            </GridAtom>
            <GridAtom style={{ flex: 1 }}>
              <LabelAtom htmlFor="">Até</LabelAtom>
              <DateInputsAtom
                onChangeCallback={(value) => {
                  console.info(value);
                }}
              />
            </GridAtom>
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </CardAtom>
  );
};
