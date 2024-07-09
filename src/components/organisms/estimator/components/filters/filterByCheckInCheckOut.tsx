import {
  DateInputsAtom,
  GridAtom,
  LabelAtom,
} from "@/components/atoms";
import useSideFilterData from "../../hook/useSideFilterData";

import { AgGridReact } from "ag-grid-react";
import { GetBookingsData } from "@/api/packages/bookings/type";

export const FilterByCheckInCheckOut = ({
  setGridData,
  mainGridData,
  gridRef,
}: {
  setGridData: React.Dispatch<React.SetStateAction<GetBookingsData[]>>;
  gridRef: React.RefObject<AgGridReact<any>>;
  mainGridData: GetBookingsData[];
}) => {
  const {} = useSideFilterData(setGridData, gridRef, mainGridData);

  return (
    <GridAtom direction="row" gap={2}>
      <GridAtom style={{ flex: 1 }}>
        <LabelAtom htmlFor="">Desde</LabelAtom>
        <DateInputsAtom
          onChangeCallback={(value) => {
            console.log(value);
          }}
        />
      </GridAtom>
      <GridAtom style={{ flex: 1 }}>
        <LabelAtom htmlFor="">Até</LabelAtom>
        <DateInputsAtom
          onChangeCallback={(value) => {
            console.log(value);
          }}
        />
      </GridAtom>
    </GridAtom>
  );
};
