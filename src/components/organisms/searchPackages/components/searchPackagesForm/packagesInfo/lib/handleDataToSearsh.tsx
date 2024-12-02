import {
  DistributionsToSeach,
  FormDataToSeach,
} from "@/api/packages/filterAndSearch/type";
import { OptionAuto } from "../fields/destination/components/autocomplete/AutocompleteAtom";
import { StartingDayData as DayData, SwitchData } from "../type";

const padWithZero = (date: number) => {
  return date.toString().padStart(2, "0");
};

export const handleDataToSearsh = (
  onCallBack: React.Dispatch<React.SetStateAction<FormDataToSeach | null>>,
  data: SwitchData,
  field: string,
  _index?: number
) => {
  switch (field) {
    case "PACK":
      const packData = data as OptionAuto;
      const { uuid_id } = packData;
      onCallBack((prev: FormDataToSeach | null) => {
        if (uuid_id.length === 0)
          return {
            ...prev!,
            check_in_dates: undefined,
            distributions: undefined,
            provider: undefined,
            package_details: {
              nights: undefined,
            },
          };
        return {
          ...prev!,
          check_in_dates: undefined,
          distributions: undefined,
          provider: undefined,
          package_details: {
            uuid_id: packData?.uuid_id,
            nights: undefined,
          },
        };
      });
      break;
    case "EXPO":
      const expoData = data as DayData;
      const { uuid: expoUuid } = expoData;

      onCallBack((prev: FormDataToSeach | null) => {
        if (!expoUuid || expoUuid.length === 0)
          return {
            ...prev!,
            provider: expoData.provider,
            check_in_dates: {
              ...prev!.check_in_dates,
              origin: expoData.origin,
              date: expoData.day
                ? `${expoData.year}-${padWithZero(
                    expoData.month
                  )}-${padWithZero(expoData.day)}`
                : "",
            },
          };
        return {
          ...prev!,
          provider: expoData.provider,
          check_in_dates: {
            ...prev!.check_in_dates,
            origin: expoData.origin,
            date: expoData.day
              ? `${expoData.year}-${padWithZero(expoData.month)}-${padWithZero(
                  expoData.day
                )}`
              : "",
            uuid_id: expoUuid,
          },
        };
      });
      break;
    case "STDA":
      const stdaData = data as DayData;
      const { uuid: stdaUuid } = stdaData;
      if (stdaData) {
        onCallBack((prev: FormDataToSeach | null) => {
          if (!stdaUuid || stdaUuid.length === 0)
            return {
              ...prev!,
              check_in_dates: {
                ...prev!.check_in_dates,
                origin: stdaData.origin,
                date: `${stdaData.year}-${padWithZero(
                  stdaData.month
                )}-${padWithZero(stdaData.day)}`,
              },
            };
          return {
            ...prev!,
            check_in_dates: {
              ...prev!.check_in_dates,
              date: `${stdaData.year}-${padWithZero(
                stdaData.month
              )}-${padWithZero(stdaData.day)}`,
              origin: stdaData.origin,
              uuid_id: stdaUuid,
            },
          };
        });
      }
      break;
    case "NIGH":
      const nighData = data as number;
      onCallBack((prev: FormDataToSeach | null) => {
        return {
          ...prev!,
          package_details: {
            ...prev!.package_details,
            nights: [nighData],
          },
        };
      });
      break;
    case "DIST":
      const distData = data as DistributionsToSeach[] | null;
      onCallBack((prev: FormDataToSeach | null) => {
        if (!distData) return prev;

        if (!prev || !prev.distributions) {
          return { ...prev, distributions: [...distData] };
        }
        // if (distData === null) {
        //   const newDistributions = prev.distributions.filter(
        //     (d) => d.id !== index
        //   );
        //   return { ...prev, distributions: newDistributions };
        // }
        // const existingIndex = prev.distributions.findIndex(
        //   (d) => d.id === index
        // );
        // if (existingIndex !== -1) {
        //   const newItem: DistributionsToSeach = { ...distData, id: index! };
        //   const updatedDist = [
        //     ...prev.distributions.slice(0, existingIndex),
        //     ...[newItem],
        //     ...prev.distributions.slice(existingIndex + 1),
        //   ];
        //   return { ...prev, distributions: updatedDist };
        // }
        return {
          ...prev,
          distributions: [...distData],
        };
      });
      break;
  }
};
