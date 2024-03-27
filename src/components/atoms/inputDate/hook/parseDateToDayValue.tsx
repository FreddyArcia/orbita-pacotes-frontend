import { DayValue } from "../type";

export const parseDateToDayValue = (dateString: string): DayValue => {
  const parts = dateString.split("-");

  const [year, month, day] = parts.map(Number);

  return {
    year,
    month,
    day,
  };
};
