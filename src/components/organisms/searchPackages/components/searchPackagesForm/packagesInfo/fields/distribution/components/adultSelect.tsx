import {
  DistributionsPDR,
  DistributionsToSeach,
} from "@/api/packages/filterAndSearch/type";
import { SelectAtom } from "@/components/atoms";
import { useMemo } from "react";
import { noDistribution } from "../../../../lib";

export const AdultSelect = ({
  roomId,
  apiData,
  onCallBack,
  adults,
  setAdults,
}: {
  roomId: number;
  apiData: Array<DistributionsPDR>;
  adults: number[] | null;
  setAdults: React.Dispatch<React.SetStateAction<Array<number> | null>>;
  onCallBack: (data: Array<DistributionsToSeach>, nAdults: number) => void;
}) => {
  const handleSelected = (nSelected: string) => {
    const adultValue =
      nSelected.length > 0 ? Number(nSelected.split("_")[0]) : 0;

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
      console.log({ nSelected, adultValue, filteredData });
      const newData = filteredData.length > 0 ? filteredData : [noDistribution];
      onCallBack(newData, adultValue);
    }

    setAdults((prev) => {
      if (!prev) {
        let newArr = new Array(roomId).fill(0);
        newArr[roomId - 1] = adultValue;
        return newArr;
      }

      const updatedAdults = prev.slice(0, roomId - 1);
      updatedAdults.push(adultValue);

      if (updatedAdults.length === 1 && updatedAdults[0] === 0) {
        return [];
      }

      return updatedAdults;
    });
  };
  const adultList = useMemo(() => {
    const formatOption = (n: number) => `${n} adulto${n !== 1 ? "s" : ""}`;
    if (apiData?.length > 0) {
      const uniqueAdults = Array.from(
        new Set(apiData.map((item) => item.adults))
      ).sort((a, b) => a - b);
      return uniqueAdults.map((value) => ({
        value: `${value}_value`,
        option: formatOption(value),
      }));
    }

    return Array.from({ length: 5 }, (_, item) => ({
      value: `${item + 1}_value`,
      option: formatOption(item + 1),
    }));
  }, [apiData]);

  const defaultAdultSelect = (adults: number[] | null) => {
    if (!adults) return "";
    if (adults.length === 0) return "";
    if (!adults[roomId - 1]) return "";
    return `${adults![roomId - 1]}_value`;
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
      onChangeCallback={(value: string) => handleSelected(value)}
    />
  );
};
