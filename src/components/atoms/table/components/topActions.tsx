import { GridAtom, InputTextAtom, SelectCheckmarksAtom } from "../..";

import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import { AgGridReact } from "ag-grid-react";
import { ColDefsType } from "../type";
import { useCallback } from "react";

export const TopActions = ({
  extraNode,
  gridRef,
  mainColDefs,
  setColDefs,
}: {
  extraNode?: React.ReactNode;
  gridRef: React.RefObject<AgGridReact<any>>;
  mainColDefs: ColDefsType[];
  setColDefs: (value: React.SetStateAction<ColDefsType[]>) => void;
}) => {
  // OJO const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const onFilterTextBoxChanged = useCallback((e: any) => {
    if (e) {
      gridRef.current?.api.setQuickFilter(e);
    }
  }, []);
  const handleChangeColumns = (e: Array<any>) => {
    const newColDefs = mainColDefs.filter((item: any) =>
      e.includes(item.field)
    );
    setColDefs(newColDefs);
  };

  // OJO const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
  //   setAnchorEl(event.currentTarget);
  // };
  return (
    <GridAtom
      direction="row"
      gap={2}
      style={{ width: "100%" }}
      alignItems='flex-start'
      justifyContent="space-between"
    >
      <GridAtom
        direction="row"
        gap={2}
        style={{ flex: 1, width: "auto" }}
      >
        <GridAtom style={{ flex: 10, maxWidth: !!extraNode ? 270 : 700, minWidth: 170 }}>
          <InputTextAtom
            type="text"
            onChangeCallback={onFilterTextBoxChanged}
            field={{
              id: "filter-text-box",
              placeholder: "Pesquisar nos resultados"
            }}
          />
        </GridAtom>
        {/* <GridAtom style={{ flex: "initial", width: "auto" }}>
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
        </GridAtom> */}
        <GridAtom style={{ flex: 2, minWidth: 170, maxWidth: 170 }}>
          <SelectCheckmarksAtom
            options={mainColDefs}
            placeholder="Columnas"
            IconComponent={TableChartOutlinedIcon}
            onChangeCallback={handleChangeColumns}
          />
        </GridAtom>
      </GridAtom>
      {extraNode}
    </GridAtom>
  );
};
