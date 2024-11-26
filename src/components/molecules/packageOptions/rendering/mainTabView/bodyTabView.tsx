import { FlightGrid, HotelGrid, ServiceGrid } from "..";
import { CustomTabPanel } from "../../../../atoms/tabView/utils/customTabPanel";
import { FullPackageData, PackageServices } from "@/api/packages/type";

export const BodyTabView = ({
  tabValue,
  bodyData,
  allApiServices,
}: {
  tabValue: any;
  bodyData: FullPackageData;
  allApiServices: PackageServices[] | null;
}) => {
  return (
    <div className="BodyList">
      <CustomTabPanel className="BodyTabView_Hotel" value={tabValue} index={0}>
        {bodyData?.package_hotel! && (
          <HotelGrid
            data={bodyData.package_hotel}
            allApiServices={allApiServices}
          />
        )}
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
