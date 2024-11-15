import { TextField } from "@mui/material";
import { ReactElement, useEffect, useRef, useState } from "react";
import "./style.css";
import { validateField } from "@/components/molecules/form/lib/validateFields";
import { InputAtomProps } from "./type";

export const InputTextAtom = ({
  field,
  type,
  cleanValue,
  disabled,
  onChangeCallback,
  erroForm,
  defaultValue,
  style,
  multiline,
  variant,
}: InputAtomProps): ReactElement => {
  const [error, setError] = useState(false);
  const [value, setValue] = useState(defaultValue ?? "");
  const [helperText, setHelperText] = useState("");
  const { name, placeholder, minlength, maxlength, important, id } = field;
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (defaultValue !== undefined) {
      setValue(defaultValue);
    }
  }, [defaultValue]);

  useEffect(() => {
    important && erroForm ? setError(true) : setError(false);
    if (cleanValue) {
      setValue("");
    }
  }, [erroForm, cleanValue]);

  const validationAction = async (newValue: string | number) => {
    setValue(newValue);
    const validateError = await validateField({
      field,
      value: newValue,
    });
    if (validateError) {
      setError(true);
      setHelperText(validateError.errorMessage);
    } else {
      setHelperText("");
      setError(false);
    }
    onChangeCallback(newValue);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (newValue.length <= (maxlength ?? 60)) {
      setValue(newValue);
      validationAction(newValue);
    }
  };

  return (
    <TextField
      inputRef={inputRef}
      style={style}
      className={`customTextField ${multiline ? "TextArea" : ""} ${
        variant ?? "main"
      }`}
      error={error}
      helperText={helperText}
      multiline={multiline}
      rows={multiline && variant !== "ghost" ? 9 : undefined}
      type={type ?? "text"}
      inputProps={{ max: maxlength ?? 60, min: minlength ?? 0 }}
      id={id?.toString() ?? ""}
      name={name ?? ""}
      onChange={handleChange}
      value={
        type === "number" && maxlength && value > maxlength ? maxlength : value
      }
      disabled={disabled ?? false}
      placeholder={placeholder ?? ""}
    />
  );
};

export default InputTextAtom;
