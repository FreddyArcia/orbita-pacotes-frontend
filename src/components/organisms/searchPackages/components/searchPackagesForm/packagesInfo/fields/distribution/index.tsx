import {
  DistributionsPDR,
  DistributionsToSeach,
  FormDataToSeach,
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

export const DistributionFieldMolecule = ({
  formData,
  dataToDistri,
  onCallBack,
  disabled,
}: {
  formData: FormDataToSeach | null;
  dataToDistri: Array<DistributionsPDR>;
  disabled: boolean;
  onCallBack: (
    data: (DistributionsToSeach & { children_ages?: Array<number> }) | null,
    index: number
  ) => void;
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [nRooms, setNRooms] = useState(1);
  const [adults, setAdults] = useState<Array<number> | null>(null);
  const [children, setChildren] = useState<Array<number> | null>(null);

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
      children_ages: selectData.children_ages,
      uuid_id: selectData.uuid_id,
    };
    setNRooms(id);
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
      setAdults(null);
      setChildren(null);
      setRoomsExtra([
        { id: 1, data: dataToDistri },
        { id: 2, data: dataToDistri },
        { id: 3, data: dataToDistri },
      ]);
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
        id="destination"
        className={"PopperAtom"}
        anchorEl={anchorEl}
        setAnchorEl={setAnchorEl}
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
              {roomsExtra?.map((item) => {
                if (item.id <= nRooms) {
                  return (
                    <GridAtom key={item.id}>
                      <RoomsDist
                        formData={formData}
                        nRoom={item.id}
                        apiData={item.data}
                        onCallBack={(data) => handleExtraRoom(data, item.id)}
                        adults={adults}
                        setAdults={setAdults}
                        children={children}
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
