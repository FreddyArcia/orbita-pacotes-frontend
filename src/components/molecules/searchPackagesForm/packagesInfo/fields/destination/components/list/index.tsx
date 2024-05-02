import { List, ListSubheader } from "@mui/material";
import { GridAtom } from "@/components/atoms";
import { Destinations } from "@/api/packages/filterAndSearch/type";
import "./style.css";
import { ItemList } from "../item";

export interface ListAtomPropIt {
  subheader?: React.ReactNode;
  dropdownData?: Array<Destinations>;
  onCallBack: (data: Destinations) => void;
}

export const ListAtom = ({
  subheader,
  dropdownData,
  onCallBack,
}: ListAtomPropIt) => {
  return (
    <List
      sx={{
        width: "100%",
        bgcolor: "background.paper",
        padding: 0,
        display: "flex",
        flexDirection: "column",
        gap: 0.1,
      }}
      component="nav"
      aria-labelledby="nested-list-subheader"
      subheader={
        subheader && (
          <ListSubheader component="div" id="nested-list-subheader">
            {subheader}
          </ListSubheader>
        )
      }
    >
      {dropdownData?.map((item: Destinations, index: number) => {
        return (
          <GridAtom key={`${item.sequential_id}_${index + 1}`} p={0}>
            <ItemList data={item} onCallBack={onCallBack} />
          </GridAtom>
        );
      })}
    </List>
  );
};
export default ListAtom;
