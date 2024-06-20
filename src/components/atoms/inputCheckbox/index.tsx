import { Checkbox, FormControlLabel, FormGroup } from "@mui/material";
import { CSSProperties, useEffect, useState } from "react";
import "./style.css";

type CheckBoxAtomType = {
  id?: string;
  name: string;
  disabled?: boolean;
  important?: boolean;
  erroForm?: boolean;
  defaultValue?: string;
  checked?: boolean;
  className?: any;
  options: Array<{ option: string; value: string }>;
  style?: CSSProperties;
  onChangeCallback: (value: { [key: string]: boolean }) => void | undefined;
};

export const InputCheckBoxAtom = ({
  id,
  name,
  disabled,
  className,
  defaultValue,
  style,
  options,
  onChangeCallback,
}: CheckBoxAtomType) => {
  const initialCheckedState = options.reduce((acc, item) => {
    acc[item.value] = defaultValue === item.value;
    return acc;
  }, {} as { [key: string]: boolean });

  const [checkedState, setCheckedState] = useState(initialCheckedState);

  useEffect(() => {
    onChangeCallback(checkedState);
  }, [checkedState]);

  const handleChange = (value: string) => {
    setCheckedState((prevState) => ({
      ...prevState,
      [value]: !prevState[value],
    }));
  };

  return (
    <FormGroup id={id}>
      {options.map((item) => (
        <FormControlLabel
          key={item.value}
          name={name}
          style={style}
          disabled={disabled}
          className={`checkBoxAtom ${className}`}
          control={
            <Checkbox
              name={item.value}
              onChange={() => handleChange(item.value)}
              checked={checkedState[item.value] ?? false}
            />
          }
          label={item.option}
        />
      ))}
    </FormGroup>
  );
};

export default InputCheckBoxAtom;
