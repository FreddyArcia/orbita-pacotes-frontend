import { Distributions } from "@/api/packages/type";
import { decoderPensionType } from "@/api/utils";

export const transformDistributions = (
  distributions: Distributions[],
  type: string
) => {
  if (type === "room_type") {
    const counts = distributions.reduce(
      (acc: any, { rooms }: Distributions) => {
        acc[rooms[0].room_type] = (acc[rooms[0].room_type] || 0) + 1;
        return acc;
      },
      {}
    );

    const result = Object.entries(counts).map(([type, count]) => {
      return `${count}x ${type}`;
    });

    return result;
  }
  if (type === "pension_type") {
    const counts = distributions.reduce(
      (acc: any, { rooms }: Distributions) => {
        acc[rooms[0].pension_type!] = (acc[rooms[0].pension_type!] || 0) + 1;
        return acc;
      },
      {}
    );

    const result = Object.entries(counts).map(([type, count]) => {
      return `${count}x ${decoderPensionType(type)}`;
    });
    return result;
  }
};
