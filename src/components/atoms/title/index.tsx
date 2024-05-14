import { GridAtom } from "..";
import { TypeTitle } from "./lib/typesTitle";
import "./style.css";

export type TitleAtomProps = {
  children: React.ReactNode;
  type: string;
  style?: React.CSSProperties;
  className?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
};

export const TitleAtom = ({
  children,
  type,
  style,
  className,
  startIcon,
  endIcon,
}: TitleAtomProps) => {
  if (startIcon || endIcon) {
    return (
      <GridAtom direction="row" gap={1} alignItems="center">
        {startIcon && (
          <GridAtom style={{ flex: "initial", width: "auto" }}>
            {startIcon}
          </GridAtom>
        )}
        <GridAtom style={{ flex: 1 }}>
          <TypeTitle className={className} type={type} style={style}>
            {children}
          </TypeTitle>
        </GridAtom>
        {endIcon && (
          <GridAtom style={{ flex: "initial", width: "auto" }}>
            {endIcon}
          </GridAtom>
        )}
      </GridAtom>
    );
  }
  return (
    <TypeTitle className={className} type={type} style={style}>
      {children}
    </TypeTitle>
  );
};

export default TitleAtom;
