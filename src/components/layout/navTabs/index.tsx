import React from "react";
import styled, { css } from "styled-components";
import { navigateTo } from "../../../utils";
import { useLocation } from "react-router-dom";
import windmillLogo from "../../../assets/Orbita-logo.png";
import { GridAtom } from "../../atoms";
import StepperAtom, { StepperAtomType } from "../../atoms/stepper";
import "./style.css";

const TabContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border-radius: 48px;
  overflow: hidden;
  padding: 8px 16px;
  gap: 8px;
  width: auto;
  height: 48px;
`;

const ButtonContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  padding: 0px;
`;

interface TabProps {
  active: boolean;
}

// Define the individual tab
const Tab = styled.button<TabProps>`
  font-family: "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 400;
  cursor: pointer;
  background: transparent;
  border: none;
  outline: none;
  transition: background-color 0.3s ease;
  border-bottom: 3px solid transparent; // Add this to maintain consistent height
  height: 100%;
  white-space: nowrap;
  padding: 4px 8px;

  &:hover {
    border-bottom: 2px solid #ebedee;
  }

  ${({ active }) =>
    active &&
    css`
      font-weight: bold;
      border-bottom: 2px solid #5ebbe3 !important;
      color: #171f23;
    `}
`;

// Define the structure for a tab with its navigation path
interface TabData {
  label: string;
  path: string;
}

interface NavBarProps {
  tabs: TabData[];
  layoutType?: number;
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
    if (layoutType === 2) {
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
      nameClass={`navBarMolecule ${
        layoutType === 2 ? "sibarActive stepperActive" : ""
      }`}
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
