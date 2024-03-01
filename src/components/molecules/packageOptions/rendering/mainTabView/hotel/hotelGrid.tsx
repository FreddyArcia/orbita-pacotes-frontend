import { useState } from "react";
import {
  GridAtom,
  InputTextAtom,
  SelectAtom,
  TabViewAtom,
} from "../../../../../atoms";
import { BodyTabView, HeaderTabView } from ".";
import { FullPackageData } from "../../../..";
import { FiltersDidebar } from "./filtersSidebar";

interface HotelGridProps {
  data: FullPackageData;
}

export const HotelGrid = ({ data }: HotelGridProps) => {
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
        <FiltersDidebar />
      </GridAtom>
      <GridAtom
        nameClass="PackageOptions_Grid HotelGrid_Card"
        direction="row"
        style={{ flex: 5 }}
        gap={2}
      >
        <GridAtom direction="row" gap={2}>
          <GridAtom style={{ flex: 1.5 }}>
            <InputTextAtom
              id="filter-text-box"
              type="text"
              onChangeCallback={() => {}}
              placeholder="Pesquisar nos resultados"
            />
          </GridAtom>
          <GridAtom style={{ flex: 1 }}>
            <SelectAtom
              placeholder="Preço: baixo para alto"
              options={[{ option: "Preço: baixo para alto", value: "1" }]}
            />
          </GridAtom>

          <GridAtom style={{ flex: 1.5 }}>
            <br />
          </GridAtom>
        </GridAtom>
        <TabViewAtom
          header={
            <HeaderTabView
              hotel_stays={data.package_hotel.hotel_stays}
              tabValue={listValue}
              handleListChange={handleListChange}
            />
          }
          body={
            <BodyTabView
              tabValue={listValue}
              hotel_stays={data.package_hotel.hotel_stays}
              fullData={data}
            />
          }
        />
      </GridAtom>
    </GridAtom>
  );
};
