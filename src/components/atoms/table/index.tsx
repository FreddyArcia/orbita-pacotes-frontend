import { AgGridReact } from "ag-grid-react";
import { GridAtom } from "..";
import { useEffect, useMemo, useRef, useState } from "react";
import "./style.css";
import { ColDefsType, TableAtomProps } from "./type";
import { TopActions } from "./components/topActions";

export const TableAtom = ({
  mainColDefs,
  rowData,
  onCellClicked,
  tableStyle,
  filter,
  length,
  onlyOne,
  clearRowsSelected,
  defaultSelectedRowId,
  defaultSelectedRowIds,
}: TableAtomProps) => {
  const gridRef = useRef<AgGridReact>(null);
  const [colDefs, setColDefs] = useState<ColDefsType[]>(mainColDefs);
  const [isGridReady, setIsGridReady] = useState<boolean>(false);

  const isOnlyOne = useMemo(() => onlyOne, [onlyOne]);

  const containerStyle = useMemo(
    () => ({
      width: "100%",
      height: tableStyle === "table" ? "410px" : 48 + 60 * length + "px",
    }),
    [length]
  );
  const rowStyle = {
    width: "100%",
  };

  useEffect(() => {
    if (clearRowsSelected) {
      gridRef?.current?.api?.deselectAll();
    }
  }, [clearRowsSelected]);

  useEffect(() => {
    gridRef.current?.api?.forEachNode((node: any) => {
      if (
        node.data.id === defaultSelectedRowId ||
        defaultSelectedRowIds?.includes(node.data.id)
      ) {
        node.setSelected(true);
      }
    });
  }, [rowData, isGridReady, defaultSelectedRowId, defaultSelectedRowIds]);

  const handlePagination = () => {
    if (tableStyle === "table") {
      return rowData.length > 5;
    }
    return false;
  };

  const onGridReady = () => setTimeout(() => setIsGridReady(true), 500);

  return (
    <GridAtom gap={3} nameClass="TableAtom">
      {filter && (
        <TopActions
          gridRef={gridRef}
          mainColDefs={mainColDefs}
          setColDefs={setColDefs}
        />
      )}
      <AgGridReact
        ref={gridRef}
        rowHeight={60}
        headerHeight={44}
        rowStyle={rowStyle}
        columnDefs={colDefs}
        rowData={rowData ?? []}
        onGridReady={onGridReady}
        paginationAutoPageSize={true}
        onCellClicked={onCellClicked}
        pagination={handlePagination()}
        containerStyle={containerStyle}
        rowMultiSelectWithClick={!isOnlyOne}
        rowSelection={isOnlyOne ? "single" : "multiple"}
        className={"ag-theme-alpine customGridStyles " + tableStyle}
      />
    </GridAtom>
  );
};
