import { arquive_booking } from "@/api/packages/bookings";
import { GetBookingsState } from "@/api/packages/bookings/type";
import { remove_booking_collection } from "@/api/packages/collections";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";
import { AssociateCollection } from "@/components/molecules";
import { useCourier } from "@/lib/CourierContext";

type ActionType = "add" | "move" | "deassociate" | "archive" | "dearchive";

export const useActionMenuTable = ({
  booking_uuid,
  setAnchorEl,
  onCallBack,
}: {
  booking_uuid: string;
  setAnchorEl?: React.Dispatch<React.SetStateAction<HTMLElement | null>>;
  onCallBack: (action: ActionType, booking_uuid: string) => void;
}) => {
  const { courier, setCourier } = useCourier();

  const handleArchive = (state: GetBookingsState) => {
    setCourier({
      isOpen: true,
      type: "dialog",
      size: "small",
      contentNode: (
        <DialogTemplate
          title={`Pretende ${
            state !== "arquived" ? "arquivar" : "desarquivar"
          } esta reservas?`}
          description={""}
          textBtn={state !== "arquived" ? "Arquivar" : "Desarquivar"}
          onCancelBack={() =>
            setCourier({
              isOpen: false,
              type: "dialog",
              contentNode: undefined,
            })
          }
          onCallBack={() =>
            arquive_booking({
              booking_uuid: booking_uuid,
              archive: state !== "arquived",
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
                  state !== "arquived" ? "archive" : "dearchive",
                  booking_uuid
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

  const handleAddToCollection = (booking_uuid: string) => {
    if (setAnchorEl) {
      setAnchorEl!(null);
    }
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <AssociateCollection
          action="associate"
          bookingId={booking_uuid}
          onCallBack={() => onCallBack("add", booking_uuid!)}
        />
      ),
    });
  };

  const handleMove = async (booking_uuid: string, collection_uuid: string) => {
    if (setAnchorEl) {
      setAnchorEl!(null);
    }

    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <AssociateCollection
          action="move"
          bookingId={booking_uuid}
          collectionId={collection_uuid}
          onCallBack={() => onCallBack("move", booking_uuid)}
        />
      ),
    });
  };

  const handleDeassociate = async (
    booking_uuid: string,
    collection_uuid: string
  ) => {
    const response = await remove_booking_collection({
      data: {
        collection_uuid: collection_uuid,
        booking_uuid: booking_uuid!,
      },
    });

    if (response.data === true) {
      showSnackbar(`A reserva foi desassociada com sucesso à coleção.`);
      setCourier({ isOpen: false, type: "dialog", contentNode: undefined });
    }
  };

  const handleRemoveToCollection = (
    booking_uuid: string,
    collection_uuid: string
  ) => {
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
            handleDeassociate(booking_uuid, collection_uuid).then(() =>
              onCallBack("deassociate", booking_uuid!)
            )
          }
        />
      ),
    });
  };

  return {
    handleArchive,
    handleAddToCollection,
    handleMove,
    handleRemoveToCollection,
  };
};
