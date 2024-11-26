import { useState } from "react";
import { GridAtom, SelectAtom, TabViewAtom } from "@/components/atoms";
import { BodyTabView, FiltersSidebar, HeaderTabView } from ".";
import { PackageHotel, PackageServices } from "@/api/packages/type";
import useWindowSize from "@/hooks/useWindowSize";

export const HotelGrid = ({
  data,
  allApiServices,
}: {
  data: PackageHotel;
  allApiServices: PackageServices[] | null;
}) => {
  const [listValue, setListValue] = useState(0);
  const [filteredData, setFilteredData] = useState(data);
  const { width } = useWindowSize();

  const handleListChange = (_event: React.SyntheticEvent, newValue: number) => {
    setListValue(newValue);
  };

  const calculateHotelValue = (hotel: any): number => {
    return hotel.distributions.reduce((total: number, distribution: any) => {
      const firstRoomPrice =
        typeof distribution.rooms[0]?.price === "number"
          ? distribution.rooms[0].price
          : 0;
      return total + firstRoomPrice;
    }, 0);
  };

  const sortData = (order: "asc" | "desc") => {
    const sortedData = {
      ...filteredData,
      hotel_stays: filteredData.hotel_stays.map((stay) => ({
        ...stay,
        hotels: [...stay.hotels].sort((a, b) => {
          const valueA = calculateHotelValue(a);
          const valueB = calculateHotelValue(b);
          return order === "asc" ? valueA - valueB : valueB - valueA;
        }),
      })),
    };
    setFilteredData(sortedData);
  };

  return (
    <GridAtom className="TabViewItem" direction="row" gap={3}>
      {width >= 1124 && (
        <GridAtom
          className="PackageOptions_Sidebar"
          direction="row"
          style={{ flex: 1.5, minWidth: 260 }}
          alignItems="stretch"
        >
          <FiltersSidebar
            setFilteredData={setFilteredData}
            originalData={data}
          />
        </GridAtom>
      )}

      <GridAtom
        className="PackageOptions_Grid HotelGrid_Card"
        direction="row"
        style={{ flex: 5, minWidth: 300 }}
        gap={2}
      >
        <GridAtom direction="row" gap={2}>
          <GridAtom style={{ flex: 1, maxWidth: 240 }}>
            <SelectAtom
              defaultValue="1"
              options={[
                { option: "Preço: baixo para alto", value: "1" },
                { option: "Preço: alto para baixo", value: "2" },
              ]}
              onChangeCallback={(value) => {
                if (value === "1") {
                  sortData("asc");
                } else if (value === "2") {
                  sortData("desc");
                }
              }}
            />
          </GridAtom>
        </GridAtom>
        <TabViewAtom
          header={
            <HeaderTabView
              hotelStays={data?.hotel_stays}
              tabValue={listValue}
              handleListChange={handleListChange}
            />
          }
          body={
            <BodyTabView
              key={JSON.stringify(filteredData)}
              tabValue={listValue}
              hotelStays={filteredData?.hotel_stays}
              allApiServices={allApiServices}
            />
          }
        />
      </GridAtom>
    </GridAtom>
  );
};
