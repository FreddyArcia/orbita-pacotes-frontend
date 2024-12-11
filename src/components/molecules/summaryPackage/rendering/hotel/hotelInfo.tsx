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
  provider?: string;
  onCallBack?: (n: number) => void;
}

export const HotelInfo = ({ hotel_stays, provider,onCallBack }: HotelInfoProps) => {
  const [listValue, setListValue] = useState(0);

  const handleListChange = (_event: React.SyntheticEvent, newValue: number) => {
    setListValue(newValue);
  };

  return (
    <GridAtom gap={2.5}>
      <TitleAndActionBtnAtom
        title="Hotel"
        labelBtn={onCallBack && "Alterar"}
        clickCallBack={() => {
          onCallBack && onCallBack(0)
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
          <HotelBodyTabView provider={provider} tabValue={listValue} hotel_stays={hotel_stays} />
        }
      />
    </GridAtom>
  );
};
