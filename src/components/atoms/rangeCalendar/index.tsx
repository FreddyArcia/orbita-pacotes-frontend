import { useEffect, useState } from "react";
import DatePicker, {
  DayRange,
} from "../../molecules/modern-calendar-datepicker";
import { useCurrentDate } from "../inputDate/hook/currentDate";
import "./style.css";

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

  const formatDate = (date: DayValue) => {
    if (!date) return "DD/MM/AA";
    const day = String(date.day).padStart(2, "0");
    const month = String(date.month).padStart(2, "0");
    const year = date.year;
    return `${day}/${month}/${year}`;
  };

  const formatInputValue = () => {
    if (!selectedDayRange.from || !selectedDayRange.to) {
      return "DD/MM/AA";
    }
    const formattedFrom = formatDate(selectedDayRange.from);
    const formattedTo = formatDate(selectedDayRange.to);

    return `${formattedFrom} até ${formattedTo}`;
  };

  useEffect(()=>{
    if(cleanValue) {
      setSelectedDayRange({
        from: null,
        to: null,
      })
    }
  }, [cleanValue])

  useEffect(()=> {
    if(defaultValue.from && defaultValue.to) {
      setSelectedDayRange(defaultValue)
    }
  }, [defaultValue])
  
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
