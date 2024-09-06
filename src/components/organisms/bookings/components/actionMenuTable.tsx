import { ButtonAtom, GridAtom } from "@/components/atoms";
import { AssociateCollection } from "@/components/molecules";
import { useCourier } from "@/lib/CourierContext";
import { useMemo, useState } from "react";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";
import { Menu, MenuItem } from "@mui/material";
import { GetBookingsData } from "@/api/packages/bookings/type";
import { remove_booking_collection } from "@/api/packages/collections";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";

export const ActionMenuTable = ({
  data,
  id,
}: {
  id?: string;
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
  const { courier, setCourier } = useCourier();

  const handleArchive = () => {
    handleClose();
  };

  const showSnackbar = (message: string) => {
    setTimeout(() => {
      setCourier({
        ...courier,
        isOpen: true,
        duration: 3000,
        type: "snackbar",
        severity: "success",
        message,
      });
    }, 100);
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

  const handleMove = async (bookingId: string, data: GetBookingsData) => {
    handleClose();

    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <AssociateCollection
          action="move"
          bookingId={bookingId}
          collectionId={data.collections![0].collection_uuid!}
          onCallBack={() => {}}
        />
      ),
    });
  };

  const handleDeassociate = async (bookingId: string) => {
    const response = await remove_booking_collection({
      data: {
        collection_uuid: itemSelected!.collections[0].collection_uuid!,
        booking_uuid: bookingId!,
      },
    });

    if (response.data === true) {
      showSnackbar(`A reserva foi desassociada com sucesso à coleção.`);
      setCourier({ isOpen: false, type: "dialog", contentNode: undefined });
    }
  };

  const handleRemoveToCollection = (bookingId: string) => {
    setCourier({
      isOpen: true,
      type: "dialog",
      size: "small",
      contentNode: (
        <DialogTemplate
          title="Pretende desassociar esta ação?"
          description="Ao desassociá-la, poderá voltar a associá-la a outra coleção."
          textBtn="Deassociar"
          actionBtnColor="warning"
          onCancelBack={() =>
            setCourier({
              isOpen: false,
              type: "dialog",
              contentNode: undefined,
            })
          }
          onCallBack={() => handleDeassociate(bookingId)}
        />
      ),
    });
  };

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
              onClick={() => handleMove(id!, itemSelected!)}
            >
              Mover de coleção
            </MenuItem>
            <MenuItem onClick={() => handleRemoveToCollection(id!)}>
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
        <MenuItem onClick={handleArchive}>Arquivar</MenuItem>
      </Menu>
    </GridAtom>
  );
};
