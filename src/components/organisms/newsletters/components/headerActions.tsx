import {
  CardAtom,
  ColumnAtom,
  IconGoBack,
  RowAtom,
  TitleAtom,
} from "@/components/atoms";
import { GetBookingDetailsResponse } from "@/api/packages/bookings/type";
import { IconButton, Menu, MenuItem, Tooltip } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useHeaderActions } from "../hooks/useHeaderActions";

export const HeaderActions = ({
  onCallBack,
}: {
  bookingData?: GetBookingDetailsResponse;
  onCallBack: () => void;
}) => {
  const { menu, dropdownMenu, anchorMenu, openMenu, closeMenu, width } =
    useHeaderActions({
      onCallBack,
    });

  return (
    <CardAtom>
      <RowAtom className="HeaderMlBooking">
        <ColumnAtom style={{ flex: "none", width: "auto", minWidth: 190 }}>
          <TitleAtom startIcon={<IconGoBack url="/" />} type="h1">
            Notificações
          </TitleAtom>
        </ColumnAtom>
        {width >= 810 ? (
          <ColumnAtom flex={1} style={{ minWidth: 0 }}>
            <RowAtom gap={0} justifyContent="flex-end">
              {menu.map((itemMenu, index) => {
                if (!itemMenu) return;
                return (
                  <ColumnAtom
                    key={index + 1}
                    style={{
                      flex: "none",
                      width: "auto",
                      justifyContent: "center",
                    }}
                  >
                    {itemMenu}
                  </ColumnAtom>
                );
              })}
            </RowAtom>
          </ColumnAtom>
        ) : (
          dropdownMenu.length > 0 && (
            <ColumnAtom style={{ flex: "none", width: 35 }}>
              <Tooltip title="Ver mais opções">
                <IconButton onClick={openMenu} style={{ padding: 6 }}>
                  <MoreVertIcon />
                </IconButton>
              </Tooltip>
              <Menu
                sx={{ mt: "60px" }}
                id="menu-appbar"
                anchorEl={anchorMenu}
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                open={Boolean(anchorMenu)}
                onClose={closeMenu}
              >
                {dropdownMenu.map((itemMenu, index) => {
                  if (!itemMenu) return;
                  return (
                    <MenuItem
                      style={{ padding: 0, minHeight: "initial" }}
                      disableRipple={true}
                      key={index + 1}
                      onClick={closeMenu}
                    >
                      {itemMenu}
                    </MenuItem>
                  );
                })}
              </Menu>
            </ColumnAtom>
          )
        )}
      </RowAtom>
    </CardAtom>
  );
};
