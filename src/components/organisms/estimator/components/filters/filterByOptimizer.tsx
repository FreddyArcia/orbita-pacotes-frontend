import { GridAtom, InputCheckBoxAtom, LabelAtom } from "@/components/atoms";
import useSideFilterData from "../../hook/useSideFilterData";
import { AgGridReact } from "ag-grid-react";
import { optimizerOptions } from "../../lib";
import { DataGrid } from "@/components/organisms";

export const FilterByOptimizer = ({
  setGridData,
  mainGridData,
  gridRef,
}: {
  setGridData: React.Dispatch<React.SetStateAction<DataGrid[]>>;
  gridRef: React.RefObject<AgGridReact<any>>;
  mainGridData: DataGrid[];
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
