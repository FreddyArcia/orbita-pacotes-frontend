import { Distributions } from "@/api/packages/filterAndSearch/type";
import { GridAtom } from "@/components/atoms";
import { AdultSelect } from "./adultSelect";
import { ChildSelect } from "./childSelect";
import { useState } from "react";

export const ItemComponent = ({
  nRoom,
  apiData,
}: {
  nRoom: number;
  apiData: Array<Distributions>;
}) => {
  const [childSelectorData, setChildSelectorData] =
    useState<Array<Distributions> | null>(null);

  const handleAdultSelected = (data: Array<Distributions> | null) => {
    setChildSelectorData(data)
  };

  const handleChildSelected = (data: any) => {
    console.log("handleDataSelected", data);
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
        />
        <ChildSelect
          apiData={childSelectorData!}
          nRoom={nRoom}
          onCallBack={handleChildSelected}
        />
      </GridAtom>
    </GridAtom>
  );
};
