import { Box } from "@mui/material";
import { FlightGrid, HotelGrid, ServiceGrid } from "..";
import { FullPackageData } from "../../..";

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
  data: FullPackageData;
}

export const BodyTabView = ({ tabValue, data }: BodyTabViewProps) => {
  return (
    <div className="BodyList">
      <CustomTabPanel value={tabValue} index={0}>
        <HotelGrid package_hotel={data.package_hotel}/>
      </CustomTabPanel>

      <CustomTabPanel value={tabValue} index={1}>
        <FlightGrid />
      </CustomTabPanel>

      <CustomTabPanel value={tabValue} index={2}>
        <ServiceGrid />
      </CustomTabPanel>
    </div>
  );
};
