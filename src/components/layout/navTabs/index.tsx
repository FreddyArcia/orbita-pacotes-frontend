import React from "react";
import { navigateTo } from "../../../utils";
import { useLocation } from "react-router-dom";
import windmillLogo from "../../../assets/Orbita-logo.png";
import {
  ButtonAtom,
  ColumnAtom,
  IconAtom,
  RowAtom,
} from "../../atoms";
import StepperAtom, { StepperAtomType } from "../../atoms/stepper";
import "./style.css";
import { ButtonContainer, Tab, TabContainer } from "./components/styles";
import useWindowSize from "@/hooks/useWindowSize";

interface TabData {
  label: string;
  path: string;
}

interface NavBarProps {
  tabs: TabData[];
  layoutType?: 1 | 2 | 3 | number;
  stepper?: StepperAtomType;
}

const NavBar: React.FC<NavBarProps> = ({ tabs, layoutType, stepper }) => {
  const { width } = useWindowSize();
  const location = useLocation();

  const isActive = (path: string) => {
    const currentHash = location.pathname;
    if (!currentHash) return false;
    return currentHash === path;
  };

  const navBarType = () => {
    if (layoutType === 3) {
      return;
    } else if (layoutType === 2) {
      return <StepperAtom {...stepper} />;
    } else {
      return (
        <TabContainer>
          {tabs.map((tab) => (
            <ButtonContainer key={tab.label}>
              <Tab
                key={tab.label}
                active={isActive(tab.path)}
                onClick={() => {
                  navigateTo(tab.path);
                }}
              >
                {tab.label}
              </Tab>
            </ButtonContainer>
          ))}
        </TabContainer>
      );
    }
  };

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
          <ColumnAtom flex={1}>{navBarType()}</ColumnAtom>
          <ButtonAtom onClick={() => {}} adVariant="iconStyle" size="small">
            <IconAtom icon="bell" size={20} />
          </ButtonAtom>
        </RowAtom>
      </ColumnAtom>
    </RowAtom>
  );
};

export default NavBar;
