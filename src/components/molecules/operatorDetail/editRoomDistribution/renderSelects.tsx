import { useState } from "react";
import {
  GridAtom,
  OptionsSelectAtomIt,
  SelectAtom,
  TitleAtom,
} from "../../../atoms";
import {
  HotelSelectedType,
  hotelSelectedDataAtom,
} from "../../../../store/hotelSelectedAtom";
import { Room } from "../../operatorRecommends/operatorCardResult/type";
import { RoomDistribution } from "./roomDistribution";
import { useAtom } from "jotai";
interface RenderRenderSelectsIt {
  roonIndex: number;
  editRooms: boolean;
  newDistributions: Array<any>
  updateDistributions: any
  updateSelectFilled: any
}

export const RenderSelects = ({
  roonIndex,
  editRooms,
  newDistributions,
  updateDistributions,
  updateSelectFilled,
}: RenderRenderSelectsIt) => {
  const [hotelSelectedData] = useAtom<HotelSelectedType>(
    hotelSelectedDataAtom
  );

  const [room_1_Selected, setRoom_1_Selected] = useState<boolean>(false);
  const [room_2_Selected, setRoom_2_Selected] = useState<boolean>(false);

  const [room_1_List, setRoom_1_List] = useState<OptionsSelectAtomIt[]>([]);
  const [room_2_List, setRoom_2_List] = useState<OptionsSelectAtomIt[]>([]);

  const fullDistributions = hotelSelectedData.hotel.fullDistributions;
  const distributions = hotelSelectedData.hotel.distributions;

  const handleSelectChange = (
    selectedRoomId: number,
    distributionIndex: number
  ) => {
    const updatedDistributions = newDistributions.map((distribution, index) => {
      if (index === distributionIndex) {
        const selectedRoom = fullDistributions[index].rooms.find(
          (room) => room.id === selectedRoomId
        );
        updateSelectFilled(distributionIndex, !!selectedRoomId)
        return {
          ...distribution,
          rooms: selectedRoom ? [selectedRoom] : [],
        };
      }
      return distribution;
    });

    updateDistributions(updatedDistributions);
  };

  console.log(
    "\n[fullDistributions]",
    fullDistributions,
    "\n[distributions]",
    distributions
  );

  const creatRoomList = (roonIndex: number) => {
    return fullDistributions[roonIndex].rooms.map((room: Room) => {
      return {
        option: `${room.price}€ - ${room.room_type}`,
        value: room.id,
      };
    });
  };

  const creatNextGroupIds = (roonIndex: number, roomId: number) => {
    return fullDistributions[roonIndex].rooms.filter((item: Room) => {
      if (item.id === roomId) {
        return item;
      }
    })[0].room_choices.next_group_ids;
  };

  let roomList = creatRoomList(roonIndex);

  let recommendedRoom = (roonIndex: number) => {
    return `${distributions[roonIndex].rooms[0].price}€ - ${distributions[roonIndex].rooms[0].room_type}`;
  };

  return (
    <GridAtom gap={2}>
      <GridAtom direction="row" nameClass="PRDRow">
        <GridAtom nameClass="PRDColumn editField">
          {editRooms ? (
            <SelectAtom
              onChangeCallback={(roomId: number) => {
                if (roomId) {
                  let next_group_ids = creatNextGroupIds(0, roomId);
                  let nexRoom = creatRoomList(1);
                  let newOpionsList = next_group_ids.map(
                    (index) => nexRoom[index]
                  );
                  //console.log("[newOpionsList]", newOpionsList);

                  handleSelectChange(roomId, 0);
                  setRoom_1_List(newOpionsList);
                  setRoom_1_Selected(true);
                } else {
                  setRoom_1_List([]);
                  setRoom_1_Selected(false);
                }
                setRoom_2_List([]);
                setRoom_2_Selected(false);
              }}
              options={roomList}
              placeholder={"Escolher um quarto"}
            />
          ) : (
            <TitleAtom type="span">{recommendedRoom(0)}</TitleAtom>
          )}
        </GridAtom>
        <RoomDistribution roonIndex={roonIndex} chosenRooms={distributions} />
      </GridAtom>
      <GridAtom direction="row" nameClass="PRDRow">
        <GridAtom nameClass="PRDColumn editField">
          {editRooms ? (
            <SelectAtom
              onChangeCallback={(roomId: number) => {
                if (roomId) {
                  let next_group_ids = creatNextGroupIds(1, roomId);
                  let nexRoom = creatRoomList(2);
                  let newOpionsList = next_group_ids.map(
                    (index) => nexRoom[index]
                  );

                  //console.log("[newOpionsList]", newOpionsList);
                  handleSelectChange(roomId, 1);
                  setRoom_2_List(newOpionsList);
                  setRoom_2_Selected(true);
                } else {
                  setRoom_2_List([]);
                  setRoom_2_Selected(false);
                }
              }}
              options={room_1_List}
              placeholder={"Escolher um quarto"}
              disabled={!room_1_Selected}
            />
          ) : (
            <TitleAtom type="span">{recommendedRoom(1)}</TitleAtom>
          )}
        </GridAtom>
        <RoomDistribution roonIndex={1} chosenRooms={distributions} />
      </GridAtom>
      <GridAtom direction="row" nameClass="PRDRow">
        <GridAtom nameClass="PRDColumn editField">
          {editRooms ? (
            <SelectAtom
              onChangeCallback={(roomId: number) => {
                //let next_group_ids = creatNextGroupIds(2, roomId);
                // console.log("[newOpionsList]", next_group_ids);
                handleSelectChange(roomId, 2);
              }}
              options={room_2_List}
              placeholder={"Escolher um quarto"}
              disabled={!room_2_Selected}
            />
          ) : (
            <TitleAtom type="span">{recommendedRoom(2)}</TitleAtom>
          )}
        </GridAtom>
        <RoomDistribution roonIndex={2} chosenRooms={distributions} />
      </GridAtom>
    </GridAtom>
  );
};
