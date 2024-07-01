import { Packages } from "@/api/packages/filterAndSearch/type";
import { GridAtom } from "@/components/atoms";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import {
  Button,
  Collapse,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { useState } from "react";

export interface ItemsListIt {
  itemLabel: string;
  itemLabel2?: string;
  value?: string;
}

export interface ListItemDropdownAtomPropsIt {
  actionLabel: string;
  itemsList: Array<Packages>;
  itemSelected: (value: Packages) => void;
}

export const ListItemDropdownAtom = ({
  actionLabel,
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
        <ListItemText primary={actionLabel} />
        {open ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse
        in={open}
        timeout="auto"
        unmountOnExit
        className="bottomCollapse"
      >
        <List component="div" disablePadding>
          {itemsList?.map((item: Packages, index: number) => {
            return (
              <ListItemButton
                sx={{ pl: 4 }}
                key={`${item?.product_id}_${index + 1}`}
              >
                <Button
                  onClick={() => {
                    itemSelected(item);
                  }}
                >
                  <ListItemText
                    primary={item.product_name}
                    secondary={`${item.product_operator} | id: ${item.product_id}`}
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
