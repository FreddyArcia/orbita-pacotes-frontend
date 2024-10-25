import { GridAtom, InputTextAtom, LabelAtom } from "@/components/atoms";
import useSideFilterData from "../../hook/useSideFilterData";
import { FilterType } from "./type";

export const FilterByReference = ({
  setGridData,
  mainGridData,
  gridRef,
}: FilterType) => {
  const { onFilterByTextBox } = useSideFilterData(
    setGridData,
    gridRef,
    mainGridData
  );
  return (
    <GridAtom>
      <LabelAtom htmlFor="">
        <strong>Pesquisar termo</strong>
      </LabelAtom>
      <InputTextAtom
        onChangeCallback={(value) => onFilterByTextBox(value)}
        field={{
          placeholder: "e.g. 2909924"
        }}
      />
    </GridAtom>
  );
};
