import {
  ButtonAtom,
  GridAtom,
  LabelAtom,
  PopperAtom,
} from "@/components/atoms";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useState } from "react";
import "./style.css";
import { RoomsDist } from "./components/rooms";
import { AcctionsBtn } from "./components/acctionsBnt";
import { DistributionFieldProps } from "./type";
import { useDistFieldMolecule } from "../../../hooks/useDistFieldMolecule";

export const DistributionFieldMolecule = (props: DistributionFieldProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { formData, dataToDistri, disabled } = props;
  const { stateData, setStates, useHandles } = useDistFieldMolecule({
    ...props,
    anchorEl,
    setAnchorEl,
  });

  const { nRoom, adults, children, childSelector, valueToPrint } = stateData;
  const { setNRoom, setAdults, setChildren, setChildSelector } = setStates;
  const { updateRoom, removeRoom, saveData, handleOpen } = useHandles;

  return (
    <GridAtom style={{ flex: 2, minWidth: 200 }}>
      <LabelAtom important={true} disabled={disabled}>
        Distribuição
      </LabelAtom>
      <ButtonAtom
        disabled={disabled}
        className={`selectStyle ${!dataToDistri ? "disabled" : ""}`}
        endIcon={<KeyboardArrowDownIcon />}
        onClick={handleOpen}
      >
        <span className="ellipsisText">{valueToPrint}</span>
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
            nRoom={nRoom}
            setNRoom={setNRoom}
            setAdults={setAdults}
            setChildren={setChildren}
            onClick={saveData}
            handleRemoveRoom={removeRoom}
          >
            <GridAtom gap={2}>
              {Array.from({ length: nRoom })?.map((_, index) => {
                return (
                  <GridAtom key={`Room_${index + 1}`}>
                    <RoomsDist
                      data={{
                        formData,
                        roomId: index + 1,
                        apiData: dataToDistri,
                        adults,
                        children,
                      }}
                      childSelector={childSelector}
                      setChildSelector={setChildSelector}
                      onCallBack={(data) => {
                        updateRoom(data, index + 1);
                      }}
                      setAdults={setAdults}
                      setChildren={setChildren}
                    />
                  </GridAtom>
                );
              })}
            </GridAtom>
          </AcctionsBtn>
        </GridAtom>
      </PopperAtom>
    </GridAtom>
  );
};
