import { DayValue } from "../type";

export const parseDateString = (dateString: string): DayValue => {
    // console.log(dateString)
  const parts = dateString.split("-");

  const [year, month, day] = parts.map(Number);

  return {
    year,
    month,
    day,
  };
};
