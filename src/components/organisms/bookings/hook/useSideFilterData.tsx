import { useState, useEffect, useCallback } from "react";

import { AgGridReact } from "ag-grid-react";
import { DataGrid } from "@/components/organisms";

const useSideFilterData = (
  setGridData: React.Dispatch<React.SetStateAction<DataGrid[]>>,
  gridRef: React.RefObject<AgGridReact<any>>,
  mainGridData: DataGrid[]
) => {
  const [windowSize, setWindowSize] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getSelectedCheckbox = (data: { [key: string]: boolean }) => {
    return Object.keys(data).filter((key) => data[key]);
  };

  const onFilterByTextBox = useCallback(
    (e: any) => {
      if (e && gridRef.current) {
        gridRef.current.api.setQuickFilter(e);
      }
    },
    [gridRef]
  );

  const onFilterByCheckBox = (
    data: { [key: string]: boolean },
    name: string
  ) => {
    setGridData(() => {
      return mainGridData.filter((obj: any) =>
        getSelectedCheckbox(data).length > 0
          ? getSelectedCheckbox(data).includes(obj[name])
          : obj
      );
    });
  };
  const onFilterBySelect = (data: string, name: string) => {
    setGridData(() => {
      return mainGridData.filter((obj: any) => obj[name] === data);
    });
  };

  const clearFilters = () => {
    if (gridRef.current && gridRef.current.api) {
      gridRef.current.api.setQuickFilter("");
    }
  };

  return {
    windowSize,
    onFilterByTextBox,
    onFilterByCheckBox,
    onFilterBySelect,
    clearFilters,
  };
};

export default useSideFilterData;
