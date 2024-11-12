import { DayValue } from "../type";

export const parseDateToDayValue = (dateString: string): DayValue => {
  if (dateString.length === 0)
    return {
      year: 0,
      month: 0,
      day: 0,
    };

  const parts = dateString.split("T")[0].split("-");

  const [year, month, day] = parts.map(Number);
  return {
    year,
    month,
    day,
  };
};
