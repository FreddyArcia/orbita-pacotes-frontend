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
  const { formData, roomId, apiData, adults, children } = data;

  const [childSelectorData, setChildSelectorData] =
    useState<Array<DistributionsToSeach> | null>(
      childSelector && childSelector.length > 0
        ? childSelector?.find((i) => i.id === roomId)?.data ?? null
        : null
    );

  const handleAdultSelected = (
    data: Array<DistributionsToSeach>,
    _nAdults: number
  ) => {
    setChildSelectorData(data);
    setChildSelector((prev) => {
      const newItem = { id: roomId, data: data };
      if (!prev || prev.length === 0) return [newItem];
      const existingIndex = prev.findIndex((i) => i.id === roomId);
      
      if (existingIndex !== -1) {
        const updatedDist = [
          ...prev.slice(0, existingIndex),
          ...[newItem],
          ...prev.slice(existingIndex + 1),
        ];
        return [...updatedDist];
      }

      return [...prev, newItem];
    });
    setChildren((prev) => {
      const newItem = Number(data[0].children ?? 0);
      if (!prev || prev.length === 0) return [newItem];
      const updatedChildren = [
        ...prev.slice(0, roomId - 1),
        ...[newItem],
        ...prev.slice(roomId),
      ];
      return [...updatedChildren];
    });
    onCallBack(data[0], false);
  };

  const handleChildSelected = (
    data: DistributionsToSeach
  ) => {
    onCallBack(data!, true);
  };

  return (
    <GridAtom
      style={{ width: "100%", border: "1px solid #C1C7CA", borderRadius: 8 }}
      gap={1}
      p={2}
    >
      Quarto {roomId}
      <GridAtom direction="row" gap={1} className="CustomSelectBox">
        <AdultSelect
          apiData={apiData}
          roomId={roomId}
          onCallBack={handleAdultSelected}
          adults={adults}
          setAdults={setAdults}
        />
        <ChildSelect
          formData={formData}
          apiData={childSelectorData!}
          roomId={roomId}
          onCallBack={handleChildSelected}
          children={children}
          adults={adults!}
          setChildren={setChildren}
        />
      </GridAtom>
    </GridAtom>
  );
};
