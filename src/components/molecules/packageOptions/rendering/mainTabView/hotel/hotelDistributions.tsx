import { useAtom } from "jotai";
import { roomsColDefs } from "../../../data/roomsColDefs";
import { GeneralTable } from "../generalTable";
import { useEffect, useMemo, useState } from "react";
import { Distributions, Rooms } from "@/api/packages/type";
import { packDataStore } from "@/store/packages/packDataAtom";
import {
  DividingLineAtom,
  GridAtom,
  IconAtom,
  IconTextAtom,
} from "@/components/atoms";
import shortcutsPackData from "../../../utils/shortcutsPackData";

export interface HotelDistributionsProps {
  distribution: Distributions;
  staysIndex: number;
  hotelId: number;
  distIndex: number;
  clearRooms: boolean;
  setClearRooms: React.Dispatch<React.SetStateAction<boolean>>;
  onCallBack: (data: {
    params: any;
    hotelId: number;
    distIndex: number;
  }) => void;
}

export const HotelDistributions = ({
  distribution,
  staysIndex,
  hotelId,
  distIndex,
  clearRooms,
  setClearRooms,
  onCallBack,
}: HotelDistributionsProps) => {
  const [packData] = useAtom(packDataStore);
  const [clearTable, setClearTable] = useState(false);
  const [roomsStore, setRoomsStore] = useState<Rooms | null>(null);

  const { room_ST, hotelId_ST, hotels_ST } = useMemo(() => {
    return shortcutsPackData(packData, staysIndex, distIndex);
  }, [packData]);

  const newRowData = useMemo(() => {
    return distribution.rooms;
  }, [distribution]);

  const handleCellClicked = (params: any) => {
    const tableData = {
      params: params,
      hotelId: hotelId,
      distIndex: distIndex,
    };
    onCallBack(tableData);
  };

  useEffect(() => {
    if (hotelId_ST !== hotelId) {
      setClearTable(true);
      setClearRooms(false);
    } else {
      setClearRooms(false);
      setClearTable(false);
    }
  }, [clearRooms, hotelId_ST]);

  useEffect(() => {
    if (hotelId === hotelId_ST) {
      setRoomsStore(room_ST);
    } else {
      setRoomsStore(null);
    }
  }, [room_ST, hotelId_ST, hotelId]);

  return (
    <GridAtom className="HotelGrid_BodyCard_Room">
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
        tag="quartos"
        mainColDefs={roomsColDefs(Number(hotels_ST.distributions[distIndex].rooms[0].price))}
        rowData={newRowData ?? []}
        onCellClicked={handleCellClicked}
        tableStyle="list"
        clearRowsSelected={clearTable}
        defaultSelected={roomsStore ? [roomsStore?.id as number] : [0]}
        onlyOne
        length={5}
      />
    </GridAtom>
  );
};
