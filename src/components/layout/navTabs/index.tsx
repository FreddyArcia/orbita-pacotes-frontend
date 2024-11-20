import React, { useState } from "react";
import { navigateTo } from "../../../utils";
import windmillLogo from "../../../assets/Orbita-logo.png";
import {
  ColumnAtom,
  RowAtom,
  StepperAtomType,
} from "../../atoms";
import "./style.css";
import useWindowSize from "@/hooks/useWindowSize";
import { BellSubMenu } from "./components/bellSubMenu";
import { NavBarType } from "./components/navBarType";

export interface TabData {
  label: string;
  path: string;
}

export interface NavBarProps {
  tabs: TabData[];
  layoutType?: 1 | 2 | 3 | number;
  stepper?: StepperAtomType;
}

const NavBar: React.FC<NavBarProps> = (props) => {
  const { layoutType } = props;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const { width } = useWindowSize();

  return (
    <RowAtom
      alignItems="center"
      justifyContent="center"
      p={5}
      p_xs={3}
      gap={width >= 905 ? 0 : 3}
      className={`navBarMolecule ${
        layoutType === 2 ? "sibarActive stepperActive" : ""
      } ${layoutType === 3 ? "layoutTypeT3" : ""}`}
    >
      <ColumnAtom flex={6} style={{ minWidth: 180, maxWidth: 240 }}>
        <button
          onClick={() => {
            navigateTo("/");
          }}
        >
          <img
            src={windmillLogo}
            width={248}
            height={28}
            className="logo windmill"
            alt="Windmill logo"
          />
        </button>
      </ColumnAtom>

      {width >= 905 && <ColumnAtom flex={1}></ColumnAtom>}

      <ColumnAtom flex={6} style={{ maxWidth: 490 }}>
        <RowAtom alignItems="center" justifyContent="center" gap={1}>
          <NavBarType {...{ ...props, handleOpenMenu }} />

          <BellSubMenu
            anchorEl={anchorEl}
            open={open}
            onCallBack={handleClose}
          />
        </RowAtom>
      </ColumnAtom>
    </RowAtom>
  );
};

export default NavBar;
