import { GridAtom, TitleAtom, AddSubtractControlAtom } from "../../../atoms";
import useAllocationInfo from "./useAllocationInfo";
import { useEffect, useState } from "react";
import { ComparatorFormData } from "../../../organisms/comparatorForm-Old";

export type AllocationInfoModuleType = {
  onChangeCallback: (distribution: Array<any>) => void | undefined;
  cleanValue: boolean;
  fieldsData: ComparatorFormData;
  repeatComparator: boolean;
};

const AllocationInfoModule = ({
  onChangeCallback,
  cleanValue,
  fieldsData,
  repeatComparator,
}: AllocationInfoModuleType) => {
  const [quantityRooms, setQuantityRooms] = useState(1);

  const { roomsCard, handleRoom } = useAllocationInfo({
    onChangeCallback,
    cleanValue,
    fieldsData,
    repeatComparator,
  });

  useEffect(() => {
    if (repeatComparator && !cleanValue) {
      setQuantityRooms(fieldsData?.distribution?.length ?? quantityRooms);
    }
  }, [repeatComparator]);

  useEffect(() => {
    if (cleanValue) {
      setQuantityRooms(0);
    }
  }, [cleanValue]);

  return (
    <GridAtom gap={3}>
      <GridAtom xs={12} style={{ margin: "0 0 10px" }}>
        <TitleAtom type="h2">Informação do Hóspede</TitleAtom>
      </GridAtom>
      <GridAtom direction="row" gap={3}>
        <AddSubtractControlAtom
          resetValue={quantityRooms}
          position={1}
          label="Quartos"
          value="rooms"
          setFunction={handleRoom}
          max={3}
          min={1}
          defaultStart={1}
          cleanValue={cleanValue}
        />
        <GridAtom direction="row" lg={12} gap={2}>
          {roomsCard()}
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default AllocationInfoModule;
