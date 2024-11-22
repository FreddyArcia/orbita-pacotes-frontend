import { AgGridReact } from "ag-grid-react";
import { GridAtom } from "..";
import { useEffect, useMemo, useRef, useState } from "react";
import "./style.css";
import { ColDefsType, TableAtomProps } from "./type";
import { TopActions } from "./components/topActions";

export const TableAtom = ({
  filter,
  length,
  rowData,
  onlyOne,
  tableStyle,
  mainColDefs,
  onCellClicked,
  externalGridRef,
  extraActionNode,
  suppressSelection,
  clearRowsSelected = false,
  defaultSelected,
}: TableAtomProps) => {
  const gridRef = externalGridRef ?? useRef<AgGridReact>(null);
  const [colDefs, setColDefs] = useState<ColDefsType[]>(mainColDefs);
  const [isGridReady, setIsGridReady] = useState<boolean>(false);
  const [intDefaultSelected, setIntDefaultSelected] = useState<number[] | null>(
    defaultSelected ?? null
  );

  const isOnlyOne = useMemo(() => onlyOne, [onlyOne]);

  const containerStyle = useMemo(
    () => ({
      width: "100%",
      height: 48 + 60 * length + "px",
    }),
    [length]
  );
  const rowStyle = {
    width: "100%",
  };

  useEffect(() => {
    setIntDefaultSelected(defaultSelected ?? null);
  }, [defaultSelected]);

  useEffect(() => {
    if (clearRowsSelected) {
      if (gridRef.current && isGridReady) {
        if (defaultSelected) {
          setIntDefaultSelected(null);
          gridRef.current.api.forEachNode((node) => node.setSelected(false));
        } else {
          gridRef.current.api.deselectAll();
        }
      }
    }
  }, [clearRowsSelected, defaultSelected, isGridReady, gridRef.current]);

  useEffect(() => {
    // Asegúrate de sincronizar los nodos seleccionados cuando isGridReady y defaultSelected cambien
    if (gridRef.current && isGridReady && intDefaultSelected) {
      gridRef.current.api.forEachNode((node) => {
        if (intDefaultSelected.includes(node.data.id)) {
          node.setSelected(true);
        } else {
          node.setSelected(false);
        }
      });
    }
  }, [intDefaultSelected, isGridReady]);

  const handlePagination = () => {
    if (tableStyle === "table") {
      return rowData?.length! > length;
    }
    return false;
  };

  const onGridReady = () => {
    setIsGridReady(true);
    // Aplica selección inicial si los datos están listos
    if (intDefaultSelected && gridRef.current) {
      gridRef.current.api.forEachNode((node) => {
        if (intDefaultSelected.includes(node.data.id)) node.setSelected(true);
      });
    }
  };

  const defaultColDef = useMemo(() => {
    return {
      editable: false,
      filter: false,
      sortable: true,
      cellClass: "customCell",
      flex: 1,
      minWidth: 100,
    };
  }, []);

  return (
    <GridAtom gap={3} className="TableAtom">
      {filter && (
        <TopActions
          gridRef={gridRef}
          setColDefs={setColDefs}
          mainColDefs={mainColDefs}
          extraNode={extraActionNode}
        />
      )}
      <AgGridReact
        ref={gridRef}
        rowHeight={60}
        headerHeight={44}
        rowStyle={rowStyle}
        columnDefs={colDefs}
        defaultColDef={defaultColDef}
        rowData={rowData ?? []}
        onGridReady={onGridReady}
        paginationAutoPageSize={true}
        onCellClicked={onCellClicked}
        pagination={handlePagination()}
        containerStyle={containerStyle}
        rowMultiSelectWithClick={!isOnlyOne}
        rowSelection={
          !suppressSelection ? (isOnlyOne ? "single" : "multiple") : undefined
        }
        suppressRowClickSelection={suppressSelection}
        className={"ag-theme-alpine customGridStyles " + tableStyle}
      />
    </GridAtom>
  );
};
