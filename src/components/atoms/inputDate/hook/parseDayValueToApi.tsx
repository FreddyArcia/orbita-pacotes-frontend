import { DayValue } from "../type";

export const parseDayValueToApi = (value: DayValue) => {
    if(!value) {
        return null
    }

  const parseDayValueToApi = `${value.year}-${String(value.month).padStart(
    2,
    "0"
  )}-${String(value.day).padStart(2, "0")}`;

  return parseDayValueToApi;
};
