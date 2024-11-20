import {
  ButtonAtom,
  ColumnAtom,
  IconAtom,
  StepperAtom,
} from "@/components/atoms";
import { ButtonContainer, Tab, TabContainer } from "./styles";
import { navigateTo } from "@/utils";
import { NavBarProps } from "..";
import { useLocation } from "react-router-dom";

type NavBarTypeProps = NavBarProps & {
  handleOpenMenu: (event: React.MouseEvent<HTMLElement>) => void;
};

export const NavBarType: React.FC<NavBarTypeProps> = ({
  layoutType,
  stepper,
  tabs,
  handleOpenMenu,
}) => {
  let location = useLocation();
  const isActive = (path: string) => {
    const currentHash = location.pathname;
    if (!currentHash) return false;
    return currentHash === path;
  };

  if (layoutType === 3) {
    return;
  } else if (layoutType === 2) {
    return <StepperAtom {...stepper} />;
  } else {
    return (
      <>
        <ColumnAtom flex={1}>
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
        </ColumnAtom>
        <ButtonAtom onClick={handleOpenMenu} adVariant="iconStyle" size="small">
          <IconAtom icon="bell" size={20} />
        </ButtonAtom>
      </>
    );
  }
};
