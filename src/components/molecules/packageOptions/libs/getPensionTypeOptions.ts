import { PackageHotel } from "@/api/packages/type";
import { decoderPensionType } from "@/api/utils";

export const getPensionTypeOptions = (
  originalData: PackageHotel
): { option: string; value: string }[] => {
  const uniquePensionTypes = new Set<string>();

  originalData.hotel_stays.forEach((stay) => {
    stay.hotels.forEach((hotel) => {
      hotel.distributions.forEach((distribution) => {
        distribution.rooms.forEach((room) => {
          if (room.pension_type) {
            uniquePensionTypes.add(room.pension_type);
          }
        });
      });
    });
  });

  return Array.from(uniquePensionTypes).map((pensionType) => ({
    option: decoderPensionType(pensionType),
    value: pensionType,
  }));
};
