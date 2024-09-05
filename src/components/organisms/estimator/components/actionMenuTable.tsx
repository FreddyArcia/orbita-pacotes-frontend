import { ButtonAtom, GridAtom } from "@/components/atoms";
import { AssociateCollection } from "@/components/molecules";
import { useCourier } from "@/lib/CourierContext";
import { useMemo, useState } from "react";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";
import { Menu, MenuItem } from "@mui/material";
import { ListCollectionsData } from "@/api/packages/collections/type";


export const ActionMenuTable = ({
  data,
  id,
}: {
  id?: number;
  data?: ListCollectionsData[];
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
          moveCollection={!!haveColectionUUID?.collection_uuid}
          onCallBack={()=>{}}
        />
      ),
    });
  };

  const haveColectionUUID = useMemo(() => {
    return data?.find((item: ListCollectionsData) => item.id === id);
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
        {haveColectionUUID?.collection_uuid ? (
          <GridAtom style={{width: '100%'}}>
            <MenuItem style={{width: '100%'}} onClick={handleEstimator}>Mover de coleção</MenuItem>
            <MenuItem onClick={handleEstimator}>
              Desassociar de coleção
            </MenuItem>
          </GridAtom>
        ) : (
          <MenuItem style={{width: '100%'}} onClick={handleEstimator}>Associar a coleção</MenuItem>
        )}
        <MenuItem onClick={handleEstimator}>Arquivar</MenuItem>
      </Menu>
    </GridAtom>
  );
};
