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

export interface FullPackageData {
  package_hotel: PackageHotel;
  flight_info: {
    outbound_flight_data: FlightDetailsBoxProps;
    return_flight_data: FlightDetailsBoxProps;
  };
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
        <FlightGrid />
      </CustomTabPanel>

      <CustomTabPanel className="BodyTabView_Hotel" value={tabValue} index={2}>
        <ServiceGrid />
      </CustomTabPanel>
    </div>
  );
};
