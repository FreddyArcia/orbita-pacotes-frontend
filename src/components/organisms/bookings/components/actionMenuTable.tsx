import { ButtonAtom, GridAtom } from "@/components/atoms";
import { AssociateCollection } from "@/components/molecules";
import { useCourier } from "@/lib/CourierContext";
import { useMemo, useState } from "react";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";
import { Menu, MenuItem } from "@mui/material";
import { GetBookingsData } from "@/api/packages/bookings/type";
import { remove_booking_collection } from "@/api/packages/collections";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";
import { arquive_booking } from "@/api/packages/bookings";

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
  const { courier, setCourier } = useCourier();

  const handleArchive = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      size: "small",
      contentNode: (
        <DialogTemplate
          title={`Pretende ${
            fullItemData?.state !== "arquived" ? "arquivar" : "desarquivar"
          } esta reservas?`}
          description={''}
          textBtn={
            fullItemData?.state !== "arquived" ? "Arquivar" : "Desarquivar"
          }
          onCancelBack={() =>
            setCourier({
              isOpen: false,
              type: "dialog",
              contentNode: undefined,
            })
          }
          onCallBack={() =>
            arquive_booking({
              booking_uuid: id!,
              archive: fullItemData.state !== "arquived",
            }).then((responce) => {
              if (responce) {
                showSnackbar(
                  `A reserva foi desassociada com sucesso à coleção.`
                );
                setCourier({
                  isOpen: false,
                  type: "dialog",
                  contentNode: undefined,
                });
                onCallBack(
                  fullItemData.state !== "arquived" ? "archive" : "dearchive",
                  id!
                );
              }
            })
          }
        />
      ),
    });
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
          onCallBack={() => onCallBack("add", id!)}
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
          onCallBack={() => onCallBack("move", id!)}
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
          onCallBack={() =>
            handleDeassociate(bookingId).then(() =>
              onCallBack("deassociate", id!)
            )
          }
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
        <MenuItem onClick={handleArchive}>
          {fullItemData?.state !== "arquived" ? "Arquivar" : "Desarquivar"}
        </MenuItem>
      </Menu>
    </GridAtom>
  );
};
