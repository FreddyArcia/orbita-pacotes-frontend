import {
  GridAtom,
  TabViewAtom,
  TitleAndActionBtnAtom,
} from "../../../../atoms";
import { useState } from "react";
import { HotelBodyTabView, HotelHeaderTabView, HotelsSelectedProps } from "..";

interface HotelInfoProps {
  hotels_data: HotelsSelectedProps[];
}

export const HotelInfo = ({ hotels_data }: HotelInfoProps) => {
  const [listValue, setListValue] = useState(0);

  const handleListChange = (_event: React.SyntheticEvent, newValue: number) => {
    setListValue(newValue);
  };

  return (
    <GridAtom gap={2.5}>
      <TitleAndActionBtnAtom
        title="Hotel"
        labelBtn="Alterar"
        clickCallBack={() => {
          console.log("[clickCallBack Alterar]");
        }}
      />
      <TabViewAtom
        header={
          <HotelHeaderTabView
            tabValue={listValue}
            handleListChange={handleListChange}
            hotels_data={hotels_data}
          />
        }
        body={
          <HotelBodyTabView tabValue={listValue} hotels_data={hotels_data} />
        }
      />
    </GridAtom>
  );
};
