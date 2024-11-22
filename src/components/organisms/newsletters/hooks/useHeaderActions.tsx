import { useState } from "react";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import { ButtonAtom } from "@/components/atoms";
import SettingsIcon from "@mui/icons-material/Settings";
export const useHeaderActions = ({
  onCallBack,
}: {
  onCallBack: () => void;
}) => {
  const [anchorMenu, setAnchorMenu] = useState<null | HTMLElement>(null);
  const { width } = useWindowDimensions();
  const openMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorMenu(event.currentTarget);
  };
  const closeMenu = () => {
    setAnchorMenu(null);
  };
  const dropdownMenu: JSX.Element[] | [] = [];
  const menu = [
    <ButtonAtom adVariant='linkStyle' onClick={onCallBack}>
      Marcar tudo como lido
    </ButtonAtom>,
    <ButtonAtom
      adVariant="linkStyle"
      onClick={onCallBack}
      startIcon={<SettingsIcon />}
    >
      Definições de notificações
    </ButtonAtom>,
  ];

  return { menu, dropdownMenu, anchorMenu, openMenu, closeMenu, width };
};
