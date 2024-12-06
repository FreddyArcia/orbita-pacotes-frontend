import {
  GridAtom,
  TabViewAtom,
  TitleAndActionBtnAtom,
} from "../../../../atoms";
import { useState } from "react";
import { HotelBodyTabView, HotelHeaderTabView } from "..";
import { HotelStays } from "@/api/packages/type";

interface HotelInfoProps {
  hotel_stays: HotelStays[];
  onCallBack: (n: number) => void;
  simple?: boolean;
}

export const HotelInfo = ({
  hotel_stays,
  onCallBack,
  simple,
}: HotelInfoProps) => {
  const [listValue, setListValue] = useState(0);

  const handleListChange = (_event: React.SyntheticEvent, newValue: number) => {
    setListValue(newValue);
  };

  return (
    <GridAtom gap={simple ? 0 : 2.5}>
      <TitleAndActionBtnAtom
        title="Hotel"
        labelBtn={simple ? "" : "Alterar"}
        clickCallBack={() => {
          onCallBack(0);
        }}
      />
      <TabViewAtom
        header={
          <HotelHeaderTabView
            tabValue={listValue}
            handleListChange={handleListChange}
            hotels_data={hotel_stays}
          />
        }
        body={
          <HotelBodyTabView
            tabValue={listValue}
            hotel_stays={hotel_stays}
            simple={simple}
          />
        }
      />
    </GridAtom>
  );
};
