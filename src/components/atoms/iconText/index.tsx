import { SvgIconTypeMap } from "@mui/material";
import GridAtom from "../grid";
import { OverridableComponent } from "@mui/material/OverridableComponent";
import { createElement } from "react";
import './style.css'

type InconTextAtomType = {
  icon: OverridableComponent<SvgIconTypeMap<{}, "svg">> | string;
  label?: string;
  bold?: boolean;
};

export const IconTextAtom = ({ icon, label, bold }: InconTextAtomType) => {
  const isIconComponent = typeof icon === "string";

  return (
    <GridAtom
      direction="row"
      alignItems="flex-start"
      justifyContent="flex-start"
      nameClass="iconTextAtom"
    >
      <GridAtom
        alignItems="center"
        justifyContent="center"
        nameClass="icon"
      >
        {isIconComponent ? (
            <img src={icon} alt={label} />
        ) : (
            createElement(icon)
        )}
      </GridAtom>
      <GridAtom
        nameClass={`text ${bold && 'bold'}`}
      >
        {label}
      </GridAtom>
    </GridAtom>
  );
};

export default IconTextAtom;
