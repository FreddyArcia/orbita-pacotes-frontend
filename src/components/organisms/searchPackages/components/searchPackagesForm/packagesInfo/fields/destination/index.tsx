import { useState } from "react";
import {
  ButtonAtom,
  GridAtom,
  LabelAtom,
  PopperAtom,
  TabViewAtom,
} from "@/components/atoms";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { FormHelperText } from "@mui/material";
import { BodyList } from "./bodyList";
import { HeaderList } from "./headerList";
import { Continent, Destinations } from "@/api/packages/filterAndSearch/type";
import "./style.css";

interface DestinationFieldMoleculePropIt {
  error: boolean;
  value: Destinations | null;
  fullValue: Array<Continent>;
  onCallBack: (data: Destinations) => void;
}

export const DestinationFieldMolecule = ({
  error,
  value,
  fullValue,
  onCallBack,
}: DestinationFieldMoleculePropIt) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [listValue, setListValue] = useState(0);

  const handleDestinationClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleListChange = (_event: React.SyntheticEvent, newValue: number) => {
    setListValue(newValue);
  };

  return (
    <GridAtom style={{ flex: 1, minWidth: 200 }}>
      <LabelAtom htmlFor="destination" important={true}>
        Destino
      </LabelAtom>
      <ButtonAtom
        adVariant="selectStyle"
        endIcon={<KeyboardArrowDownIcon />}
        onClick={handleDestinationClick}
        aria-describedby={"destination"}
      >
        <span className="ellipsisText">
          {value?.destination_name ?? "Selecionar"}
        </span>
      </ButtonAtom>
      {error && !value && (
        <FormHelperText style={{ color: "rgb(211, 47, 47)" }}>
          Error
        </FormHelperText>
      )}
      <PopperAtom
        closeOnClickOutside={true}
        id="destination"
        className={"PopperAtom"}
        anchorEl={anchorEl}
        setAnchorEl={setAnchorEl}
      >
        <GridAtom p={1}>
          <TabViewAtom
            body={
              <BodyList
                onCallBack={onCallBack}
                value={listValue}
                data={fullValue}
                setAnchorEl={setAnchorEl}
              />
            }
            header={
              <HeaderList
                value={listValue}
                data={fullValue}
                handleListChange={handleListChange}
              />
            }
          />
        </GridAtom>
      </PopperAtom>
    </GridAtom>
  );
};
