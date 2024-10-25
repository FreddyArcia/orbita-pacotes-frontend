import { CustomDayClassNameItem } from "@/components/molecules";


export type DayValue = {
  day: number;
  month: number;
  year: number;
};
export type DayRange = { from: DayValue | null; to: DayValue | null };

export interface CalendarPorpType {
  disabledDays?: DayValue[];
  id?: string;
  repeatValue?: boolean;
  defaultValue?: DayValue | null;
  cleanValue?: boolean;
  onChangeCallback: (e: any) => any;
  minimumDate?: DayValue | "today";
  maximumDate?: DayValue | "today";
  customDaysClassName?: CustomDayClassNameItem[];
  disabled?: boolean;
}
export interface RangeCalendarPorpType {
  repeatValue: boolean;
  defaultValue: DayRange;
  cleanValue?: boolean;
  onChangeCallback: (e: any) => any;
  minimumDate?: DayValue | "today";
  maximumDate?: DayValue | "today";
  disabled?: boolean;
}
