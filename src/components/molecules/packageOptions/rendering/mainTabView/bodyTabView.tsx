import { FlightGrid, HotelGrid, ServiceGrid } from "..";
import { CustomTabPanel } from "../../../../atoms/tabView/utils/customTabPanel";
import { FullPackageData } from "@/api/packages/type";

interface BodyTabViewProps {
  tabValue: any;
  data: FullPackageData;
}

export const BodyTabView = ({ tabValue, data }: BodyTabViewProps) => {
  return (
    <div className="BodyList">
      <CustomTabPanel className="BodyTabView_Hotel" value={tabValue} index={0}>
        <HotelGrid data={data} />
      </CustomTabPanel>

      <CustomTabPanel className="BodyTabView_Hotel" value={tabValue} index={1}>
        <FlightGrid data={data} />
      </CustomTabPanel>

      <CustomTabPanel className="BodyTabView_Hotel" value={tabValue} index={2}>
        <ServiceGrid data={data} />
      </CustomTabPanel>
    </div>
  );
};
