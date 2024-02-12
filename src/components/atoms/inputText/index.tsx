import { TextField } from "@mui/material";
import { HTMLInputTypeAttribute, ReactElement, useEffect, useState } from "react";
import './style.css'

export type InputAtomProps = {
  cleanValue?: boolean;
  id?: string;
  name?: string;
  type?: HTMLInputTypeAttribute;
  disabled?: boolean;
  placeholder?: string;
  important?: boolean;
  onChangeCallback: (value: string | number) => void | undefined;
  erroForm?: boolean,
  defaultValue?: any,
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
  defaultValue
}: InputAtomProps): ReactElement => {

  const [error, setError] = useState(false);
  const [value, setValue] = useState(defaultValue ?? "");

  useEffect(()=> {
    setValue(defaultValue ?? "")
  }, [defaultValue])

  useEffect(()=>{
    important && erroForm ? setError(true) : setError(false)
    if(cleanValue){
      setValue('')
    };
  }, [erroForm, cleanValue])

  const validationAction = async(value:string) => {
    setValue(value)
    important && value == "" ? setError(true) : setError(false)
    onChangeCallback(value);

    //console.log('[ValidationAction]', value, cleanValue)
  }

  return (
    <TextField
      className="customTextField"
      error={error && value == ""}
      helperText={
        important && 
        error && 
        value == "" ? "Este campo é obrigatório." : ''}
      type={type ?? 'text'}
      id={id ?? ""}
      name={name ?? ""}
      onChange={(e) => {
        setValue(e.target.value);
        validationAction(e.target.value)
      }}
      onBlur={(e) => {
        const newValue = e.target.value;
        if (!newValue) {
          setError(true);
        } else {
          setError(false);
        }
        validationAction(newValue);
      }}
      value={value}
      disabled={disabled ?? false}
      placeholder={placeholder ?? ""}
    />
  );
};

export default InputTextAtom;