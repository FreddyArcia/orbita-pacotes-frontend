import { useState } from "react";
import {
  ButtonAtom,
  GridAtom,
  PopperAtom,
  TabViewAtom,
} from "../../../../atoms";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { FormHelperText } from "@mui/material";
import { BodyList } from "./bodyList";
import { HeaderList } from "./headerList";
import "./style.css";
import {
  DestinationApiResponse,
  PackagesDestination,
} from "@/api/packages/detinationField/type";
import testData from "@/api/packages/detinationField/testData_destination.json";

interface DestinationFieldMoleculePropIt {
  error: boolean;
  value: any;
  setValue: (value: PackagesDestination) => void;
  fullValue: PackagesDestination;
}

export const DestinationFieldMolecule = ({
  error,
  value,
  setValue,
  fullValue,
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
    <>
      <ButtonAtom
        className="selectStyle"
        endIcon={<KeyboardArrowDownIcon />}
        onClick={handleDestinationClick}
        aria-describedby={"destination"}
        variant="outlined"
      >
        <span className="ellipsisText">{fullValue?.package ?? "Destino"}</span>
      </ButtonAtom>
      {error && !value && (
        <FormHelperText style={{ color: "rgb(211, 47, 47)" }}>
          Error
        </FormHelperText>
      )}
      <PopperAtom
        id="destination"
        className={"PopperAtom"}
        anchorEl={anchorEl}
        setAnchorEl={setAnchorEl}
      >
        <GridAtom p={1}>
          <TabViewAtom
            body={
              <BodyList
                value={listValue}
                data={testData as DestinationApiResponse[]}
                setValue={setValue}
                setAnchorEl={setAnchorEl}
              />
            }
            header={
              <HeaderList
                value={listValue}
                data={testData as DestinationApiResponse[]}
                handleListChange={handleListChange}
              />
            }
          />
        </GridAtom>
      </PopperAtom>
    </>
  );
};
