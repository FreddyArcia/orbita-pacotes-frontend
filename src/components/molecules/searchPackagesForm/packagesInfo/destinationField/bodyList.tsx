import { Box } from "@mui/material";
import { ListAtom } from "../../../../atoms";
import { ItemsListIt, ListItemDropdownAtomPropsIt } from "../../../../atoms/list/item";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const CustomTabPanel = (props: Readonly<TabPanelProps>) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 1 }}>{children}</Box>}
    </div>
  );
};

interface BodyListIt {
  value: any;
  dataAfrica?: ListItemDropdownAtomPropsIt[];
  dataAmerica?: ListItemDropdownAtomPropsIt[];
  dataAsia?: ListItemDropdownAtomPropsIt[];
  dataEuropa?: ListItemDropdownAtomPropsIt[];
  setValue: any;
  setAnchorEl: (anchorEl: null | HTMLElement) => any;
}

export const BodyList = ({
  value,
  setValue,
  dataAfrica,
  dataAmerica,
  dataAsia,
  dataEuropa,
  setAnchorEl,
}: BodyListIt) => {

  const handleItemSelected = (value: ItemsListIt) => {
    setValue(value)
    setAnchorEl(null)
  }
  return (
    <div className="BodyList">
      <CustomTabPanel value={value} index={0}>
        <ListAtom dropdownData={dataAfrica} itemSelected={(value: ItemsListIt)=>{handleItemSelected(value)}}/>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <ListAtom dropdownData={dataAmerica} itemSelected={(value: ItemsListIt)=>{handleItemSelected(value)}}/>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <ListAtom dropdownData={dataAsia} itemSelected={(value: ItemsListIt)=>{handleItemSelected(value)}}/>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <ListAtom dropdownData={dataEuropa} itemSelected={(value: ItemsListIt)=>{handleItemSelected(value)}}/>
      </CustomTabPanel>
    </div>
  );
};
