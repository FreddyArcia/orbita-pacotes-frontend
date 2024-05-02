import { Distributions } from "@/api/packages/filterAndSearch/type";
import { GridAtom } from "@/components/atoms";
import { AdultSelect } from "./adultSelect";
import { ChildSelect } from "./childSelect";
import { useState } from "react";

export const RoomsDist = ({
  nRoom,
  apiData,
  onCallBack,
}: {
  nRoom: number;
  apiData: Array<Distributions>;
  onCallBack: (data: Array<Distributions>, nAdults: number) => void;
}) => {
  const [childSelectorData, setChildSelectorData] =
    useState<Array<Distributions> | null>(null);

  const [adults, setAdults] = useState(0);

  const handleAdultSelected = (
    data: Array<Distributions>,
    nAdults: number
  ) => {
    onCallBack(data, adults);
    setChildSelectorData(data);
    setAdults(nAdults);
  };

  const handleChildSelected = (data: Array<Distributions>) => {
    if (data[0].uuid_id === "NA") {
      onCallBack(data, adults);
    } else {
      const filteredData = data.reduce((closest, current) => {
        return !closest || current.adults < closest.adults ? current : closest;
      }, null as (typeof data)[0] | null);

      onCallBack([filteredData!], adults);
    }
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
