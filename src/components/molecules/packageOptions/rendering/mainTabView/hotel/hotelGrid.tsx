import { useState } from "react";
import {
  CardAtom,
  GridAtom,
  TabViewAtom,
  TitleAndActionBtnAtom,
} from "../../../../../atoms";
import { BodyTabView, HeaderTabView } from ".";
import { PackageHotel } from "../../../..";

interface HotelGridProps {
  package_hotel: PackageHotel;
}

export const HotelGrid = ({ package_hotel }: HotelGridProps) => {
  const [listValue, setListValue] = useState(0);

  const handleListChange = (_event: React.SyntheticEvent, newValue: number) => {
    setListValue(newValue);
  };

  return (
    <GridAtom nameClass="TabViewItem" direction="row" gap={3}>
      <GridAtom
        nameClass="PackageOptions_Sidebar"
        direction="row"
        style={{ flex: 1.5 }}
        alignItems="stretch"
      >
        <CardAtom>
          <GridAtom p={3}>
            <TitleAndActionBtnAtom
              title="Filtrar Resultados"
              labelBtn="Limpar"
              clickCallBack={() => {
                console.log("[clickCallBack Filtrar HomeGrid]");
              }}
            />
          </GridAtom>
        </CardAtom>
      </GridAtom>
      <GridAtom
        nameClass="PackageOptions_Grid HotelGrid_Card"
        direction="row"
        style={{ flex: 5 }}
        gap={2}
      >
        <TabViewAtom
          header={
            <HeaderTabView
              hotel_stays={package_hotel.hotel_stays}
              tabValue={listValue}
              handleListChange={handleListChange}
            />
          }
          body={
            <BodyTabView
              tabValue={listValue}
              hotel_stays={package_hotel.hotel_stays}
            />
          }
        />
      </GridAtom>
    </GridAtom>
  );
};
