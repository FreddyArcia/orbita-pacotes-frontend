import { Tab, Tabs } from "@mui/material";

interface HeaderListIt {
  value: any;
  handleListChange: any;
}

export const HeaderList = ({ value, handleListChange }: HeaderListIt) => {
  function a11yProps(index: number) {
    return {
      id: `simple-tab-${index}`,
      "aria-controls": `simple-tabpanel-${index}`,
    };
  }
  return (
    <Tabs
      value={value}
      onChange={handleListChange}
      aria-label="basic tabs example"
    >
      <Tab label="África" {...a11yProps(0)} />
      <Tab label="América" {...a11yProps(1)} />
      <Tab label="Ásia" {...a11yProps(2)} />
      <Tab label="Europa" {...a11yProps(3)} />
    </Tabs>
  );
};
