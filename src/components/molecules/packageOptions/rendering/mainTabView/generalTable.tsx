import { useState } from "react";
import {
  ButtonAtom,
  DividingLineAtom,
  GridAtom,
  TableAtom,
} from "../../../../atoms";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { TableAtomProps } from "@/components/atoms/table/type";

export const GeneralTable = ({
  tag,
  length,
  rowData,
  mainColDefs,
  onCellClicked,
  tableStyle,
  onlyOne,
  clearRowsSelected = false,
  defaultSelected,
  suppressSelection,
}: TableAtomProps) => {
  const [heigthTable, setHeigthTable] = useState(length);


  return (
    <GridAtom className="GeneralTableContainer">
      <TableAtom
        mainColDefs={mainColDefs}
        rowData={rowData ?? []}
        onCellClicked={onCellClicked}
        tableStyle={tableStyle}
        length={heigthTable}
        onlyOne={onlyOne}
        clearRowsSelected={clearRowsSelected}
        defaultSelected={defaultSelected}
        suppressSelection={suppressSelection}
      />
      {rowData.length > 4 && <DividingLineAtom orientation="h" />}
      {rowData.length > 4 && (
        <GridAtom p={3} direction="row" justifyContent="center">
          <ButtonAtom
            className="linkStyle"
            variant="outlined"
            onClick={() =>
              setHeigthTable(
                rowData.length > heigthTable ? rowData.length : length
              )
            }
            endIcon={
              <KeyboardArrowDownRoundedIcon
                style={{
                  transform:
                    rowData.length > heigthTable
                      ? "rotate(0deg)"
                      : "rotate(180deg)",
                }}
              />
            }
            style={{
              padding: "4px 32px 4px 16px",
            }}
          >
            {rowData.length > heigthTable
              ? `Ver mais ${tag ?? ''}`
              : `Ver menos ${tag ?? ''}`}
          </ButtonAtom>
        </GridAtom>
      )}
    </GridAtom>
  );
};
