import { FieldsStructure } from "@/components/molecules/form/type";
import { HTMLInputTypeAttribute } from "react";

export type InputAtomProps = {
  field: Partial<FieldsStructure>;
  cleanValue?: boolean;
  type?: HTMLInputTypeAttribute;
  disabled?: boolean;
  onChangeCallback: (value: string | number) => void | undefined;
  erroForm?: boolean;
  defaultValue?: any;
  style?: React.CSSProperties | undefined;
  multiline?: boolean;
  rows?: number;
  variant?: "main" | "ghost";
};
