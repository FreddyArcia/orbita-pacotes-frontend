import { List, ListSubheader } from "@mui/material";
import { ItemsListIt, ListItemDropdownAtom, ListItemDropdownAtomPropsIt } from "./item";
import "./style.css";
import { useEffect, useState } from "react";
import { GridAtom } from "..";

export interface ListAtomPropIt {
  subheader?: React.ReactNode;
  dropdownData?: ListItemDropdownAtomPropsIt[];
  itemSelected: (value: ItemsListIt) => void;
}

export const ListAtom = ({
  subheader,
  dropdownData,
  itemSelected,
}: ListAtomPropIt) => {
  const [listData, setListData] = useState<ListItemDropdownAtomPropsIt[] | null>(null);

  useEffect(() => {
    setListData(dropdownData!);
  }, [dropdownData]);

  return (
    <List
      sx={{
        width: "100%",
        maxWidth: 360,
        bgcolor: "background.paper",
        padding: 0,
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
      {listData?.map((item: ListItemDropdownAtomPropsIt, index: number) => {
        return (
          <GridAtom key={`${item.actionLabel}_${index + 1}`} p={0}>
            <ListItemDropdownAtom
              key={item?.actionLabel}
              actionLabel={item.actionLabel}
              actionLabel2={item.actionLabel2}
              itemsList={item.itemsList}
              itemSelected={(value: ItemsListIt) => {itemSelected(value)}}
            />
          </GridAtom>
        );
      })}
    </List>
  );
};
export default ListAtom;
