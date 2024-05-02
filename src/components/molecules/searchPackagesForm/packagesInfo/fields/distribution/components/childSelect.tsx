import { Distributions } from "@/api/packages/filterAndSearch/type";
import { SelectAtom } from "@/components/atoms";
import { useEffect, useMemo, useState } from "react";

export const ChildSelect = ({
  apiData,
  onCallBack,
}: {
  nRoom: number;
  apiData: Array<Distributions>;
  onCallBack: (data: any) => void;
}) => {
  const [cleanValue, setCleanValue] = useState(false);

  const childList = useMemo(() => {
    const formatOption = (n: number) => `${n} criança${n !== 1 ? "s" : ""}`;

    const maxFromData = apiData?.reduce((max, item) => {
      if (item && item.children > max) {
        return item.children;
      }
      return max;
    }, 0);

    const maxChild = maxFromData ? maxFromData : 4;

    if (!maxChild) {
      return null;
    }
    const listOption = Array.from({ length: maxChild }, (_, i) => ({
      value: i + 1,
      option: formatOption(i + 1),
    }));
    return listOption;
  }, [apiData]);

  const handleSelected = (nSelected: number) => {
    if (apiData[0].uuid_id === "NA") {
      onCallBack([
        {
          adults: apiData[0].adults,
          children: nSelected,
          uuid_id: "NA",
          serial_id: 0,
          request_time: "",
          children_max_age: 11,
          children_min_age: 0,
          product_serial_id: 0,
        },
      ]);
    } else {
      const filteredData = apiData?.filter(
        (distribution) => distribution?.children! === nSelected
      );
      onCallBack(filteredData);
    }
  };

  useEffect(() => {
    setCleanValue(true);
    const timer = setTimeout(() => {
      setCleanValue(false);
    }, 0);

    return () => clearTimeout(timer);
  }, [apiData]);

  if (!childList) {
    return (
      <SelectAtom
        disabled={true}
        options={[{ option: "", value: "NA" }]}
        placeholder="0 crianças"
      />
    );
  }

  return (
    <SelectAtom
      options={childList!}
      placeholder="0 criança"
      cleanValue={cleanValue}
      onChangeCallback={handleSelected}
    />
  );
};
