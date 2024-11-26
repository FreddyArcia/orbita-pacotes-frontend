import { PackageHotel } from "@/api/packages/type";

export const getStarOptions = (
  originalData: PackageHotel
): { option: string; value: string }[] => {
  const uniqueStars = new Set<number | string>();

  originalData.hotel_stays.forEach((stay) => {
    stay.hotels.forEach((hotel) => {
      if (hotel.stars !== null && hotel.stars !== undefined) {
        uniqueStars.add(hotel.stars);
      }
    });
  });

  return Array.from(uniqueStars)
    .sort((a, b) => Number(b) - Number(a))
    .map((star) => ({
      option: `${star} estrelas`,
      value: String(star),
    }));
};
