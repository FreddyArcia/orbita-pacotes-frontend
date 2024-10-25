import { ButtonAtom, GridAtom } from "@/components/atoms";
import { useMemo, useState } from "react";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";
import { Menu, MenuItem } from "@mui/material";
import { GetBookingsData } from "@/api/packages/bookings/type";
import { useActionMenuTable } from "../hook/useActionMenuTable";

type ActionType = "add" | "move" | "deassociate" | "archive" | "dearchive";

export const ActionMenuTable = ({
  data,
  id,
  onCallBack,
  fullItemData,
}: {
  id?: string;
  data?: GetBookingsData[];
  fullItemData: GetBookingsData;
  onCallBack: (action: ActionType, booking_uuid: string) => void;
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const {
    handleArchive,
    handleAddToCollection,
    handleMove,
    handleRemoveToCollection,
  } = useActionMenuTable({
    booking_uuid: id!,
    setAnchorEl,
    onCallBack: onCallBack,
  });

  const itemSelected = useMemo(() => {
    return data?.find((item: GetBookingsData) => item.booking_uuid === id);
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
        {itemSelected?.collections?.length! > 0 ? (
          <GridAtom style={{ width: "100%" }}>
            <MenuItem
              style={{ width: "100%" }}
              onClick={() =>
                handleMove(id!, itemSelected?.collections[0].collection_uuid!)
              }
            >
              Mover de coleção
            </MenuItem>
            <MenuItem
              onClick={() =>
                handleRemoveToCollection(
                  id!,
                  itemSelected?.collections[0].collection_uuid!
                )
              }
            >
              Desassociar de coleção
            </MenuItem>
          </GridAtom>
        ) : (
          <MenuItem
            style={{ width: "100%" }}
            onClick={() => handleAddToCollection(id!)}
          >
            Associar a coleção
          </MenuItem>
        )}
        <MenuItem onClick={() => handleArchive(fullItemData.state)}>
          {fullItemData?.state !== "arquived" ? "Arquivar" : "Desarquivar"}
        </MenuItem>
      </Menu>
    </GridAtom>
  );
};
