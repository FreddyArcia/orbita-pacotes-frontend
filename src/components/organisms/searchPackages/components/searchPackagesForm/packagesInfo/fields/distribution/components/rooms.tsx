import { DistributionsToSeach } from "@/api/packages/filterAndSearch/type";
import { GridAtom } from "@/components/atoms";
import { AdultSelect } from "./adultSelect";
import { ChildSelect } from "./childSelect";
import { useState } from "react";
import { RoomsDistProps } from "../type";

export const RoomsDist = ({
  data,
  setAdults,
  setChildren,
  onCallBack,
  setChildSelector,
  childSelector,
}: RoomsDistProps) => {
  const { formData, nRoom, apiData, adults, children } = data;

  const [childSelectorData, setChildSelectorData] =
    useState<Array<DistributionsToSeach> | null>(
      childSelector && childSelector.length > 0
        ? childSelector?.find((i) => i.id === nRoom)?.data ?? null
        : null
    );

  const handleAdultSelected = (
    data: Array<DistributionsToSeach>,
    _nAdults: number
  ) => {
    setChildSelectorData(data);
    setChildSelector((prev) => {
      const newItem = { id: nRoom, data: data };

      if (!prev || prev.length === 0) return [newItem];
      console.log({prev})

      const existingIndex = prev.findIndex((i) => i.id === nRoom);

      if (existingIndex !== -1) {
        const updatedDist = [
          ...prev.slice(0, existingIndex),
          ...[newItem],
          ...prev.slice(existingIndex + 1),
        ];
        return [ ...updatedDist ];
      }

      return [...prev, newItem];
    });
    setChildren((prev) => {
      if (!prev) {
        let newArr = new Array(nRoom).fill(0);
        newArr[nRoom - 1] = ""; // "NA"
        return newArr;
      }

      const updatedChildren = prev.slice(0, nRoom - 1);
      updatedChildren.push(data[0].children as number);

      if (updatedChildren.length === 1 && updatedChildren[0] === 0) {
        return [];
      }

      return updatedChildren;
    });
    onCallBack(data[0], false);
  };

  const handleChildSelected = (
    data: DistributionsToSeach & { children_ages?: Array<number> }
  ) => {
    onCallBack(data!, true);
  };

  return (
    <GridAtom
      style={{ width: "100%", border: "1px solid #C1C7CA", borderRadius: 8 }}
      gap={1}
      p={2}
    >
      Quarto {nRoom}
      <GridAtom direction="row" gap={1} className="CustomSelectBox">
        <AdultSelect
          apiData={apiData}
          nRoom={nRoom}
          onCallBack={handleAdultSelected}
          adults={adults}
          setAdults={setAdults}
        />
        <ChildSelect
          formData={formData}
          apiData={childSelectorData!}
          nRoom={nRoom}
          onCallBack={handleChildSelected}
          children={children}
          adults={adults!}
          setChildren={setChildren}
        />
      </GridAtom>
    </GridAtom>
  );
};
