import { Tab, Tabs } from "@mui/material";


interface HeaderTabViewProps {
  tabValue: any;
  handleListChange: any;
}

export const HeaderTabView = ({
  tabValue,
  handleListChange,
}: HeaderTabViewProps) => {

  function a11yProps(index: number) {
    return {
      id: `simple-tab-${index}`,
      "aria-controls": `simple-tabpanel-${index}`,
    };
  }
  return (
    <Tabs value={tabValue} onChange={handleListChange} aria-label="basic tabs example">
      <Tab label={`Estadia 1`} {...a11yProps(0)} />
      <Tab label={`Estadia 2`} {...a11yProps(1)} />
    </Tabs>
  );
};
