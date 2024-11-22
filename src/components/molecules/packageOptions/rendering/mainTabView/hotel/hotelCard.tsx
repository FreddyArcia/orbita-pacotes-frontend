import { CardAtom, DividingLineAtom, GridAtom } from "../../../../../atoms";
import { useState, useMemo, useRef } from "react";
import { HotelDistributions } from "./hotelDistributions";
import { useAtom } from "jotai";
import { Distributions, FullPackageData, Hotels, PackageServices } from "@/api/packages/type";
import { packDataStore } from "@/store/packages/packDataAtom";
import { newHotelSelected, newRoomSelected } from "../../../utils/roomSelected";
import { HotelCardHeader } from "./hotelCardHeader";
import { filterFirstItems } from "@/components/organisms/customPackage/utils/filterFirstItems";
import shortcutsPackData from "../../../utils/shortcutsPackData";

export interface HotelCardProps {
  hotels: Hotels[];
  staysIndex: number;
  allApiServices: PackageServices[] | null;
}

export const HotelCard = ({ hotels, staysIndex, allApiServices }: HotelCardProps) => {
  const [packData, setPackData] = useAtom(packDataStore);
  const gridKeyRef = useRef(0);
  useMemo(() => {
    gridKeyRef.current += 1;
  }, [packData]);
  const newHotelData = useMemo(() => [...hotels], [packData]);

  const { hotelId_ST } = useMemo(() => {
    return shortcutsPackData(packData, staysIndex);
  }, [packData]);

  const [clearRooms, setClearRooms] = useState(false);

  // handles the click that is made on a table cell
  const onCellClicked = (cellData: any) => {
    const newHotelId: number = cellData.hotelId;
    if (hotelId_ST !== newHotelId) {
      // setClearRooms(true);
      setPackData((prev: FullPackageData) => {
        const selectNewHotel = newHotelSelected(
          prev,
          staysIndex,
          hotels,
          newHotelId
        );
        const selectRoom = newRoomSelected(
          filterFirstItems(selectNewHotel, allApiServices),
          staysIndex,
          cellData.distIndex,
          cellData.params.node.data
        );
        return selectRoom;
      });
      // setPackData(filterFirstItems(packData)!); // Esto no se si tiene centido
    } else {
      setPackData((prev: FullPackageData) => {
        return newRoomSelected(
          prev,
          staysIndex,
          cellData.distIndex,
          cellData.params.node.data
        );
      });
    }
  };

  return (
    <GridAtom gap={4} key={`grid-${gridKeyRef.current}`}>
      {newHotelData.map((hotel: Hotels, index: number) => {
        return (
          <CardAtom key={`${hotel.id}_${index + 1}`}>
            <HotelCardHeader hotel={hotel} staysIndex={staysIndex} />
            <DividingLineAtom orientation="h" />

            {hotel.distributions.map(
              (distribution: Distributions, distIndex: number) => {
                return (
                  <GridAtom key={`${distribution.id}_${distIndex + 1}`}>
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
