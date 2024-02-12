import { useMemo } from "react";
import { Distribution } from "../operatorCardResult/type";
import { convertDateFormat } from "../../comparatorGridResult/hooks";

function useNearestCancellationDate(filteredRooms: Distribution[]) {
  return useMemo(() => {
    const currentDate = new Date();

    const futureCancellationDates = filteredRooms.flatMap(hotel =>
        hotel.rooms.flatMap(room =>
          room.cancellation_terms
            .map(term => new Date(term.cancellation_date!).getTime())
            .filter(timestamp => timestamp > currentDate.getTime())
        )
      );


    if (futureCancellationDates.length === 0) {
      return null;
    }
    const nearestCancellationTimestamp = Math.min(...futureCancellationDates);
    const nearestCancellationDate = new Date(nearestCancellationTimestamp)
      .toISOString()
      .split("T")[0];

    return convertDateFormat(nearestCancellationDate);
  }, [filteredRooms]);
}

export default useNearestCancellationDate;
