import { useEffect, useState } from "react";
import DatePicker, {
  DayValue,
} from "../../molecules/modern-calendar-datepicker";
import { CalendarPorpType } from "./type";
import { formatDateToUx } from "./hook/formatDateToUx";
import { useCurrentDate } from "./hook";

const DateInputsAtom = ({
  defaultValue,
  cleanValue,
  onChangeCallback,
  minimumDate,
  maximumDate,
  disabled,
}: CalendarPorpType) => {
  const toDay = useCurrentDate();

  const [selectedDay, setSelectedDay] = useState<DayValue>(null);
  const formatInputValue = () => {
    if (!selectedDay) {
      return "DD/MM/AA";
    }
    const selected = formatDateToUx(selectedDay);

    return `${selected}`;
  };
  useEffect(() => {
    if (cleanValue) {
      setSelectedDay(null);
    }
  }, [cleanValue]);
  useEffect(() => {
    if (defaultValue) {
      setSelectedDay(defaultValue);
    }
  }, [defaultValue]);
  return (
    <DatePicker
      disabled={disabled!}
      value={selectedDay}
      onChange={(e: DayValue) => {
        onChangeCallback(e);
        setSelectedDay(e);
      }}
      inputPlaceholder="DD/MM/AA"
      formatInputText={formatInputValue}
      minimumDate={minimumDate === "today" ? toDay : minimumDate}
      maximumDate={maximumDate === "today" ? toDay : maximumDate}
      shouldHighlightWeekends
    />
  );
};

export default DateInputsAtom;
