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

  const { hotels_ST, room_ST, hotelId_ST } = useMemo(() => {
    return shortcutsPackData(packData, staysIndex, distIndex);
  }, [packData]);

  const newRowData = useMemo(() => {
    return distribution.rooms;
  }, []);

  const [clearTable, setClearTable] = useState(false);
  const [roomsStore, setRoomsStore] = useState<Rooms | null>(null);

  // handles the click that is made on a table cell
  const handleCellClicked = (params: any) => {
    // Format the data and upload it to the parent
    const tableData = {
      params: params,
      hotelId: hotelId,
      distIndex: distIndex,
    };
    onCallBack(tableData);
  };

  // Cleans the tables
  useEffect(() => {
    if (clearRooms && hotelId_ST !== hotelId) {
      setClearTable(true);
      setClearRooms(false);
    } else {
      setClearRooms(false);
      setClearTable(false);
    }
  }, [clearRooms]);

  // Define rooms that are defaults
  useEffect(() => {
    if (hotelId === hotels_ST.id) {
      setRoomsStore(room_ST);
      // console.log("[room_ST]", room_ST);
    }
  }, [room_ST]);

  // console.log("[rowData]", rowData)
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
        mainColDefs={roomsColDefs()}
        rowData={newRowData ?? []}
        onCellClicked={handleCellClicked}
        tableStyle="list"
        clearRowsSelected={clearTable}
        defaultSelectedRowId={roomsStore?.id as number}
        onlyOne
      />
    </GridAtom>
  );
};
