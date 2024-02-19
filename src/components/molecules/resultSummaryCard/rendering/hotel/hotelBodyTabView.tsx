import { Box } from "@mui/material";
import { HotelsSelected, HotelsSelectedProps } from "..";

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

interface HotelBodyTabViewProps {
  hotels_data: HotelsSelectedProps[];
  tabValue: any;
}

export const HotelBodyTabView = ({
  hotels_data,
  tabValue,
}: HotelBodyTabViewProps) => {
  return (
    <div className="BodyList">
      {hotels_data.map((hotel_data: HotelsSelectedProps, index: number) => {
        return (
          <CustomTabPanel
            value={tabValue}
            index={index}
            key={`${hotel_data.hotel_name}_${index + 1}`}
          >
            <HotelsSelected {...hotel_data} />
          </CustomTabPanel>
        );
      })}
    </div>
  );
};
