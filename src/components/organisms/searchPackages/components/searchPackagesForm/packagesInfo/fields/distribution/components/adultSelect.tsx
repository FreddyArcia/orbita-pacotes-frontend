import {
  DistributionsPDR,
  DistributionsToSeach,
} from "@/api/packages/filterAndSearch/type";
import { SelectAtom } from "@/components/atoms";
import { useMemo } from "react";
import { noDistribution } from "../../../../lib";

export const AdultSelect = ({
  nRoom,
  apiData,
  onCallBack,
  adults,
  setAdults,
}: {
  nRoom: number;
  apiData: Array<DistributionsPDR>;
  adults: number[] | null;
  setAdults: React.Dispatch<React.SetStateAction<Array<number> | null>>;
  onCallBack: (data: Array<DistributionsToSeach>, nAdults: number) => void;
}) => {
  const handleSelected = (nSelected: string) => {
    const adultValue = Number(nSelected.split("_")[0]);

    if (apiData.length === 0) {
      const newData =
        adultValue === 0
          ? [{ ...noDistribution, adults: adultValue, children: 0 }]
          : [{ ...noDistribution, adults: adultValue }];
      onCallBack(newData, adultValue);
    } else {
      const filteredData = apiData.filter(
        (distribution) => distribution?.adults! === adultValue
      );
      onCallBack(filteredData, adultValue);
    }

    setAdults((prev) => {
      if (!prev) {
        let newArr = new Array(nRoom).fill(0);
        newArr[nRoom - 1] = adultValue;
        return newArr;
      }

      const updatedAdults = prev.slice(0, nRoom - 1);
      updatedAdults.push(adultValue);

      if (updatedAdults.length === 1 && updatedAdults[0] === 0) {
        return [];
      }

      return updatedAdults;
    });
  };
  const adultList = useMemo(() => {
    const formatOption = (n: number) => `${n} adulto${n !== 1 ? "s" : ""}`;
    console.log("[adultList]", {
      apiData,
      nRoom,
      adults,
    });
    if (apiData?.length > 0) {
      const uniqueAdults = Array.from(
        new Set(apiData.map((item) => item.adults))
      ).sort((a, b) => a - b);
      return uniqueAdults.map((value) => ({
        value: `${value}_value`,
        option: formatOption(value),
      }));
    }

    return Array.from({ length: 6 }, (_, item) => ({
      value: `${item + 1}_value`,
      option: formatOption(item + 1),
    }));
  }, [apiData]);

  const defaultAdultSelect = (adults: number[] | null) => {
    console.log("[defaultAdultSelect]", {adults, nRoom});
    if (!adults) return "";
    if (adults.length === 0) return "";
    if (!adults[nRoom - 1]) return "";
    return `${adults![nRoom - 1]}_value`;
  };

  if (!adultList) {
    return;
  }

  return (
    <SelectAtom
      variant="listStyle"
      name="adults"
      defaultValue={defaultAdultSelect(adults)}
      options={adultList}
      placeholder={"Selecionar"}
      onChangeCallback={handleSelected}
    />
  );
};
