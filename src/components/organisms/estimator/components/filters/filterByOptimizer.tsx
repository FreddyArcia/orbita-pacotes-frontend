import { GridAtom, InputCheckBoxAtom, LabelAtom } from "@/components/atoms";
import useSideFilterData from "../../hook/useSideFilterData";
import { optimizerOptions } from "../../lib";
import { FilterType } from "./type";

export const FilterByOptimizer = ({
  setGridData,
  mainGridData,
  gridRef,
}: FilterType) => {
  const { onFilterByCheckBox } = useSideFilterData(
    setGridData,
    gridRef,
    mainGridData
  );
  return (
    <GridAtom>
      <LabelAtom htmlFor="">
        <strong>Optimização de reserva</strong>
      </LabelAtom>
      <InputCheckBoxAtom
        name="optimizer"
        options={optimizerOptions}
        onChangeCallback={(value)=>{onFilterByCheckBox(value, "optimizer")}}
      />
    </GridAtom>
  );
};
