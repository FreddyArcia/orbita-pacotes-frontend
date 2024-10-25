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
  index?: number
) => {
  switch (field) {
    case "PACK":
      const packData = data as OptionAuto;
      onCallBack((prev: FormDataToSeach | null) => {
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
      onCallBack((prev: FormDataToSeach | null) => {
        return {
          ...prev!,
          provider: expoData.provider,
          check_in_dates: {
            ...prev!.check_in_dates,
            date: expoData.day
              ? `${expoData.year}-${padWithZero(expoData.month)}-${padWithZero(
                  expoData.day
                )}`
              : "",
            uuid_id: expoData?.uuid ?? "",
          },
        };
      });
      break;
    case "STDA":
      const stdaData = data as DayData;
      if (stdaData) {
        onCallBack((prev: FormDataToSeach | null) => {
          // console.log('[case "STDA": stdaData]', stdaData);
          return {
            ...prev!,
            check_in_dates: {
              ...prev!.check_in_dates,
              date: `${stdaData.year}-${padWithZero(
                stdaData.month
              )}-${padWithZero(stdaData.day)}`,
              uuid_id: stdaData?.uuid ?? '',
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
      const distData = data as DistributionsToSeach | null;
      onCallBack((prev: FormDataToSeach | null) => {
        if (!prev || !prev.distributions) {
          return { ...prev, distributions: [{ id: index!, ...distData }] };
        }
        if (distData === null) {
          const newDistributions = prev.distributions.filter(
            (d) => d.id !== index
          );
          return { ...prev, distributions: newDistributions };
        }
        const existingIndex = prev.distributions.findIndex(
          (d) => d.id === index
        );
        if (existingIndex !== -1) {
          const updatedDistributions = prev.distributions
            .slice(0, existingIndex)
            .concat([{ id: index!, ...distData }]);
          return { ...prev, distributions: updatedDistributions };
        }
        return {
          ...prev,
          distributions: [...prev.distributions, { id: index!, ...distData }],
        };
      });
      break;
  }
};
