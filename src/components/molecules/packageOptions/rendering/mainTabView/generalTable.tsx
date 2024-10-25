import { useEffect, useState } from "react";
import {
  ButtonAtom,
  DividingLineAtom,
  GridAtom,
  TableAtom,
} from "../../../../atoms";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { TableAtomProps } from "@/components/atoms/table/type";

export const GeneralTable = ({
  rowData,
  mainColDefs,
  onCellClicked,
  tableStyle,
  onlyOne,
  clearRowsSelected,
  defaultSelectedRowId,
  defaultSelectedRowIds,
}: TableAtomProps) => {
  const minRenderItems = 4;
  const [heigthTable, setHeigthTable] = useState(minRenderItems);
  const [defaultData, setDefaultData] = useState(defaultSelectedRowId);
  const [defaultDatas, setDefaultDatas] = useState(defaultSelectedRowIds);

  useEffect(() => {
    if (defaultSelectedRowId) {
      setDefaultData(defaultSelectedRowId);
    }
  }, [defaultSelectedRowId]);

  useEffect(() => {
    if (defaultSelectedRowIds) {
      setDefaultDatas(defaultSelectedRowIds);
    }
  }, [defaultSelectedRowIds]);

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
        defaultSelectedRowId={defaultData}
        defaultSelectedRowIds={defaultDatas}
      />
      {rowData.length > 4  && <DividingLineAtom orientation="h" />}
      {rowData.length > 4 && (
        <GridAtom p={3} direction="row" justifyContent="center">
          <ButtonAtom
            className="linkStyle"
            variant="outlined"
            onClick={() =>
              setHeigthTable(
                rowData.length > heigthTable ? rowData.length : minRenderItems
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
              ? "Ver mais quartos"
              : "Ver menos quartos"}
          </ButtonAtom>
        </GridAtom>
      )}
    </GridAtom>
  );
};
