import React from "react";
import GridAtom from "../grid";
import "./style.css";

type SideBarType = {
  type?: "simple" | "complex";
  children: React.ReactNode;
};
export const SideBarAtom = ({ children, type }: SideBarType) => {
  return (
    <GridAtom nameClass={`sideBarAtom ${type ? type + "_style" : ""}`}>
      {children}
    </GridAtom>
  );
};

export default SideBarAtom;
