import { PackageHotel } from "@/api/packages/type";

export const getPriceRange = (originalData: PackageHotel): { min: number; max: number } => {
    let minPrice = Number.MAX_VALUE;
    let maxPrice = Number.MIN_VALUE;

    originalData.hotel_stays.forEach((stay) => {
      stay.hotels.forEach((hotel) => {
        const hotelMinValue = hotel.distributions.reduce(
          (total, distribution) => {
            const minRoomPrice = Math.min(
              ...distribution.rooms.map((room) =>
                typeof room.price === "number" ? room.price : Number.MAX_VALUE
              )
            );
            return (
              total + (minRoomPrice !== Number.MAX_VALUE ? minRoomPrice : 0)
            );
          },
          0
        );

        const hotelMaxValue = hotel.distributions.reduce(
          (total, distribution) => {
            const maxRoomPrice = Math.max(
              ...distribution.rooms.map((room) =>
                typeof room.price === "number" ? room.price : 0
              )
            );
            return total + maxRoomPrice;
          },
          0
        );

        minPrice = Math.min(minPrice, hotelMinValue);
        maxPrice = Math.max(maxPrice, hotelMaxValue);
      });
    });

    return {
      min: minPrice === Number.MAX_VALUE ? 0 : minPrice,
      max: maxPrice === Number.MIN_VALUE ? 0 : maxPrice,
    };
  };