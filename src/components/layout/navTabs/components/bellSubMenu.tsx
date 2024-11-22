import { ButtonAtom, ColumnAtom, RowAtom, TitleAtom } from "@/components/atoms";
import {
  Divider,
  List,
  ListItemText,
  Menu,
  MenuItem,
  PopoverProps,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";

import SettingsIcon from "@mui/icons-material/Settings";
import WatchLaterRoundedIcon from "@mui/icons-material/WatchLaterRounded";
import { slotProps } from "../libs/const";
import { navigateTo } from "@/utils";

const testData = [
  {
    title:
      "Reserva 23324354 irá implicar custos de cancelamento dentro de 7 dias",
    data: "Hoje, 16:20",
    isRead: false,
    booking_id: "123456",
  },
  {
    title:
      "Reserva 23324354 irá implicar custos de cancelamento dentro de 7 dias",
    data: "Hoje, 16:20",
    isRead: false,
    booking_id: "123456",
  },
  {
    title:
      "Reserva 23324354 irá implicar custos de cancelamento dentro de 7 dias",
    data: "Hoje, 16:20",
    isRead: true,
    booking_id: "123456",
  },
  {
    title:
      "Reserva 23324354 irá implicar custos de cancelamento dentro de 7 dias",
    data: "Hoje, 16:20",
    isRead: true,
    booking_id: "123456",
  },
  {
    title:
      "Reserva 23324354 irá implicar custos de cancelamento dentro de 7 dias",
    data: "Hoje, 16:20",
    isRead: true,
    booking_id: "123456",
  },
];

export const BellSubMenu = ({
  anchorEl,
  open,
  onCallBack,
}: {
  anchorEl?: PopoverProps["anchorEl"];
  open: boolean;
  onCallBack: (cation: "close") => void;
}) => {
  return (
    <Menu
      anchorEl={anchorEl}
      id="account-menu"
      open={open}
      onClose={() => onCallBack("close")}
      onClick={() => onCallBack("close")}
      slotProps={slotProps}
      transformOrigin={{ horizontal: "right", vertical: "top" }}
      anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
    >
      <RowAtom p={2} pt={1} alignItems="center">
        <ColumnAtom flex={1}>
          <TitleAtom type="h2">Notificações</TitleAtom>
        </ColumnAtom>
        <ColumnAtom flex={2} style={{ maxWidth: 220 }}>
          <RowAtom alignItems="center">
            <ColumnAtom flex={1}>
              <ButtonAtom adVariant="linkStyle" onClick={() => {}}>
                Marcar tudo como lido
              </ButtonAtom>
            </ColumnAtom>
            <ButtonAtom onClick={() => {}} adVariant="iconStyle" size="small">
              <SettingsIcon style={{ color: "#4992B1" }} />
            </ButtonAtom>
          </RowAtom>
        </ColumnAtom>
      </RowAtom>
      <Divider />
      <List style={{ padding: 0 }}>
        {testData.map((item, index) => {
          return (
            <div key={index + 1}>
              <MenuItem
                selected={!item.isRead}
                onClick={() => {
                  onCallBack("close");
                  navigateTo(`/booking/detail/${item.booking_id}`);
                }}
                style={{ gap: 16, padding: 16 }}
              >
                <WatchLaterRoundedIcon style={{ color: "#397189" }} />
                <ColumnAtom flex={1}>
                  <ListItemText
                    style={{ whiteSpace: "break-spaces" }}
                    primary={item.title}
                    secondary={item.data}
                  />
                </ColumnAtom>
                <ButtonAtom
                  onClick={() => {}}
                  adVariant="iconStyle"
                  size="small"
                >
                  <MoreVertIcon style={{ color: "#5E6D76" }} />
                </ButtonAtom>
              </MenuItem>
              <Divider style={{ margin: 0 }} />
            </div>
          );
        })}
      </List>

      <ButtonAtom
        adVariant="linkStyle"
        style={{ width: "100%", paddingTop: 8 }}
        onClick={() => {
          onCallBack("close");
          navigateTo("/newsletters");
        }}
      >
        Ver tudo
      </ButtonAtom>
    </Menu>
  );
};
