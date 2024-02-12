import { useMemo } from 'react';
import { Distribution } from '../operatorCardResult/type';

function useTotalPrice(filteredRooms: Distribution[]) {
  return useMemo(() => {
    const totalPrice = filteredRooms.reduce((acc, hotel) => {
      const priceSum = hotel.rooms.reduce((roomAcc, room) => 
        roomAcc + parseFloat(room.price), 
        0
      );
      return acc + priceSum;
    }, 0);

    return totalPrice;
  }, [filteredRooms]);
}

export default useTotalPrice;
