import { CSSProperties } from "react";

export interface OptionsCheckBoxAtomIt {
  option: string;
  value: string;
}
export type CheckBoxAtomType = {
  id?: string;
  name: string;
  disabled?: boolean;
  important?: boolean;
  erroForm?: boolean;
  defaultValue?: string;
  checkedAll?: boolean;
  className?: any;
  options: Array<OptionsCheckBoxAtomIt>;
  style?: CSSProperties;
  onChangeCallback: (value: { [key: string]: boolean }) => void | undefined;
};
