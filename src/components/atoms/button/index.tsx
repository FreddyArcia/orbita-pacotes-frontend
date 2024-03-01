import { Button } from "@mui/material";
import { ButtonHTMLAttributes, MouseEventHandler, ReactElement } from "react";
import "./style.css";

type BtnVariant = "text" | "contained" | "outlined";

export type ButtonAtomProps = {
  children?: React.ReactNode;
  onClick: MouseEventHandler<HTMLButtonElement>;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
  variant?: BtnVariant;
  style?: any;
  ariaDescribedby?: string;
  startIcon?: any;
  endIcon?: any;
  className?: string;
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
}: ButtonAtomProps): ReactElement => {
  return (
    <Button
      startIcon={startIcon ?? startIcon}
      endIcon={endIcon ?? endIcon}
      aria-describedby={ariaDescribedby ?? ariaDescribedby}
      type={type ?? "button"}
      onClick={onClick}
      disabled={disabled ?? false}
      className={`
        generalBtn 
        ${variant == "outlined" ? "outlined" : ""} 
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
