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
  setUpdatingData,
}: DistributionFieldProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [nRooms, setNRooms] = useState(1);
  const [adults, setAdults] = useState<Array<number> | null>(null);
  const [children, setChildren] = useState<Array<number> | null>(null);

  const [prevDistrib, setPrevDistrib] = useState<DistributionsToSeach[] | null>(
    null
  );

  const [childSelector, setChildSelector] = useState<Array<{
    id: number;
    data: Array<DistributionsToSeach>;
  }> | null>(null);

  const [roomsExtra, setRoomsExtra] = useState<Array<{
    id: number;
    data: DistributionsPDR[];
  }> | null>(null);

  const handleDestinationClick = (event: React.MouseEvent<HTMLElement>) => {
    console.log("handleDestinationClick", prevDistrib);
    onCallBack(prevDistrib, nRooms);
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleExtraRoom = (selectData: DistributionsToSeach, id: number) => {
    const newData = {
      id: id,
      adults: selectData.adults,
      children: selectData.children,
      children_ages: selectData.children_ages ?? [],
      uuid_id: selectData.uuid_id,
    };

    setNRooms((prev) => (prev < id ? id : prev));
    setPrevDistrib((prev) => {
      if (!prev) return [newData];
      const prevIndex = prev.findIndex((d) => d.id === nRooms);

      const updateDistrib = [
        ...prev.slice(0, prevIndex),
        ...[newData],
        ...prev.slice(prevIndex + 1),
      ];

      return [...updateDistrib];
    });
    //onCallBack(newData, id);
  };

  const handleRemoveRoom = (id: number) => {
    setPrevDistrib((prev) => {
      if (!prev) return prev;
      const updateDistrib = prev.filter((d) => d.id === id - 1);
      return [...updateDistrib];
    });
    //onCallBack(null, id);
  };

  useEffect(() => {
    setUpdatingData(!!anchorEl);
  }, [anchorEl]);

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
