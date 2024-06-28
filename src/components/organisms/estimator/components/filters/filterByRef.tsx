import { GridAtom, InputTextAtom, LabelAtom } from "@/components/atoms";
import useSideFilterData from "../../hook/useSideFilterData";
import { AgGridReact } from "ag-grid-react";
import { DataGrid } from "@/components/organisms";

export const FilterByReference = ({
  setGridData,
  mainGridData,
  gridRef,
}: {
  setGridData: React.Dispatch<React.SetStateAction<DataGrid[]>>;
  gridRef: React.RefObject<AgGridReact<any>>;
  mainGridData: DataGrid[];
}) => {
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
        placeholder="e.g. 2909924"
      />
    </GridAtom>
  );
};
