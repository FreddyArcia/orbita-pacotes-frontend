import { CardAtom, DividingLineAtom, GridAtom } from "../../../../../atoms";
import { useState, useMemo } from "react";
import { HotelDistributions } from "./hotelDistributions";
import { useAtom } from "jotai";
import { Distributions, FullPackageData, Hotels } from "@/api/packages/type";
import { packDataStore } from "@/store/packages/packDataAtom";
import { newHotelSelected, newRoomSelected } from "../../../utils/roomSelected";
import { HotelCardHeader } from "./hotelCardHeader";
import { filterFirstItems } from "@/components/organisms/customPackage/utils/filterFirstItems";
import shortcutsPackData from "../../../utils/shortcutsPackData";

export interface HotelCardProps {
  hotels: Hotels[];
  staysIndex: number;
}

export const HotelCard = ({ hotels, staysIndex }: HotelCardProps) => {
  const [packData, setPackData] = useAtom(packDataStore);

  const { hotelId_ST } = useMemo(() => {
    return shortcutsPackData(packData, staysIndex);
  }, [packData]);

  const [clearRooms, setClearRooms] = useState(false);

  // handles the click that is made on a table cell
  const onCellClicked = (cellData: any) => {
    const newHotelId: number = cellData.hotelId;
    if (hotelId_ST !== newHotelId) {
      setClearRooms(true);

      setPackData((prev: FullPackageData) => {
        return newHotelSelected(prev, staysIndex, hotels, newHotelId);
      });
      setPackData(filterFirstItems(packData)!); // Esto no se si tiene centido
    }
    setPackData((prev: FullPackageData) => {
      return newRoomSelected(
        prev,
        staysIndex,
        cellData.distIndex,
        cellData.params.node.data
      );
    });
  };

  // console.log("[hotels]", hotels);
  return (
    <GridAtom gap={4}>
      {hotels.map((hotel: Hotels) => {
        return (
          <CardAtom key={hotel.id}>
            <HotelCardHeader hotel={hotel} staysIndex={staysIndex} />
            <DividingLineAtom orientation="h" />

            {hotel.distributions.map(
              (distribution: Distributions, distIndex: number) => {
                return (
                  <GridAtom key={distribution.id}>
                    <HotelDistributions
                      distribution={distribution}
                      distIndex={distIndex}
                      hotelId={hotel.id as number}
                      staysIndex={staysIndex}
                      clearRooms={clearRooms}
                      onCallBack={onCellClicked}
                      setClearRooms={setClearRooms}
                    />
                  </GridAtom>
                );
              }
            )}
          </CardAtom>
        );
      })}
    </GridAtom>
  );
};
