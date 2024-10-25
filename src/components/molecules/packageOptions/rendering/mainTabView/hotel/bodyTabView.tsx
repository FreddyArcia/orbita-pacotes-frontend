import { HotelCard } from "./hotelCard";
import { GridAtom } from "../../../../../atoms";
import { HotelStays } from "@/api/packages/type";
import { CustomTabPanel } from "@/components/atoms/tabView/utils/customTabPanel";


interface BodyTabViewProps {
  tabValue: any;
  hotelStays: HotelStays[];
}

export const BodyTabView = ({
  tabValue,
  hotelStays,
}: BodyTabViewProps) => {
  return (
    <GridAtom className="BodyList">
      {hotelStays?.map((hotelStay: HotelStays, index: number) => {
        return (
          <CustomTabPanel
            key={hotelStay.id}
            value={tabValue}
            index={index}
            className='BodyTabView_Hotel'
          >
            <HotelCard
              hotels={hotelStay.hotels}
              staysIndex={index}
            />
          </CustomTabPanel>
        );
      })}
    </GridAtom>
  );
};
