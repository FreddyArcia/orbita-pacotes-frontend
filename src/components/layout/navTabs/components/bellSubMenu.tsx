import {
  ButtonAtom,
  ColumnAtom,
  GridAtom,
  RowAtom,
  TitleAtom,
} from "@/components/atoms";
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
import { slotProps, testData } from "../libs/const";
import { navigateTo } from "@/utils";
import { Courier, useCourier } from "@/lib/CourierContext";
import { MessSettingsDialog } from "@/components/organisms/newsletters/components/messSettingsDialog";
import { BASE_COLORS } from "@/style/constants";
import useWindowDimensions from "@/hooks/useWindowDimensions";

export const BellSubMenu = ({
  anchorEl,
  open,
  onCallBack,
}: {
  anchorEl?: PopoverProps["anchorEl"];
  open: boolean;
  onCallBack: (cation: "close") => void;
}) => {
  const { setCourier } = useCourier();
  const { width } = useWindowDimensions();

  const handleMessSettings = () => {
    const courierDialog: Courier = {
      isOpen: true,
      type: "dialog",
      size: "small",
      contentNode: (
        <MessSettingsDialog onCallBack={() => onCallBack("close")} />
      ),
    };
    setCourier(courierDialog);
  };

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
        <RowAtom style={{ flex: 1, minWidth: 160 }} alignItems="center" gap={2}>
          <TitleAtom type="h2">Notificações</TitleAtom>
          <GridAtom
            style={{
              background: BASE_COLORS.blue,
              color: BASE_COLORS.white,
              borderRadius: 100,
              width: 30,
              height: 30,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            2
          </GridAtom>
        </RowAtom>
        <ColumnAtom flex={width > 480 ? 2 : 1} style={{ maxWidth: 220 }}>
          <RowAtom alignItems="center" justifyContent="flex-end">
            {width > 480 && (
              <ColumnAtom flex={1}>
                <ButtonAtom adVariant="linkStyle" onClick={() => {}}>
                  Marcar tudo como lido
                </ButtonAtom>
              </ColumnAtom>
            )}
            <ButtonAtom
              onClick={handleMessSettings}
              adVariant="iconStyle"
              size="small"
            >
              <SettingsIcon style={{ color: BASE_COLORS.blue }} />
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
                <WatchLaterRoundedIcon style={{ color: BASE_COLORS.blue }} />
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
