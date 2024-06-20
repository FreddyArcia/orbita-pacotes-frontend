import {
  FormHelperText,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";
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
  onChangeCallback: (value: string | number) => void
  IconComponent?: any;
  defaultValue?: string | number;
  important?: boolean;
  erroForm?: boolean;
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
  important,
  erroForm,
}: SelectAtomType): ReactElement => {
  const [error, setError] = useState(false);

  const [otionList, setOtionList] = useState(
    !defaultValue || defaultValue === "" || defaultValue == 0
      ? "NA"
      : defaultValue
  );

  useEffect(() => {
    setOtionList(
      !defaultValue || defaultValue === "" || defaultValue == 0
        ? "NA"
        : defaultValue
    );
  }, [defaultValue]);

  const handleChange = (event: SelectChangeEvent) => {
    setOtionList(event.target.value);
    onChangeCallback(
      event.target.value === "NA" || Number(event.target.value) == 0
        ? ""
        : event.target.value
    );
  };

  useEffect(() => {
    important && erroForm ? setError(true) : setError(false);
    if (cleanValue) {
      setOtionList("NA");
    }
  }, [erroForm, cleanValue]);

  return (
    <GridAtom
      justifyContent="center"
      nameClass={`${IconComponent ? "baxSelectWithIcon" : ""}`}
    >
      {IconComponent && <IconComponent />}
      <Select
        className={`customSelect ${IconComponent ? "withIcon" : ""} ${
          error ? "erro" : ""
        }`}
        error={error}
        id={id}
        name={name ?? id}
        value={otionList.toString()}
        disabled={disabled ?? false}
        onChange={handleChange}
        IconComponent={KeyboardArrowDownIcon}
        placeholder={placeholder}
      >
        {placeholder && <MenuItem selected={true} value="NA" style={{opacity: .5}}>
          {placeholder}
        </MenuItem>}
        {options.map((option: OptionsSelectAtomIt) => (
          <MenuItem key={option.option} value={option.value}>
            {option.option}
          </MenuItem>
        ))}
      </Select>
      {error && otionList == "NA" && (
        <FormHelperText style={{ color: "rgb(211, 47, 47)" }}>
          Error
        </FormHelperText>
      )}
    </GridAtom>
  );
};

export default SelectAtom;
