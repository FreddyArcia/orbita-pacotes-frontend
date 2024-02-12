type DayValue = {
  day: number;
  month: number;
  year: number;
};
type DayRange = { from: DayValue | null; to: DayValue | null };
interface RangeCalendarPorpType {
  repeatValue: boolean;
  defaultValue: DayRange;
  cleanValue?: boolean;
  onChangeCallback: (e: any) => any;
  minimumDate?: DayValue | "today";
  maximumDate?: DayValue | "today";
}
