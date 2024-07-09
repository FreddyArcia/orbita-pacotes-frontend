import { GridAtom, InputCheckBoxAtom, LabelAtom } from "@/components/atoms";
import useSideFilterData from "../../hook/useSideFilterData";
import { AgGridReact } from "ag-grid-react";
import { stateOptions } from "../../lib";
import { GetBookingsData } from "@/api/packages/bookings/type";

export const FilterByState = ({
  setGridData,
  mainGridData,
  gridRef,
}: {
  setGridData: React.Dispatch<React.SetStateAction<GetBookingsData[]>>;
  gridRef: React.RefObject<AgGridReact<any>>;
  mainGridData: GetBookingsData[];
}) => {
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
