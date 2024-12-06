import { HotelsSelected } from "..";
import { HotelStays } from "@/api/packages/type";
import { GridAtom } from "../../../../atoms";
import { CustomTabPanel } from "../../../../atoms/tabView/utils/customTabPanel";

interface HotelBodyTabViewProps {
  hotel_stays: HotelStays[];
  tabValue: any;
  simple?: boolean;
}

export const HotelBodyTabView = ({
  hotel_stays,
  tabValue,
  simple,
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
            <HotelsSelected {...hotel_stay} simple={simple} />
          </CustomTabPanel>
        );
      })}
    </GridAtom>
  );
};
