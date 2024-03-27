import { DistributionForm } from "@/store/packages/formDataAtom";

export const summarizeGuests = (
  distributions: DistributionForm[],
  allDistribution?: boolean
): any => {
  let totalRooms = 0;
  let totalAdults = 0;
  let totalChildren = 0;

  distributions.forEach((distribution) => {
    totalRooms += 1;
    distribution.guests.forEach((guest) => {
      if (guest.type === "adult") {
        totalAdults += 1;
      } else if (guest.type === "child") {
        totalChildren += 1;
      }
    });
  });
  if (!allDistribution) {
    return totalAdults + totalChildren;
  }
  return `${totalRooms} Quartos; ${totalAdults} Adultos; ${totalChildren} Crianças`;
};
