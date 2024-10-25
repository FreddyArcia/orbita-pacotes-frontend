import { DayValue } from "../type";

export const formatDateToUx = (date: DayValue): string => {
  if (!date) return "DD/MM/AA";
  const day = String(date.day).padStart(2, "0");
  const month = String(date.month).padStart(2, "0");
  const year = date.year;
  return `${day}/${month}/${year}`;
};
