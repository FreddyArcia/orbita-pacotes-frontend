import { HotelCard } from "./hotelCard";
import { GridAtom } from "../../../../../atoms";
import { HotelStays, PackageServices } from "@/api/packages/type";
import { CustomTabPanel } from "@/components/atoms/tabView/utils/customTabPanel";

interface BodyTabViewProps {
  tabValue: any;
  hotelStays: HotelStays[];
  allApiServices: PackageServices[] | null;
}

export const BodyTabView = ({
  tabValue,
  hotelStays,
  allApiServices,
}: BodyTabViewProps) => {
  return (
    <GridAtom className="BodyList">
      {hotelStays?.map((hotelStay: HotelStays, index: number) => (
        <CustomTabPanel
          key={`${hotelStay.id}_${index + 1}`}
          value={tabValue}
          index={index}
          className="BodyTabView_Hotel"
        >
          <HotelCard
            allApiServices={allApiServices}
            hotels={hotelStay.hotels}
            staysIndex={index}
          />
        </CustomTabPanel>
      ))}
    </GridAtom>
  );
};
