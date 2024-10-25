import { useEffect, useState } from "react";
import { useCurrentDate } from "../hook";
import DatePicker from "../../../molecules/modern-calendar-datepicker";
import { DayRange, RangeCalendarPorpType } from "../type";
import { formatDateToUx } from "../hook/formatDateToUx";

export const RangeCalendarAtom = ({
  defaultValue,
  cleanValue,
  onChangeCallback,
  minimumDate,
  maximumDate,
}: RangeCalendarPorpType) => {
  const toDay = useCurrentDate();

  const [selectedDayRange, setSelectedDayRange] = useState<DayRange>({
    from: null,
    to: null,
  });

  const formatInputValue = () => {
    if (!selectedDayRange.from || !selectedDayRange.to) {
      return "DD/MM/AA";
    }
    const formattedFrom = formatDateToUx(selectedDayRange.from);
    const formattedTo = formatDateToUx(selectedDayRange.to);

    return `${formattedFrom} até ${formattedTo}`;
  };

  useEffect(() => {
    if (cleanValue) {
      setSelectedDayRange({
        from: null,
        to: null,
      });
    }
  }, [cleanValue]);

  useEffect(() => {
    if (defaultValue.from && defaultValue.to) {
      setSelectedDayRange(defaultValue);
    }
  }, [defaultValue]);

  return (
    <DatePicker
      value={selectedDayRange}
      onChange={(e: DayRange) => {
        onChangeCallback(e);
        setSelectedDayRange({ from: e.from, to: e.to });
      }}
      inputPlaceholder="DD/MM/AA"
      shouldHighlightWeekends
      formatInputText={formatInputValue}
      minimumDate={minimumDate === "today" ? toDay : minimumDate}
      maximumDate={maximumDate === "today" ? toDay : maximumDate}
      colorPrimaryLight={"#67cdf93e"}
    />
  );
};

export default RangeCalendarAtom;
