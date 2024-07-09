import { GridAtom, LabelAtom, SelectAtom } from "@/components/atoms";
import useSideFilterData from "../../hook/useSideFilterData";
import { AgGridReact } from "ag-grid-react";
import { useMemo } from "react";
import { parseDateToUx } from "@/components/atoms/inputDate/hook/parseDateToUx";
import { GetBookingsData } from "@/api/packages/bookings/type";

export const FilterByDate = ({
  setGridData,
  mainGridData,
  gridRef,
}: {
  setGridData: React.Dispatch<React.SetStateAction<GetBookingsData[]>>;
  gridRef: React.RefObject<AgGridReact<any>>;
  mainGridData: GetBookingsData[];
}) => {
  const { onFilterBySelect } = useSideFilterData(
    setGridData,
    gridRef,
    mainGridData
  );

  const dateOptions = useMemo(() => {
    return mainGridData.map((item) => ({
      option: parseDateToUx(item.booking),
      value: item.booking,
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
