import { FlightGrid, HotelGrid, ServiceGrid } from "..";
import {
  FlightDetailsBoxProps,
  HotelStays,
  ListDataType,
  PriceInfo,
} from "../../../mainPackage/rendering";
import { CustomTabPanel } from "../../../../atoms/tabView/utils/customTabPanel";

export interface PackageHotel {
  hotel_stays: HotelStays[];
}
export interface PackageFlight {
  id: number;
  price: number;
  outbound_flight_data: FlightDetailsBoxProps;
  return_flight_data: FlightDetailsBoxProps;
}
export interface FullPackageData {
  package_hotel: PackageHotel;
  package_flight: PackageFlight[];
  services_info: ListDataType[];
  price_info: PriceInfo;
}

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
        <ServiceGrid />
      </CustomTabPanel>
    </div>
  );
};
