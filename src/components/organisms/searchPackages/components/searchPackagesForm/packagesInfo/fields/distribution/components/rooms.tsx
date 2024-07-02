import {
  DistributionsPDR,
  DistributionsToSeach,
  FormDataToSeach,
} from "@/api/packages/filterAndSearch/type";
import { GridAtom } from "@/components/atoms";
import { AdultSelect } from "./adultSelect";
import { ChildSelect } from "./childSelect";
import { useState } from "react";

export const RoomsDist = ({
  formData,
  nRoom,
  apiData,
  onCallBack,
  adults,
  setAdults,
  children,
  setChildren,
}: {
  formData: FormDataToSeach | null;
  nRoom: number;
  apiData: Array<DistributionsPDR>;
  adults: number[] | null;
  setAdults: React.Dispatch<React.SetStateAction<Array<number> | null>>;
  children: number[] | null;
  setChildren: React.Dispatch<React.SetStateAction<Array<number> | null>>;
  onCallBack: (
    selectData: DistributionsToSeach & { children_ages?: Array<number> },
    isChildSelect: boolean
  ) => void;
}) => {
  const [childSelectorData, setChildSelectorData] =
    useState<Array<DistributionsToSeach> | null>(null);

  const handleAdultSelected = (
    data: Array<DistributionsToSeach>,
    _nAdults: number
  ) => {
    // console.log("[handleAdultSelected]", data, nAdults);
    setChildSelectorData(data);
    setChildren((prev) => {
      if (!prev) {
        console.log("[handleAdultSelected setChildren !prev]", data);
        let newArr = new Array(nRoom).fill(0);
        newArr[nRoom - 1] = "NA";
        return newArr;
      }
      // console.log("[handleAdultSelected setChildren prev]", data);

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
      <GridAtom direction="row" gap={1} nameClass="CustomSelectBox">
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
