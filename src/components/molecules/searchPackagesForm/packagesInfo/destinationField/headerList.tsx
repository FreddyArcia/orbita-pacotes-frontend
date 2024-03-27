import { DestinationApiResponse as DestinationAR } from "@/api/packages/detinationField/type";
import { Tab, Tabs } from "@mui/material";

interface HeaderListIt {
  value: any;
  data: DestinationAR[];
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
      {data?.map((destination: DestinationAR, index: number) => {
        return (
          <Tab
            key={destination.id}
            label={destination.continent}
            {...a11yProps(index)}
          />
        );
      })}
    </Tabs>
  );
};
