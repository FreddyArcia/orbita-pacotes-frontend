import { ExpandLess, ExpandMore } from "@mui/icons-material";
import {
  Button,
  Collapse,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { useState } from "react";
import GridAtom from "../../grid";

export interface ItemsListIt {
  itemLabel: string;
  itemLabel2?: string;
  value?: string;
}

export interface ListItemDropdownAtomPropsIt {
  actionLabel: string;
  actionLabel2?: string;
  itemsList: ItemsListIt[];
  itemSelected: (value: ItemsListIt) => void;
}

export const ListItemDropdownAtom = ({
  actionLabel,
  actionLabel2,
  itemsList,
  itemSelected,
}: ListItemDropdownAtomPropsIt) => {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(!open);
  };

  return (
    <GridAtom nameClass={`ListItemDropdownAtom ${open ? "active" : ""}`}>
      <ListItemButton onClick={handleClick} className="top">
        <ListItemText primary={actionLabel} secondary={actionLabel2} />
        {open ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse
        in={open}
        timeout="auto"
        unmountOnExit
        className="bottomCollapse"
      >
        <List component="div" disablePadding>
          {itemsList?.map((item: ItemsListIt, index: number) => {
            return (
              <ListItemButton
                sx={{ pl: 4 }}
                key={`${item?.itemLabel}_${index + 1}`}
              >
                <Button
                  onClick={() => {
                    itemSelected(item);
                  }}
                >
                  <ListItemText
                    primary={item.itemLabel}
                    secondary={item.itemLabel2}
                  />
                </Button>
              </ListItemButton>
            );
          })}
        </List>
      </Collapse>
    </GridAtom>
  );
};
