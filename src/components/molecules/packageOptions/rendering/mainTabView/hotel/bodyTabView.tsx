import { Box } from "@mui/material";
import { HotelCard } from "./hotelCard";
import { GridAtom } from "../../../../../atoms";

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
}

export const BodyTabView = ({ tabValue }: BodyTabViewProps) => {
  return (
    <div className="BodyList">
      <CustomTabPanel value={tabValue} index={0}>
        <GridAtom>
          <br />
        </GridAtom>
        <HotelCard />
      </CustomTabPanel>

      <CustomTabPanel value={tabValue} index={1}>
        <GridAtom>
          <br />
        </GridAtom>
        <HotelCard />
      </CustomTabPanel>
    </div>
  );
};
