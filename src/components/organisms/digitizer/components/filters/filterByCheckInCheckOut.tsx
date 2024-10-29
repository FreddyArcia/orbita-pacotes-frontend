import { DateInputsAtom, GridAtom, LabelAtom } from "@/components/atoms";
import useSideFilterData from "../../hook/useSideFilterData";
import { FilterType } from "./type";

export const FilterByCheckInCheckOut = ({
  setGridData,
  mainGridData,
  gridRef,
}: FilterType) => {
  const {} = useSideFilterData(setGridData, gridRef, mainGridData);

  return (
    <GridAtom direction="row" gap={2}>
      <GridAtom style={{ flex: 1 }}>
        <LabelAtom htmlFor=""><strong>Data de criação</strong></LabelAtom>
        <DateInputsAtom
          onChangeCallback={(value) => {
            console.log(value);
          }}
        />
      </GridAtom>
    </GridAtom>
  );
};
