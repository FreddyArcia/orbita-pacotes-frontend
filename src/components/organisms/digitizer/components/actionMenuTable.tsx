import { ButtonAtom, GridAtom } from "@/components/atoms";
import { useMemo, useState } from "react";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";
import { Menu, MenuItem } from "@mui/material";
import { GetBookingsData } from "@/api/packages/bookings/type";
import { ActionType, useActionMenuTable } from "../hook/useActionMenuTable";
import { GetDigitizersData } from "@/api/packages/digitizers/type";

export const ActionMenuTable = ({
  data,
  id,
  onCallBack,
  fullItemData,
}: {
  id?: string;
  data?: GetDigitizersData[];
  fullItemData: GetBookingsData;
  onCallBack: (action: ActionType, digitizer_uuid: string) => void;
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const { handleDownload } = useActionMenuTable({
    digitizer_uuid: id!,
    onCallBack: onCallBack,
    setAnchorEl,
  });

  const itemSelected = useMemo(() => {
    return data?.find((item: GetDigitizersData) => item.request_uuid === id);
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
        <MenuItem onClick={() => handleDownload(itemSelected!)}>
          Download de ficheiros
        </MenuItem>
        <MenuItem
          style={{ width: "100%" }}
          onClick={() => console.info({ itemSelected, fullItemData })}
        >
          Apagar
        </MenuItem>
      </Menu>
    </GridAtom>
  );
};
