import { GridAtom, InputCheckBoxAtom, LabelAtom } from "@/components/atoms";
import useSideFilterData from "../../hook/useSideFilterData";
import { stateOptions } from "../../lib";
import { FilterType } from "./type";

export const FilterByState = ({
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
        <strong>Estado</strong>
      </LabelAtom>
      <InputCheckBoxAtom
        name="state"
        options={stateOptions}
        onChangeCallback={(value)=>{onFilterByCheckBox(value, "state")}}
      />
    </GridAtom>
  );
};
