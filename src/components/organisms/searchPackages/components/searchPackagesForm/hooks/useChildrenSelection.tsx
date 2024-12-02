import { DistributionsToSeach } from "@/api/packages/filterAndSearch/type";
import { useMemo } from "react";

export const useChildrenSelection = ({
  apiData,
  adults,
  nRoom,
  children,
  setChildren,
  onCallBack,
}: {
  apiData: Array<DistributionsToSeach>; // Usa los tipos correctos
  adults: number[];
  nRoom: number;
  children: number[] | null;
  setChildren: React.Dispatch<React.SetStateAction<Array<number> | null>>;
  onCallBack: (data: DistributionsToSeach) => void; // Usa los tipos correctos
}) => {
  const nChildren = useMemo(
    () => (children ? children[nRoom - 1] : 0),
    [children, nRoom]
  );

  const childList = useMemo(() => {
    const formatOption = (n: number) => `${n} criança${n !== 1 ? "s" : ""}`;
    if (apiData?.length > 0) {
      const uniqueChildren = Array.from(
        new Set(apiData.map((item) => Number(item.children)))
      ).sort((a, b) => a - b);

      return uniqueChildren
        .filter((i) => i !== 0)
        .map((value) => ({
          value: `${value}_value`,
          option: formatOption(value),
        }));
    }

    return Array.from({ length: 4 }, (_, i) => ({
      value: `${i + 1}_value`,
      option: formatOption(i + 1),
    }));
  }, [apiData]);

  const handleSelected = (nSelected: string) => {
    const childValue = Number(nSelected.split("_")[0]);

    setChildren((prev) => {
      if (!prev || prev.length === 0) return [childValue];
      const updatedChildren = [
        ...prev.slice(0, nRoom - 1),
        childValue,
        ...prev.slice(nRoom),
      ];
      return updatedChildren;
    });

    const adultsCount = adults ? adults[nRoom - 1] : 0;
    const filteredData = apiData?.find((item) => item.children === childValue);
    onCallBack({
      adults: adultsCount,
      children: childValue,
      children_ages: Array(childValue).fill(0),
      uuid_id: filteredData?.uuid_id ?? "",
    });
  };

  return { nChildren, childList, handleSelected };
};
