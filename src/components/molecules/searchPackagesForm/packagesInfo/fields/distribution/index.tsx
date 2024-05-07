import { Distributions } from "@/api/packages/filterAndSearch/type";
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
import { noDistribution } from "../../../lib/noDistribution";
import { FormDataToSeach } from "../../type";
import { handleLabelDistText } from "@/api/utils";

export const DistributionFieldMolecule = ({
  formData,
  dataToDistri,
  onCallBack,
}: {
  formData: FormDataToSeach | null;
  dataToDistri: Array<Distributions>;
  onCallBack: (
    data: (Distributions & { children_age?: Array<number> }) | null,
    index: number
  ) => void;
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [nRooms, setNRooms] = useState(1);
  const [adults, setAdults] = useState<Array<number> | null>(null);
  const [children, setChildren] = useState<Array<number> | null>(null);

  const [roomsExtra, setRoomsExtra] = useState([
    { id: 1, data: dataToDistri?.length > 0 ? dataToDistri : [noDistribution] },
    { id: 2, data: dataToDistri?.length > 0 ? dataToDistri : [noDistribution] },
  ]);

  const handleDestinationClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleFirstRoom = (
    selectData: Distributions,
    _isChildSelect: boolean
  ) => {
    setNRooms(1);
    onCallBack(selectData, 1);
    const newData = dataToDistri.filter((item: Distributions) => {
      return item !== selectData;
    });

    setRoomsExtra([
      { id: 1, data: dataToDistri ?? newData },
      { id: 2, data: dataToDistri ?? newData },
    ]);
  };

  const handleExtraRoom = (selectData: Distributions, id: number) => {
    setNRooms(id + 1);
    onCallBack(selectData, id + 1);

    if (dataToDistri.length > 0) {
      setRoomsExtra((pre) => {
        return pre.map((item) => {
          if (item.id === id + 1) {
            const newData = item.data.filter((item: Distributions) => {
              return item !== selectData;
            });
            return { id: id + 1, data: dataToDistri ?? newData };
          }
          return item;
        });
      });
    }
  };

  const handleRemoveRoom = (id: number) => {
    onCallBack(null, id)
  }

  useEffect(() => {
    if (children) console.log("[children]", children);
  }, [children]);

  return (
    <GridAtom style={{ flex: 2, minWidth: 200 }}>
      <LabelAtom
        htmlFor="distribution"
        important={true}
        disabled={!dataToDistri}
      >
        Distribuição
      </LabelAtom>
      <ButtonAtom
        className={`selectStyle ${!dataToDistri ? "disabled" : ""}`}
        endIcon={<KeyboardArrowDownIcon />}
        onClick={handleDestinationClick}
        aria-describedby={"destination"}
        variant="outlined"
      >
        <span className="ellipsisText">
          {formData?.distributions
            ? handleLabelDistText(formData?.distributions, adults, children)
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
              <RoomsDist
                formData={formData}
                nRoom={1}
                apiData={dataToDistri}
                onCallBack={handleFirstRoom}
                adults={adults}
                setAdults={setAdults}
                children={children}
                setChildren={setChildren}
              />
              {roomsExtra?.map((item) => {
                if (item.id <= nRooms - 1) {
                  return (
                    <GridAtom key={item.id}>
                      <RoomsDist
                        formData={formData}
                        nRoom={item.id + 1}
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
