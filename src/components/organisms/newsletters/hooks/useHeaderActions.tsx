import { useState } from "react";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import { ButtonAtom } from "@/components/atoms";
import SettingsIcon from "@mui/icons-material/Settings";
import { Courier, useCourier } from "@/lib/CourierContext";
import { MessSettingsDialog } from "../components/messSettingsDialog";

export const useHeaderActions = ({
  onCallBack,
}: {
  onCallBack: () => void;
}) => {
  const { setCourier } = useCourier();
  const [anchorMenu, setAnchorMenu] = useState<null | HTMLElement>(null);
  const { width } = useWindowDimensions();

  const openMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorMenu(event.currentTarget);
  };

  const closeMenu = () => {
    setAnchorMenu(null);
  };

  const handleMessSettings = () => {
    const courierDialog: Courier = {
      isOpen: true,
      type: "dialog",
      size: "small",
      contentNode: <MessSettingsDialog onCallBack={onCallBack} />,
    };
    setCourier(courierDialog);
  };

  const menu = [
    <ButtonAtom
      style={{
        textDecoration: "none",
        fontWeight: 400,
        width: "100%",
        justifyContent: "flex-start",
        padding: "8px 16px",
      }}
      adVariant="linkStyle"
      onClick={onCallBack}
    >
      Marcar tudo como lido
    </ButtonAtom>,
    <ButtonAtom
      style={{
        textDecoration: "none",
        fontWeight: 400,
        width: "100%",
        justifyContent: "flex-start",
        padding: "8px 16px",
      }}
      adVariant="linkStyle"
      onClick={handleMessSettings}
      startIcon={<SettingsIcon />}
    >
      Definições de notificações
    </ButtonAtom>,
  ];
  const dropdownMenu: JSX.Element[] | [] = [<ButtonAtom
    style={{
      textDecoration: "none",
      fontWeight: 400,
      color: "#171F23",
      width: "100%",
      justifyContent: "flex-start",
      padding: "8px 16px",
    }}
    adVariant="linkStyle"
    onClick={onCallBack}
  >
    Marcar tudo como lido
  </ButtonAtom>,
  <ButtonAtom
    style={{
      textDecoration: "none",
      fontWeight: 400,
      color: "#171F23",
      width: "100%",
      justifyContent: "flex-start",
      padding: "8px 16px",
    }}
    adVariant="linkStyle"
    onClick={handleMessSettings}
  >
    Definições de notificações
  </ButtonAtom>,];

  return { menu, dropdownMenu, anchorMenu, openMenu, closeMenu, width };
};
