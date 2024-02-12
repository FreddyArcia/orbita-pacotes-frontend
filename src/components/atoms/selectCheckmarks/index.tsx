import {
  Checkbox,
  ListItemText,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import { ReactElement, useEffect, useState } from "react";
import "./style.css";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import GridAtom from "../grid";

type SelectAtomCheckmarksType = {
  cleanValue?: boolean;
  id?: string;
  name?: string;
  disabled?: boolean;
  placeholder?: string;
  options: Array<any>;
  onChangeCallback: any;
  IconComponent?: any;
};

export const SelectCheckmarksAtom = ({
  cleanValue,
  id,
  name,
  disabled,
  placeholder,
  options,
  onChangeCallback,
  IconComponent,
}: SelectAtomCheckmarksType): ReactElement => {
  const [otionList, setOtionList] = useState<string[]>([]);
  const [optionSelected, setOptionSelected] = useState<string[]>([]);

  const handleChange = (event: SelectChangeEvent<typeof optionSelected>) => {
    const {
      target: { value },
    } = event;
    setOptionSelected(typeof value === "string" ? value.split(",") : value);
    setOtionList(typeof value === "string" ? value.split(",") : value);
  };

  useEffect(() => {
    const allOptions = options.map((item) => item.field);
    setOtionList(allOptions);
    setOptionSelected(allOptions);
  }, [options]);

  useEffect(() => {
    onChangeCallback(optionSelected);
  }, [optionSelected]);

  useEffect(() => {
    if (cleanValue) {
      setOtionList([]);
    }
  }, [cleanValue]);

  return (
    <GridAtom
      justifyContent="center"
      nameClass={`${IconComponent ? "baxSelectWithIcon" : ""}`}
    >
      {IconComponent && <IconComponent />}
      <Select
        className={`customSelect ${IconComponent ? "withIcon" : ""}`}
        id={id}
        multiple
        displayEmpty
        placeholder={placeholder}
        name={name ?? id}
        value={otionList}
        disabled={disabled ?? false}
        onChange={handleChange}
        IconComponent={KeyboardArrowDownIcon}
        renderValue={() => {
          return placeholder;
        }}
        inputProps={{ "aria-label": "Without label" }}
        //input={<OutlinedInput label="Tag" />}
      >
        <MenuItem disabled value="">
          {placeholder}
        </MenuItem>
        {options.map(
          (item) =>
            item.headerName && (
              <MenuItem key={item.field} value={item.field}>
                <Checkbox checked={optionSelected.indexOf(item.field) > -1} />
                <ListItemText primary={item.headerName} />
              </MenuItem>
            )
        )}
      </Select>
    </GridAtom>
  );
};

export default SelectCheckmarksAtom;
