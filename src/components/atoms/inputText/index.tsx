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
  multiline?: boolean;
  rows?: number;
  variant?: "main" | "ghost";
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
  multiline,
  variant,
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
      className={`customTextField ${multiline ? "TextArea" : ""} ${
        variant ?? "main"
      }`}
      error={error && value == ""}
      helperText={
        important && error && value == "" ? "Este campo é obrigatório." : ""
      }
      multiline={multiline}
      rows={multiline && variant !== "ghost" ? 4 : undefined}
      type={type ?? "text"}
      inputProps={{ max: maxlength ?? 15, min: minlength ?? 0 }}
      id={id ?? ""}
      name={name ?? ""}
      onChange={(e) => {
        if (e.target.value.length <= (maxlength ?? 15)) {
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
        }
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
