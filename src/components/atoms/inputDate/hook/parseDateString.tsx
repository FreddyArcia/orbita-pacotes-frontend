import { DayValue } from "../type";

export const parseDateString = (dateString: string): DayValue => {
  const parts = dateString.split("-");

  const [year, month, day] = parts.map(Number);

  return {
    year,
    month,
    day,
  };
};
