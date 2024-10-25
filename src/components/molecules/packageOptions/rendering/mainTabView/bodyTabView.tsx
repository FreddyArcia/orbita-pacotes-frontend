import { FlightGrid, HotelGrid, ServiceGrid } from "..";
import { CustomTabPanel } from "../../../../atoms/tabView/utils/customTabPanel";
import { FullPackageData } from "@/api/packages/type";

export const BodyTabView = ({
  tabValue,
  bodyData,
}: {
  tabValue: any;
  bodyData: FullPackageData;
}) => {
  return (
    <div className="BodyList">
      <CustomTabPanel className="BodyTabView_Hotel" value={tabValue} index={0}>
        <HotelGrid hotelsData={bodyData} />
      </CustomTabPanel>

      <CustomTabPanel className="BodyTabView_Hotel" value={tabValue} index={1}>
        <FlightGrid data={bodyData} />
      </CustomTabPanel>

      <CustomTabPanel className="BodyTabView_Hotel" value={tabValue} index={2}>
        <ServiceGrid data={bodyData} />
      </CustomTabPanel>
    </div>
  );
};
