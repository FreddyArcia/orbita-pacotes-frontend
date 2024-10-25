import { Hotels } from "@/api/packages/type";
import { transformDistributions } from "./transformDistributions";

export const renderPensionType = (hotels: Hotels) => {
  return transformDistributions(hotels.distributions, "pension_type")?.map(
    (item: string, index: number) => {
      return (
        <span style={{ display: "block" }} key={`${item}_${index + 1}`}>
          {item}
        </span>
      );
    }
  );
};
export const renderPensionTypev2 = (hotels: Hotels) => {
  return transformDistributions(hotels.distributions, "pension_type")?.map(
    (item: string) => {
      return item;
    }
  );
};