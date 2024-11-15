import {
  ColumnAtom,
  DateInputsAtom,
  LabelAtom,
  RowAtom,
} from "@/components/atoms";
import { parseDayValueToApi } from "../../inputDate/hook";
import { DayValue } from "../../inputDate/type";

export const FilterByDateRange = <T,>({
  nameTo,
  nameFrom,
  columnName,
  onChangeCallback,
}: {
  nameTo: string;
  nameFrom: string;
  columnName: keyof T;
  onChangeCallback: (
    type: "date_to" | "date_from",
    value: string,
    columnName: keyof T
  ) => void;
}) => {
  return (
    <RowAtom gap={1}>
      <ColumnAtom>
        <LabelAtom htmlFor="">
          <strong>{nameFrom}</strong>
        </LabelAtom>
        <DateInputsAtom
          onChangeCallback={(value: DayValue) => {
            onChangeCallback("date_from", parseDayValueToApi(value)!, columnName);
          }}
        />
      </ColumnAtom>
      <ColumnAtom>
        <LabelAtom htmlFor="">
          <strong>{nameTo}</strong>
        </LabelAtom>
        <DateInputsAtom
          onChangeCallback={(value) => {
            onChangeCallback("date_to", parseDayValueToApi(value)!, columnName);
          }}
        />
      </ColumnAtom>
    </RowAtom>
  );
};
