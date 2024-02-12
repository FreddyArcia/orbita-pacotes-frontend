import { useMemo } from "react";
import { HotelType, RecommendedRoom } from "../operatorCardResult/type";

function useFilteredRooms(hotelData: HotelType) {
  return useMemo(() => {
    const recommendedRooms: RecommendedRoom[] =
    hotelData.recommended_results;

    const recommendedRoomIds = recommendedRooms.map(
      (room) => room.room_id
    );

    const filteredRooms = hotelData.distributions.map((distribution) => {
      const filteredHotelRooms = distribution.rooms.filter((room) =>
        recommendedRoomIds.includes(room.id)
      );
      return {
        ...distribution,
        rooms: filteredHotelRooms,
      };
    });

    return filteredRooms;
  }, [hotelData]);
}

export default useFilteredRooms;
