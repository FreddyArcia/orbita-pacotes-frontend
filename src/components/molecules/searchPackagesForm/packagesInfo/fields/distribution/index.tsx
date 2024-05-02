import { Distributions } from "@/api/packages/filterAndSearch/type";
import {
  ButtonAtom,
  GridAtom,
  LabelAtom,
  PopperAtom,
  SelectAtom,
} from "@/components/atoms";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import AddIcon from "@mui/icons-material/Add";
import { useMemo, useState } from "react";
import "./style.css";

export const DistributionFieldMolecule = ({
  dataToDistri,
}: {
  dataToDistri: Array<Distributions>;
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const [rooms, setRooms] = useState(1);

  const handleDestinationClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleMoreRoom = () => {
    if (rooms < 3) {
      setRooms(rooms + 1);
    }
  };
  const adultList = useMemo(() => {
    const uniqueItems = new Map();
    dataToDistri?.forEach((item: Distributions) => {
      if (!uniqueItems.has(item.adults)) {
        uniqueItems.set(item.adults, {
          value: item.adults,
          option: `${item.adults} adulto${item.adults !== 1 ? "s" : ""}`,
        });
      }
    });
    return Array.from(uniqueItems.values());
  }, [dataToDistri]);

  const childList = useMemo(() => {
    const uniqueItems = new Map();
    dataToDistri?.forEach((item: Distributions) => {
      if (!uniqueItems.has(item.children)) {
        uniqueItems.set(item.children, {
          value: item.children,
          option: `${item.children} criança${item.children !== 1 ? "s" : ""}`,
        });
      }
    });
    return Array.from(uniqueItems.values());
  }, [dataToDistri]);

  const ItemComponent = ({ n }: { n: number }) => {
    return (
      <GridAtom
        style={{ width: "100%", border: "1px solid #C1C7CA", borderRadius: 8 }}
        gap={1}
        p={2}
      >
        Quarto {n}
        <GridAtom direction="row" gap={1} nameClass="CustomSelectBox">
          <SelectAtom
            options={adultList!}
            defaultValue={`${dataToDistri[0].adults}`}
          />
          <SelectAtom
            options={childList!}
            defaultValue={`${dataToDistri[0].adults}`}
          />
        </GridAtom>
      </GridAtom>
    );
  };

  const renderRoom = [];

  for (let i = 0; i < rooms; i++) {
    renderRoom.push(<ItemComponent key={i} n={i + 1} />);
  }

  return (
    <GridAtom style={{ flex: 2, minWidth: 200 }}>
      <LabelAtom htmlFor="distribution" important={true} disabled={!dataToDistri}>
        Distribuição
      </LabelAtom>
      <ButtonAtom
        className={`selectStyle ${!dataToDistri ? 'disabled' : ''}`}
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
            {renderRoom}
            <ButtonAtom onClick={handleMoreRoom} variant="outlined" style={{width: '100%'}}>
              Guardar
            </ButtonAtom>
          </GridAtom>
        </GridAtom>
      </PopperAtom>
    </GridAtom>
  );
};
