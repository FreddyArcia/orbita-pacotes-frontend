import { GridAtom, LabelAtom, SelectAtom } from "@/components/atoms";
import useSideFilterData from "../../hook/useSideFilterData";
import { useMemo } from "react";
import { parseDateToUx } from "@/components/atoms/inputDate/hook/parseDateToUx";
import { FilterType } from "./type";

export const FilterByDate = ({
  setGridData,
  mainGridData,
  gridRef,
}: FilterType) => {
  const { onFilterBySelect } = useSideFilterData(
    setGridData,
    gridRef,
    mainGridData
  );

  const dateOptions = useMemo(() => {
    return mainGridData.map((item) => ({
      option: parseDateToUx(item.created_at),
      value: item.created_at,
    }));
  }, []);

  return (
    <GridAtom>
      <LabelAtom htmlFor="">
        <strong>Data de</strong>
      </LabelAtom>
      <SelectAtom
        name="booking"
        options={dateOptions}
        placeholder="Selecionar"
        onChangeCallback={(value) => {
          onFilterBySelect(value as string, "booking");
        }}
      />
    </GridAtom>
  );
};
