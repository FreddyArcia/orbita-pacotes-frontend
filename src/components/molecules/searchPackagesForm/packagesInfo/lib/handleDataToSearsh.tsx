import { OptionAuto } from "../fields/destination/components/autocomplete/AutocompleteAtom";
import { DistributionsData, FormDataToSeach, StartingDayData as DayData, SwitchData } from "../type";

export const handleDataToSearsh = (
    onCallBack: React.Dispatch<React.SetStateAction<FormDataToSeach | null>>,
    data: SwitchData,
    field: string,
    index?: number,
  ) => {
    switch (field) {
      case "PACK":
        const packData = data as OptionAuto;
        onCallBack((prev: FormDataToSeach | null) => {
          return {
            ...prev!,
            package_details: {
              uuid_id: packData.uuid_id,
            },
          };
        });
        break;
      case "EXPO":
        const expoData = data as DayData;
        onCallBack((prev: FormDataToSeach | null) => {
          return {
            ...prev!,
            check_in_dates: {
              ...prev!.check_in_dates,
              data: `${expoData.day}-${expoData.month}-${expoData.year}`,
              uuid_id: expoData?.uuid ?? "",
            },
          };
        });
        break;
      case "STDA":
        const stdaData = data as DayData;
        onCallBack((prev: FormDataToSeach | null) => {
          return {
            ...prev!,
            check_in_dates: {
              ...prev!.check_in_dates,
              data: `${stdaData.day}-${stdaData.month}-${stdaData.year}`,
              uuid_id: stdaData?.uuid ?? "",
            },
          };
        });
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
        const distData = data as DistributionsData | null;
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