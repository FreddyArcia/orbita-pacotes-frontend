import { useEffect, useState } from "react";
import { AllocationInfoModuleType } from ".";
import { defaultDistributionData } from "../defaultData";
import "./style.css";
import { addChildsAge } from "./utils/addChildsAge";
import { RoomsCard } from "./render/roomsCard";

const AllocationInfoModule = ({
  onChangeCallback,
  cleanValue,
  fieldsData,
  repeatComparator,
}: AllocationInfoModuleType) => {
  const [guestDistribution, setGuestDistribution] = useState({
    distribution: defaultDistributionData,
  });

  const [roomQuantity, setRoomQuantity] = useState(1);

  const handleRoom = (data: any) => {
    const { quantity, isAdding } = data;

    setRoomQuantity(quantity);

    setGuestDistribution((prevDistribution) => {
      let newDistribution;

      if (!isAdding) {
        newDistribution = prevDistribution.distribution.slice(0, quantity);
      } else {
        newDistribution = [...prevDistribution.distribution];

        while (newDistribution.length < quantity) {
          newDistribution.push({
            room: newDistribution.length + 1,
            guests: [{ guest_id: 1, type: "adult", age: 30 }],
            room_type: "",
            childCount: 0,
          });
        }
      }

      return { ...prevDistribution, distribution: newDistribution };
    });
  };

  const handleAllocationPerRoom = (data: any) => {
    const { quantity, position, isAdding, value } = data;

    setGuestDistribution((prevAllocation) => {
      let newGuestList = [...prevAllocation.distribution[position].guests];
      let newChildCount = prevAllocation.distribution[position].childCount;

      if (value === "child") {
        newChildCount = quantity;
      }

      const currentCount = newGuestList.filter(
        (guest) => guest.type === value
      ).length;
      let remaining = quantity;

      if (isAdding) {
        for (let i = currentCount; i < quantity; i++) {
          newGuestList.push({
            guest_id: newGuestList.length + 1,
            type: value,
            age: value === "child" ? 0 : 30,
          });
        }
      } else {
        newGuestList = newGuestList.filter((guest) => {
          if (guest.type === value && remaining > 0) {
            remaining--;
            return true;
          }
          return guest.type !== value;
        });
      }

      prevAllocation.distribution[position].guests = newGuestList;
      prevAllocation.distribution[position].childCount = newChildCount;
      return { ...prevAllocation };
    });
  };

  const roomsCard = () => {
    let rooms = [];
    for (let i = 0; i < roomQuantity; i++) {
      const currentRoom = guestDistribution.distribution[i];
      const adultCount = currentRoom.guests.filter(
        (guest) => guest.type === "adult"
      ).length;
      const childCount = currentRoom.guests.filter(
        (guest) => guest.type === "child"
      ).length;

      rooms.push(
        <RoomsCard
          key={i}
          index={i}
          handleAllocationPerRoom={handleAllocationPerRoom}
          adultCount={adultCount}
          cleanValue={cleanValue}
          childCount={childCount}
          guestDistribution={guestDistribution}
          fieldsData={fieldsData}
          setGuestDistribution={setGuestDistribution}
        />
      );
    }
    return rooms;
  };

  useEffect(() => {
    if (fieldsData.distribution && repeatComparator) {
      setGuestDistribution({ distribution: fieldsData.distribution });
      setRoomQuantity(fieldsData.distribution.length);
    }
  }, [repeatComparator]);

  useEffect(() => {
    onChangeCallback(guestDistribution.distribution);
  }, [guestDistribution]);

  useEffect(() => {
    if (cleanValue) {
      setGuestDistribution({
        distribution: defaultDistributionData,
      });
      setRoomQuantity(1);
      let data = { quantity: 0, position: 0, isAdding: false, value: "child" };
      handleAllocationPerRoom(data);
      addChildsAge(0, fieldsData, setGuestDistribution);
    }
  }, [cleanValue]);

  return {
    roomsCard,
    handleRoom,
  };
};

export default AllocationInfoModule;
