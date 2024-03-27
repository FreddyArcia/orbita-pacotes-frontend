export const parseDateToUx = (dateString: string): string => {
  const parts = dateString.split("-");

  const [year, month, day] = parts.map(Number);

  return `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}/${year}`;
};
