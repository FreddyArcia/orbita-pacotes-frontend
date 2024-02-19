import { SvgIconTypeMap } from "@mui/material";
import GridAtom from "../grid";
import { OverridableComponent } from "@mui/material/OverridableComponent";
import { createElement } from "react";
import "./style.css";

type InconTextAtomType = {
  icon: OverridableComponent<SvgIconTypeMap<{}, "svg">> | string;
  label?: string;
  labelNode?: React.ReactNode;
  bold?: boolean;
  style?: any;
  className?: string;
  alignItems?: "center" | "flex-start" | "flex-end" | "stretch";
};

export const IconTextAtom = ({
  icon,
  label,
  labelNode,
  bold,
  style,
  className,
  alignItems,
}: InconTextAtomType) => {
  const isIconComponent = typeof icon === "string";

  return (
    <GridAtom
      direction="row"
      alignItems={alignItems ?? "flex-start"}
      justifyContent="flex-start"
      nameClass={"iconTextAtom " + className}
      style={{ ...style }}
    >
      <GridAtom alignItems="center" justifyContent="center" nameClass="icon">
        {isIconComponent ? <img src={icon} alt={label} /> : createElement(icon)}
      </GridAtom>
      <GridAtom nameClass={`text ${bold && "bold"}`}>{labelNode ?? label}</GridAtom>
    </GridAtom>
  );
};

export default IconTextAtom;
