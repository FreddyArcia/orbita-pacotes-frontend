import { Hotels } from "@/api/packages/type";
import { transformDistributions } from "./transformDistributions";

export const renderDistributions = (hotels: Hotels) => {
  return transformDistributions(hotels.distributions, "room_type")?.map(
    (item: string, index: number) => {
      return (
        <span style={{ display: "block" }} key={`${item}_${index + 1}`}>
          {item}
        </span>
      );
    }
  );
};

export const renderDistributionsToString = (hotels: Hotels) => {
  const data = transformDistributions(hotels.distributions, "room_type")?.map(
    (item: string) => {
      return item
    }
  ).toString();
  return data ?? ''
};