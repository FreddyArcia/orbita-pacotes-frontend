import { useState } from "react";
import {
  GridAtom,
  InputTextAtom,
  SelectAtom,
  TabViewAtom,
} from "@/components/atoms";
import { BodyTabView, FiltersSidebar, HeaderTabView } from ".";
import { FullPackageData, PackageServices } from "@/api/packages/type";
import useWindowSize from "@/hooks/useWindowSize";

export const HotelGrid = ({
  hotelsData,
  allApiServices,
}: {
  hotelsData: FullPackageData;
  allApiServices: PackageServices[] | null;
}) => {
  const [listValue, setListValue] = useState(0);
  const { width } = useWindowSize();
  const handleListChange = (_event: React.SyntheticEvent, newValue: number) => {
    setListValue(newValue);
  };

  return (
    <GridAtom className="TabViewItem" direction="row" gap={3}>
      {width >= 1124 && <GridAtom
        className="PackageOptions_Sidebar"
        direction="row"
        style={{ flex: 1.5, minWidth: 260 }}
        alignItems="stretch"
      >
        <FiltersSidebar />
      </GridAtom>}

      <GridAtom
        className="PackageOptions_Grid HotelGrid_Card"
        direction="row"
        style={{ flex: 5, minWidth: 300 }}
        gap={2}
      >
        <GridAtom direction="row" gap={2}>
          <GridAtom style={{ flex: 1, maxWidth: 325 }}>
            <InputTextAtom
              type="text"
              onChangeCallback={(e: any) => {
                console.info("filter-text-box", e);
              }}
              field={{
                id: "filter-text-box",
                placeholder: "Pesquisar nos resultados",
              }}
            />
          </GridAtom>
          <GridAtom style={{ flex: 1, maxWidth: 240 }}>
            <SelectAtom
              defaultValue="1"
              options={[
                { option: "Preço: baixo para alto", value: "1" },
                { option: "Preço: alto para baixo", value: "2" },
              ]}
              onChangeCallback={(value) => {
                console.info(value);
              }}
            />
          </GridAtom>
        </GridAtom>
        <TabViewAtom
          header={
            <HeaderTabView
              hotelStays={hotelsData?.package_hotel.hotel_stays}
              tabValue={listValue}
              handleListChange={handleListChange}
            />
          }
          body={
            <BodyTabView
              tabValue={listValue}
              hotelStays={hotelsData?.package_hotel.hotel_stays}
              allApiServices={allApiServices}
            />
          }
        />
      </GridAtom>
    </GridAtom>
  );
};
