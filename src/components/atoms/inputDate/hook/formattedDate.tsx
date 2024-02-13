import { DayValue } from "../type";

export const formattedDate = (value: DayValue) => {
    if(!value) {
        return null
    }

  const formattedDate = `${value.year}-${String(value.month).padStart(
    2,
    "0"
  )}-${String(value.day).padStart(2, "0")}`;

  return formattedDate;
};
