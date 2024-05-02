import { Continent } from "@/api/packages/filterAndSearch/type";
import { Tab, Tabs } from "@mui/material";

interface HeaderListIt {
  value: any;
  data: Array<Continent>;
  handleListChange: any;
}

export const HeaderList = ({ value, data, handleListChange }: HeaderListIt) => {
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
      {data?.map((continent: Continent, index: number) => {
        return (
          <Tab
            key={index + 1}
            label={continent.continent}
            {...a11yProps(index)}
          />
        );
      })}
    </Tabs>
  );
};
