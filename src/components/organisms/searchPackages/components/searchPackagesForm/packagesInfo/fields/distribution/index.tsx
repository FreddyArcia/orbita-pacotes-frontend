import {
  DistributionsPDR,
  DistributionsToSeach,
} from "@/api/packages/filterAndSearch/type";
import {
  ButtonAtom,
  GridAtom,
  LabelAtom,
  PopperAtom,
} from "@/components/atoms";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useEffect, useState } from "react";
import "./style.css";
import { RoomsDist } from "./components/rooms";
import { AcctionsBtn } from "./components/acctionsBnt";
import { distributionsText } from "@/api/utils";
import { DistributionFieldProps } from "./type";

export const DistributionFieldMolecule = ({
  formData,
  dataToDistri,
  onCallBack,
  disabled,
}: DistributionFieldProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [nRooms, setNRooms] = useState(1);
  const [adults, setAdults] = useState<Array<number> | null>(null);
  const [children, setChildren] = useState<Array<number> | null>(null);

  // const [dataDistRoom2, setDataDistRoom2] = useState(dataToDistri);
  // const [dataDistRoom3, setDataDistRoom3] = useState(dataToDistri);

  const [childSelector, setChildSelector] = useState<Array<{
    id: number;
    data: Array<DistributionsToSeach>;
  }> | null>(null);

  const [roomsExtra, setRoomsExtra] = useState<Array<{
    id: number;
    data: DistributionsPDR[];
  }> | null>(null);

  const handleDestinationClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleExtraRoom = (selectData: DistributionsToSeach, id: number) => {
    const cliendData = {
      adults: selectData.adults,
      children: selectData.children,
      children_ages: selectData.children_ages ?? [],
      uuid_id: selectData.uuid_id,
    };
    // if (id == 1) {
    //   setDataDistRoom2(
    //     dataToDistri.filter((i) => i.uuid_id !== selectData.uuid_id)
    //   );
    //   setDataDistRoom3(
    //     dataToDistri.filter((i) => i.uuid_id !== selectData.uuid_id)
    //   );
    // } else if (id == 2) {
    //   setDataDistRoom3((prev) =>
    //     prev.filter((i) => i.uuid_id !== selectData.uuid_id)
    //   );
    // }

    setNRooms((prev) => (prev < id ? id : prev));
    onCallBack(cliendData, id);
  };

  const handleRemoveRoom = (id: number) => {
    onCallBack(null, id);
  };

  useEffect(() => {
    if (dataToDistri) {
      setRoomsExtra([
        { id: 1, data: dataToDistri },
        { id: 2, data: dataToDistri },
        { id: 3, data: dataToDistri },
      ]);
    }
  }, [dataToDistri]);

  useEffect(() => {
    if (!formData?.distributions) {
      setChildSelector(null);
      setNRooms(1);
      setAnchorEl(null);
      setAdults(null);
      setChildren(null);
    }
  }, [formData?.distributions]);

  return (
    <GridAtom style={{ flex: 2, minWidth: 200 }}>
      <LabelAtom important={true} disabled={disabled}>
        Distribuição
      </LabelAtom>
      <ButtonAtom
        disabled={disabled}
        className={`selectStyle ${!dataToDistri ? "disabled" : ""}`}
        endIcon={<KeyboardArrowDownIcon />}
        onClick={handleDestinationClick}
      >
        <span className="ellipsisText">
          {formData?.distributions
            ? distributionsText(
                formData?.distributions.length,
                adults,
                children
              ).text
            : "Selecionar"}
        </span>
      </ButtonAtom>
      <PopperAtom
        closeOnClickOutside={false}
        id="destination"
        className={"PopperAtom"}
        anchorEl={anchorEl}
        setAnchorEl={setAnchorEl}
        placement="top"
      >
        <GridAtom p={4} style={{ width: "83vw", maxWidth: 390 }}>
          <AcctionsBtn
            nRooms={nRooms}
            setNRooms={setNRooms}
            onClick={handleDestinationClick}
            setAdults={setAdults}
            setChildren={setChildren}
            handleRemoveRoom={handleRemoveRoom}
          >
            <GridAtom gap={2}>
              {roomsExtra?.map((item, index) => {
                if (item.id <= nRooms) {
                  return (
                    <GridAtom key={`${item.id}_${index + 1}`}>
                      <RoomsDist
                        data={{
                          formData,
                          nRoom: item.id,
                          apiData: item.data,
                          adults,
                          children,
                        }}
                        childSelector={childSelector}
                        setChildSelector={setChildSelector}
                        onCallBack={(data) => handleExtraRoom(data, item.id)}
                        setAdults={setAdults}
                        setChildren={setChildren}
                      />
                    </GridAtom>
                  );
                }
              })}
            </GridAtom>
          </AcctionsBtn>
        </GridAtom>
      </PopperAtom>
    </GridAtom>
  );
};
