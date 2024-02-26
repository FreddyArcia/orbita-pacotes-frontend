import { Tab, Tabs } from "@mui/material";
import { HotelStays } from "../../../../mainPackage/rendering";


interface HeaderTabViewProps {
  tabValue: any;
  handleListChange: any;
  hotel_stays: HotelStays[];
}

export const HeaderTabView = ({
  tabValue,
  handleListChange,
  hotel_stays,
}: HeaderTabViewProps) => {

  function a11yProps(index: number) {
    return {
      id: `simple-tab-${index}`,
      "aria-controls": `simple-tabpanel-${index}`,
    };
  }
  return (
    <Tabs value={tabValue} onChange={handleListChange} aria-label="basic tabs example">
      {hotel_stays.map((hotel_stay: HotelStays, index: number) => {
        return <Tab key={hotel_stay.id} label={`Estadia ${index + 1}`} {...a11yProps(index)} />
      })}
    </Tabs>
  );
};
