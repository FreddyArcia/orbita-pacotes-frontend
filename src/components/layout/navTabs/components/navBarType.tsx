import {
  ButtonAtom,
  ColumnAtom,
  GridAtom,
  IconAtom,
  StepperAtom,
} from "@/components/atoms";
import { ButtonContainer, Tab, TabContainer } from "./styles";
import { navigateTo } from "@/utils";
import { NavBarProps } from "..";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import useWindowSize from "@/hooks/useWindowSize";
import { List, Menu, MenuItem } from "@mui/material";
import { slotProps } from "../libs/const";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";

type NavBarTypeProps = NavBarProps & {
  onCallBack: (event: React.MouseEvent<HTMLElement>) => void;
};

export const NavBarType = ({
  layoutType,
  stepper,
  tabs,
  onCallBack,
}: NavBarTypeProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const { width } = useWindowSize();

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
        <ColumnAtom flex={1} alignItems="flex-end" justifyContent="flex-end">
          {width > 868 ? (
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
          ) : (
            <GridAtom style={{ width: 40 }}>
              <ButtonAtom
                onClick={handleOpenMenu}
                adVariant="iconStyle"
                size="small"
                style={{ background: "#ffffff" }}
              >
                <MenuRoundedIcon
                  style={{ fontSize: 20, color: "var(--mainBtnColor)" }}
                />
              </ButtonAtom>
              <Menu
                anchorEl={anchorEl}
                id="main-mobile-menu"
                open={open}
                onClose={handleClose}
                onClick={handleClose}
                slotProps={{
                  ...slotProps,
                  paper: {
                    ...slotProps.paper,
                    sx: { ...slotProps.paper.sx, maxWidth: 200 },
                  },
                }}
                transformOrigin={{ horizontal: "right", vertical: "top" }}
                anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
              >
                <List style={{ padding: 0 }}>
                  {tabs.map((tab, inx) => (
                    <MenuItem
                      key={`${tab.label}_${inx + 1}`}
                      selected={isActive(tab.path)}
                      onClick={() => navigateTo(tab.path)}
                      style={{ gap: 16, padding: 16 }}
                    >
                      {tab.label}
                    </MenuItem>
                  ))}
                </List>
              </Menu>
            </GridAtom>
          )}
        </ColumnAtom>
        <ButtonAtom onClick={onCallBack} adVariant="iconStyle" size="small">
          <IconAtom icon="bell" size={20} />
        </ButtonAtom>
      </>
    );
  }
};
