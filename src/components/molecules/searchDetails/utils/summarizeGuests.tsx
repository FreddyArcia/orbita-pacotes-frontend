import { AvailabilityDistribution } from "@/api/packages/filterAndSearch/type";

export const summarizeGuests = (
  distributions: AvailabilityDistribution[],
  allDistribution?: boolean
): any => {
  let totalRooms = 0;
  let totalAdults = 0;
  let totalChildren = 0;

  distributions.forEach((distribution) => {
    totalRooms += 1;
        totalAdults += distribution.adults;
        totalChildren += distribution.children;
  });
  if (!allDistribution) {
    return totalAdults + totalChildren;
  }
  return `${totalRooms} Quartos; ${totalAdults} Adultos; ${totalChildren} Crianças`;
};
