import { Checkbox, FormControlLabel } from "@mui/material";
import { CSSProperties, useEffect, useState } from "react";
import "./style.css";

type CheckBoxAtomType = {
  label: string;
  checked?: boolean;
  className?: any;
  style?: CSSProperties;
  onChangeCallback: (value: boolean) => void | undefined;
};

export const CheckBoxAtom = ({
  label,
  checked,
  className,
  style,
  onChangeCallback,
}: CheckBoxAtomType) => {
  const [isChecked, setIsChecked] = useState(checked);

  useEffect(()=>{
    onChangeCallback(isChecked ?? false)
  }, [isChecked])

  return (
    <FormControlLabel
      style={style}
      className={`checkBoxAtom ${className}`}
      control={
        <Checkbox
          onChange={(e) => {
            setIsChecked(e.target.checked);
          }}
          checked={isChecked ?? false}
        />
      }
      label={label}
    />
  );
};

export default CheckBoxAtom;
