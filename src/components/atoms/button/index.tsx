import { Button } from "@mui/material";
import { ButtonHTMLAttributes, MouseEventHandler, ReactElement } from "react";
import "./style.css";

type BtnVariant = "text" | "contained" | "outlined";
type BtnSize = "small" | "large" | "medium";
type BtnColor =
  | "inherit"
  | "primary"
  | "secondary"
  | "success"
  | "error"
  | "info"
  | "warning";

export type ButtonAtomProps = {
  children?: React.ReactNode;
  onClick: MouseEventHandler<HTMLButtonElement>;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
  variant?: BtnVariant;
  style?: React.CSSProperties;
  ariaDescribedby?: string;
  startIcon?: any;
  endIcon?: any;
  className?: 'linkStyle' | 'ghostStyle' | string;
  size?: BtnSize;
  color?: BtnColor;
};
export const ButtonAtom = ({
  type,
  children,
  style,
  onClick,
  disabled,
  variant,
  ariaDescribedby,
  startIcon,
  className,
  endIcon,
  size,
  color,
}: ButtonAtomProps): ReactElement => {
  return (
    <Button
      color={color}
      size={size}
      startIcon={startIcon!}
      endIcon={endIcon!}
      aria-describedby={ariaDescribedby!}
      type={type ?? "button"}
      onClick={onClick}
      disabled={disabled ?? false}
      className={`
        generalBtn 
        ${variant ?? ""} 
        ${className ?? className}
        `}
      variant={variant ?? "contained"}
      style={{ ...style }}
    >
      {children}
    </Button>
  );
};
export default ButtonAtom;
