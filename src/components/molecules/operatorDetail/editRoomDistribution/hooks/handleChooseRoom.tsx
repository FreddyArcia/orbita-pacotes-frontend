import { useAtom } from "jotai";
import { HotelSelectedType, hotelSelectedDataAtom } from "../../../../../store/hotelSelectedAtom";
import {
  Distribution,
  Room,
} from "../../../operatorRecommends/operatorCardResult/type";

export const HandleChooseRoom = (
  roomId: string | number,
  indexRoom: number,
  setRoom_1_Selected: any,
  setRoom_2_Selected: any,
  setChosenRooms: any,
  setRoom_1_List: any,
  setRoom_2_List: any
) => {

  const [hotelSelectedData] = useAtom<HotelSelectedType>(hotelSelectedDataAtom);

  setRoom_1_Selected(indexRoom >= 0 && roomId !== "");
  setRoom_2_Selected(indexRoom >= 1 && roomId !== "");

  let next_group_ids: number[] = [];

  const fullDistributions = hotelSelectedData.hotel.fullDistributions;
  const distributions = hotelSelectedData.hotel.fullDistributions;

  fullDistributions.map((item: Distribution) => {
    if (item.rooms[indexRoom].id === roomId) {
      next_group_ids = item.rooms[indexRoom].room_choices.next_group_ids;
    }
  });

  let roomList = fullDistributions[indexRoom + 1].rooms.map((room: Room) => {
    return {
      option: `${room.price}€ - ${room.room_type}`,
      value: room.id,
    };
  });
  let filteredRoomList = next_group_ids.map((index) => roomList[index]);

  indexRoom >= 0 && setRoom_1_List(filteredRoomList);
  indexRoom >= 1 && setRoom_2_List(filteredRoomList);

  setChosenRooms(distributions);
};
