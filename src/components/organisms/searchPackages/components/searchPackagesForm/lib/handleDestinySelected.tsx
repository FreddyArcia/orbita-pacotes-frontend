import { Destinations } from "@/api/packages/filterAndSearch/type";

export const handleDestinySelected = (
  data: Destinations,
  setDestinySelected: React.Dispatch<React.SetStateAction<Destinations | null>>
) => {
  setDestinySelected(data);
};
