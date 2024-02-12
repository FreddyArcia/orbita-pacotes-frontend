import { MenuItem, Select, SelectChangeEvent } from "@mui/material";
import { ReactElement, useEffect, useState } from "react";
import "./style.css";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import GridAtom from "../grid";

export interface OptionsSelectAtomIt {
  option: string;
  value: string | number;
}

export type SelectAtomType = {
  cleanValue?: boolean;
  id?: string;
  name?: string;
  disabled?: boolean;
  placeholder?: string;
  options: OptionsSelectAtomIt[];
  onChangeCallback?: any;
  IconComponent?: any;
  defaultValue?: string;
};

export const SelectAtom = ({
  cleanValue,
  id,
  name,
  disabled,
  placeholder,
  options,
  onChangeCallback,
  IconComponent,
  defaultValue,
}: SelectAtomType): ReactElement => {
  const [otionList, setOtionList] = useState(
    !defaultValue || defaultValue === "" ? "NA" : defaultValue
  );

  useEffect(() => {
    setOtionList(!defaultValue || defaultValue === "" ? "NA" : defaultValue);
  }, [defaultValue]);

  const handleChange = (event: SelectChangeEvent) => {
    setOtionList(event.target.value);
    onChangeCallback(event.target.value === "NA" ? "" : event.target.value);
  };

  useEffect(() => {
    if (cleanValue) {
      setOtionList("NA");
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
        name={name ?? id}
        value={otionList}
        disabled={disabled ?? false}
        onChange={handleChange}
        IconComponent={KeyboardArrowDownIcon}
        placeholder={placeholder}
      >
        <MenuItem selected={true} value="NA">
          {placeholder}
        </MenuItem>
        {options.map((option: OptionsSelectAtomIt) => (
          <MenuItem key={option.option} value={option.value}>
            {option.option}
          </MenuItem>
        ))}
      </Select>
    </GridAtom>
  );
};

export default SelectAtom;
