import { Distributions } from "@/api/packages/filterAndSearch/type";
import { SelectAtom } from "@/components/atoms";
import { useMemo } from "react";

export const AdultSelect = ({
  apiData,
  onCallBack,
}: {
  nRoom: number;
  apiData: Array<Distributions>;
  onCallBack: (data: any) => void;
}) => {
  const adultList = useMemo(() => {
    const formatOption = (n: number) => `${n} adulto${n !== 1 ? "s" : ""}`;

    const maxFromData = apiData?.reduce((max, item) => {
      if (item && item.adults > max) {
        return item.adults;
      }
      return max;
    }, 0);

    const maxAdults = maxFromData > 0 ? maxFromData : 6;
    return Array.from({ length: maxAdults }, (_, i) => ({
      value: i + 1,
      option: formatOption(i + 1),
    }));
  }, [apiData]);

  const handleSelected = (nSelected: number) => {
    if (!apiData) {
      onCallBack(null);
    } else {
      const filteredData = apiData.filter(
        (distribution) => distribution?.adults! >= nSelected
      );
      onCallBack(filteredData);
    }
  };
  if (!adultList) {
    return;
  }

  return (
    <SelectAtom
      options={adultList}
      placeholder="0 adultos"
      onChangeCallback={handleSelected}
    />
  );
};
