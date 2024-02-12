import { useEffect, useState } from "react";
import { OptionsSelectAtomIt, SelectAtom } from "../../../../atoms";
import { HandleChooseRoom } from "./handleChooseRoom";

interface RenderSelectAtomIt {
  roomList: OptionsSelectAtomIt[];
  indexRoom: number;
  setChosenRooms: any;
  room_1_Selected: boolean;
  room_2_Selected: boolean;
  setRoom_1_Selected: any;
  setRoom_2_Selected: any;
}

export const RenderSelectAtom = ({
  roomList,
  indexRoom,
  setChosenRooms,
  room_1_Selected,
  room_2_Selected,
  setRoom_1_Selected,
  setRoom_2_Selected,
}: RenderSelectAtomIt) => {
  const [room_1_List, setRoom_1_List] =
    useState<OptionsSelectAtomIt[]>([]);
  const [room_2_List, setRoom_2_List] =
    useState<OptionsSelectAtomIt[]>([]);

  const roomSelected =
    (room_2_Selected && indexRoom === 2) ||
    (room_1_Selected && indexRoom === 1) ||
    indexRoom === 0;

  useEffect(() => {
    console.log("[room_1_List]", room_1_List);
  }, [room_1_List]);

  const optionsData = (indexRoom: number) => {
    console.log("[indexRoom]", indexRoom);
    switch (indexRoom) {
      case 0:
        return roomList;
      case 1:
        return room_1_List;
      case 2:
        return room_2_List;
      default:
        return [{ option: "error", value: "" }];
    }
  };

  return (
    <SelectAtom
      onChangeCallback={(roomId: string | number) => {
        console.log(roomId);
        HandleChooseRoom(
          roomId,
          indexRoom,
          setRoom_1_Selected,
          setRoom_2_Selected,
          setChosenRooms,
          setRoom_1_List,
          setRoom_2_List
        );
      }}
      placeholder={"Escolher um quarto"}
      options={optionsData(indexRoom)}
      disabled={!roomSelected}
    />
  );
};
