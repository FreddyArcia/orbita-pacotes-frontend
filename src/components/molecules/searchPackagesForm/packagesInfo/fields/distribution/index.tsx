import { Distributions } from "@/api/packages/filterAndSearch/type";
import {
  ButtonAtom,
  GridAtom,
  LabelAtom,
  PopperAtom,
} from "@/components/atoms";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import AddIcon from "@mui/icons-material/Add";
import { useState } from "react";
import "./style.css";
import { ItemComponent } from "./components/rooms";

export const DistributionFieldMolecule = ({
  dataToDistri,
}: {
  dataToDistri: Array<Distributions>;
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [nRooms, setNRooms] = useState(1);

  const handleDestinationClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleMoreRoom = () => {
    if (nRooms < 3) setNRooms(nRooms + 1);
  };

  const renderRoom = [];

  for (let i = 0; i < nRooms; i++) {
    renderRoom.push(
      <ItemComponent key={i} nRoom={i + 1} apiData={dataToDistri} />
    );
  }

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
        <GridAtom p={2} style={{ width: "100vw", maxWidth: 390 }}>
          <GridAtom>
            <ButtonAtom
              className="linkStyle"
              onClick={handleMoreRoom}
              startIcon={<AddIcon />}
            >
              <strong>Quarto</strong>
            </ButtonAtom>
          </GridAtom>
          <GridAtom p={2} gap={2}>
            <ItemComponent nRoom={nRooms} apiData={dataToDistri} />
            <ButtonAtom
              onClick={handleMoreRoom}
              variant="outlined"
              style={{ width: "100%" }}
            >
              Guardar
            </ButtonAtom>
          </GridAtom>
        </GridAtom>
      </PopperAtom>
    </GridAtom>
  );
};
