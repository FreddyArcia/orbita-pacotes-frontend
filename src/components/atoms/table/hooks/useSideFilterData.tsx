import { useCallback, useEffect, useState } from "react";

import { AgGridReact } from "ag-grid-react";
import useWindowSize from "@/hooks/useWindowSize";

const useSideFilterData = <T extends { state?: string; booking?: string }>(
  setGridData: React.Dispatch<React.SetStateAction<T[] | null>>,
  gridRef: React.RefObject<AgGridReact<any>>,
  mainGridData: T[]
) => {
  const [originalData, setOriginalData] = useState<T[]>([]);

  useEffect(() => {
    if (originalData.length === 0 && mainGridData?.length! > 0) {
      setOriginalData(mainGridData);
      setGridData(mainGridData);
    }
  }, [mainGridData, originalData.length, setGridData]);

  const getSelectedCheckbox = (data: { [key: string]: boolean }) => {
    return Object.keys(data).filter((key) => data[key]);
  };

  const onFilterByTextBox = useCallback(
    (e: any) => {
      gridRef.current?.api.setQuickFilter(e ?? null);
    },
    [gridRef]
  );

  const onFilterByCheckBox = useCallback(
    (checkboxValues: { [key: string]: boolean }, columnName: keyof T) => {
      const activeKeys = getSelectedCheckbox(checkboxValues);

      if (activeKeys.length === 0) {
        setGridData([]);
      } else if (activeKeys.length === Object.keys(checkboxValues).length) {
        setGridData(originalData);
      } else {
        setGridData(
          originalData.filter((item) =>
            activeKeys.includes(item[columnName] as string)
          )
        );
      }
    },
    [originalData, setGridData]
  );

  const onFilterBySelect = useCallback(
    (data: string, columnName: keyof T) => {
      if (data === "") {
        setGridData(originalData);
      } else {
        setGridData(originalData.filter((item) => item[columnName] === data));
      }
    },
    [originalData, setGridData]
  );

  const clearFilters = () => {
    if (gridRef.current && gridRef.current.api) {
      gridRef.current.api.setQuickFilter("");
      setGridData(originalData);
    }
  };

  return {
    width: useWindowSize().width,
    onFilterByTextBox,
    onFilterByCheckBox,
    onFilterBySelect,
    clearFilters,
    originalData, // Devuelve `originalData` para su uso en dateOptions
  };
};

export default useSideFilterData;
