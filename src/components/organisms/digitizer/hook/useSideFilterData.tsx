import { useCallback } from "react";

import { AgGridReact } from "ag-grid-react";
import useWindowSize from "@/hooks/useWindowSize";
import { ListCollectionsData } from "@/api/packages/collections/type";

const useSideFilterData = (
  setGridData: React.Dispatch<React.SetStateAction<ListCollectionsData[] | null>>,
  gridRef: React.RefObject<AgGridReact<any>>,
  mainGridData: ListCollectionsData[]
) => {
  const { width } = useWindowSize();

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
    width,
    onFilterByTextBox,
    onFilterByCheckBox,
    onFilterBySelect,
    clearFilters,
  };
};

export default useSideFilterData;
