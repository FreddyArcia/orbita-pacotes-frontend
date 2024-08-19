import React from "react";
import { navigateTo } from "../../../utils";
import { useLocation } from "react-router-dom";
import windmillLogo from "../../../assets/Orbita-logo.png";
import { GridAtom } from "../../atoms";
import StepperAtom, { StepperAtomType } from "../../atoms/stepper";
import "./style.css";
import { ButtonContainer, Tab, TabContainer } from "./components/styles";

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
    <GridAtom
      direction="row"
      justifyContent="space-between"
      p={5}
      p_xs={3}
      gap={1}
      className={`navBarMolecule ${
        layoutType === 2 ? "sibarActive stepperActive" : ""
      } ${layoutType === 3 ? 'layoutTypeT3' : ''}`}
    >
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
      {navBarType()}
    </GridAtom>
  );
};

export default NavBar;
