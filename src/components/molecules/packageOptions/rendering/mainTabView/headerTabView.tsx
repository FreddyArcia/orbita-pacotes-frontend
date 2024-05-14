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
    <Tabs
      value={tabValue}
      onChange={handleListChange}
      aria-label="basic tabs example"
    >
      <Tab label={`Hoteis`} {...a11yProps(0)} />
      <Tab label={`Voos`} {...a11yProps(1)} />
      <Tab label={`Serviços`} {...a11yProps(2)} />
    </Tabs>
  );
};
