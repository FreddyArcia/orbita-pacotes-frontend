import { TextField } from "@mui/material";
import {
  HTMLInputTypeAttribute,
  ReactElement,
  useEffect,
  useState,
} from "react";
import "./style.css";

export type InputAtomProps = {
  id?: string;
  cleanValue?: boolean;
  name?: string;
  type?: HTMLInputTypeAttribute;
  disabled?: boolean;
  placeholder?: string;
  important?: boolean;
  onChangeCallback: (value: string | number) => void | undefined;
  erroForm?: boolean;
  defaultValue?: any;
  style?: React.CSSProperties | undefined;
  minlength?: number;
  maxlength?: number;
};
export const InputTextAtom = ({
  cleanValue,
  id,
  type,
  name,
  disabled,
  placeholder,
  important,
  onChangeCallback,
  erroForm,
  defaultValue,
  style,
  minlength,
  maxlength,
}: InputAtomProps): ReactElement => {
  const [error, setError] = useState(false);
  const [value, setValue] = useState(defaultValue ?? "");

  useEffect(() => {
    setValue(defaultValue ?? "");
  }, [defaultValue]);

  useEffect(() => {
    important && erroForm ? setError(true) : setError(false);
    if (cleanValue) {
      setValue("");
    }
  }, [erroForm, cleanValue]);

  const validationAction = async (value: string | number) => {
    setValue(value);
    important && value == "" ? setError(true) : setError(false);
    onChangeCallback(value);
  };

  return (
    <TextField
      style={style}
      className="customTextField"
      error={error && value == ""}
      helperText={
        important && error && value == "" ? "Este campo é obrigatório." : ""
      }
      type={type ?? "text"}
      inputProps={{ max: maxlength!, min: minlength!}}
      id={id ?? ""}
      name={name ?? ""}
      onChange={(e) => {
        setValue(
          type === "number" && maxlength && Number(e.target.value) > maxlength
            ? maxlength
            : e.target.value
        );
        validationAction(
          type === "number" && maxlength && Number(e.target.value) > maxlength
            ? maxlength
            : e.target.value
        );
      }}
      // onBlur={(e) => {
      //   const newValue = e.target.value;
      //   if (!newValue) {
      //     setError(true);
      //   } else {
      //     setError(false);
      //   }
      //   validationAction(newValue);
      // }}
      value={
        type === "number" && maxlength && value > maxlength ? maxlength : value
      }
      disabled={disabled ?? false}
      placeholder={placeholder ?? ""}
    />
  );
};

export default InputTextAtom;
