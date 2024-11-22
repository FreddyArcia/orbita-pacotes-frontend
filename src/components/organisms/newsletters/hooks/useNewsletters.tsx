import { useMemo } from "react";
import { testData } from "../libs/testData";

export const useNewsletters = () => {
  const data = useMemo(
    () => testData, // TODO: Refactoring this data to Api Request
    [testData]
  );
  const handleActions = () => {
    console.log("Hola");
  };
  return { handleActions, data };
};
