import { List } from "@mui/material";
import "./style.css";
import { GridAtom } from "..";

export interface ListAtomPropIt {
  listData?: React.ReactNode[];
  style?: React.CSSProperties;
  gap?: number;
}

export const ListAtom = ({ listData, style, gap }: ListAtomPropIt) => {
  return (
    <List
      style={style}
      sx={{
        width: "100%",
        bgcolor: "background.paper",
        padding: 0,
        gap: 8,
      }}
      component="nav"
      aria-labelledby="nested-list-subheader"
    >
      <GridAtom gap={gap}>
      {listData?.map((item: React.ReactNode, index: number) => (
        <GridAtom key={index + 1}>{item}</GridAtom>
      ))}
      </GridAtom>
    </List>
  );
};
export default ListAtom;
