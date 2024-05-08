import {
  ButtonAtom,
  GridAtom,
  InputTextAtom,
  PopoverFiltersGrigAtom,
  SelectCheckmarksAtom,
} from "../..";

import FilterAltIcon from "@mui/icons-material/FilterAlt";
import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useCallback, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { ColDefsType } from "../type";

export const TopActions = ({
  gridRef,
  mainColDefs,
  setColDefs,
}: {
  gridRef: React.RefObject<AgGridReact<any>>;
  mainColDefs: ColDefsType[];
  setColDefs: (value: React.SetStateAction<ColDefsType[]>) => void;
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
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
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  return (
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
  );
};
