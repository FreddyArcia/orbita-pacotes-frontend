import { List, ListSubheader } from "@mui/material";
import { ListItemDropdownAtom } from "./item";
import "./style.css";
import { useEffect, useState } from "react";
import { GridAtom } from "@/components/atoms";
import { CountriesDestination, PackagesDestination } from "@/api/packages/detinationField/type";

export interface ListAtomPropIt {
  subheader?: React.ReactNode;
  dropdownData?: CountriesDestination[];
  itemSelected: (value: PackagesDestination) => void;
}

export const ListAtom = ({
  subheader,
  dropdownData,
  itemSelected,
}: ListAtomPropIt) => {
  const [listData, setListData] = useState<CountriesDestination[] | null>(null);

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
      {listData?.map((item: CountriesDestination, index: number) => {
        return (
          <GridAtom key={`${item.id}_${index + 1}`} p={0}>
            <ListItemDropdownAtom
              actionLabel={item.country}
              itemsList={item.packages}
              itemSelected={(value: PackagesDestination) => {itemSelected(value)}}
            />
          </GridAtom>
        );
      })}
    </List>
  );
};
export default ListAtom;
