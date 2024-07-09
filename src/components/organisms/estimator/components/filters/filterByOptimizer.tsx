import { GridAtom, InputCheckBoxAtom, LabelAtom } from "@/components/atoms";
import useSideFilterData from "../../hook/useSideFilterData";
import { AgGridReact } from "ag-grid-react";
import { optimizerOptions } from "../../lib";
import { GetBookingsData } from "@/api/packages/bookings/type";

export const FilterByOptimizer = ({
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
