import { CustomDayClassNameItem } from "../..";

export const calculateMissingDays = (
  inputDays: CustomDayClassNameItem[],
  setMissingDays: React.Dispatch<React.SetStateAction<CustomDayClassNameItem[]>>
) => {
  if (!inputDays || inputDays.length === 0) return null;

  // Ordena por fecha
  const sortedDays = [...inputDays].sort(
    (a, b) =>
      new Date(a.year, a.month - 1, a.day).getTime() -
      new Date(b.year, b.month - 1, b.day).getTime()
  );
  const startDate = sortedDays[0];
  const endDate = sortedDays[sortedDays.length - 1];

  // Generar todas las fechas entre startDate y endDate
  let currentDate = new Date(
    startDate.year,
    startDate.month - 1,
    startDate.day
  );
  const lastDate = new Date(endDate.year, endDate.month - 1, endDate.day);
  const allDates: CustomDayClassNameItem[] = [];

  while (currentDate <= lastDate) {
    allDates.push({
      year: currentDate.getFullYear(),
      month: currentDate.getMonth() + 1,
      day: currentDate.getDate(),
      className: "MissingDay",
    });
    currentDate.setDate(currentDate.getDate() + 1);
  }

  // Filtrar fechas que ya están en inputDays
  const inputDatesSet = new Set(
    inputDays.map((d) => `${d.year}-${d.month}-${d.day}`)
  );
  const missingDates = allDates.filter(
    (d) => !inputDatesSet.has(`${d.year}-${d.month}-${d.day}`)
  );

  setMissingDays(missingDates);
};
