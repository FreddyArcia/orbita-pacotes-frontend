import { useCallback, useEffect, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import useWindowSize from "@/hooks/useWindowSize";

const useSideFilterData = <T extends { state?: string; booking?: string }>(
  setGridData: React.Dispatch<React.SetStateAction<T[] | null>>,
  gridRef: React.RefObject<AgGridReact<any>>,
  mainGridData: T[]
) => {
  const [originalData, setOriginalData] = useState<T[]>([]);
  const [activeFilters, setActiveFilters] = useState<{
    [key: string]: any;
  }>({});

  useEffect(() => {
    if (originalData.length === 0 && mainGridData?.length! > 0) {
      setOriginalData(mainGridData);
      setGridData(mainGridData);
    }
  }, [mainGridData, originalData.length, setGridData]);

  const getSelectedCheckbox = (data: { [key: string]: boolean }) => {
    return Object.keys(data).filter((key) => data[key]);
  };

  const applyFilters = useCallback(() => {
    let filteredData = originalData;

    Object.keys(activeFilters).forEach((key) => {
      const filterValue = activeFilters[key];

      if (Array.isArray(filterValue)) {
        filteredData = filteredData.filter((item: any) =>
          filterValue.some((value) =>
            (item[key] || "")
              .toString()
              .toLowerCase()
              .includes(value.toLowerCase())
          )
        );
      } else if (filterValue?.date_from || filterValue?.date_to) {
        const { date_from, date_to } = filterValue;
        filteredData = filteredData.filter((item: any) => {
          const itemDate = new Date(item[key] || "").getTime();
          const fromDate = date_from
            ? new Date(date_from).getTime()
            : -Infinity;
          const toDate = date_to ? new Date(date_to).getTime() : Infinity;
          return itemDate >= fromDate && itemDate <= toDate;
        });
      } else if (filterValue) {
        filteredData = filteredData.filter((item: any) =>
          (item[key] || "")
            .toString()
            .toLowerCase()
            .includes(filterValue.toLowerCase())
        );
      }
    });

    setGridData(filteredData);
  }, [activeFilters, originalData, setGridData]);

  const onFilterByTextBox = useCallback(
    (e: any) => {
      gridRef.current?.api.setQuickFilter(e ?? null);
    },
    [gridRef]
  );

  const onFilterByCheckBox = useCallback(
    (checkboxValues: { [key: string]: boolean }, columnName: keyof T) => {
      const activeKeys = getSelectedCheckbox(checkboxValues);
      setActiveFilters((prev) => ({
        ...prev,
        [columnName]: activeKeys.length === 0 ? null : activeKeys,
      }));
    },
    []
  );

  const onFilterBySelect = useCallback((data: string, columnName: keyof T) => {
    setActiveFilters((prev) => ({
      ...prev,
      [columnName]: data === "" ? null : data,
    }));
  }, []);

  const onFilterByDateRange = useCallback(
    (type: "date_from" | "date_to", value: string, columnName: keyof T) => {
      setActiveFilters((prev: any) => {
        const currentRange = prev[columnName] || {
          date_from: null,
          date_to: null,
        };

        return {
          ...prev,
          [columnName]: {
            ...currentRange,
            [type]: value, // Actualiza solo la propiedad modificada (date_from o date_to)
          },
        };
      });
    },
    []
  );

  const clearFilters = useCallback(() => {
    setActiveFilters({});
    setGridData(originalData);
    if (gridRef.current && gridRef.current.api) {
      gridRef.current.api.setQuickFilter("");
    }
  }, [originalData, setGridData, gridRef]);

  // Init
  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  return {
    width: useWindowSize().width,
    onFilterByTextBox,
    onFilterByCheckBox,
    onFilterBySelect,
    onFilterByDateRange,
    clearFilters,
    originalData,
  };
};

export default useSideFilterData;
