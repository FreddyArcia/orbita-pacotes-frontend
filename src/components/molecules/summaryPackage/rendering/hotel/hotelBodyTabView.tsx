import { HotelsSelected } from "..";
import { HotelStays } from "@/api/packages/type";
import { GridAtom } from "../../../../atoms";
import { CustomTabPanel } from "../../../../atoms/tabView/utils/customTabPanel";

interface HotelBodyTabViewProps {
  hotel_stays: HotelStays[];
  tabValue: any;
  provider?:string;
}

export const HotelBodyTabView = ({
  hotel_stays,
  tabValue,
  provider
}: HotelBodyTabViewProps) => {
  return (
    <GridAtom className="BodyList">
      {hotel_stays.map((hotel_stay: HotelStays, index: number) => {
        return (
          <CustomTabPanel
            value={tabValue}
            index={index}
            key={`${hotel_stay.id}_${index + 1}`}
          >
            <HotelsSelected provider={provider} {...hotel_stay} />
          </CustomTabPanel>
        );
      })}
    </GridAtom>
  );
};
