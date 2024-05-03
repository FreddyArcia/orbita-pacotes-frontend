import { Distributions } from "@/api/packages/filterAndSearch/type";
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
export const DistributionFieldMolecule = ({
  dataToDistri,
  onCallBack,
}: {
  dataToDistri: Array<Distributions>;
  onCallBack: (data: Distributions | null) => void;
}) => {
  const wd = [
    {
      adults: 0,
      children: 0,
      uuid_id: "NA",
      serial_id: 0,
      request_time: "",
      children_max_age: 11,
      children_min_age: 0,
      product_serial_id: 0,
    },
  ];
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [nRooms, setNRooms] = useState(1);
  const [roomsExtra, setRoomsExtra] = useState([
    { id: 1, data: dataToDistri?.length > 0 ? dataToDistri : wd },
    { id: 2, data: dataToDistri?.length > 0 ? dataToDistri : wd },
  ]);

  const handleDestinationClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleFirstRoom = (selectData: Array<Distributions>) => {

    const filteredData = selectData.reduce((closest, current) => {
      return !closest || current.adults < closest.adults ? current : closest;
    }, null as (typeof selectData)[0] | null);

    setNRooms(1)
    onCallBack(filteredData);

    const newData = dataToDistri.filter((item: Distributions) => {
      return item !== filteredData;
    });
    setRoomsExtra([
      { id: 1, data: newData },
      { id: 2, data: newData },
    ]);
  };

  const handleExtraRoom = (selectData: Array<Distributions>, id: number) => {
    const filteredData = selectData.reduce((closest, current) => {
      return !closest || current.adults < closest.adults ? current : closest;
    }, null as (typeof selectData)[0] | null);

    setNRooms(id + 1)
    onCallBack(filteredData);

    if (dataToDistri.length > 0) {
      setRoomsExtra((pre) => {
        return pre.map((item) => {
          if (item.id === id + 1) {
            const newData = item.data.filter((item: Distributions) => {
              return item !== filteredData;
            });
            return { id: id + 1, data: newData };
          }
          return item;
        });
      });
    } else {
    }
  };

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
        <span className="ellipsisText">Selecionar</span>
      </ButtonAtom>
      <PopperAtom
        id="destination"
        className={"PopperAtom"}
        anchorEl={anchorEl}
        setAnchorEl={setAnchorEl}
      >
        <GridAtom p={4} style={{ width: "100vw", maxWidth: 390 }}>
          <AcctionsBtn nRooms={nRooms} setNRooms={setNRooms}>
            <GridAtom gap={2}>
              <RoomsDist
                nRoom={1}
                apiData={dataToDistri}
                onCallBack={handleFirstRoom}
              />
              {roomsExtra?.map((item) => {
                if (item.id <= nRooms - 1) {
                  return (
                    <GridAtom key={item.id}>
                      <RoomsDist
                        nRoom={item.id + 1}
                        apiData={item.data}
                        onCallBack={(data) => handleExtraRoom(data, item.id)}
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
