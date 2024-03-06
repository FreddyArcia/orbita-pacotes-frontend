import { AgGridReact } from "ag-grid-react";
import {
  ButtonAtom,
  GridAtom,
  InputTextAtom,
  PopoverFiltersGrigAtom,
  SelectCheckmarksAtom,
} from "..";
import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SortDirection } from "ag-grid-community";
import "./style.css";

export interface ColDefsType {
  field: string;
  cellRenderer?: (e: any) => void;
  cellStyle?: (params: any) => {};
  maxWidth?: number;
  sort?: SortDirection;
  initialSort?: SortDirection;
  sortable: boolean;
  headerName: string;
  minWidth?: number;
  cellClass?: string;
  flex?: number;
}

type TableStyle = "table" | "list";

export interface TableAtomProps {
  mainColDefs: ColDefsType[];
  rowData: any;
  onCellClicked: (params: any) => void;
  tableStyle: TableStyle;
  length?: number;
  onlyOne?: boolean;
  clearRowsSelected?: boolean;
  defaultSelectedRowId?: number;
  defaultSelectedRowIds?: number[]
}

export const TableAtom = ({
  mainColDefs,
  rowData,
  onCellClicked,
  tableStyle,
  length,
  onlyOne,
  clearRowsSelected,
  defaultSelectedRowId,
  defaultSelectedRowIds,
}: TableAtomProps) => {
  const gridRef = useRef<AgGridReact>(null);

  const [isGridReady, setIsGridReady] = useState<boolean>(false);
  const onGridReady = () => {
    setTimeout(() => setIsGridReady(true), 500);
  };

  const [colDefs, setColDefs] = useState<ColDefsType[]>(mainColDefs);
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const isOnlyOne = useMemo(() => onlyOne, [onlyOne]);

  const containerStyle = useMemo(
    () => ({
      width: "100%",
      height: tableStyle === "table" ? "410px" : 48 + 60 * length! + "px",
    }),
    [length]
  );
  const rowStyle = {
    width: "100%",
  };

  const onFilterTextBoxChanged = useCallback((e: any) => {
    if (e) {
      gridRef.current?.api.setQuickFilter(e);
    }
  }, []);

  useEffect(() => {
    if (clearRowsSelected) {
      console.log("[clearRowsTable]");
      gridRef?.current?.api?.deselectAll();
    }
  }, [clearRowsSelected]);

  useEffect(() => {
    gridRef.current?.api?.forEachNode((node: any) => {
      if (node.data.id === defaultSelectedRowId) {
        node.setSelected(true);
      }
    });
  }, [rowData, isGridReady, defaultSelectedRowId]);

  useEffect(() => {
    gridRef.current?.api?.forEachNode((node: any) => {
      if (defaultSelectedRowIds?.includes(node.data.id)) {
        node.setSelected(true);
      }
    });
  }, [rowData, isGridReady, defaultSelectedRowIds]);
  

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleChangeColumns = (e: Array<any>) => {
    const newColDefs = mainColDefs.filter((item: any) =>
      e.includes(item.field)
    );
    setColDefs(newColDefs);
  };

  const handlePagination = () => {
    if (tableStyle === "table") {
      return rowData.length >= 5 && rowData.length > 5;
    }
  };

  return (
    <GridAtom gap={3} nameClass="TableAtom">
      {tableStyle === "table" && (
        <GridAtom direction="row" gap={2}>
          <GridAtom lg={2.6} md={3} sm={3}>
            <InputTextAtom
              id="filter-text-box"
              type="text"
              onChangeCallback={onFilterTextBoxChanged}
              placeholder="Pesquisar nos resultados"
            />
          </GridAtom>
          <GridAtom lg={1.2} md={2} sm={2}>
            <ButtonAtom
              className="customBtnStyles"
              startIcon={<FilterAltIcon />}
              endIcon={<KeyboardArrowDownIcon />}
              onClick={handleClick}
              aria-describedby={"simple-popover"}
              variant="outlined"
            >
              Filtros
            </ButtonAtom>
            <PopoverFiltersGrigAtom
              anchorEl={anchorEl}
              setAnchorEl={setAnchorEl}
              id={"simple-popover"}
            />
          </GridAtom>
          <GridAtom lg={1.5} md={2} sm={2}>
            <SelectCheckmarksAtom
              options={mainColDefs}
              placeholder="Columnas"
              IconComponent={TableChartOutlinedIcon}
              onChangeCallback={handleChangeColumns}
            />
          </GridAtom>
        </GridAtom>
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
