import { Box } from "@mui/material";
import { HotelStays, HotelsSelected } from "..";
import { GridAtom } from "../../../../atoms";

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
  hotel_stays: HotelStays[];
  tabValue: any;
}

export const HotelBodyTabView = ({
  hotel_stays,
  tabValue,
}: HotelBodyTabViewProps) => {
  return (
    <GridAtom nameClass="BodyList">
      {hotel_stays.map((hotel_stay: HotelStays, index: number) => {
        return (
          <CustomTabPanel
            value={tabValue}
            index={index}
            key={`${hotel_stay.id}_${index + 1}`}
          >
            <HotelsSelected {...hotel_stay} />
          </CustomTabPanel>
        );
      })}
    </GridAtom>
  );
};
