import { ButtonAtom, GridAtom } from "@/components/atoms";
import { AssociateCollection } from "@/components/molecules";
import { useCourier } from "@/lib/CourierContext";
import { useMemo, useState } from "react";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";
import { Menu, MenuItem } from "@mui/material";
import { GetBookingsData } from "@/api/packages/bookings/type";

export const ActionMenuTable = ({
  data,
  id,
}: {
  id?: number;
  data?: GetBookingsData[];
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const { setCourier } = useCourier();

  const handleEstimator = () => {
    handleClose();
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <AssociateCollection
          moveCollection={!!haveColectionUUID?.colectionUUID}
          onCallBack={() => {}}
        />
      ),
    });
  };

  const handleAddToCollection = (bookingId: string) => {
    handleClose();
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <AssociateCollection
          action="associate"
          bookingId={bookingId}
          onCallBack={() => {}}
        />
      ),
    });
  };

  const haveColectionUUID = useMemo(() => {
    return data?.find((item: GetBookingsData) => item.id === id);
  }, [data, id]);

  return (
    <GridAtom style={{ flex: "initial", width: "auto" }}>
      <ButtonAtom
        size="small"
        style={{ width: "100%" }}
        onClick={handleClick}
        className="ghostStyle"
      >
        <MoreVertRoundedIcon />
      </ButtonAtom>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
      >
        {haveColectionUUID?.colectionUUID ? (
          <GridAtom style={{ width: "100%" }}>
            <MenuItem style={{ width: "100%" }} onClick={handleEstimator}>
              Mover de coleção
            </MenuItem>
            <MenuItem onClick={handleEstimator}>
              Desassociar de coleção
            </MenuItem>
          </GridAtom>
        ) : (
          <MenuItem
            style={{ width: "100%" }}
            onClick={() => handleAddToCollection(String(id))}
          >
            Associar a coleção
          </MenuItem>
        )}
        <MenuItem onClick={handleEstimator}>Arquivar</MenuItem>
      </Menu>
    </GridAtom>
  );
};
