import { Tab, Tabs } from "@mui/material";
import { Hotels } from "..";


interface HotelHeaderTabViewProps {
  tabValue: any;
  handleListChange: any;
  hotels_data: Hotels[];
}
export const HotelHeaderTabView = ({
  tabValue,
  handleListChange,
  hotels_data,
}: HotelHeaderTabViewProps) => {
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
      {hotels_data.map((hotel_data: Hotels, index: number) => {
        return (
          <Tab
            key={`${hotel_data.hotel_name}_${index + 1}`}
            label={`Estadia ${index + 1}`}
            {...a11yProps(index)}
          />
        );
      })}
    </Tabs>
  );
};
