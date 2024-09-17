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
  const adultList = useMemo(() => {
    const formatOption = (n: number) => `${n} adulto${n !== 1 ? "s" : ""}`;

    if (apiData.length > 0) {
      // Obtener valores únicos de `adults` desde `apiData`
      const uniqueAdults = Array.from(
        new Set(apiData.map((item) => item.adults))
      ).sort((a, b) => a - b); // Ordenar de menor a mayor

      // Crear lista de opciones formateadas
      return uniqueAdults.map((value) => ({
        value,
        option: formatOption(value),
      }));
    }

    return Array.from({ length: 6 }, (_, i) => ({
      value: i + 1,
      option: formatOption(i + 1),
    }));
  }, [apiData]);

  const handleSelected = (nSelected: number | string) => {
    const value: number =
      nSelected === "" ? 0 : nSelected === "NA" ? 0 : (nSelected as number);
    if (apiData.length === 0) {
      const newData =
        value === 0
          ? [{ ...noDistribution, adults: value, children: 0 }]
          : [{ ...noDistribution, adults: value }];
      onCallBack(newData, value);
    } else {
      const filteredData = apiData.filter(
        (distribution) => distribution?.adults! === value
      );
      onCallBack(filteredData, value);
    }

    setAdults((prev) => {
      if (!prev) {
        let newArr = new Array(nRoom).fill(0);
        newArr[nRoom - 1] = value;
        return newArr;
      }

      const updatedAdults = prev.slice(0, nRoom - 1);
      updatedAdults.push(value);

      if (updatedAdults.length === 1 && updatedAdults[0] === 0) {
        return [];
      }

      return updatedAdults;
    });
  };

  if (!adultList) {
    return;
  }

  return (
    <SelectAtom
      variant="listStyle"
      name="adults"
      defaultValue={!!adults ? adults![nRoom - 1]?.toString() : ""}
      options={adultList}
      placeholder="Selecionar"
      onChangeCallback={handleSelected}
    />
  );
};
