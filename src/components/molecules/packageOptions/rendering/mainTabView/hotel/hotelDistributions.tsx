import { useAtom } from "jotai";
import {
  DividingLineAtom,
  GridAtom,
  IconAtom,
  IconTextAtom,
} from "../../../../../atoms";
import {
  Distributions,
  HotelStays,
  Hotels,
  Rooms,
} from "../../../../mainPackage/rendering";
import { defautColDefs } from "../../../data/defautColDefs";
import { GeneralTable } from "../generalTable";
import { packDataStore } from "../../../../../../store/packDataAtom";
import { useEffect, useState } from "react";
import { FullPackageData, PackageHotel } from "../../../..";
import { newHotelSelected, newRoomSelected } from "../../../utils/roomSelected";

export interface HotelDistributionsProps {
  distribution: Distributions;
  staysIndex: number;
  hotelIndex: number;
  hotelId: number;
  distIndex: number;
  clearRooms: boolean;
  hotels: Hotels[];
}

export const HotelDistributions = ({
  distribution,
  staysIndex,
  hotels,
  hotelIndex,
  hotelId,
  distIndex,
  clearRooms,
}: HotelDistributionsProps) => {
  const [packData, setPackData] = useAtom(packDataStore);
  const [isClearRooms, setIsClearRooms] = useState(false);

  const packageHotel_ST: PackageHotel = packData.package_hotel;
  const hotelStays_ST: HotelStays = packageHotel_ST.hotel_stays[staysIndex];
  const hotels_ST: Hotels = hotelStays_ST?.hotels[0];
  const distributions_ST: Distributions = hotels_ST?.distributions[distIndex];
  const room_ST: Rooms = distributions_ST?.rooms[0];

  const [roomsStore, setRoomsStore] = useState<Rooms | null>(null);

  const onCellClicked = (params: any) => {
    if (hotels_ST.id !== hotelId) {
      const newHotelId: number = hotelId;
      setPackData((prev: FullPackageData) => {
        return newHotelSelected(prev, staysIndex, hotels, newHotelId);
      });
      setPackData((prev: FullPackageData) => {
        return newRoomSelected(
          prev,
          staysIndex,
          hotelIndex,
          distIndex,
          params.node.data
        );
      });
    } else {
      setPackData((prev: FullPackageData) => {
        return newRoomSelected(
          prev,
          staysIndex,
          hotelIndex,
          distIndex,
          params.node.data
        );
      });
    }
  };

  useEffect(() => {
    clearRooms
      ? setIsClearRooms(hotelIndex !== hotels[hotelIndex].id)
      : setIsClearRooms(clearRooms);
  }, [clearRooms]);

  useEffect(() => {
    if (hotelId === hotels_ST.id) {
      setRoomsStore(room_ST);
    }
  }, [room_ST]);

  return (
    <GridAtom nameClass="HotelGrid_BodyCard_Room">
      <GridAtom p={3} gap={1}>
        <IconTextAtom
          icon={<IconAtom color="#2B5769" icon={"bed"} />}
          alignItems="center"
          labelNode={
            <strong style={{ color: "#2B5769" }}>Quarto {distIndex + 1}</strong>
          }
          big
        />
        <DividingLineAtom orientation="h" />
      </GridAtom>

      <GeneralTable
        mainColDefs={defautColDefs()}
        rowData={distribution.rooms ?? []}
        onCellClicked={onCellClicked}
        tableStyle="list"
        clearRowsSelected={isClearRooms}
        defaultSelectedRowId={roomsStore?.id as number}
        onlyOne
      />
    </GridAtom>
  );
};
