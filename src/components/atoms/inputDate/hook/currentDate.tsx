import { useEffect, useState } from "react";
import { DayValue } from "../type";

export const useCurrentDate = () => {
    const [date, setDate] = useState<DayValue>({day: 0 , month: 0, year: 0});
  
    useEffect(() => {
      const today = new Date();
      setDate({
        day: today.getDate(),
        month: today.getMonth() + 1,
        year: today.getFullYear(),
      });
    }, []);
  
    return date;
  };