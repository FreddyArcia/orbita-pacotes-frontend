import { useEffect, useMemo, useState } from "react";
import { ChildSelectProps } from "../packagesInfo/fields/distribution/type";

export const useChildrenSelection = ({
  formData,
  apiData,
  adults,
  roomId,
  children,
  onCallBack,
  setChildren,
}: ChildSelectProps) => {
  const [childAges, setChildAges] = useState<Array<number>>([]);

  const nChildren = useMemo(() => {
    return children ? children[roomId - 1] : 0;
  }, [children]);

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
  }, [apiData, adults, roomId]);

  const pushData = (nSelected: number, arrayChildAges: Array<number>) => {
    const filteredData = apiData?.find(
      (distribution) => distribution.children === nSelected
    );
    onCallBack({
      adults: !adults ? 0 : adults[roomId - 1],
      children: nSelected,
      children_ages: arrayChildAges ?? [],
      uuid_id: filteredData?.uuid_id ?? "",
    });
  };

  const handleSelected = (nSelected: string) => {
    const childValue = Number(nSelected.split("_")[0]);
    const currentInx = roomId - 1;

    let updatedChildAges = [...childAges];

    if (childValue < updatedChildAges.length) {
      updatedChildAges = updatedChildAges.slice(0, childValue);
    } else if (childValue > updatedChildAges.length) {
      while (updatedChildAges.length < childValue) {
        updatedChildAges.push(0);
      }
    }

    if (JSON.stringify(updatedChildAges) !== JSON.stringify(childAges)) {
      setChildAges(updatedChildAges);
    }

    pushData(childValue, updatedChildAges ?? []);

    setChildren((prev) => {
      if (!prev || prev.length === 0) return [childValue];
      const updatedChildren = [
        ...prev.slice(0, currentInx),
        childValue,
        ...prev.slice(roomId),
      ];
      return updatedChildren;
    });
  };

  useEffect(() => {
    if (!adults || !adults[roomId - 1]) {
      handleSelected("0_value");
    }
  }, [nChildren, adults]);

  useEffect(() => {
    if (formData && formData.distributions) {
      const currentDist = formData.distributions.find((d) => d.id === roomId);
      console.log("[currentDist]", { roomId, currentDist });
      setChildAges(currentDist?.children_ages ?? []);
    }
  }, [formData]);

  return {
    childList,
    childAges,
    nChildren,
    setChildAges,
    pushData,
    handleSelected,
  };
};
