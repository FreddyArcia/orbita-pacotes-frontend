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
import { ItemsListIt, ListItemDropdownAtomPropsIt } from "../../../../atoms/list/item";
import './style.css'
import testDataAfrica from "./data/testData_Africa.json";
import testDataAmerica from "./data/testData_America.json";
import testDataAsia from "./data/testData_Asia.json";
import testDataEuropa from "./data/testData_Europa.json";



interface DestinationFieldMoleculePropIt {
  error: boolean;
  value: any;
  setValue: (value: ItemsListIt) => void;
  fullValue: ItemsListIt;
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
        <span className="ellipsisText">{fullValue?.itemLabel ?? 'Destino'}</span>
      </ButtonAtom>
      {error && !value && (
        <FormHelperText style={{ color: "rgb(211, 47, 47)" }}>
          Error
        </FormHelperText>
      )}
      <PopperAtom
        id="destination"
        className={'PopperAtom'}
        anchorEl={anchorEl}
        setAnchorEl={setAnchorEl}
      >
        <GridAtom p={1}>
          <TabViewAtom
            body={
              <BodyList
                value={listValue}
                dataAfrica={testDataAfrica as ListItemDropdownAtomPropsIt[]}
                dataAmerica={testDataAmerica as ListItemDropdownAtomPropsIt[]}
                dataAsia={testDataAsia as ListItemDropdownAtomPropsIt[]}
                dataEuropa={testDataEuropa as ListItemDropdownAtomPropsIt[]}
                setValue={setValue}
                setAnchorEl={setAnchorEl}
              />
            }
            header={
              <HeaderList
                value={listValue}
                handleListChange={handleListChange}
              />
            }
          />
        </GridAtom>
      </PopperAtom>
    </>
  );
};
