import { Box } from "@mui/material";
import { HotelCard } from "./hotelCard";
import { GridAtom } from "../../../../../atoms";
import { FullPackageData, HotelStays } from "@/api/packages/type";


interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const CustomTabPanel = (props: Readonly<TabPanelProps>) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      className="BodyTabView_Hotel"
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

interface BodyTabViewProps {
  tabValue: any;
  hotel_stays: HotelStays[];
  fullData: FullPackageData;
}

export const BodyTabView = ({ tabValue, hotel_stays, fullData }: BodyTabViewProps) => {
  return (
    <GridAtom nameClass="BodyList">
      {hotel_stays.map((hotel_stay: HotelStays, index: number) => {
        return (
          <CustomTabPanel key={hotel_stay.id} value={tabValue} index={index}>
            <HotelCard
              hotels={hotel_stay.hotels}
              staysIndex={index}
              fullData={fullData}
            />
          </CustomTabPanel>
        );
      })}
    </GridAtom>
  );
};
