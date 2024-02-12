import { useContext } from "react";
import {
  FormContextType,
  GuestsType,
} from "../../../../organisms/checkOut/type";
import { CheckoutMainContext } from "../../../../organisms/checkOut";

const useUpdatedGuestList = () => {
  
  const propsContext = useContext<FormContextType | undefined>(
    CheckoutMainContext
  );

  const updateGuestList = (
    newValue: string,
    label: string,
    room_id: number,
    room_name: string,
    guestIndex: number,
    guest_type: string,
  ) => {
    const room_detail = propsContext?.formData?.room_detail;
    const roomGuestIndex = room_detail?.findIndex(
      (item) => item.room_id === room_id
    );

    if (roomGuestIndex === -1) {
      const newGuest: GuestsType = {
        guest_id: guestIndex,
        [label]: newValue,
        guest_type: guest_type,
      };
      const newRoomGuests = { room_id: room_id, guests: [newGuest], room_name: room_name};
      const updatedGuestList = room_detail
        ? [...room_detail, newRoomGuests]
        : [newRoomGuests];
      propsContext?.upDateFormData({
        ...propsContext.formData,
        room_detail: updatedGuestList,
      });
    } else {
      const updatedGuests = room_detail ? room_detail[roomGuestIndex ?? 0].guests : [];
      if (updatedGuests.length > guestIndex) {
        updatedGuests[guestIndex] = {
          ...updatedGuests[guestIndex],
          [label]: newValue,
        };
      } else {
        const newGuest: GuestsType = {
          guest_id: guestIndex,
          [label]: newValue,
          guest_type: guest_type,
        };
        updatedGuests.push(newGuest);
      }
      const updatedGuestList = room_detail ? [...room_detail] : [];
      updatedGuestList[roomGuestIndex ?? 0] = {
        ...updatedGuestList[roomGuestIndex ?? 0],
        guests: updatedGuests,
      };
      propsContext?.upDateFormData({
        ...propsContext.formData,
        room_detail: updatedGuestList,
      });
    }
  };

  return updateGuestList;
};

export default useUpdatedGuestList;
