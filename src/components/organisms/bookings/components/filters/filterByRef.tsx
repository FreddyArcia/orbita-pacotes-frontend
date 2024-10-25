import { GridAtom, InputTextAtom, LabelAtom } from "@/components/atoms";
import useSideFilterData from "../../hook/useSideFilterData";
import { AgGridReact } from "ag-grid-react";
import { GetBookingsData } from "@/api/packages/bookings/type";

export const FilterByReference = ({
  setGridData,
  mainGridData,
  gridRef,
}: {
  setGridData: React.Dispatch<React.SetStateAction<GetBookingsData[]>>;
  gridRef: React.RefObject<AgGridReact<any>>;
  mainGridData: GetBookingsData[];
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
        field={{
          placeholder: "e.g. 2909924"
        }}
      />
    </GridAtom>
  );
};
